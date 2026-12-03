import {Group, MathUtils} from 'three';
import {createOriginalFloor, createOriginalTree} from './original-tree.js';

export const defaults = {
  count: 6000, gold: '#ffd98a', accent: '#ff5964', gifts: 220, balls: 220
};

// Map the reference scene's 13.1-unit crown and floor at -5.92 to this
// project's 15-unit crown and snow surface. All original local coordinates stay intact.
export const treeScale = 15 / 13.1;
export const treeOffset = 5.92 * treeScale;
function settings(c) {
  return {particles:c.count, primary:c.gold, accent:c.accent, boxes:c.gifts,
    bells:c.balls, box1:'#a02a41', box2:'#2d7561', bellColor:'#f2c14e'};
}

export function makeTree(scene, lite) {
  const tree = createOriginalTree(lite, settings(defaults));
  const floor = createOriginalFloor();
  const anchor = new Group();
  anchor.scale.setScalar(treeScale);
  anchor.position.y = treeOffset;
  anchor.add(tree.root, floor.group);
  scene.add(anchor);

  // The reference dissolves the needles first and sends baubles and parcels
  // out with the particles. Complete the requested all-particle end state
  // by fading the remaining solids at the end of that original trajectory.
  const solid = tree.root.children[0];
  const tail = {value:0};
  const materials = new Set();
  solid.traverse(object => { if (object.material) materials.add(object.material); });
  for (const material of materials) {
    const compile = material.onBeforeCompile.bind(material);
    const key = material.customProgramCacheKey();
    material.customProgramCacheKey = () => key + '-burst-tail';
    material.onBeforeCompile = (shader,renderer) => {
      compile(shader,renderer);
      shader.uniforms.burstTail = tail;
      shader.fragmentShader = 'uniform float burstTail;\n' + shader.fragmentShader.replace(
        /void\s+main\s*\(\s*\)\s*\{/,
        'void main(){ if(burstTail>0. && fract(dot(floor(gl_FragCoord.xy),vec2(.754877666,.569840296)))<burstTail) discard;'
      );
    };
  }
  let spread=0, floating=0, amplitude=0;
  return {
    config(c) { tree.update(settings(c)); },
    update(time,dt,beat,hold,floatMode,pixels,aspect) {
      spread=MathUtils.damp(spread,Number(hold),hold?7.6:5.9,dt);
      if (Math.abs(Number(hold)-spread)<.0007) spread=Number(hold);
      floating=MathUtils.damp(floating,Number(floatMode),2.8,dt);
      amplitude=MathUtils.damp(amplitude,beat,6,dt);
      tree.frame({time,dt,spread,burstWidth:MathUtils.clamp(aspect*.81,.43,1),
        floating,audio:amplitude,pixels:pixels*treeScale,spin:true});
      tail.value=MathUtils.smoothstep(spread,.76,.975);
      if(tail.value===1) solid.visible=false;
      floor.group.visible=tail.value<1;
      floor.ringMaterial.opacity=(.18+.045*Math.sin(time*.8))*(1-tail.value);
    }
  };
}
