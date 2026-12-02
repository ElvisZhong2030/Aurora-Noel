import * as THREE from 'three'

const TAU = 2 * Math.PI
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const smooth = (t) => t * t * (3 - 2 * t)

function seeded(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

function hash2(x, y) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

function noise2(x, y) {
  const i = Math.floor(x), j = Math.floor(y)
  const u = smooth(x - i), v = smooth(y - j)
  const lo = THREE.MathUtils.lerp(hash2(i, j), hash2(i + 1, j), u)
  const hi = THREE.MathUtils.lerp(hash2(i, j + 1), hash2(i + 1, j + 1), u)
  return THREE.MathUtils.lerp(lo, hi, v)
}

const colorOutput = `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`

const surfaceVertex = `
  varying vec3 vWorld;
  varying vec3 vNormal;
  void main() {
    vWorld = (modelMatrix * vec4(position, 1.)).xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.);
  }
`

const noiseGLSL = `
  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * .1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float noise2d(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
               mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);
  }
`

// The curtain is evaluated by direction so it stays continuous during a full orbit.
// Its pleated lower edge emits short, bright bands and softer vertical rays above.
function createSky() {
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: { clock: { value: 0 } },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: `
      uniform float clock;
      varying vec3 vDir;
      ${noiseGLSL}
      vec3 curtain(float a, float e, float layer) {
        float t = clock * .025;
        float z = layer * 2.7;
        float az = a + .085 * sin(3.*a + z + t*.3);
        float height = .24 + .145*sin(2.*az-.15+z+t*.20)
                     + .067*sin(5.*az+.4+z+t*.12)
                     + .021*sin(12.*az-1.+z) + layer*.17;
        float y = e-height;
        float fold = az + .017*sin(13.*az+z+t*.43) + y*.14;
        vec2 circular = vec2(cos(fold), sin(fold));
        float wide = noise2d(circular*13.+vec2(7.+t*.25,z));
        float thin = noise2d(circular*147.+vec2(t*.8,z));
        float threads = .23 + .90*wide*wide + .55*thin*thin
                        + .20*pow(.5+.5*sin(181.*fold+4.*wide+z),5.);
        float reach = .065+.085*wide;
        float shaft = exp(-max(y,0.)/reach) * smoothstep(-.017,.010,y);
        float edge = exp(-abs(y+.001)/(.009+.008*wide));
        float gauze = exp(-abs(y-.028)/.086);
        float intensityMask = .44+.56*noise2d(circular*2.1+z+.09*t);
        vec3 base = mix(vec3(.018,.43,.245),vec3(.020,.27,.34),layer);
        vec3 tip = mix(vec3(.078,.255,.28),vec3(.12,.12,.29),layer);
        vec3 col = mix(base,tip,smoothstep(.015,.23,y));
        return intensityMask*(col*(shaft*threads+.38*edge)+base*.068*gauze);
      }
      void main() {
        vec3 d=normalize(vDir);
        float e=asin(clamp(d.y,-1.,1.));
        float a=atan(d.x,-d.z);
        float horizon=exp(-abs(e)/.18);
        vec3 sky=mix(vec3(.0031,.0065,.019),vec3(.048,.095,.135),horizon);
        sky += vec3(.004,.010,.018)*max(0.,1.-d.y);
        float visibility=smoothstep(-.045,.085,e)*(1.-smoothstep(.92,1.39,e));
        sky += visibility*(curtain(a,e,0.)+.51*curtain(a,e,1.));
        // A faint upper-air glow ties the ice and the auroral light together.
        sky += vec3(.006,.016,.020)*pow(max(dot(d,normalize(vec3(-.8,.42,-.8))),0.),6.);
        sky += (hash(gl_FragCoord.xy)-.5)*.00065;
        gl_FragColor=vec4(sky,1.);
        ${colorOutput}
      }
    `
  })
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(243, 56, 28), material)
  mesh.renderOrder = -100
  mesh.frustumCulled = false
  return mesh
}

