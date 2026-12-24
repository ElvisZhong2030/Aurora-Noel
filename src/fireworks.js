import {AdditiveBlending, BufferGeometry, Color, Float32BufferAttribute, Points, ShaderMaterial, Vector2} from 'three';
import {isChristmasDay} from './christmas-date.js';

const duration = 4.85;
const riseTime = 1.32;
const christmasRhythm = [.75, 1.52, 1.12, .68, 1.53, 1.08];
const palette = [
  0xff3936, 0x59caff, 0xffc43d, 0xb56aff, 0x38eb99, 0xff579d, 0xff733d,
].map(color => new Color(color));

const vertexShader = `
  uniform vec2 center;
  uniform float elapsed;
  uniform float aspect;
  uniform float pixels;
  uniform float rotation;
  uniform float riseTime;
  uniform float scale;
  attribute vec2 direction;
  attribute vec3 spark;
  varying float vAlpha;
  varying vec3 vLight;
  uniform vec3 tint;

  void main(){
    float trail=spark.x;
    float seed=spark.y;
    float part=spark.z;
    vec2 point=center;
    float size=1.;
    vAlpha=0.;
    vLight=vec3(1.,.61,.25);
    float age=elapsed-riseTime;
    if(part<.5){
      float t=elapsed-trail;
      if(t>=0. && t<riseTime){
        float travel=1.-pow(1.-t/riseTime,1.42);
        point.y=mix(.24,center.y,travel)-.12*trail*trail;
        // Keep the rocket directly below the burst. Only older embers drift.
        point.x+=.008*(seed-.5)*trail*smoothstep(.04,.32,trail)/aspect;
        vAlpha=exp(-trail*6.)*smoothstep(0.,.045,t);
        size=3.+8.*exp(-trail*72.);
        vLight+=vec3(.45,.35,.45)*exp(-trail*12.);
      }
    }else if(age>=0.){
      if(part>1.5){
        vAlpha=.85*exp(-age*13.);
        size=60.+age*80.;
      }else{
        // Sample earlier positions along the same ballistic arc to draw a continuous tail.
        float t=max(0.,age-trail*min(age,.64));
        vec2 ray=mat2(cos(rotation),sin(rotation),-sin(rotation),cos(rotation))*direction;
        float radius=min(.265,aspect*.245)*scale;
        point+=ray*vec2(1./aspect,1.)*radius*(1.-exp(-2.2*t));
        point.y-=radius*(.084+.023*seed)*t*t;
        float fade=1.-smoothstep(1.15,2.35+seed*1.05,age);
        float head=1.-smoothstep(.0,.083,trail);
        float heat=exp(-age*1.15);
        float shimmer=.91+.09*sin(seed*92.+age*22.);
        vAlpha=smoothstep(.01,.17,age)*fade*shimmer*(.36+.64*head)*pow(1.-trail,1.4);
        size=2.7+1.8*heat+head*2.5;
        // Carry the shell color along each arc, cooling to gold at the tail.
        float colorWeight=mix(.08,.92,1.-smoothstep(.12,.86,trail));
        vLight=mix(vec3(1.,.42+.32*heat,.13+.27*heat),tint,colorWeight);
        vLight+=vec3(.52,.42,.34)*exp(-age*5.);
      }
    }
    gl_PointSize=max(1.,size*pixels);
    gl_Position=vec4(point*2.-1.,0.,1.);
  }
`;

const fragmentShader = `
  varying float vAlpha;
  varying vec3 vLight;
  void main(){
    float distanceFromCenter=length(gl_PointCoord-.5);
    float halo=(1.-smoothstep(.08,.50,distanceFromCenter))*.32;
    float core=1.-smoothstep(.02,.23,distanceFromCenter);
    float alpha=vAlpha*(halo+core*.68);
    if(alpha<.01)discard;
    gl_FragColor=vec4(vLight*1.9,alpha);
    #include <colorspace_fragment>
  }
`;

function createSparks(count, trails) {
  const positions = [], directions = [], sparks = [];
  function add(x, y, trail, seed, part) {
    positions.push(0, 0, 0);
    directions.push(x, y);
    sparks.push(trail, seed, part);
  }

  for (let i = 0; i < 150; i++) add(0, 0, i * .004, Math.random(), 0);
  add(0, 0, 0, 0, 2);
  for (let i = 0; i < count; i++) {
    const angle = (i + (Math.random() - .5) * .9) * Math.PI * 2 / count;
    const seed = Math.random();
    // A projected spherical shell with shorter rays near the center.
    const depth = Math.random()*.95;
    const speed = Math.sqrt(1-depth*depth)*(.92+.08*seed);
    for (let trail = 0; trail < trails; trail++) {
      add(Math.cos(angle)*speed, Math.sin(angle)*speed, trail/(trails-1), seed, 1);
    }
  }

  return new BufferGeometry()
    .setAttribute('position', new Float32BufferAttribute(positions, 3))
    .setAttribute('direction', new Float32BufferAttribute(directions, 2))
    .setAttribute('spark', new Float32BufferAttribute(sparks, 3));
}

export function createFireworks(scene, lite) {
  const geometry = createSparks(lite ? 96 : 152, lite ? 40 : 72);
  const aspect = {value: 1};
  const pixels = {value: 1};
  const slots = Array.from({length: lite ? 7 : 10}, () => {
    const uniforms = {
      center: {value: new Vector2()}, elapsed: {value: 0}, riseTime: {value: riseTime},
      rotation: {value: 0}, tint: {value: palette[0]}, scale: {value: 1}, aspect, pixels,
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

  let rhythm = 0;
  function fire() {
    const points = slots.find(slot => !slot.visible);
    if (!points) return false;
    const uniforms = points.material.uniforms;
    const side = launches % 2 ? .765 : .30;
    const scale = [1, .83, .74, 1, .86, .78][launches % 6];
    uniforms.scale.value = scale;
    uniforms.center.value.set(side + (Math.random() - .5) * .10, .93 - .24*scale + Math.random()*.05);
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
    launch: fire,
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
        rhythm = 0;
        return;
      }
      nextLaunchIn = Math.max(0, nextLaunchIn - dt);
      if (nextLaunchIn === 0 && fire()) {
        nextLaunchIn = christmasRhythm[rhythm] * (lite ? 1.25 : 1);
        rhythm = (rhythm + 1) % christmasRhythm.length;
      }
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
