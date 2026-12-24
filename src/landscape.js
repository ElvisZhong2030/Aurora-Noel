// Original Aurora Noël rendering routines. Source and permission in public/licenses/NOTICES.txt.
import { Scene as cr, Camera as oo, PlaneGeometry as zn, Mesh as te, ShaderMaterial as _e, CanvasTexture as ho, SRGBColorSpace as Pe, BufferGeometry as de, Float32BufferAttribute as jt, Points as Ac } from "three";
import { Pass as Bi } from "three/addons/postprocessing/Pass.js";
import {defaultWeather, weatherPresets} from './weather.js';
import {DataTexture, RedFormat, RepeatWrapping, LinearFilter} from 'three';
const Jc = Math.PI * 2;
function An(y) {
  return () => {
    y |= 0, y = y + 1831565813 | 0;
    let E = Math.imul(y ^ y >>> 15, 1 | y);
    return E = E + Math.imul(E ^ E >>> 7, 61 | E) ^ E, ((E ^ E >>> 14) >>> 0) / 4294967296;
  };
}
// Bake a periodic cloud field once. Adjacent cells always share corner values,
// independent of GPU precision and shader optimizations at grid boundaries.
function snowCloudTexture() {
  const size = 512, random = An(8721);
  const field = new Float32Array(size * size);
  const smooth = x => x*x*x*(x*(x*6-15)+10);
  const mix = (a,b,t) => a+(b-a)*t;
  for (const [cells,weight] of [[4,.19],[8,.45],[16,.21],[32,.10],[64,.05]]) {
    const grid = Float32Array.from({length:cells*cells},random);
    for (let y=0;y<size;y++) {
      const v=y*cells/size, j=Math.floor(v), fy=smooth(v-j);
      const row=j*cells, next=((j+1)%cells)*cells;
      for (let x=0;x<size;x++) {
        const u=x*cells/size, i=Math.floor(u), k=(i+1)%cells, fx=smooth(u-i);
        const a=mix(grid[row+i],grid[row+k],fx);
        const b=mix(grid[next+i],grid[next+k],fx);
        field[y*size+x]+=weight*mix(a,b,fy);
      }
    }
  }
  const texture=new DataTexture(Uint8Array.from(field,v=>Math.round(v*255)),size,size,RedFormat);
  texture.wrapS=texture.wrapT=RepeatWrapping;
  texture.minFilter=texture.magFilter=LinearFilter;
  texture.needsUpdate=true;
  return texture;
}
const Yl = `
  varying vec2 vUv;
  void main(){ vUv=uv; gl_Position=vec4(position.xy, 1.0, 1.0); }
`, Fx = `
  uniform float time;
  uniform float aspect;
  uniform float mobile;
  uniform float lightweight;
  uniform float auroraStrength;
  uniform float starlight;
  uniform float cloudCover;
  uniform sampler2D snowClouds;
  uniform float mist;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453123); }
  float noise(vec2 p){
    vec2 i=floor(p), f=fract(p);
    vec2 u=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);
  }
  float clouds(vec2 p){
    return .54*noise(p)+.25*noise(p*2.1)+.12*noise(p*4.2)+.06*noise(p*8.4);
  }
  vec3 curtain(vec2 p,float id){
    float x=p.x;
    float arc=.69+id*.115+.113*sin(x*2.3+id*1.26+time*.062)
      +.065*sin(x*5.5+id*2.4-time*.075)+.036*sin(x*10.8+id*.8+time*.09);
    float height=p.y-arc;
    float folds=x+.038*sin(10.*x+time*.15+id*2.)+.018*sin(p.y*5.+x*14.);
    float ribs=pow(.15+.85*noise(vec2(folds*75.,id*5.3)),1.6);
    float fine=noise(vec2(folds*220.,p.y*8.+time*.09));
    float vein=sin(folds*63.+id*7.)*.5+.5;
    float band=exp(-abs(height)*56.);
    float rays=smoothstep(-.035,.025,height)*exp(-max(height,0.)*7.5);
    float envelope=smoothstep(-.83,-.47,x)*(1.-smoothstep(.55,1.16,x));
    float variation=.28+.72*clouds(vec2(x*8.+id*9.,time*.14));
    vec3 teal=mix(vec3(.012,.45,.31),vec3(.075,.90,.61),pow(band,1.5));
    vec3 violet=vec3(.38,.095,.62);
    vec3 shade=mix(teal,violet,smoothstep(.025,.17,height)*(.55+.42*sin(x*4.+id)*sin(x*4.+id)));
    return (shade*(band*(.45+.33*fine)+rays*(.17+1.9*ribs*mix(.4,1.,vein)))+
      vec3(.013,.14,.15)*exp(-abs(height)*16.))*variation*envelope*(1.-id*.16);
  }
  float starfield(vec2 p,float grids,float cutoff) {
    vec2 g=p*grids, cell=floor(g), f=fract(g)-.5;
    float h=hash(cell+grids);
    vec2 s=vec2(hash(cell+56.),hash(cell-22.))-.5;
    float d=length(f-s*.70);
    return smoothstep(cutoff,1.,h) * (exp(-d*d*820.)+.19*exp(-d*d*115.))
      * (.82+.18*sin(time*.64+h*110.));
  }
  void main(){
    vec2 uv=vUv;
    vec2 p=vec2((uv.x-.5)*mix(clamp(aspect,.82,2.1),1.30,mobile),uv.y);
    vec3 c=mix(vec3(.045,.135,.191),vec3(.012,.028,.068),smoothstep(.13,.96,uv.y));
    c+=vec3(.037,.026,.092)*exp(-length((uv-vec2(.76,.72))*vec2(2.,3.))*2.);
    c+=vec3(.009,.044,.054)*clouds(vec2(p.x*6.,p.y*11.))*sin(uv.y*3.1);
    vec2 st=vec2(uv.x*aspect,uv.y);
    float stars=starfield(st,mix(163.,102.,lightweight),.73)*.63+starfield(st,mix(73.,48.,lightweight),.94)*.92;
    c+=vec3(.58,.76,1.)*stars*smoothstep(.16,.48,uv.y)*starlight;
    if(auroraStrength>.002){
      vec2 a=p;
      a.y+=.20*a.x+.035*sin(a.x*6.+time*.05);
      vec3 lights=curtain(a,0.)*.67+curtain(a+vec2(.25,.16),1.)*.57;
      if(lightweight<.5)lights+=curtain(a-vec2(.20,.002),2.)*.35;
      c+=lights*smoothstep(.28,.57,uv.y)*auroraStrength;
    }
    vec2 moon=(uv-vec2(mix(.88,.82,mobile),.827))*vec2(aspect,1.);
    float moonR=length(moon);
    float moonMask=1.-smoothstep(.014,.015,moonR);
    vec2 moonSurface=moon*68.;
    float moonLight=.54+.28*clouds(moonSurface*8.)+.24*sqrt(max(0.,1.-length(moonSurface)));
    float crescent=smoothstep(.015,.023,length(moon-vec2(.008,.004)));
    c+=vec3(.73,.80,.82)*moonMask*moonLight*(.09+.91*crescent);
    c+=vec3(.16,.22,.31)*exp(-moonR*31.)*.48;
    if(cloudCover>.002){
      vec2 drift=vec2(p.x*.525-time*.0035,p.y*1.25);
      drift.y+=.026*sin(drift.x*9.+p.y*6.)+.012*sin(drift.x*23.);
      vec2 detail=mat2(.8,.6,-.6,.8)*drift*1.73+vec2(time*.002,.37);
      float bank=texture2D(snowClouds,drift).r+.20*texture2D(snowClouds,detail).r;
      float cover=smoothstep(.24,.82,bank)*smoothstep(.21,.58,p.y);
      vec3 cloudColor=mix(vec3(.085,.112,.16),vec3(.25,.31,.38),bank);
      c=mix(c,cloudColor,cover*cloudCover);
      c+=vec3(.065,.075,.086)*cloudCover*exp(-moonR*9.)*cover;
    }
    float horizonDistance=(p.y-mix(.31,.42,mobile))*4.8;
    float horizonFog=exp(-horizonDistance*horizonDistance);
    c=mix(c,vec3(.24,.34,.40),horizonFog*mist*.63);
    float dither=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))-.5;
    gl_FragColor=vec4(pow(max(c+dither*.007,0.),vec3(2.45)),1.);
    #include <colorspace_fragment>
  }
`;
const terrainFragment = `
  uniform sampler2D image;
  uniform float time;
  uniform float starlight;
  uniform float mist;
  uniform float mobile;
  varying vec2 vUv;
  void main(){
    vec4 color=texture2D(image,vUv);
    // Painted stars are translucent, while distant terrain is opaque.
    float terrain=smoothstep(.43,.9,color.a);
    color.a*=mix(starlight,1.,terrain);
    float horizon=mix(.31,.42,mobile);
    float drift=.028*sin(vUv.x*8.-time*.17)+.016*sin(vUv.x*20.+time*.11);
    float bankDistance=(vUv.y-horizon-drift)*6.2;
    float bank=exp(-bankDistance*bankDistance);
    color.rgb=mix(color.rgb,vec3(.049,.087,.115),bank*terrain*mist*.74);
    gl_FragColor=color;
    #include <colorspace_fragment>
  }
`;
function Ox(i) {
  const initialSky = Object.fromEntries(Object.entries(weatherPresets[defaultWeather].sky).map(([key, value]) => [key, {value}]));
  const t = new cr(), e = new oo(), n = new zn(2, 2), s = { time: { value: 0 }, aspect: { value: 1 }, mobile: { value: 0 }, lightweight: { value: i ? 1 : 0 }, ...initialSky }, r = new te(n, new _e({ uniforms: s, vertexShader: Yl, fragmentShader: Fx, depthTest: false, depthWrite: false }));
  s.snowClouds = {value:snowCloudTexture()};
  r.frustumCulled = false, t.add(r);
  const a = new ho(document.createElement("canvas"));
  a.colorSpace = Pe;
  const o = new te(n, new _e({ uniforms: { image: { value: a }, time: s.time, starlight: s.starlight, mist: s.mist, mobile: s.mobile }, vertexShader: Yl, fragmentShader: terrainFragment, transparent: true, depthTest: false, depthWrite: false }));
  return o.frustumCulled = false, o.renderOrder = 1, t.add(o), { scene: t, camera: e, uniforms: s, resize(l, c) {
    s.aspect.value = l / c, s.mobile.value = l < 760 ? 1 : 0, Bx(a.image, l, c, i), a.needsUpdate = true;
  }, dispose() {
    n.dispose(), r.material.dispose(), o.material.dispose(), a.dispose(), s.snowClouds.value.dispose();
  } };
}
function Bx(i, t, e, n) {
  const s = Math.min(1.6, devicePixelRatio || 1);
  i.width = Math.round(t * s), i.height = Math.round(e * s);
  const r = i.getContext("2d");
  r.scale(s, s);
  // Paint the 4,000 distant stars once per resize, behind the mountain silhouettes.
  const starRandom = An(4000);
  r.fillStyle = '#adcfdf';
  for (let k = 0; k < 4000; k++) {
    const x = starRandom() * t, y = starRandom() * e * .72;
    const size = .25 + .7 * starRandom() ** 6;
    r.globalAlpha = .08 + .35 * starRandom();
    r.fillRect(x, y, size, size);
  }
  r.globalAlpha = 1;
  const a = t, o = e, l = An(8072), c = a < 760, h = c ? 0.585 : 0.694, u = (m, p) => {
    r.fillStyle = p, r.beginPath(), m.forEach(([E, M], T) => T ? r.lineTo(E * a, M * o) : r.moveTo(E * a, M * o)), r.closePath(), r.fill();
  }, d = [{ offset: 0, height: 0.17, color: "#152e44", snow: "#456274", shade: "#1c384c", haze: "#163644" }, { offset: 0.034, height: 0.121, color: "#132b3c", snow: "#3c5969", shade: "#152e3e", haze: "#142d3c" }, { offset: 0.068, height: 0.086, color: "#0e2634", snow: "#294854", shade: "#102a39", haze: "#122b38" }];
  for (const [m, p] of d.entries()) {
    const E = h - 0.052 + p.offset, M = [[-0.14, E]], T = [];
    let R = -0.16 + m * 0.03;
    for (; R < 1.21; ) {
      const C = 0.067 + l() * 0.18, L = p.height * (0.38 + l() * 0.68), b = R + C * (0.3 + l() * 0.28), v = E - L, P = [R, E - 3e-3], I = [b, v], N = [R + C, E], z = [R + (b - R) * 0.57, E - L * 0.51], k = [b + (R + C - b) * 0.26, E - L * 0.69], V = [b + (R + C - b) * 0.58, E - L * 0.36];
      M.push(P, z, I, k, V, N), T.push({ left: P, tip: I, right: N, a: z, b: k, c: V, elevation: L, span: C }), R += C * 0.87;
    }
    const A = r.createLinearGradient(0, (E - p.height) * o, 0, (E + 0.06) * o);
    A.addColorStop(0, p.color), A.addColorStop(1, p.haze), u([...M, [1.2, h + 0.1], [-0.2, h + 0.1]], A);
    for (const { tip: C, right: L, a: b, b: v, c: P, elevation: I, span: N } of T) {
      const [z, k] = C, V = [z + N * 0.13, k + I * 0.75];
      u([C, v, P, L, V, [z + N * 0.024, k + I * 0.31]], p.shade), r.globalAlpha = 0.69, u([b, C, v, [z + N * 0.045, k + I * 0.22], [z + N * 0.059, k + I * 0.45], [z - N * 0.013, k + I * 0.34], [z - N * 0.064, k + I * 0.51], [z - N * 0.082, k + I * 0.43]], p.snow), r.globalAlpha = 0.27, u([C, [z + N * 0.018, k + I * 0.27], V, [z + N * 0.085, k + I * 0.55], v], p.snow), r.globalAlpha = 1;
    }
  }
  function f(m, p, E, M, T) {
    const R = E * T;
    r.fillStyle = M, r.beginPath(), r.moveTo(m, p - E);
    for (let A = 1; A <= 7; A++) {
      const C = A / 7, L = p - E + E * C * 0.94, b = R * C;
      r.lineTo(m - b, L), r.lineTo(m - b * 0.55, L - E * 0.028);
    }
    r.lineTo(m - R * 0.12, p), r.lineTo(m + R * 0.12, p);
    for (let A = 7; A > 0; A--) {
      const C = A / 7, L = p - E + E * C * 0.94, b = R * C;
      r.lineTo(m + b * 0.5, L - E * 0.023), r.lineTo(m + b, L + E * 0.027);
    }
    r.closePath(), r.fill();
  }
  for (let m = 0; m < 3; m++) {
    const p = o * (h + m * 0.018), E = ["#193647", "#102b3a", "#0a2331"][m];
    for (let M = -20; M < a + 20; M += 4 + l() * 10) {
      const T = Math.pow(Math.abs(M / a - 0.57) * 1.75, 1.5);
      f(M, p + l() * o * 0.017 + Math.sin(M / a * 9 + m) * o * 0.013, (0.012 + l() * 0.039) * (1 + T * 0.62) * o, E, 0.18 + l() * 0.12);
    }
  }
  const x = r.createLinearGradient(0, (h + 0.022) * o, 0, o);
  x.addColorStop(0, "#163543"), x.addColorStop(0.18, "#213e4b"), x.addColorStop(0.54, "#142b3c"), x.addColorStop(1, "#05111e"), u([[-0.1, h + 0.034], [0.04, h + 0.043], [0.2, h + 0.025], [0.35, h + 0.047], [0.55, h + 0.038], [0.74, h + 0.045], [0.9, h + 0.023], [1.1, h + 0.041], [1.1, 1], [-0.1, 1]], x);
  for (let m = 0; m < 12; m++) {
    const p = o * (h + 0.055 + m * 0.021), E = r.createLinearGradient(0, p, 0, p + o * 0.03);
    E.addColorStop(0, "rgba(119,170,184,0)"), E.addColorStop(0.45, "rgba(119,170,184,.09)"), E.addColorStop(1, "rgba(119,170,184,0)"), r.fillStyle = E, r.beginPath(), r.moveTo(-20, p), r.bezierCurveTo(a * 0.26, p - o * 0.016, a * 0.69, p + o * 0.029, a + 20, p - o * 6e-3), r.lineTo(a + 20, p + o * 0.018), r.bezierCurveTo(a * 0.6, p + o * 0.04, a * 0.3, p + o * 0.012, -20, p + o * 0.026), r.fill();
  }
  for (let m = 0; m < (n ? 3200 : 13500); m++) {
    const p = l() * a, E = o * (h + 0.05 + l() * (0.95 - h)), M = (E / o - h) * 3;
    r.fillStyle = l() < 0.5 ? "rgba(161,199,212,.10)" : "rgba(0,13,29,.15)", r.fillRect(p, E, (0.2 + l() * 4.6) * M, 0.3 + M * l());
  }
  for (let m = 0; m < 34; m++) {
    const p = m % 2, E = (p ? 0.84 + l() * 0.19 : l() * 0.18 - 0.01) * a, M = o * (h + 0.039 + l() * 0.025);
    f(E, M, o * (0.022 + l() * 0.057) * (c ? 0.8 : 1), p ? "#0a202d" : "#0b202c", 0.19 + l() * 0.09);
  }
  const g = r.createLinearGradient(0, o * 0.78, 0, o);
  g.addColorStop(0, "rgba(3,10,18,0)"), g.addColorStop(1, "rgba(3,10,18,.61)"), r.fillStyle = g, r.fillRect(0, o * 0.78, a, o * 0.22);
}
class tg extends Bi {
  constructor(t, e, n) {
    super(), this.sky = t, this.scene = e, this.camera = n, this.needsSwap = false;
  }
  render(t, e, n) {
    t.setRenderTarget(this.renderToScreen ? null : n), t.clear(), t.render(this.sky.scene, this.sky.camera), t.clearDepth(), t.render(this.scene, this.camera);
  }
}
const ng = `
  uniform float time; uniform float pixels; uniform float snowAmount;
  attribute float seed; attribute float size;
  varying float vAlpha;
  void main(){
    vec3 p=position;
    p.y=mod(p.y-time*(.36+seed*.77)+32.,28.)-10.;
    p.x+=sin(time*.5+seed*37.+p.y*.32)*(.38+seed*.5);
    p.z+=cos(time*.39+seed*41.)*.53;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    float density=smoothstep(seed*.72,seed*.72+.28,snowAmount);
    float heavy=max(0.,snowAmount-1.);
    vAlpha=smoothstep(3.,11.,-mv.z)*(.24+seed*.61)*smoothstep(-9.5,-6.,p.y)*density*(1.+heavy*.18);
    gl_PointSize=clamp(size*pixels*38./max(2.,-mv.z)*(1.+heavy*.40),1.,12.);
    gl_Position=projectionMatrix*mv;
  }
`, ig = `
  varying float vAlpha;
  void main(){
    float r=length(gl_PointCoord-.5);
    float a=(1.-smoothstep(.07,.48,r))*vAlpha;
    if(a<.018)discard;
    gl_FragColor=vec4(.63,.81,1.,a);
    #include <colorspace_fragment>
  }
`;
function sg(i) {
  const t = An(4817), e = [], n = [], s = [];
  for (let o = 0; o < (i ? 400 : 1400); o++) {
    const l = t() * Jc, c = Math.sqrt(t()) * 30;
    e.push(Math.cos(l) * c, t() * 28, Math.sin(l) * c), n.push(0.85 + Math.pow(t(), 4) * 4.3), s.push(t());
  }
  const r = new de();
  r.setAttribute("position", new jt(e, 3)), r.setAttribute("seed", new jt(s, 1)), r.setAttribute("size", new jt(n, 1));
  const a = new Ac(r, new _e({ uniforms: { time: { value: 0 }, pixels: { value: 1 }, snowAmount: { value: weatherPresets[defaultWeather].snow } }, vertexShader: ng, fragmentShader: ig, transparent: true, depthWrite: false, toneMapped: false }));
  return a.frustumCulled = false, a;
}
export {
  tg as WinterPass,
  Ox as createBackdrop,
  sg as createSnowfall
};