function createStars(random) {
  const positions = [], sizes = [], seeds = []
  for (let i = 0; i < 4000; i++) {
    const a = TAU * random(), y = .018 + .982 * random()
    const r = Math.sqrt(1 - y * y)
    positions.push(218 * r * Math.cos(a), 218 * y, 218 * r * Math.sin(a))
    sizes.push(.62 + Math.pow(random(), 8) * 2.2)
    seeds.push(random() * 100)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('size', new THREE.Float32BufferAttribute(sizes, 1))
  geometry.setAttribute('phase', new THREE.Float32BufferAttribute(seeds, 1))
  const material = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { clock: { value: 0 }, pixelRatio: { value: 1 } },
    vertexShader: `
      attribute float size, phase;
      uniform float clock, pixelRatio;
      varying float vPower, vTint;
      void main() {
        vPower=(.22+.26*size)*(.83+.17*sin(clock*.57+phase))*smoothstep(0.,36.,position.y);
        vTint=fract(phase);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_PointSize=max(1.,size*pixelRatio);
      }
    `,
    fragmentShader: `
      varying float vPower,vTint;
      void main() {
        vec2 p=gl_PointCoord*2.-1.;
        float glow=exp(-dot(p,p)*3.8);
        vec3 tint=mix(vec3(.54,.76,1.),vec3(1.,.93,.79),vTint);
        gl_FragColor=vec4(tint,glow*vPower);
        ${colorOutput}
      }
    `
  })
  const stars = new THREE.Points(geometry, material)
  stars.renderOrder = -91
  stars.frustumCulled = false
  return stars
}

function createMountainRange(layer, lite, random) {
  const [inner, outer, maxHeight] = [[44, 91, 13], [88, 143, 22], [139, 198, 32]][layer]
  const peaks = Array.from({ length: 27 + layer * 2 }, (_, i) => ({
    angle: TAU * (i + .70 * random()) / (27 + layer * 2),
    width: .095 + .19 * random(),
    height: .33 + .67 * random()
  }))
  const cols = lite ? 320 : 540
  const rows = lite ? 21 : 33
  const vertices = [], indices = []
  for (let j = 0; j <= rows; j++) {
    const u = j / rows
    for (let i = 0; i < cols; i++) {
      const a = TAU * i / cols
      const crest = .48 + .085 * Math.sin(4 * a + layer) + .041 * Math.sin(11 * a + 1)
      const radius = inner + (outer - inner) * u
      const x = radius * Math.sin(a), z = -radius * Math.cos(a)
      // Spurs curl down the face. All angular functions match at the seam.
      const flank = u - crest
      const at = a + flank * (.15 * Math.sin(a * 7 + layer) + .075 * Math.sin(a * 13))
      let peak = 0
      for (const p of peaks) {
        const d = Math.abs(Math.atan2(Math.sin(at - p.angle), Math.cos(at - p.angle)))
        peak = Math.max(peak, p.height * Math.max(0, 1 - d / p.width))
      }
      const profile = clamp(1 - Math.abs(flank) / (flank < 0 ? crest : 1 - crest), 0, 1)
      const valley = 1 - (.46 - .075 * layer) * Math.exp(-7 * (1 - Math.cos(a)))
      const folds = 1 - Math.abs(2 * noise2(x * .14 + layer * 7, z * .14) - 1)
      const detail = (noise2(x * .33, z * .33) - .5) * 1.3 + (folds - .5) * 2.7
      const crag = noise2(x*.095 + z*.041,z*.088) + .5*noise2(x*.22,z*.27) + .22*noise2(x*.61,z*.53) - .86
      const height = -.5 + Math.pow(profile, .92) * (maxHeight * (.23 + .99 * peak) * valley + detail + 6.5*crag)
      vertices.push(x, height, z)
      if (j < rows) {
        const k = j * cols + i, next = j * cols + (i + 1) % cols
        indices.push(k, next, k + cols, next, next + cols, k + cols)
      }
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  const material = new THREE.ShaderMaterial({
    uniforms: { distanceLayer: { value: layer } },
    vertexShader: surfaceVertex,
    fragmentShader: `
      varying vec3 vWorld, vNormal;
      uniform float distanceLayer;
      ${noiseGLSL}
      void main() {
        vec3 n=normalize(vNormal);
        vec3 l=normalize(vec3(-.68,.43,-.52));
        float side=dot(l,n)*.5+.5;
        float strata=noise2d(vec2(vWorld.x*.57+vWorld.z*.29,vWorld.y*1.42));
        float ribs=noise2d(vWorld.xz*.61+vWorld.y*.16);
        float snow=smoothstep(.50,.84,n.y+(ribs-.52)*.32+(strata-.5)*.22);
        vec3 rock=mix(vec3(.009,.020,.039),vec3(.041,.070,.095),side);
        vec3 powder=mix(vec3(.032,.062,.101),vec3(.165,.226,.252),pow(side,2.4));
        vec3 alpine=mix(rock,powder,snow)*(.86+.18*strata);
        float air=.11+distanceLayer*.15+.13*exp(-max(0.,vWorld.y)/3.);
        gl_FragColor=vec4(mix(alpine*.66,vec3(.039,.073,.108),air),1.);
        ${colorOutput}
      }
    `
  })
  return new THREE.Mesh(geometry, material)
}

function createSnowfield(lite) {
  const seg = lite ? 68 : 104
  const geometry = new THREE.PlaneGeometry(360, 360, seg, seg)
  geometry.rotateX(-Math.PI / 2)
  const pos = geometry.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i)
    const blend = smooth(clamp((Math.hypot(x, z) - 10) / 30, 0, 1))
    pos.setY(i, -.105 + blend * (.31 * Math.sin(x * .17 + z * .08) + .65 * noise2(x * .061, z * .061)))
  }
  geometry.computeVertexNormals()
  const material = new THREE.ShaderMaterial({
    vertexShader: surfaceVertex,
    fragmentShader: `
      varying vec3 vWorld, vNormal;
      ${noiseGLSL}
      void main() {
        vec2 p=vWorld.xz, wind=vec2(dot(p,vec2(.89,.45)),dot(p,vec2(-.45,.89)));
        float coarse=noise2d(wind*vec2(.13,.32));
        float waves=noise2d(wind*vec2(.41,.92)+coarse*1.7);
        float frost=noise2d(wind*vec2(2.8,9.5));
        float dist=length(vWorld-cameraPosition);
        float r=length(p);
        float diffusion=.29+.20*coarse+.15*waves;
        vec3 snow=mix(vec3(.014,.036,.067),vec3(.077,.131,.158),diffusion);
        snow+=vec3(.012,.017,.022)*smoothstep(.55,.88,waves)*(.4+.6*coarse);
        snow+=vec3(.030,.040,.047)*(frost-.5)*exp(-dist*.023);
        snow*=.60+.40*smoothstep(.5,8.,r);
        snow+=vec3(.079,.040,.010)*exp(-r*.225);
        snow=mix(snow,vec3(.052,.096,.129),smoothstep(33.,134.,dist)*.72);
        gl_FragColor=vec4(snow,1.);
        ${colorOutput}
      }
    `
  })
  return new THREE.Mesh(geometry, material)
}

