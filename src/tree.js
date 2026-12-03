import * as T from 'three';

const TAU = Math.PI * 2;
function seeded(seed) {
  return () => { seed = (Math.imul(1664525, seed) + 1013904223) >>> 0; return seed / 4294967296; };
}
const radius = h => 6 * (1 - h) * (.83 + .17 * Math.cos(h * 15 * Math.PI * 2));
const yFor = h => 1 + 15 * h;
const base = { count:6000, gold:'#e9bc72', accent:'#ba383e', gifts:220, balls:220 };

function foliage(rand) {
  const vertices=[],colors=[];
  function triangle(a,b,c,color) {
    vertices.push(...a,...b,...c);
    for(let i=0;i<3;i++) colors.push(color.r,color.g,color.b);
  }
  const palettes=['#123126','#1d4d36','#295a3b','#1d422b','#335e40','#12392f'].map(c=>new T.Color(c));
  for(let row=0;row<44;row++) {
    const h=row/45, reach=5.68*(1-h), count=Math.round(15+23*(1-h));
    for(let j=0;j<count;j++) {
      const angle=(j+rand()*.42)*TAU/count+row*1.41, len=reach*(.84+rand()*.18);
      for(let k=0;k<11;k++) {
        const f=(k+.5)/11, spread=(1-f)*(.26+.075*len)+.065;
        for(const side of [-1,1]) {
          const r=len*f, off=side*spread, y=yFor(h)+(.75-f*.9)*(1-h)+.14*rand();
          const p=(along,across,up)=>[(r+along)*Math.cos(angle)-across*Math.sin(angle),y+up,(r+along)*Math.sin(angle)+across*Math.cos(angle)];
          triangle(p(-.15,0,.03),p(.05,off*.18,.01),p(.24+len*.085,off,-.16+rand()*.13),palettes[Math.floor(rand()*palettes.length)]);
          triangle(p(-.17,0,0),p(.16,off*.25,-.08),p(.24+len*.07,off*.74,.08),palettes[Math.floor(rand()*palettes.length)]);
        }
      }
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  return new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
}
function topper() {
  const vertices=[], colors=[];
  const palette=['#ffe5a3','#aa6d21','#e6af52','#fff0bb','#cf8a34'];
  for(const side of [-1,1]) for(let i=0;i<10;i++){
    const v=k=>{const a=Math.PI/2+k*TAU/10,r=k%2?.35:.83;return [Math.cos(a)*r,Math.sin(a)*r,0];};
    vertices.push(0,0,side*.27,...v(i),...v(i+1));
    const c=new T.Color(palette[(i+(i%2)*2)%5]).multiplyScalar(1.4);
    for(let j=0;j<3;j++)colors.push(c.r,c.g,c.b);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  return new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
}
function particleCloud(rand) {
  const n=10000,coords=new Float32Array(n*3),data=new Float32Array(n*4);
  const drift=new Float32Array(n*3);
  for(let i=0;i<n;i++){
    const h=1-Math.sqrt(rand()),a=rand()*TAU,r=radius(h)*(.74+.26*Math.sqrt(rand()));
    coords.set([r*Math.cos(a),yFor(h),r*Math.sin(a)],i*3);
    const type=(i*37)%100;
    data.set([rand()*TAU, .53+rand()*1.18, type<62?0:type<80?1:type<92?2:3,rand()],i*4);
    const b=rand()*TAU,rf=3+10*rand();drift.set([Math.cos(b)*rf,2+rand()*14,Math.sin(b)*rf],i*3);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(coords,3));g.setAttribute('params',new T.BufferAttribute(data,4));g.setAttribute('wander',new T.BufferAttribute(drift,3));
  const u={clock:{value:0},burst:{value:0},floatMix:{value:0},beat:{value:0},pixelScale:{value:1},gold:{value:new T.Color(base.gold)},accent:{value:new T.Color(base.accent)}};
  const material=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`attribute vec4 params;attribute vec3 wander;uniform float clock,burst,floatMix,beat,pixelScale;uniform vec3 gold,accent;varying vec3 vColor;varying float vGlimmer;
    void main(){vec3 p=mix(position,wander+vec3(.7*sin(clock*.21+params.x),.6*sin(clock*.27+params.x),.6*cos(clock*.2+params.x)),floatMix);
    // Follow a curved outward path into a volume that has no conical silhouette.
    float flight=smoothstep(0.,1.,clamp(burst*(1.16-.16*params.w),0.,1.));
    float azimuth=atan(position.z,position.x)+.64*sin(params.x);
    float latitude=clamp((wander.y-9.)/7.,-1.,1.);
    float reach=(2.+12.*sqrt(params.w))*sqrt(max(.04,1.-latitude*latitude));
    float swirl=.24*sin(clock*.24+params.x)+.48*(1.-flight);
    vec3 scattered=vec3(cos(azimuth+swirl)*reach,
        1.3+.89*wander.y+.65*sin(clock*.55+params.x),
        sin(azimuth+swirl)*reach*.73);
    p=mix(p,scattered,flight);
    p.y+=sin(flight*3.141593)*(.6+params.w);
    p=(p-vec3(0.,7.,0.))*(1.+beat*.014)+vec3(0.,7.,0.);vec4 mv=modelViewMatrix*vec4(p,1.);
    vGlimmer=(.66+.34*sin(clock*(.85+params.w*2.)+params.x))*(1.+beat*.55);
    vColor=params.z<.5?gold:params.z<1.5?accent:params.z<2.5?vec3(.94,.85,.65):vec3(.32,.68,.95);
    vColor*=1.+flight*.48;
    gl_Position=projectionMatrix*mv;gl_PointSize=clamp(pixelScale*(params.y+flight*(.42+1.4*params.w*params.w))*(.8+.25*vGlimmer)*(1.+beat*.12)/-mv.z,1.4,26.);}`,
    fragmentShader:`varying vec3 vColor;varying float vGlimmer;void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;if(r>1.)discard;float core=exp(-14.*r*r),glow=exp(-4.7*r*r);float gleam=exp(-65.*min(abs(p.x),abs(p.y))-7.*r);gl_FragColor=vec4((vColor*(1.15+1.65*core)+.45*gleam)*vGlimmer,glow+.12*gleam);}`});
  return new T.Points(g,material);
}
function decorations(rand, kind) {
  const isBox=kind==='gift',group=new T.Group(),dummy=new T.Object3D();
  const mat=isBox?new T.MeshStandardMaterial({metalness:.75,roughness:.28}):new T.MeshPhysicalMaterial({metalness:.36,roughness:.13,clearcoat:1,clearcoatRoughness:.06,iridescence:.15});
  const body=new T.InstancedMesh(isBox?new T.BoxGeometry(1,1,1):new T.SphereGeometry(1,14,10),mat,600);
  const trim=new T.MeshStandardMaterial({color:0xe9c987,metalness:.82,roughness:.21});
  const band=new T.InstancedMesh(isBox?new T.BoxGeometry(1,1,1):new T.CylinderGeometry(.29,.35,.3,8),trim,600);
  const cross=isBox?new T.InstancedMesh(new T.BoxGeometry(1,1,1),trim,600):null;
  group.add(body,band);if(cross)group.add(cross);
  const palette=(isBox?['#ab2637','#186944','#923243','#26715c','#cbba91']:['#b32138','#cf9c46','#b1c7c4','#a47e3f','#376a54']).map(c=>new T.Color(c));
  for(let i=0;i<600;i++){
    const h=1-Math.sqrt(.04+.96*rand()),a=(i*.61803398875+rand()*.016)*TAU,r=radius(h)*1.015;
    const cell=i*373%600, row=Math.floor(cell/60), slot=cell%60;
    const size=isBox?(.33+rand()*.18)*(row>7?1.42:1):(.75+.8*rand())*.205*(1-.36*h);
    dummy.position.set(r*Math.cos(a),yFor(h),r*Math.sin(a));dummy.rotation.set(.12*Math.sin(a),a+.5,.12*Math.cos(a));dummy.scale.setScalar(size);dummy.updateMatrix();
    if(isBox){
      const theta=TAU*(slot+.47*(row%2))/60, radial=3.45+row*.49+Math.max(0,row-7)*.18+.17*Math.cos(theta*5);
      dummy.position.set(radial*Math.cos(theta),size*.5-.075,radial*Math.sin(theta));
      dummy.rotation.set(0,theta+.18*rand(),0);dummy.updateMatrix();
    }
    body.setMatrixAt(i,dummy.matrix);body.setColorAt(i,palette[i%palette.length]);
    if(isBox){dummy.scale.set(size*.16,size*1.025,size*1.025);dummy.updateMatrix();band.setMatrixAt(i,dummy.matrix);dummy.scale.set(size*1.03,size*1.03,size*.15);dummy.updateMatrix();cross.setMatrixAt(i,dummy.matrix);}
    else{dummy.position.y+=size;dummy.updateMatrix();band.setMatrixAt(i,dummy.matrix);}
  }
  return group;
}
function garland(){
  const line=[],colors=[],c=new T.Color('#b29650');
  const world=t=>{const h=.026+.94*t,a=t*TAU*6.4+.8,r=5.82*(1-h)+.045;return [r*Math.cos(a),yFor(h)-.11*Math.sin(a*2),r*Math.sin(a)];};
  for(let i=0;i<1400;i++){line.push(...world(i/1400),...world((i+1)/1400));colors.push(c.r,c.g,c.b,c.r,c.g,c.b);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(line,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  const wire=new T.LineSegments(g,new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.61}));
  const pts=[];for(let i=0;i<900;i++)pts.push(...world(i/900));
  const bulbs=new T.BufferGeometry();bulbs.setAttribute('position',new T.Float32BufferAttribute(pts,3));
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{pixelScale:{value:1}},vertexShader:`uniform float pixelScale;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(pixelScale/-p.z,1.5,12.);}`,fragmentShader:`void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;gl_FragColor=vec4(vec3(2.8,1.65,.47),exp(-4.*r*r));}`});
  return [wire,new T.Points(bulbs,m)];
}
export function makeTree(scene){
  const rand=seeded(1225), branches=foliage(rand), particles=particleCloud(rand),star=topper();
  const tree=new T.Group(),solid=new T.Group(),trunk=new T.Mesh(new T.CylinderGeometry(.30,.53,1.85,14),new T.MeshStandardMaterial({color:'#49372c',roughness:.92}));
  trunk.position.y=.91;star.position.y=16.55;
  const gifts=decorations(rand,'gift'),balls=decorations(rand,'ball'),[wire,lights]=garland();
  solid.add(branches,gifts,balls,trunk,wire,lights);tree.add(solid,particles,star);scene.add(tree);
  const beacon=new T.PointLight(0xffce75,10,16,2);beacon.position.copy(star.position);scene.add(beacon);
  const rings=new T.Group();
  for(const [r,w,op] of [[6.6,.018,.7],[6.79,.011,.48],[7.18,.013,.26]]){
    const mesh=new T.Mesh(new T.RingGeometry(r,r+w,160),new T.MeshBasicMaterial({color:0xc6a668,transparent:true,opacity:op,depthWrite:false,side:T.DoubleSide}));
    mesh.rotation.x=-Math.PI/2;mesh.position.y=.075;rings.add(mesh);
  }
  scene.add(rings);
  const u=particles.material.uniforms;
  // Dither the opaque meshes as well as the transparent string lights.
  // Keeping their depth rules avoids sorting artifacts among the needles.
  const dissolve={value:0}, surfaces=new Set([star.material]);
  solid.traverse(object=>{if(object.material)surfaces.add(object.material);});
  for(const material of surfaces){
    material.onBeforeCompile=shader=>{
      shader.uniforms.disintegration=dissolve;
      shader.fragmentShader='uniform float disintegration;\n'+shader.fragmentShader.replace(
        /void\s+main\s*\(\s*\)\s*\{/,
        'void main(){if(disintegration>0. && fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))) < disintegration) discard;'
      );
    };
  }
  function config(v){particles.geometry.setDrawRange(0,v.count);u.gold.value.set(v.gold);u.accent.value.set(v.accent);for(const mesh of gifts.children)mesh.count=v.gifts;for(const mesh of balls.children)mesh.count=v.balls;}
  config(base);
  return {config,update(t,dt,beat,burst,floatMode,height){
    const smooth=1-Math.exp(-dt*4);
    u.clock.value=t;u.beat.value=beat;
    const goal=Number(burst);
    u.burst.value=T.MathUtils.damp(u.burst.value,goal,burst?6.5:4.7,dt);
    if(Math.abs(u.burst.value-goal)<.001)u.burst.value=goal;
    u.floatMix.value+=(Number(floatMode)-u.floatMix.value)*smooth;
    u.pixelScale.value=height*(.135+.043*u.burst.value);lights.material.uniforms.pixelScale.value=height*.155;
    const form=1-u.floatMix.value;
    dissolve.value=T.MathUtils.smoothstep(u.burst.value,.015,.68);
    solid.scale.setScalar(Math.max(.001,form));solid.visible=form>.015&&dissolve.value<1;
    star.visible=solid.visible;star.rotation.y=t*.39;star.scale.setScalar((1+beat*.1)*Math.max(.001,form));
    star.material.color.setScalar(2.2+beat*.65);beacon.intensity=(10+beat*32)*form*(1-dissolve.value);
    rings.visible=dissolve.value<1;
    rings.children.forEach((m,i)=>m.material.opacity=(1-dissolve.value)*(.37+.13*Math.sin(t*1.25-i*.35))/(1+i*.55));
  }};
}
export {base as defaults};
