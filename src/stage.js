import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {makeTree,treeScale,treeOffset} from './tree.js';
import {createBackdrop,WinterPass,createSnowfall} from './landscape.js';
import {createAlbum} from './album.js';
import {createTurnAxis} from './hand-rotation.js';
import {defaultWeather, weatherPresets} from './weather.js';
import {createFireworks} from './fireworks.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';

export function createStage(canvas,music,onHeading,onGift){
  const lite=new URLSearchParams(location.search).has('lite');
  const renderer=new T.WebGLRenderer({canvas,antialias:!lite,alpha:false,powerPreference:lite?'low-power':'high-performance'});
  renderer.autoClear=false;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,1,.12,460);
  const controls=new OrbitControls(camera,canvas);
  controls.enablePan=false;controls.enableDamping=true;controls.dampingFactor=.085;controls.rotateSpeed=1;
  controls.minDistance=8*treeScale;controls.maxDistance=45*treeScale;controls.minPolarAngle=.55;controls.maxPolarAngle=Math.PI*.55;
  controls.target.set(0,.74*treeScale+treeOffset,0);camera.position.set(0,3.45*treeScale+treeOffset,29.5*treeScale);controls.update();
  controls.saveState();
  const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment(),env=pmrem.fromScene(room,.032);
  scene.environment=env.texture;scene.environmentIntensity=.39;room.dispose();pmrem.dispose();
  scene.add(new T.HemisphereLight(0xb0e2f4,0x323b36,1.23));
  const moon=new T.DirectionalLight(0xa0dfff,1.92);moon.position.set(-8,6,-6);scene.add(moon);
  const warm=new T.DirectionalLight(0xffe1a6,1.9);warm.position.set(6,5,9);scene.add(warm);
  const fill=new T.DirectionalLight(0x69cba3,.77);fill.position.set(-6,3,7);scene.add(fill);
  const backdrop=createBackdrop(lite),flakes=createSnowfall(lite),tree=makeTree(scene,lite),album=createAlbum(scene,renderer,camera);
  const fireworks=createFireworks(backdrop.scene,lite);
  flakes.scale.setScalar(treeScale);flakes.position.y=treeOffset;scene.add(flakes);
  let weather=weatherPresets[defaultWeather];
  const snowAmount=flakes.material.uniforms.snowAmount;
  function animateWeather(dt){
    for(const [name,target] of Object.entries(weather.sky)){
      const uniform=backdrop.uniforms[name];
      uniform.value=T.MathUtils.damp(uniform.value,target,5,dt);
    }
    snowAmount.value=T.MathUtils.damp(snowAmount.value,weather.snow,5,dt);
    flakes.visible=snowAmount.value>.008;
  }
  scene.fog=new T.Fog('#142b3b',37*treeScale,72*treeScale);
  const composer=new EffectComposer(renderer);composer.addPass(new WinterPass(backdrop,scene,camera));
  const bloom=new UnrealBloomPass(new T.Vector2(600,400),.31,.49,.59);composer.addPass(bloom);
  const vignette=new ShaderPass({uniforms:{tDiffuse:{value:null}},vertexShader:`varying vec2 uvv;void main(){uvv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D tDiffuse;varying vec2 uvv;void main(){vec4 c=texture2D(tDiffuse,uvv);float v=smoothstep(.2,.76,length(uvv-.5));gl_FragColor=vec4(c.rgb*(1.-.32*v),1.);}`});
  composer.addPass(vignette);composer.addPass(new OutputPass());
  let dpr=Math.min(devicePixelRatio,lite?1:1.45);
  let previousWidth=0,previousHeight=0,previousDpr=0;
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight,mobile=w<=700;
    if(!w||!h)return;
    const layoutChanged=w!==previousWidth||h!==previousHeight;
    if(!layoutChanged&&dpr===previousDpr)return;
    if(layoutChanged){
      backdrop.resize(w,h);camera.aspect=w/h;camera.fov=40;
      controls.position0.z=(mobile?Math.min(44,Math.max(40,19.7/camera.aspect)):29.5)*treeScale;
      if(!previousWidth){camera.position.z=controls.position0.z;controls.update();}
      const shift=mobile?0:w*.083;
      camera.setViewOffset(w,h,-shift,mobile?h*.095:-h*.005,w,h);camera.updateProjectionMatrix();
    }
    fireworks.resize(w,h,dpr);
    renderer.setDrawingBufferSize(w,h,dpr);
    composer.setSize(Math.floor(w*dpr),Math.floor(h*dpr));
    if(lite)bloom.setSize(w*dpr*.55,h*dpr*.55);
    previousWidth=w;previousHeight=h;previousDpr=dpr;
  }
  const ro=new ResizeObserver(resize);ro.observe(canvas);resize();
  let pressed=false,handSpread=false,floating=false,handVisible=false,albumAngle=0,elapsed=0,before=0,lastHeading=-10,slow=0,frames=0,frameId;
  const handOrbit=new T.Spherical(),cameraOffset=new T.Vector3();
  const yaw=createTurnAxis(32,52), pitch=createTurnAxis();
  function stopHandTurn(){yaw.stop();pitch.stop();}
  const active=new Set(),events=new AbortController(),opt={signal:events.signal};
  function aim(e){const rect=canvas.getBoundingClientRect();return album.aim((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2,e.pointerType==='touch'?'touch':'mouse');}
  canvas.addEventListener('pointerdown',e=>{
    if(e.button===2 && e.pointerType==='mouse' && !active.size) onGift?.();
    if(e.button!==0)return;
    active.add(e.pointerId);
    if(active.size>1){pressed=false;album.release();return;}
    const hit=aim(e);
    if(e.pointerType==='touch')album.tap();
    else if(hit)album.grab();
    pressed=e.pointerType!=='touch'||!hit;
  },opt);
  const release=e=>{if(!active.delete(e.pointerId))return;pressed=false;album.release();if(e.pointerType==='touch')album.clearAim();};
  window.addEventListener('pointerup',release,opt);window.addEventListener('pointercancel',release,opt);
  canvas.addEventListener('lostpointercapture',release,opt);
  canvas.addEventListener('pointermove',e=>{
    if(!active.size&&e.pointerType!=='touch')canvas.style.cursor=aim(e)?'zoom-in':'grab';
  },opt);
  canvas.addEventListener('pointerleave',()=>album.clearAim(),opt);
  function resetInput(){active.clear();pressed=false;handSpread=false;handVisible=false;stopHandTurn();album.release();album.releaseHand();album.clearAim();}
  window.addEventListener('blur',resetInput,opt);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)resetInput();},opt);
  let entrance=null;
  function beginEntrance(done){
    if(entrance)return;
    entrance={start:performance.now(),position:camera.position.clone(),target:controls.target.clone(),done};
    controls.enabled=false;
  }
  function finishEntrance(){
    if(!entrance)return;
    camera.position.copy(entrance.position);
    controls.target.copy(entrance.target);
    controls.enabled=true;
    controls.update();
    entrance=null;
  }
  function animateEntrance(ms){
    if(!entrance)return 0;
    // Let the letter lift out of its envelope before revealing the first camera angle.
    const sinceLetter=ms-entrance.start-2350;
    const gatherMs=7200;
    const progress=T.MathUtils.clamp(sinceLetter/gatherMs,0,1);
    if(progress===1){
      const {done}=entrance;
      finishEntrance();
      done();
      return 0;
    }
    const travel=T.MathUtils.smootherstep(progress,0,.83);
    const remaining=1-travel,angle=remaining*1.04;
    const radius=T.MathUtils.lerp(8.4,entrance.position.z,travel);
    controls.target.y=T.MathUtils.lerp(15.1,entrance.target.y,travel);
    camera.position.set(Math.sin(angle)*radius,T.MathUtils.lerp(23.6,entrance.position.y,travel),Math.cos(angle)*radius);
    return 1-progress;
  }
  const frameInterval=1000/60;
  let nextFrame=0;
  function animate(ms){
    frameId=requestAnimationFrame(animate);
    if(document.hidden){before=nextFrame=0;return;}
    // Carry fractional refresh intervals forward on 90/144 Hz displays.
    if(ms+.5<nextFrame)return;
    if(!nextFrame || ms-nextFrame>=frameInterval)nextFrame=ms;
    nextFrame+=frameInterval;
    const dt=before?Math.min(.14,Math.max(0,(ms-before)/1000)):1/60;before=ms;elapsed+=dt;
    const forming=animateEntrance(ms);
    animateWeather(dt);
    fireworks.update(dt);
    const handYaw=yaw.advance(dt), handPitch=pitch.advance(dt);
    tree.steer(handVisible,handYaw);
    albumAngle+=handVisible?handYaw:dt*.12;
    if(Math.abs(handPitch)>1e-6){
      handOrbit.setFromVector3(cameraOffset.subVectors(camera.position,controls.target));
      const phi=handOrbit.phi-handPitch;
      handOrbit.phi=T.MathUtils.clamp(phi,controls.minPolarAngle,controls.maxPolarAngle);
      if(handOrbit.phi!==phi)pitch.stop();
      camera.position.copy(cameraOffset.setFromSpherical(handOrbit)).add(controls.target);
    }
    controls.update();backdrop.uniforms.time.value=elapsed;flakes.material.uniforms.time.value=elapsed;flakes.material.uniforms.pixels.value=dpr*treeScale;tree.update(elapsed,dt,music.sample(),pressed||handSpread,floating,dpr,camera.aspect,forming);album.update(elapsed,dt,albumAngle);
    const heading=(360-controls.getAzimuthalAngle()*180/Math.PI)%360;
    if(Math.abs(heading-lastHeading)>.02){onHeading(heading);lastHeading=heading;}
    composer.render();
    if(++frames>45&&dt>.036)slow++;else slow=Math.max(0,slow-.25);
    if(slow>28&&dpr>.8){dpr=Math.max(.78,dpr*.83);slow=0;resize();}
  }
  frameId=requestAnimationFrame(animate);
  function resetView(){
    resetInput();
    controls.enableDamping=false;
    controls.update();
    controls.reset();
    controls.enableDamping=true;
    tree.resetRotation();
    albumAngle=0;
  }
  return {album,beginEntrance,finishEntrance,resetView,config:tree.config,setMode:m=>{floating=m==='float';},
    launchFirework:fireworks.launch,setWeather(id){weather=weatherPresets[id]??weatherPresets[defaultWeather];},hand(f){
    if(f.visible && f.steering && !entrance){
      yaw.add(f.turnRadians);
      pitch.add(f.tiltRadians);
    }else stopHandTurn();
    handSpread=f.visible&&f.spreading;
    if(!f.visible){album.releaseHand();handVisible=false;return false;}
    handVisible=true;
    if(f.pinched)return album.grabNearest(f.x*2-1,1-f.y*2);
    album.releaseHand();
    return false;
  },dispose(){cancelAnimationFrame(frameId);ro.disconnect();events.abort();controls.dispose();album.dispose();fireworks.dispose();backdrop.dispose();env.dispose();
    scene.traverse(o=>{o.geometry?.dispose();if(o.material)for(const m of [].concat(o.material))m.dispose();});bloom.dispose();vignette.dispose();composer.passes.at(-1).dispose();composer.dispose();renderer.dispose();}};
}
