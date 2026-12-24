import {AdditiveBlending, BufferGeometry, Color, Float32BufferAttribute, Points, ShaderMaterial, Vector2} from 'three';
import {isChristmasDay} from './christmas-date.js';

const duration = 2.65;
const riseTime = .62;
const christmasInterval = 1.55;
const palette = [0xffc16c, 0x99def7, 0xff9c91, 0x9adbbd].map(color => new Color(color));

const vertexShader = `
  uniform vec2 center;
  uniform float elapsed;
  uniform float aspect;
  uniform float pixels;
  uniform float rotation;
  uniform float riseTime;
  attribute vec2 direction;
  attribute vec3 spark;
  varying float vAlpha;
  varying float vWhite;

  void main(){
    float trail=spark.x;
    float seed=spark.y;
    float part=spark.z;
    float t=elapsed-trail;
    vec2 point=center;
    float size=1.;
    vAlpha=0.;
    vWhite=1.;

    if(part<.5){
      if(t>=0. && t<riseTime){
        float travel=1.-pow(1.-t/riseTime,1.5);
        point=mix(vec2(center.x-.035,.36),center,travel);
        point.x+=sin(travel*8.+seed*10.)*.005*trail;
        vAlpha=exp(-trail*9.)*smoothstep(0.,.08,t);
        size=mix(5.8,2.1,clamp(trail*5.,0.,1.));
      }
    }else if(t>=riseTime){
      float age=t-riseTime;
      if(part>1.5){
        vAlpha=.65*exp(-age*24.);
        size=10.+age*50.;
      }else{
        vec2 ray=mat2(cos(rotation),sin(rotation),-sin(rotation),cos(rotation))*direction;
        float radius=min(.195,aspect*.17);
        point+=ray*vec2(1./aspect,1.)*radius*(1.-exp(-2.9*age));
        point.y-=radius*.21*age*age;
        float fade=1.-smoothstep(.52,1.43+seed*.36,age);
        float twinkle=.84+.16*sin(age*16.+seed*42.);
        vAlpha=smoothstep(0.,.052,age)*fade*twinkle*(1.-trail*4.8);
        size=(2.3+seed*2.1)*(1.-.30*smoothstep(.50,1.55,age))*(1.-trail*3.);
        vWhite=.53*exp(-4.*age)+.13*seed;
      }
    }

    gl_PointSize=max(1.,size*pixels);
    gl_Position=vec4(point*2.-1.,0.,1.);
  }
`;

const fragmentShader = `
  uniform vec3 tint;
  varying float vAlpha;
  varying float vWhite;
  void main(){
    float distanceFromCenter=length(gl_PointCoord-.5);
    float halo=(1.-smoothstep(.08,.50,distanceFromCenter))*.32;
    float core=1.-smoothstep(.02,.23,distanceFromCenter);
    float alpha=vAlpha*(halo+core*.68);
    if(alpha<.01)discard;
    gl_FragColor=vec4(mix(tint,vec3(1.,.95,.82),vWhite)*1.65,alpha);
    #include <colorspace_fragment>
  }
`;

function createSparks(count) {
  const positions = [], directions = [], sparks = [];
  function add(x, y, trail, seed, part) {
    positions.push(0, 0, 0);
    directions.push(x, y);
    sparks.push(trail, seed, part);
  }

  for (let i = 0; i < 12; i++) add(0, 0, i * .016, i / 12, 0);
  add(0, 0, 0, 0, 2);
  for (let i = 0; i < count; i++) {
    const angle = (i + (Math.random() - .5) * .9) * Math.PI * 2 / count;
    const seed = Math.random();
    const speed = .39 + .61 * Math.sqrt(seed);
    for (let trail = 0; trail < 4; trail++) {
      add(Math.cos(angle) * speed, Math.sin(angle) * speed, trail * .042, seed, 1);
    }
  }

  return new BufferGeometry()
    .setAttribute('position', new Float32BufferAttribute(positions, 3))
    .setAttribute('direction', new Float32BufferAttribute(directions, 2))
    .setAttribute('spark', new Float32BufferAttribute(sparks, 3));
}

export function createFireworks(scene, lite) {
  const geometry = createSparks(lite ? 80 : 144);
  const aspect = {value: 1};
  const pixels = {value: 1};
  const slots = Array.from({length: lite ? 2 : 3}, () => {
    const uniforms = {
      center: {value: new Vector2()}, elapsed: {value: 0}, riseTime: {value: riseTime},
      rotation: {value: 0}, tint: {value: palette[0]}, aspect, pixels,
    };
    const material = new ShaderMaterial({
      uniforms, vertexShader, fragmentShader, blending: AdditiveBlending,
      transparent: true, depthTest: false, depthWrite: false, toneMapped: false,
    });
    const points = new Points(geometry, material);
    points.frustumCulled = false;
    points.renderOrder = 2;
    points.visible = false;
    scene.add(points);
    return points;
  });
  let launches = 0;
  let checkedSecond = -Infinity;
  let christmas = false;
  let nextLaunchIn = 0;

  function launch() {
    const points = slots.find(slot => !slot.visible);
    if (!points) return false;
    const uniforms = points.material.uniforms;
    const side = launches % 2 ? .25 : .78;
    uniforms.center.value.set(side + (Math.random() - .5) * .06, .72 + Math.random() * .062);
    uniforms.rotation.value = Math.random() * Math.PI * 2;
    uniforms.tint.value = palette[launches++ % palette.length];
    uniforms.elapsed.value = 0;
    points.visible = true;
    return true;
  }

  return {
    resize(width, height, dpr) {
      aspect.value = width / height;
      pixels.value = dpr;
    },
    launch,
    update(dt, now = Date.now()) {
      for (const points of slots) {
        if (!points.visible) continue;
        const elapsed = points.material.uniforms.elapsed;
        elapsed.value += dt;
        if (elapsed.value >= duration) points.visible = false;
      }

      const second = Math.floor(now / 1000);
      if (second !== checkedSecond) {
        checkedSecond = second;
        christmas = isChristmasDay(new Date(now));
      }
      if (!christmas) {
        nextLaunchIn = 0;
        return;
      }
      nextLaunchIn = Math.max(0, nextLaunchIn - dt);
      if (nextLaunchIn === 0 && launch()) nextLaunchIn = christmasInterval;
    },
    dispose() {
      for (const points of slots) {
        scene.remove(points);
        points.material.dispose();
      }
      geometry.dispose();
    },
  };
}