function createSnowfall(lite, random) {
  const geo = new THREE.BufferGeometry()
  const positions = [], phases = []
  for (let i = 0; i < 1400; i++) {
    positions.push((random() - .5) * 90, random() * 38, (random() - .5) * 90)
    phases.push(random())
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geo.setAttribute('phase', new THREE.Float32BufferAttribute(phases, 1))
  geo.setDrawRange(0, lite ? 700 : 1400)
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { clock: { value: 0 }, pixelRatio: { value: 1 } },
    vertexShader: `
      uniform float clock, pixelRatio;
      attribute float phase;
      varying float vAlpha;
      void main() {
        vec3 p=position;
        p.y=mod(p.y-clock*(.37+phase*.66),38.);
        p.x=mod(p.x+45.+clock*(.14+phase*.09),90.)-45.+.53*sin(phase*92.+clock*.42);
        p.z+=.39*cos(phase*29.+clock*.47);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((.75+phase)*29./max(1.,-mv.z),.9,3.8)*pixelRatio;
        vAlpha=(.13+.38*phase)*smoothstep(.2,3.,-mv.z)*(1.-smoothstep(40.,82.,-mv.z))*smoothstep(0.,.7,p.y);
      }
    `,
    fragmentShader: `
      varying float vAlpha;
      void main() {
        vec2 p=gl_PointCoord*2.-1.;
        gl_FragColor=vec4(.68,.83,.92,vAlpha*exp(-2.65*dot(p,p)));
        ${colorOutput}
      }
    `
  })
  const flakes = new THREE.Points(geo, mat)
  flakes.frustumCulled = false
  return flakes
}

export function createLandscape(scene, { lite = false } = {}) {
  const random = seeded(19891224)
  const group = new THREE.Group()
  const sky = createSky(), stars = createStars(random), flakes = createSnowfall(lite, random)
  group.name = 'Aurora and glacial valley'
  group.add(sky, stars, createSnowfield(lite), flakes)
  for (let l = 0; l < 3; l++) group.add(createMountainRange(l, lite, random))
  const previousFog = scene.fog
  scene.fog = new THREE.FogExp2(0x365067, .009)
  scene.add(group)
  return {
    update(time, delta, camera) {
      sky.position.copy(camera.position)
      stars.position.copy(camera.position)
      sky.material.uniforms.clock.value = time
      const ratio = Math.min(lite ? 1 : 1.75, globalThis.devicePixelRatio || 1)
      for (const points of [stars, flakes]) {
        points.material.uniforms.clock.value = time
        points.material.uniforms.pixelRatio.value = ratio
      }
    },
    dispose() {
      scene.remove(group)
      scene.fog = previousFog
      group.traverse((mesh) => {
        mesh.geometry?.dispose()
        mesh.material?.dispose()
      })
    }
  }
}
