import assert from 'node:assert/strict';
import { createGestureFilter } from '../src/hand-gestures.js';
import { createTurnAxis } from '../src/hand-rotation.js';

const toPoint = (x, y) => ({ x, y, z: 0 });
function hand(thumbDistance, folded = false) {
  const points = Array.from({ length: 21 }, () => toPoint(0.5, 0.72));
  for (let i = 0; i < 4; i++) {
    const k = 5 + 4 * i, x = 0.4 + i * 0.06;
    for (let j = 0; j < 4; j++) points[k + j] = toPoint(x, 0.55 - 0.06 * j);
    if (folded) points[k + 3] = toPoint(x, 0.59);
  }
  points[4] = toPoint(points[8].x - 0.18 * thumbDistance, points[8].y);
  return points;
}
const filter = createGestureFilter();
const frame = (ratio, time, folded) => {
  const points = hand(ratio, folded);
  return filter(points, points, time);
};
assert.equal(frame(0.34, 0).pinched, false);
assert.equal(frame(0.34, 59).pinched, false);
assert.equal(frame(0.34, 60).pinched, true);
assert.equal(frame(0.59, 100).pinched, true);
assert.equal(frame(0.61, 101).pinched, true);
assert.equal(frame(0.61, 160).pinched, true);
assert.equal(frame(0.61, 161).pinched, false);
assert.equal(frame(1, 240).palm, true);
assert.equal(frame(1, 250, true).fist, false);
assert.equal(frame(1, 371, true).fist, false);
assert.equal(frame(1, 389, true).fist, true);
assert.equal(filter(null, null, 450).visible, false);
assert.equal(frame(1, 480).fist, false);
console.log('Passed pinch hysteresis, enter/release timing, palm, fist frame count, and loss/reacquisition.');

const sample = (filter, ratio, time, folded = false) => {
  const h = hand(ratio, folded);
  return filter(h, h, time);
};
const closing = createGestureFilter();
for (const t of [0, 33, 66, 99, 132]) {
  const state = sample(closing, .15, t, true);
  assert.equal(state.pinched, false, 'a folded fist must not briefly grab a photo');
  assert.equal(state.fist, t >= 120);
}
const interrupted = createGestureFilter();
sample(interrupted, .2, 0);
interrupted(null, null, 30);
assert.equal(sample(interrupted, .2, 65).pinched, false);
assert.equal(sample(interrupted, .2, 125).pinched, true);
interrupted(null, null, 135);
assert.equal(sample(interrupted, .2, 225).pinched, true);
assert.equal(interrupted(null,null,410).pinched,false);

const bentPinch=hand(.2,true);
bentPinch[8].y=bentPinch[4].y=.52;
const uncertainDepth=bentPinch.map(p=>({...p}));
uncertainDepth[4].z=.092;
const bentFilter=createGestureFilter();
for(const t of [0,30,65,140]){
  const state=bentFilter(bentPinch,uncertainDepth,t,4/3);
  assert.equal(state.pinched,t>=60);
  assert.equal(state.fist,false);
}
const separated=bentPinch.map(p=>({...p}));
separated[4].z=.20;
assert.equal(bentFilter(bentPinch,separated,180,4/3).pinched,true);
assert.equal(bentFilter(bentPinch,separated,240,4/3).pinched,false);

const move = createGestureFilter();
const landmarks = hand(.9);
const start = move(landmarks, landmarks, 0).x;
landmarks[8].x -= .002;
assert.ok(move(landmarks, landmarks, 16).x - start < .0005);
landmarks[8].x -= .20;
assert.ok(move(landmarks, landmarks, 33).x - start > .17);
console.log('Passed fist/pinch separation, interrupted confirmation, cursor jitter and fast sweep.');

const scissors = hand(1);
scissors[8].x -= .03;
scissors[12].x += .03;
for (const tip of [16,20]) scissors[tip].y = .59;
const like = hand(1, true);
like[2] = toPoint(.35, .57);
like[3] = toPoint(.34, .48);
like[4] = toPoint(.33, .38);
function translatePalm(pose = hand(1), aspect = 4 / 3) {
  const detect = createGestureFilter();
  return (time, screenX, screenY) => {
    const image = screenX == null ? null : pose.map(p => ({ ...p, x: p.x - screenX, y: p.y + screenY }));
    return detect(image, pose, time, aspect);
  };
}

