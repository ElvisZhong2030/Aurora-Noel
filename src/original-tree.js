// Authorized original scene module. See public/licenses/NOTICES.txt.
import {
  Color as Wt,
  Object3D as xe,
  Vector3 as D,
  CylinderGeometry as ds,
  CubicBezierCurve3 as Dc,
  BufferGeometry as de,
  Float32BufferAttribute as jt,
  ShaderMaterial as _e,
  AdditiveBlending as Qs,
  Points as Ac,
  Mesh as te,
  TubeGeometry as go,
  Group as De,
  CatmullRomCurve3 as Rc,
  MeshStandardMaterial as Ye,
  DoubleSide as ke,
  PointLight as Gc,
  InstancedMesh as Ec,
  DynamicDrawUsage as zh,
  Matrix4 as ee,
  Quaternion as tn,
  MathUtils as yn,
  MeshPhysicalMaterial as Ha,
  SphereGeometry as xo,
  TorusGeometry as ar,
  BoxGeometry as un,
  CanvasTexture as ho,
  SRGBColorSpace as Pe,
  PlaneGeometry as zn,
  MeshBasicMaterial as ti,
  RingGeometry as mo
} from "three";
import { mergeGeometries as zx } from "three/addons/utils/BufferGeometryUtils.js";
function An(y) {
  return () => {
    y |= 0, y = y + 1831565813 | 0;
    let E = Math.imul(y ^ y >>> 15, 1 | y);
    return E = E + Math.imul(E ^ E >>> 7, 61 | E) ^ E, ((E ^ E >>> 14) >>> 0) / 4294967296;
  };
}
const Tn = Math.PI * 2, dn = -5.5, ps = 13.1, Vx = 5.15, Re = (i) => new Wt(i), an = new xe(), kx = new D(0, 1, 0);
function fr(i) {
  return Vx * Math.pow(Math.max(0, 1 - i), 0.82) * (0.85 + 0.15 * Math.min(1, i * 10));
}
const burstCenterY = 1.5;
const burstHeight = 0.90;
function Kc(i) {
  const t = i() * Tn, e = i() * 2 - 1, n = Math.pow(i(), 0.36), s = Math.sqrt(1 - e * e) * n;
  return new D(Math.cos(t) * s * 22, burstCenterY + e * n * 12.9, Math.sin(t) * s * 13);
}
function Kl(i, t) {
  i.onBeforeCompile = (e) => {
    e.uniforms.treeDissolve = t, e.vertexShader = e.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vSprigPosition;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vSprigPosition = position;`), e.fragmentShader = e.fragmentShader.replace("#include <common>", `#include <common>
uniform float treeDissolve;
varying vec3 vSprigPosition;`).replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>
        if (treeDissolve > 0.0) {
          vec3 cell = floor(vSprigPosition * 8.0);
          float threshold = fract(sin(dot(cell, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
          if (threshold < treeDissolve) discard;
        }
      `);
  };
}
function Gx(i) {
  const t = An(5479), e = [], n = [], s = [], r = ["#10382d", "#204e38", "#235641", "#142f28", "#2b614b", "#19503b", "#3e715c"].map(Re), a = ["#5d8473", "#809d8c", "#bacfbf"].map(Re), o = new D(), l = new D(), c = new ds(0.61, 1, 1, 5, 1).toNonIndexed(), h = i ? 17 : 23;
  for (let f = 0; f < h; f++) {
    const x = 0.055 + f / (h - 1) * 0.917, g = Math.round(17 - x * 9);
    for (let m = 0; m < g; m++) {
      const p = m / g * Tn + f * 0.83 + (t() - 0.5) * 0.3, E = fr(x) * (0.76 + 0.3 * t()), M = dn + ps * x + (t() - 0.5) * 0.34, T = Math.cos(p), R = Math.sin(p), A = (t() - 0.41) * 0.41 + 0.17, C = 0.54 + E * 0.065, L = new Dc(new D(T * 0.12, M, R * 0.12), new D(T * E * 0.4, M - 0.36, R * E * 0.4), new D(T * E * 0.76, M + A - C, R * E * 0.76), new D(T * E, M + A, R * E));
      for (let v = 0; v < 4; v++) {
        const P = L.getPoint(v / 4), I = L.getPoint((v + 1) / 4);
        l.subVectors(I, P), an.position.copy(P).lerp(I, 0.5), an.quaternion.setFromUnitVectors(kx, o.copy(l).normalize());
        const N = (0.027 + E * 0.011) * (1 - v * 0.17);
        an.scale.set(N, l.length(), N), an.updateMatrix(), s.push(c.clone().applyMatrix4(an.matrix));
      }
      const b = i ? 18 : 35;
      for (let v = 0; v < b; v++) {
        const P = 0.08 + v / b * 0.91, I = L.getPoint(P), N = p + (v % 2 ? 1 : -1) * (0.29 + t() * 1.32), z = Math.cos(N), k = Math.sin(N), V = (0.1 + E * 0.175) * Math.pow(1 - P, 0.45) * (0.64 + 0.61 * t()), J = 0.14 + t() * 0.55, G = i ? 8 : 15, Z = r[Math.floor(t() * r.length)], $ = t() < 0.22;
        for (let st = 0; st < G; st++) {
          const Tt = (st + 0.4) / G, Lt = st * 2.399963 + (t() - 0.5) * 0.78, At = I.x + z * V * Tt, Bt = I.z + k * V * Tt, q = I.y + V * Tt * J, j = (0.095 + t() * 0.17 + E * 0.016) * (1 - Tt * 0.55), ht = Math.cos(Lt) * Math.sin(N), _t = -Math.cos(Lt) * Math.cos(N), vt = Math.sin(Lt) * 0.78 + ($ ? -0.17 : 0.22), Pt = 0.012 + t() * 0.019, Kt = Math.sin(N) * Pt, Ut = -Math.cos(N) * Pt;
          e.push(At - Kt, q - 7e-3, Bt - Ut, At + Kt, q + 9e-3, Bt + Ut, At + (ht + z * 0.4) * j, q + vt * j, Bt + (_t + k * 0.4) * j);
          const y = vt > 0.31 && t() < 0.15 && P > 0.49 ? a[Math.floor(t() * a.length)] : Z, X = 0.52 + t() * 0.48;
          n.push(Z.r * 0.48, Z.g * 0.48, Z.b * 0.48, Z.r * X, Z.g * X, Z.b * X, y.r * 1.15, y.g * 1.15, y.b * 1.15);
        }
      }
    }
  }
  c.dispose();
  const u = new de();
  u.setAttribute("position", new jt(e, 3)), u.setAttribute("color", new jt(n, 3)), u.computeVertexNormals();
  const d = zx(s);
  return s.forEach((f) => f.dispose()), { needles: u, branches: d };
}
const Hx = `
  uniform float time;
  uniform float spread;
  uniform float forming;
  uniform float openingPaletteWeight;
  uniform float floating;
  uniform float burstWidth;
  uniform float pixels;
  uniform float audio;
  uniform float garland;
  attribute vec3 drift;
  attribute vec3 color;
  attribute float seed;
  attribute float size;
  attribute float kind;
  varying vec3 vColor;
  varying float vKind;
  varying float vBurst;
  void main(){
    float s=seed*6.283185;
    vec3 target=position+drift;
    target.xz*=burstWidth;
    if(forming==0.) target.y=mix(target.y, ${burstCenterY}+(target.y-${burstCenterY})*${burstHeight}, spread);
    float expansion=mix(floating*.76,1.,spread);
    vec3 p=mix(position,target,expansion);
    p+=expansion*vec3(sin(time*.61+s)*.61,cos(time*.48+s)*.56,sin(time*.54+s)*.62);
    if(forming>0.){
      // Each drift endpoint is independently sampled in a 3D volume.
      vec3 origin=target*vec3(.91,.62,1.08)+vec3(0.,2.,0.);
      float start=.25*seed;
      float end=.62+.38*fract(seed*83.17);
      float settled=smoothstep(start,end,1.-forming);
      float loose=1.-settled;
      vec3 phase=6.283185*fract(seed*vec3(31.23,57.74,79.18));
      vec3 eddy=sin(phase+time*vec3(.38,.43,.36)+settled*2.6);
      vec3 bend=sin(phase)*vec3(2.4,1.6,2.4);
      p=mix(origin,position,settled)+loose*.48*eddy+4.*settled*loose*bend;
    }
    float wave=.5+.5*sin(time*(1.3+seed*3.)+s*4.);
    vBurst=smoothstep(0.06,.78,spread)*(1.-.53*forming);
    float chase=pow(.5+.5*sin(position.y*1.58-time*1.85),3.);
    float sparkle=mix(.72+.64*wave*wave,.83+.18*wave+.19*chase,garland);
    vColor=color*(sparkle+audio*.30)*(1.+1.12*vBurst);
    if(openingPaletteWeight>0.){
      float palettePick=fract(seed*47.);
      vec3 openingColor=vec3(.94,.94,.92);
      if(palettePick>=.96) openingColor=vec3(.20,.64,1.);
      else if(palettePick>=.84) openingColor=vec3(.96,.065,.085);
      else if(palettePick>=.39) openingColor=vec3(1.,.64,.16);
      vColor=mix(vColor,openingColor*(sparkle+audio*.35),openingPaletteWeight);
    }
    vKind=kind;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    float sparkSize=size+vBurst*(2.8+5.4*seed*seed);
    gl_PointSize=clamp(sparkSize*pixels*35./max(1.,-mv.z)*(1.+audio*.045),1.,94.);
    gl_Position=projectionMatrix*mv;
  }
`, Wx = `
  varying vec3 vColor;
  varying float vKind;
  varying float vBurst;
  void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float r2=dot(p,p);
    // Keep subpixel lights stable and let the halo inherit the source hue.
    float footprint=dot(dFdx(p),dFdx(p));
    float variance=mix(.027,.044,vBurst)+.12*footprint;
    float core=exp(-r2/variance);
    float halo=(1.-smoothstep(.32,1.,r2))/(1.+18.*r2);
    float glint=exp(-abs(p.x)*40.-abs(p.y)*7.)+exp(-abs(p.y)*46.-abs(p.x)*7.);
    float brightness=core*.92+halo*.34+glint*vKind*.24;
    if(brightness<.004)discard;
    float peak=max(vColor.r,max(vColor.g,vColor.b));
    vec3 tint=mix(vColor,vec3(peak),.16*core);
    gl_FragColor=vec4(tint,brightness);
    #include <colorspace_fragment>
  }
`;
function yo(i, t = false) {
  const e = new de();
  for (const [a, o] of [["position", 3], ["drift", 3], ["color", 3], ["seed", 1], ["size", 1], ["kind", 1]]) e.setAttribute(a, new jt(i.flatMap((l) => l[a]), o));
  const n = { time: { value: 0 }, spread: { value: 0 }, floating: { value: 0 }, burstWidth: { value: 1 }, pixels: { value: 1 }, audio: { value: 0 }, garland: { value: t ? 1 : 0 } }, s = new _e({ uniforms: n, vertexShader: Hx, fragmentShader: Wx, transparent: true, blending: Qs, depthWrite: false, toneMapped: false }), r = new Ac(e, s);
  n.forming = {value:0};
  n.openingPaletteWeight = {value:0};
  return r.frustumCulled = false, r;
}
function Xx(i, t) {
  const e = An(4618), n = An(28749), s = [t.primary, t.accent, "#fff2d5", "#a6defb"].map(Re);
  return Array.from({ length: i }, () => {
    const r = Math.pow(e(), 1.36) * 0.99, a = e() * Tn, o = fr(r) * (0.55 + e() * 0.49), l = dn + ps * r + (e() - 0.5) * 0.43, c = Math.cos(a) * o, h = Math.sin(a) * o, u = e(), d = e(), f = s[u < 0.62 ? 0 : u < 0.8 ? 1 : u < 0.92 ? 2 : 3].clone().multiplyScalar(0.14 + d * 0.58), x = Kc(n);
    return { position: [c, l, h], drift: [x.x - c, x.y - l, x.z - h], color: f.toArray(), seed: e(), size: 0.72 + d * d * (d > 0.978 ? 11.4 : 4.5), kind: d > 0.989 ? 0.62 : 0 };
  });
}
function jl(i, t, e, n = 96, s = 5) {
  return new te(new go(i, n, t, s, false), e);
}
function qx(i) {
  const t = new De(), e = An(36093);
  function n(x, g = 0) {
    const m = 0.088 + 0.876 * x, p = x * Tn * 7.15, E = x * Tn * 35, M = fr(m) * 1.025 + 0.095 + Math.cos(p * 2 + 0.8) * 0.07 + Math.cos(E) * g, T = dn + ps * m + Math.sin(p * 2 + 0.9) * 0.115 + Math.sin(E) * g;
    return new D(Math.cos(p) * M, T, Math.sin(p) * M);
  }
  const s = (x) => new Rc(Array.from({ length: 420 }, (g, m) => n(m / 419, x))), r = s(0.034), a = s(-0.034), o = new Ye({ color: "#f3ad56", metalness: 0.64, roughness: 0.31, emissive: "#ffad48", emissiveIntensity: 0.79 }), l = new Ye({ color: "#dbad72", metalness: 0.67, roughness: 0.34, emissive: "#ffd89e", emissiveIntensity: 0.4 }), c = i ? 490 : 720;
  const strands=[jl(r, 0.019, o, c, 5), jl(a, 0.012, l, c, 5)];
  t.add(...strands);
  const h = [], u = ["#ffc774", "#ffdf9e", "#fff0c6", "#ff9295", "#83ead7"].map(Re), d = i ? 218 : 326;
  for (let x = 0; x < d; x++) {
    const g = x / (d - 1), m = (x % 3 === 0 ? a : r).getPointAt(g), p = x % 11 === 4 || x % 11 === 8, E = x % 23 === 0, M = u[E ? 2 : p ? x % 2 ? 3 : 4 : x % 3 === 0 ? 1 : 0];
    h.push({ position: m.toArray(), drift: [0, 0, 0], color: M.clone().multiplyScalar(E ? 1.78 : 1.39).toArray(), seed: e(), size: E ? 21 : p ? 11.6 : 8.1 + e() * 3.8, kind: E ? 0.85 : p ? 0.1 : 0 });
  }
  const f = yo(h, true);
  t.add(f);
  function setGatherProgress(progress){
    // The tubes and bulbs are both sampled by arc length, from base to tip.
    // Reveal from the tip, which is in view even during the opening close-up.
    const remaining=1-progress;
    for(const strand of strands){
      const geometry=strand.geometry;
      const hiddenSegments=Math.ceil(c*remaining);
      const start=hiddenSegments*geometry.index.count/c;
      geometry.setDrawRange(start,geometry.index.count-start);
    }
    const firstBulb=Math.ceil((d-1)*remaining);
    f.geometry.setDrawRange(firstBulb,d-firstBulb);
    t.visible=progress>0;
  }
  return {group:t,points:f,setGatherProgress};
}
function Yx() {
  const i = new De();
  i.position.y = dn + ps + 0.57;
  const t = new de(), e = [], n = [], s = Re("#ffb453").multiplyScalar(1.52), r = Re("#fff0bf").multiplyScalar(2.8), a = [0, 0, 0.29], o = [0, 0, -0.29], l = Array.from({ length: 10 }, (f, x) => {
    const g = Math.PI / 2 + x * Tn / 10, m = x % 2 ? 0.425 : 0.985;
    return [Math.cos(g) * m, Math.sin(g) * m, 0];
  });
  for (let f = 0; f < 10; f++) {
    const x = l[f], g = l[(f + 1) % 10];
    e.push(...a, ...x, ...g, ...o, ...g, ...x);
    const m = f % 2 ? s : r;
    n.push(...m.toArray(), ...r.toArray(), ...s.toArray(), ...m.toArray(), ...s.toArray(), ...r.toArray());
  }
  t.setAttribute("position", new jt(e, 3)), t.setAttribute("color", new jt(n, 3)), t.computeVertexNormals();
  const c = new Ye({ color: "#ffd48c", vertexColors: true, emissive: "#ff9d47", emissiveIntensity: 0.87, metalness: 0.45, roughness: 0.24, side: ke }), h = new te(t, c), u = yo([{ position: [0, 0, 0.05], drift: [0, 0, 0], color: Re("#ffc77d").multiplyScalar(0.86).toArray(), seed: 0.4, size: 104, kind: 0.74 }]), d = new Gc("#ffc179", 13, 12, 2);
  return i.add(h, u, d), { group: i, mesh: h, glow: u, lamp: d };
}
function Zn(i, t, e) {
  const n = new Ec(i, t, e);
  return n.instanceMatrix.setUsage(zh), n.frustumCulled = false, n;
}
function Kn(i, t, e, n, s, r, a, o, l = 0, c = 0, h = 0) {
  an.position.set(e, n, s), an.rotation.set(l, c, h), an.scale.set(r, a, o), an.updateMatrix(), i.setMatrixAt(t, an.matrix);
}
function Jl(i, t, e) {
  const n = Kc(t);
  n.y = Math.max(dn + 0.3, burstCenterY + (n.y - burstCenterY) * burstHeight);
  const s = new D(t() - 0.5, t() - 0.5, t() - 0.5).normalize();
  return { home: i, target: n, axis: s, spin: (0.55 + t() * 1.9) * (t() < 0.5 ? -1 : 1), lift: e };
}
function $l(i, t) {
  const e = i.map(([u, d = 1]) => ({ mesh: u, stride: d, home: u.instanceMatrix.array.slice() })), n = new ee(), s = new ee(), r = new D(), a = new D(), o = new tn();
  let l = 0, c = 1, h = 0;
  return (u, d, f) => {
    if (!(d === l && f === c && u === h)) {
      if (d === 0) {
        if (l !== 0) for (const { mesh: x, home: g } of e) x.instanceMatrix.array.set(g), x.instanceMatrix.needsUpdate = true;
      } else {
        const x = Math.sin(d * Math.PI);
        for (let g = 0; g < u; g++) {
          const { home: m, target: p, axis: E, spin: M, lift: T } = t[g];
          r.set(yn.lerp(m.x, p.x * f, d), yn.lerp(m.y, p.y, d) + x * T, yn.lerp(m.z, p.z * f, d)), o.setFromAxisAngle(E, M * d), a.copy(m).applyQuaternion(o), n.makeRotationFromQuaternion(o).setPosition(r.sub(a));
          for (const { mesh: R, stride: A, home: C } of e) for (let L = 0; L < A; L++) {
            const b = g * A + L;
            s.fromArray(C, b * 16).premultiply(n), R.setMatrixAt(b, s);
          }
        }
        for (const { mesh: g } of e) g.instanceMatrix.needsUpdate = true;
      }
      l = d, c = f, h = u;
    }
  };
}
function Zx(i) {
  const t = An(69917), e = An(86147), n = new De(), s = new De(), r = new Ha({ metalness: 0.74, roughness: 0.22, clearcoat: 0.8, clearcoatRoughness: 0.13, envMapIntensity: 1.25 }), a = new Ye({ color: "#f7bb64", metalness: 0.79, roughness: 0.29, envMapIntensity: 1.22 }), o = new Ye({ roughness: 0.48, metalness: 0.37, envMapIntensity: 0.95 }), l = new Ye({ roughness: 0.34, metalness: 0.52, envMapIntensity: 1.15 }), c = Zn(new ds(0.49, 0.55, 0.38, 9), a, 600), h = Zn(new xo(1, i ? 9 : 14, i ? 7 : 10), r, 600), u = Zn(new ar(1.005, 0.026, 5, 14), a, 600), d = Zn(new un(1, 1, 1), o, 600), f = Zn(new un(1, 1, 1), l, 600), x = Zn(new un(1, 1, 1), l, 600), g = Zn(new ar(0.26, 0.085, 6, 10), l, 1200), m = [], p = [], E = [], M = [];
  for (let C = 0; C < 600; C++) {
    const L = 0.112 + Math.pow(t(), 1.14) * 0.79, b = t() * Tn, v = fr(L) * (0.86 + t() * 0.16), P = (C < 30 ? 0.17 : 0.08) + Math.pow(t(), 1.7) * (C < 30 ? 0.2 : 0.16), [I, N, z] = [Math.cos(b) * v, dn + ps * L, Math.sin(b) * v];
    Kn(h, C, I, N, z, P, P * (0.92 + t() * 0.15), P), Kn(c, C, I, N + P * 0.97, z, P, P, P), Kn(u, C, I, N, z, P, P, P, Math.PI * 0.5, 0, t() * 0.25), m.push(t()), E.push(Jl(new D(I, N, z), e, 0.53));
    const k = C % 9, V = k * Tn / 9 + (t() - 0.5) * (0.45 + C % 4 * 0.045), J = 3.4 + Math.pow(t(), 0.73) * (2.75 + k % 3 * 0.49), G = Math.cos(V) * J, Z = Math.sin(V) * J, $ = C < 26 ? 0.45 + t() * 0.72 : 0.12 + t() * 0.36, st = $ * (0.47 + t() * 0.62), Tt = dn - 0.41 + st * 0.5 + (C % 27 === 0 && C > 12 ? 0.29 : 0), Lt = t() * Tn;
    Kn(d, C, G, Tt, Z, $, st, $, 0, Lt), Kn(f, C, G, Tt, Z, $ * 0.17, st * 1.017, $ * 1.014, 0, Lt), Kn(x, C, G, Tt, Z, $ * 1.014, st * 1.019, $ * 0.14, 0, Lt);
    for (let At = 0; At < 2; At++) {
      const Bt = At ? 1 : -1;
      Kn(g, C * 2 + At, G + Math.cos(Lt) * Bt * $ * 0.13, Tt + st * 0.57, Z - Math.sin(Lt) * Bt * $ * 0.13, $ * 0.66, $ * 0.44, $ * 0.6, Math.PI * 0.44, 0, Bt * 0.26);
    }
    p.push(t()), M.push(Jl(new D(G, Tt, Z), e, 1.8));
  }
  n.add(d, f, x, g), s.add(h, c, u);
  const T = $l([[h], [c], [u]], E), R = $l([[d], [f], [x], [g, 2]], M);
  function A(C) {
    const L = Re(C.bellColor), b = Re("#a22642"), v = Re("#edf0d7"), P = Re("#387e84"), I = Re(C.box1), N = Re(C.box2), z = Re("#f6c979"), k = Re("#e5eee0");
    for (let V = 0; V < C.bells; V++) {
      const J = m[V];
      h.setColorAt(V, J < 0.42 ? L : J < 0.68 ? b : J < 0.84 ? v : P);
    }
    for (let V = 0; V < C.boxes; V++) {
      const J = p[V], G = J > 0.86 ? k : J > 0.49 ? N : I;
      d.setColorAt(V, G), f.setColorAt(V, J > 0.86 ? I : z), x.setColorAt(V, J > 0.86 ? I : z), g.setColorAt(V * 2, J > 0.86 ? I : z), g.setColorAt(V * 2 + 1, J > 0.86 ? I : z);
    }
    h.count = c.count = C.bells, u.count = C.bells, d.count = f.count = x.count = C.boxes, g.count = C.boxes * 2;
    for (const V of [h, d, f, x, g]) V.instanceColor && (V.instanceColor.needsUpdate = true);
  }
  const ornamentMaterials=[r,a,o,l];
  let lastOpacity=1;
  function setOpacity(opacity){
    if(opacity===lastOpacity)return;
    lastOpacity=opacity;
    n.visible=s.visible=opacity>0;
    for(const material of ornamentMaterials){
      material.opacity=opacity;
      const blending=opacity>0 && opacity<1;
      if(material.transparent!==blending){
        material.transparent=blending;
        material.needsUpdate=true;
      }
    }
  }
  return { boxes: n, baubles: s, setOpacity, update: A, frame(C, L) {
    T(h.count, C, L), R(d.count, C, L);
  } };
}
function Kx(i, t) {
  const e = new De(), n = new De(), s = Gx(i), r = new Ye({ vertexColors: true, roughness: 0.88, side: ke, envMapIntensity: 0.72 }), a = new Ye({ color: "#433327", roughness: 0.93 }), o = a.clone(), l = { value: 0 };
  Kl(r, l), Kl(o, l);
  const c = new De();
  c.add(new te(s.branches, o), new te(s.needles, r));
  const h = new te(new ds(0.13, 0.28, 2.55, 9), a);
  h.position.y = dn + 0.68, n.add(h, c);
  const u = qx(i), d = Yx(), f = Zx(i);
  n.add(u.group, d.group, f.baubles, f.boxes), e.add(n);
  let x, g;
  function m(p) {
    (!g || ["particles", "primary", "accent"].some((E) => g[E] !== p[E])) && (x && (e.remove(x), x.geometry.dispose(), x.material.dispose()), x = yo(Xx(p.particles, p)), e.add(x)), (!g || ["boxes", "bells", "box1", "box2", "bellColor"].some((E) => g[E] !== p[E])) && f.update(p), g = { ...p };
  }
  return m(t), { root: e, update: m, frame({ time: p, dt: E, spread: M, forming=0, burstWidth: T, particleWidth = T, floating: R, audio: A, pixels: C, spin: L, autoTurn=true }) {
    autoTurn && L !== false && R < 0.05 && (e.rotation.y += E * 0.12), n.visible = R < 0.98;
    const b = Math.max(1e-3, 1 - R);
    n.scale.setScalar(b), n.position.y = (1 - b) * -0.45;
    l.value = forming>0 ? yn.smoothstep(forming,.02,.38) : yn.smoothstep(M,.04,.61);
    f.setOpacity(forming>0 ? 1-l.value : 1);
    c.visible = l.value < 1;
    const v = 1 + 0.21 * l.value;
    u.setGatherProgress(1-forming);
    if(n.visible) f.frame(forming>0?0:M,T);
    c.scale.set(v, 1, v), d.mesh.rotation.y = L === false ? 0.07 : Math.sin(p * 0.54) * 0.7, d.mesh.rotation.z = L === false ? 0.04 : Math.sin(p * 0.61) * 0.085, d.group.scale.setScalar(1 + A * 0.19), d.lamp.intensity = 3 + A * 12;
    for (const I of [x, u.points, d.glow]) {
      const N = I.material.uniforms;
      N.time.value = p, N.pixels.value = C, N.audio.value = A;
    }
    const P = x.material.uniforms;
    P.forming.value = forming;
    P.openingPaletteWeight.value = forming>0 ? l.value : 0;
    P.spread.value = M, P.floating.value = R, P.burstWidth.value = particleWidth;
  } };
}
function eg() {
  const i = new De(), t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createRadialGradient(128, 128, 10, 128, 128, 128);
  n.addColorStop(0, "rgba(255,172,85,.49)"), n.addColorStop(0.22, "rgba(219,140,75,.36)"), n.addColorStop(0.49, "rgba(144,103,78,.28)"), n.addColorStop(0.73, "rgba(114,103,92,.1)"), n.addColorStop(1, "rgba(20,20,20,0)"), e.fillStyle = n, e.fillRect(0, 0, 256, 256);
  const s = An(1818);
  for (let c = 0; c < 4300; c++) {
    const h = s() * Tn, u = Math.sqrt(s()) * 124, d = 0.2 + s() * 1.75;
    e.fillStyle = c % 5 ? "rgba(255,224,163," + (1 - u / 124) * 0.29 + ")" : "rgba(10,25,46," + (1 - u / 124) * 0.24 + ")", e.fillRect(128 + Math.cos(h) * u, 128 + Math.sin(h) * u, d, d * 0.83);
  }
  const r = new ho(t);
  r.colorSpace = Pe;
  const a = new te(new zn(26, 22), new ti({ map: r, transparent: true, depthWrite: false, toneMapped: false }));
  a.rotation.x = -Math.PI / 2, a.position.y = dn - 0.42, a.renderOrder = -4, i.add(a);
  const o = new ti({ color: "#ebb278", transparent: true, opacity: 0.22, depthWrite: false, toneMapped: false, side: ke }), l = new te(new mo(6.51, 6.55, 128), o);
  return l.rotation.x = -Math.PI / 2, l.position.y = dn - 0.405, l.renderOrder = -3, i.add(l), { group: i, ringMaterial: o };
}
export {
  eg as createOriginalFloor,
  Kx as createOriginalTree
};
