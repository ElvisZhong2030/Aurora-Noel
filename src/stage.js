import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {makeTree} from './tree.js';
import {createLandscape} from './landscape.js';
import {createAlbum} from './album.js';

export function createStage(canvas,music,onHeading){
  const lite=new URLSearchParams(location.search).has('lite');
  const renderer=new T.WebGLRenderer({canvas,antialias:!lite,alpha:false,powerPreference:lite?'low-power':'high-performance'});
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,1,.12,460);
  const controls=new OrbitControls(camera,canvas);
  controls.enablePan=false;controls.enableDamping=true;controls.dampingFactor=.065;controls.rotateSpeed=.55;
  controls.minDistance=22;controls.maxDistance=58;controls.minPolarAngle=1.11;controls.maxPolarAngle=1.61;
  controls.target.set(0,8,0);camera.position.set(0,9.9,36.5);controls.update();
  const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment(),env=pmrem.fromScene(room,.045);
  scene.environment=env.texture;scene.environmentIntensity=.7;room.dispose();pmrem.dispose();
  scene.add(new T.HemisphereLight(0xc2deed,0x314845,1.45));
  const moon=new T.DirectionalLight(0xc4e3ff,1.75);moon.position.set(-10,18,6);scene.add(moon);
  const warm=new T.DirectionalLight(0xf3c383,1.15);warm.position.set(8,10,14);scene.add(warm);
  const land=createLandscape(scene,{lite}),tree=makeTree(scene),album=createAlbum(scene,renderer,camera);
  const composer=new EffectComposer(renderer);composer.addPass(new RenderPass(scene,camera));
  const bloom=new UnrealBloomPass(new T.Vector2(600,400),.34,.36,.9);composer.addPass(bloom);
  const vignette=new ShaderPass({uniforms:{tDiffuse:{value:null}},vertexShader:`varying vec2 uvv;void main(){uvv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D tDiffuse;varying vec2 uvv;void main(){vec4 c=texture2D(tDiffuse,uvv);float v=smoothstep(.2,.76,length(uvv-.5));gl_FragColor=vec4(c.rgb*(1.-.32*v),1.);}`});
  composer.addPass(vignette);composer.addPass(new OutputPass());
  let dpr=Math.min(devicePixelRatio,lite?1:1.55),pixelHeight=0;
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight,mobile=w<=700;
    camera.aspect=w/h;camera.fov=mobile?49:38;
    const shift=mobile?0:Math.min(w*.105,150);
    camera.setViewOffset(w,h,-shift,mobile?-h*.015:0,w,h);camera.updateProjectionMatrix();
    renderer.setPixelRatio(dpr);renderer.setSize(w,h,false);composer.setPixelRatio(dpr);composer.setSize(w,h);
    if(lite)bloom.setSize(w*dpr*.55,h*dpr*.55);
    pixelHeight=h*dpr;
  }
  const ro=new ResizeObserver(resize);ro.observe(canvas);resize();
  let pressed=false,handOpen=false,floating=false,handHeld=false,handVisible=false,elapsed=0,before=0,lastHeading=-10,slow=0,frames=0,frameId;
  const active=new Set(),events=new AbortController(),opt={signal:events.signal};
  let pendingHold=null;
  function cancelHold(){
    if(pendingHold)clearTimeout(pendingHold.timer);
    pendingHold=null;pressed=false;
  }
  function aim(e){const rect=canvas.getBoundingClientRect();return album.aim((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2,e.pointerType==='touch'?'touch':'mouse');}
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    cancelHold();active.add(e.pointerId);
    if(active.size>1){album.release();return;}
    if(aim(e)){album.grab();return;}
    pendingHold={id:e.pointerId,x:e.clientX,y:e.clientY,timer:setTimeout(()=>{
      pendingHold=null;pressed=true;
    },220)};
  },opt);
  const release=e=>{if(!active.delete(e.pointerId))return;cancelHold();album.release();if(e.pointerType==='touch')album.clearAim();};
  window.addEventListener('pointerup',release,opt);window.addEventListener('pointercancel',release,opt);
  canvas.addEventListener('lostpointercapture',release,opt);
  canvas.addEventListener('pointermove',e=>{
    if(pendingHold?.id===e.pointerId&&Math.hypot(e.clientX-pendingHold.x,e.clientY-pendingHold.y)>7)cancelHold();
    if(!active.size&&e.pointerType!=='touch')canvas.style.cursor=aim(e)?'zoom-in':'grab';
  },opt);
  canvas.addEventListener('pointerleave',()=>album.clearAim(),opt);
  function resetInput(){active.clear();cancelHold();album.release();album.clearAim();}
  window.addEventListener('blur',resetInput,opt);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)resetInput();},opt);
  function animate(ms){
    frameId=requestAnimationFrame(animate);
    if(document.hidden){before=0;return;}
    const dt=before?Math.min(.09,(ms-before)/1000):.016;before=ms;elapsed+=dt;
    controls.update();land.update(elapsed,dt,camera);tree.update(elapsed,dt,music.sample(),pressed||handOpen,floating,pixelHeight);album.update(elapsed,dt);
    const heading=Math.round(controls.getAzimuthalAngle()*180/Math.PI);if(heading!==lastHeading){onHeading(heading);lastHeading=heading;}
    composer.render();
    if(++frames>45&&dt>.036)slow++;else slow=Math.max(0,slow-.25);
    if(slow>28&&dpr>.8){dpr=Math.max(.78,dpr*.83);slow=0;resize();}
  }
  frameId=requestAnimationFrame(animate);
  return {album,config:tree.config,setMode:m=>{floating=m==='float';},hand(f){
    handOpen=f.visible&&f.palm;
    if(!f.visible){if(handHeld)album.release();handHeld=false;if(handVisible)album.clearAim();handVisible=false;return;}
    handVisible=true;
    album.aim(f.x*2-1,1-f.y*2,'hand');
    if(f.pinched&&!handHeld)album.grab();
    if(!f.pinched&&handHeld)album.release();
    handHeld=f.pinched;
  },dispose(){cancelHold();cancelAnimationFrame(frameId);ro.disconnect();events.abort();controls.dispose();album.dispose();land.dispose();env.dispose();
    scene.traverse(o=>{o.geometry?.dispose();if(o.material)for(const m of [].concat(o.material))m.dispose();});bloom.dispose();vignette.dispose();composer.passes.at(-1).dispose();composer.dispose();renderer.dispose();}};
}