const radiansPerFrameWidth = 2 * Math.PI / .71;
for (const direction of [-1, 1]) {
  const send = translatePalm();
  const frames = [0, .048, .099, .145, .19, .21, .21]
    .map((x, i) => send(i * 33, direction * x, 0));
  assert.ok(frames.every(state => state.steering && !state.dropGift && state.tiltRadians === 0));
  assert.ok(frames.slice(1, -1).every(state => Math.sign(state.turnRadians) === direction));
  const turn = frames.reduce((sum, state) => sum + state.turnRadians, 0);
  assert.ok(Math.abs(turn - direction * (.21 - .004) * radiansPerFrameWidth) < 1e-8);
  assert.equal(frames.at(-1).turnRadians, 0);
}

for (const [interval, intervals] of [[33, 18], [67, 9]]) {
  const centeredPalm = hand(.53).map(p => ({ x: .5 + (p.x - .492) * .6, y: p.y * .6, z: 0 }));
  const send = translatePalm(centeredPalm);
  const yaw = createTurnAxis(32, 52);
  let angle = 0;
  for (let i = 0; i <= intervals; i++) {
    const offset = -.38 + (.76 * i) / intervals;
    const state = send(i * interval, offset, 0);
    assert.ok(state.steering && !state.dropGift && state.tiltRadians === 0);
    yaw.add(state.turnRadians);
    angle += yaw.advance(interval / 1000);
  }
  yaw.add(send((intervals + 1) * interval, .38, 0).turnRadians);
  for (let i = 0; i < 7; i++) angle += yaw.advance(1 / 60);
  assert.ok(angle > 2 * Math.PI - Math.PI / 180, 'a full pass should be within one degree after settling for 120 ms');
  for (let i = 0; i < 23; i++) angle += yaw.advance(1 / 60);
  assert.ok(Math.abs(angle - 2 * Math.PI) < 1e-8, 'moving toward both edges should add up to exactly one full turn');
}

const quietPalm = translatePalm();
for (const [i, offset] of [0, .0035, -.0035, .002, 0].entries()) {
  assert.equal(quietPalm(i * 33, offset, 0).turnRadians, 0);
}

const slowPalm = translatePalm();
const slowMoves = [0, .007, .015, .025, .033, .041].map((x, i) => slowPalm(i * 33, x, x * .8));
assert.ok(slowMoves.every(state => state.steering && !state.dropGift));
assert.ok(slowMoves.at(-1).turnRadians > 0 && slowMoves.at(-1).tiltRadians > 0);

const giftMotion = translatePalm();
const down = [0, .065, .13, .19, .24, .29, .29, .29, .29, .29];
const firstDrop = down.map((y, i) => giftMotion(i * 33, 0, y));
assert.equal(firstDrop.filter(state => state.dropGift).length, 1);
assert.ok(firstDrop.slice(1, 6).every(state => !state.steering && !state.turnRadians && !state.tiltRadians));
for (const [time, y] of [[340, .21], [380, .13], [420, .06], [454, 0], [495, 0]]) {
  assert.equal(giftMotion(time, 0, y).dropGift, false);
}
assert.equal(down.filter((y, i) => giftMotion(530 + i * 33, 0, y).dropGift).length, 1);

const portrait = translatePalm(hand(1), 9 / 16);
assert.equal(down.filter((y, i) => portrait(i * 42, 0, y * .48).dropGift).length, 1);
const relaxedThumb = translatePalm(hand(.53));
assert.equal(down.filter((y, i) => relaxedThumb(i * 33, 0, y).dropGift).length, 1);

for (const pose of [scissors, like, hand(.2), hand(1, true)]) {
  const send = translatePalm(pose);
  assert.ok(down.every((y, i) => !send(i * 33, 0, y).dropGift));
}
for (const trajectory of [
  [[0, 0], [.004, .002], [.003, -.004], [0, 0]],
  [[0, 0], [.007, -.08], [.014, -.16], [.020, -.23]],
  [[0, 0], [.04, .06], [.08, .12], [.12, .18]],
  [[0, 0], [.13, 0], [.13, 0]],
  [[0, 0], [.04, 0], [null, 0], [.18, 0], [.22, 0]],
]) {
  const send = translatePalm();
  assert.ok(trajectory.every(([x, y], i) => {
    const state = send(i * 33, x, y);
    return !state.dropGift;
  }));
}
console.log('Passed continuous steering at different speeds, downward gift, rearming, and motion rejection.');

