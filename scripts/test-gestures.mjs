import assert from 'node:assert/strict';
import { createGestureFilter } from '../src/hand-gestures.js';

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
