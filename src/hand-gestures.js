// All distances used for pose classification are measured in the same 3D space.
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

function hold(enterMs, exitMs, minEnterFrames = 1) {
  let active = false;
  let from = 0;
  let frames = 0;
  return {
    get active() { return active; },
    update(candidate, now) {
      if (candidate === active) {
        frames = 0;
        return active;
      }
      if (!frames) from = now;
      frames++;
      if (now - from >= (candidate ? enterMs : exitMs) &&
          frames >= (candidate ? minEnterFrames : 1)) {
        active = candidate;
        frames = 0;
      }
      return active;
    },
  };
}

function extendedFinger(hand, base) {
  const [mcp, pip, , tip] = hand.slice(base, base + 4);
  const a = distance(mcp, pip), b = distance(pip, tip), c = distance(mcp, tip);
  const cosine = (a * a + b * b - c * c) / Math.max(1e-9, 2 * a * b);
  return cosine < -0.5 && distance(tip, hand[0]) > distance(pip, hand[0]) * 1.1;
}

export function createGestureFilter() {
  let pinch, open, closed, point, lastSeen;
  const reset = () => {
    pinch = hold(60, 60);
    open = hold(60, 60);
    closed = hold(120, 60, 3);
    point = null;
    lastSeen = -Infinity;
  };
  reset();
  return function interpret(image, world, now, aspect = 1) {
    if (!image?.length) {
      if (now - lastSeen >= 60) reset();
      return {
        visible: Boolean(point), x: point?.x ?? 0.5, y: point?.y ?? 0.5,
        pinched: pinch.active, palm: open.active, fist: closed.active,
      };
    }
    const hand = world?.length ? world : image.map(p => ({ ...p, y: p.y / aspect }));
    const width = Math.max(0.00001, distance(hand[5], hand[17]));
    const ratio = distance(hand[4], hand[8]) / width;
    const straight = [5, 9, 13, 17].filter(base => extendedFinger(hand, base)).length;
    const folded = [8, 12, 16, 20].filter(tip =>
      distance(hand[tip], hand[0]) < distance(hand[tip - 2], hand[0]) * 1.04).length;
    const fist = closed.update(folded >= 3 && straight === 0, now);
    const pinched = pinch.update(!fist && (pinch.active ? ratio < 0.60 : ratio <= 0.35), now);
    const palm = open.update(straight === 4 && ratio > 0.60, now);
    const x = clamp(1 - image[8].x, 0, 1), y = clamp(image[8].y, 0, 1);
    if (point) {
      const dt = clamp((now - lastSeen) / 1000, 0.008, 0.12);
      const speed = Math.hypot(x - point.x, y - point.y) / dt;
      const alpha = 1 - Math.exp(-2 * Math.PI * (2.5 + Math.min(14, 5 * speed)) * dt);
      point.x += (x - point.x) * alpha;
      point.y += (y - point.y) * alpha;
    } else {
      point = { x, y };
    }
    lastSeen = now;
    return { visible: true, ...point, pinched: !fist && pinched, palm: !pinched && palm, fist };
  };
}
