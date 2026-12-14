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
const gifts = createGestureFilter();
const pose = (points, t) => gifts(points, points, t);
assert.equal(pose(scissors,0).dropGift,false);
assert.equal(pose(scissors,100).dropGift,false);
assert.equal(pose(scissors,145).dropGift,true);
assert.equal(pose(scissors,420).dropGift,false);
pose(null,600);
assert.equal(pose(scissors,700).dropGift,false);
pose(hand(1),750);
pose(scissors,800);
assert.equal(pose(scissors,900).dropGift,false);
for (const t of [1100,1180,1260]) assert.equal(pose(hand(1),t).dropGift,false);
for (const t of [1400,1500,1600,1700]) {
  const state = pose(scissors,t);
  assert.equal(state.dropGift,t===1600);
  if (state.victory) assert.ok(!state.fist && !state.pinched && !state.palm);
}
for (const other of [hand(.2),hand(1),hand(1,true)]) {
  const check = createGestureFilter();
  for (const t of [0,80,160,240]) assert.equal(check(other,other,t).dropGift,false);
}
console.log('Passed V-sign confirmation, one gift per pose, dropout, jitter and rearming.');

const like = hand(1, true);
like[2] = toPoint(.35, .57);
like[3] = toPoint(.34, .48);
like[4] = toPoint(.33, .38);
for (const mirrored of [false, true]) {
  const detect = createGestureFilter();
  const send = (points, time) => detect(points?.map(p => ({
    ...p, x:mirrored ? 1-p.x : p.x,
  })), points, time, 4/3);
  for (const t of [0, 60, 120, 220]) {
    const state = send(like,t);
    assert.equal(state.dropGift, t===120);
    assert.equal(state.thumbsUp, t>=120);
    assert.ok(!state.steering && !state.fist && !state.pinched && !state.palm);
  }
  send(null,350);
  for (const t of [410,480,550]) assert.equal(send(like,t).dropGift,false);
  for (const t of [610,680,750]) assert.equal(send(hand(1,true),t).dropGift,false);
  for (const t of [820,880,940]) assert.equal(send(like,t).dropGift,t===940);
}
console.log('Passed left and right thumbs-up, held pose, tracking loss, fist and repeat.');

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
assert.ok(Math.abs(sweep(.25,32).turnRadians+(.25-.003)*2*Math.PI)<1e-8);
assert.equal(sweep(.25,48).turnRadians,0);
assert.ok(Math.abs(sweep(.125,64).turnRadians-(.125-.006)*2*Math.PI)<1e-8);
steering(null,null,75);
assert.equal(sweep(-.1,90).turnRadians,0);
assert.equal(sweep(.2,500).turnRadians,0);
const nearPinch=indexOnly.map(p=>({...p}));
nearPinch[4]={...nearPinch[8]};
for(const pose of [nearPinch,scissors,hand(1,true)]){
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
