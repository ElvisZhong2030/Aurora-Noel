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

  let spread=0, floating=0, amplitude=0;
  let handSteering=false;
  return {
    resetRotation(){tree.root.rotation.y=0;},
    steer(handVisible,radians=0) {
      handSteering=Boolean(handVisible);
      if(handSteering)tree.root.rotation.y+=radians;
    },
    config(c) { tree.update(settings(c)); },
    update(time,dt,beat,hold,floatMode,pixels,aspect,forming=0) {
      spread=MathUtils.damp(spread,Number(hold),hold?7.6:5.9,dt);
      if (hold && spread>.999) spread=1;
      if (!hold && spread<.0007) spread=0;
      floating=MathUtils.damp(floating,Number(floatMode),2.8,dt);
      amplitude=MathUtils.damp(amplitude,beat,6,dt);
      const particleWidth=MathUtils.clamp(aspect*.81,.43,1);
      const burstWidth=particleWidth*(1+.07*(forming>0?0:spread));
      tree.frame({time,dt,spread:Math.max(spread,forming),forming,burstWidth,particleWidth,
        floating,audio:amplitude,pixels:pixels*treeScale,spin:true,autoTurn:!handSteering});
      floor.ringMaterial.opacity=.18+.045*Math.sin(time*.8);
    }
  };
}