const spread = createGestureFilter(), opened = hand(1);
spread(opened,opened,0);
assert.equal(spread(opened,opened,65).palm,true);
assert.equal(spread(null,null,155).palm,true);
assert.equal(spread(null,null,205).palm,false);

const burstAndPhoto = createGestureFilter();
const poseAt = (points, time) => burstAndPhoto(points, points, time);
assert.equal(poseAt(bentPinch,0).spreading,false);
assert.equal(poseAt(bentPinch,70).spreading,false);
poseAt(opened,100);
poseAt(opened,170);
assert.equal(poseAt(opened,240).spreading,true);
assert.equal(poseAt(bentPinch,300).spreading,true);
const selected = poseAt(bentPinch,370);
assert.equal(selected.pinched,true);
assert.equal(selected.spreading,true);
poseAt(opened,400);
const released = poseAt(opened,470);
assert.equal(released.pinched,false);
assert.equal(released.spreading,true);
for (const time of [500,565,630]) poseAt(hand(1,true),time);
assert.equal(poseAt(hand(1,true),660).spreading,false);
console.log('Passed open palm, pinch to select during burst, release and fist to gather.');

const steering = createGestureFilter();
const indexOnly = hand(1);
for (const tip of [12,16,20]) indexOnly[tip].y = .59;
function sweep(offset, time, pose=indexOnly) {
  const image = pose.map(p=>({...p,x:p.x+offset}));
  return steering(image,pose,time);
}
assert.equal(sweep(0,0).steering,true);
assert.equal(sweep(.001,16).turnRadians,0);
assert.ok(Math.abs(sweep(.25,32).turnRadians+(.25-.004)*radiansPerFrameWidth)<1e-8);
assert.equal(sweep(.25,48).turnRadians,0);
assert.ok(Math.abs(sweep(.125,64).turnRadians-(.125-.008)*radiansPerFrameWidth)<1e-8);
steering(null,null,75);
assert.equal(sweep(-.1,90).turnRadians,0);
assert.equal(sweep(.2,500).turnRadians,0);
const nearPinch=indexOnly.map(p=>({...p}));
nearPinch[4]={...nearPinch[8]};
for(const pose of [nearPinch,hand(1,true)]){
  const f=sweep(.1,520,pose);
  assert.equal(f.steering,false);
  assert.equal(f.turnRadians,0);
}
assert.equal(sweep(.3,560).turnRadians,0);
const stable=hand(1), trackPalm=createGestureFilter();
trackPalm(stable,stable,0);
const fingertipOnly=stable.map(p=>({...p}));
fingertipOnly[8].x+=.15;
assert.equal(trackPalm(fingertipOnly,stable,17).turnRadians,0);
const raised=stable.map(p=>({...p,y:p.y-.12}));
assert.ok(Math.abs(trackPalm(raised,stable,34).tiltRadians+(.12-.003)*Math.PI)<1e-8);
console.log('Passed whole-hand horizontal and vertical movement, fingertip isolation and pose changes.');

const steadyTurn=createTurnAxis();
steadyTurn.add(1);
const steps=Array.from({length:60},()=>steadyTurn.advance(1/60));
assert.ok(steps[0]>.1 && steps[0]<steps[1], 'the first frame should respond while easing into the turn');
assert.ok(steps.every(step=>step>=0), 'a turn must not overshoot a fixed target');
assert.ok(Math.abs(steps.reduce((sum,step)=>sum+step,0)-1)<1e-8);
assert.ok(steps.slice(0,9).reduce((sum,step)=>sum+step,0)>.96, 'most of the turn should settle within 150 ms');
assert.ok(steps[8]<steps[6], 'turn speed must taper after the hand stops');
const slowRender=createTurnAxis(), fastRender=createTurnAxis();
slowRender.add(-.7);
fastRender.add(-.7);
const lowRate=slowRender.advance(.08);
const highRate=Array.from({length:8},()=>fastRender.advance(.01)).reduce((sum,step)=>sum+step,0);
assert.ok(Math.abs(lowRate-highRate)<1e-12, 'uneven render timing must move through the same angle');
fastRender.stop();
assert.equal(fastRender.advance(.02),0, 'starting a photo grab must freeze the turn');
console.log('Passed smooth start and stop, frame-rate independence and immediate pinch freeze.');
