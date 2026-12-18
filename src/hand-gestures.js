const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const palmBases = [0, 5, 9, 13, 17];
const swipeRadians = Math.PI / 12;

function hold(enterMs, exitMs, minEnterFrames = 1) {
  let active = false;
  let from = 0;
  let frames = 0;
  return {
    get active() { return active; },
    interrupt() { frames = 0; },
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

function fingerExtension(hand, base) {
  const [mcp, pip, , tip] = hand.slice(base, base + 4);
  const a = distance(mcp, pip), b = distance(pip, tip), c = distance(mcp, tip);
  const cosine = (a * a + b * b - c * c) / Math.max(1e-9, 2 * a * b);
  if (distance(tip, hand[0]) <= distance(pip, hand[0]) * 1.1) return 0;
  return cosine < -0.5 ? 2 : cosine < -0.2 ? 1 : 0;
}

function createPalmMotion() {
  let previous, candidate, active;
  let lastGift = -Infinity;
  return function update(point, screenPalm, aspect, now) {
    const last = previous;
    previous = point && { ...point, time: now };
    const idle = { blocksSteering: false, sweeping: false, sweepRadians: 0, dropGift: false };
    if (!point || !last || now - last.time > 150) {
      candidate = active = null;
      return idle;
    }

    const dx = point.x - last.x;
    const dy = (point.y - last.y) / aspect;
    const elapsed = Math.max(now - last.time, 12);
    const speed = Math.hypot(dx, dy) * 1000 / elapsed;
    const fastSpeed = Math.max(.34, screenPalm * 2.6);
    if (active) {
      if (speed >= fastSpeed * .65) active.lastMotion = now;
      const sweeping = active.kind === 'side';
      if (now - active.start >= 155 && now - active.lastMotion >= 95) active = null;
      return { ...idle, blocksSteering: true, sweeping };
    }

    const horizontal = Math.abs(dx) >= Math.abs(dy) * 1.55;
    const downward = dy > Math.abs(dx) * 1.55;
    const kind = horizontal ? 'side' : downward ? 'down' : null;
    const direction = horizontal ? Math.sign(dx) : 1;
    const continues = candidate?.kind === kind && candidate.direction === direction &&
      now - candidate.start.time <= 230;
    if (!kind || speed < fastSpeed * (continues ? .68 : 1)) {
      candidate = null;
      return idle;
    }
    // Reserve fast motion immediately so it can't also feed continuous steering.
    if (!continues) candidate = { kind, direction, start: last, steps: 0 };
    candidate.steps++;
    const travelX = (point.x - candidate.start.x) * direction;
    const travelY = (point.y - candidate.start.y) / aspect;
    const travel = horizontal ? travelX : travelY;
    const drift = horizontal ? Math.abs(travelY) : Math.abs(travelX);
    const threshold = horizontal ? Math.max(.055, screenPalm * .54) : Math.max(.065, screenPalm * .63);
    if (candidate.steps < 2 || now - candidate.start.time < 40 || travel < threshold || travel < drift * 1.55) {
      return { ...idle, blocksSteering: true };
    }

    active = { kind, start: now, lastMotion: now };
    candidate = null;
    if (horizontal) return { ...idle, blocksSteering: true, sweeping: true, sweepRadians: direction * swipeRadians };
    const dropGift = now - lastGift >= 380;
    if (dropGift) lastGift = now;
    return { ...idle, blocksSteering: true, dropGift };
  };
}

export function createGestureFilter() {
  let pinch, open, closed, point, lastSeen, missing, palmAnchor, spreading;
  const trackPalmMotion = createPalmMotion();
  const reset = () => {
    pinch = hold(60, 60);
    open = hold(60, 60);
    closed = hold(120, 60, 3);
    point = null;
    palmAnchor = null;
    spreading = false;
    lastSeen = -Infinity;
    missing = false;
  };
  reset();
  return function interpret(image, world, now, aspect = 1) {
    const lossTimeout = pinch.active ? 175 : spreading ? 140 : 60;
    if (!image?.length) {
      missing = true;
      palmAnchor = null;
      trackPalmMotion(null);
      if (now - lastSeen >= lossTimeout) reset();
      else { pinch.interrupt(); open.interrupt(); closed.interrupt(); }
      return {
        visible: Boolean(point), x: point?.x ?? 0.5, y: point?.y ?? 0.5,
        pinched: pinch.active, palm: open.active, spreading, fist: closed.active, dropGift: false,
        steering: false, sweeping: false, sweepRadians: 0, turnRadians: 0, tiltRadians: 0,
      };
    }
    if (missing && now - lastSeen >= lossTimeout) reset();
    missing = false;
    const hand = world?.length ? world : image.map(p => ({ ...p, y: p.y / aspect }));
    const width = Math.max(0.00001, distance(hand[5], hand[17]), .78 * distance(hand[0], hand[9]));
    const spatialGap = distance(hand[4], hand[8]) / width;
    const screenDistance = (a, b) => Math.hypot(image[a].x-image[b].x, (image[a].y-image[b].y)/aspect);
    const screenPalm = Math.max(.00001, screenDistance(5,17), .78*screenDistance(0,9));
    const screenGap = screenDistance(4,8)/screenPalm;
    // When fingertips occlude each other, estimated depth can jump despite clear contact in the image.
    // A large 3D gap still rules out fingers crossing at different depths.
    const ratio = spatialGap < .82 ? Math.min(spatialGap, screenGap) : spatialGap;
    const extension = [5, 9, 13, 17].map(base => fingerExtension(hand, base));
    const straight = extension.filter(level => level === 2).length;
    const folded = [8, 12, 16, 20].filter(tip =>
      distance(hand[tip], hand[0]) < distance(hand[tip - 2], hand[0]) * 1.04).length;
    const curled = folded >= 3 && straight === 0;
    const indexTucked = distance(hand[8],hand[0]) < .90 * distance(hand[5],hand[0]);
    // Keep an upright thumb distinct from a closed fist.
    const thumbRise = (image[2].y - image[4].y) / aspect;
    const knuckleTop = Math.min(image[5].y, image[6].y, image[9].y, image[10].y);
    const thumbsUp = curled && ratio > .60 &&
      thumbRise > Math.max(.40 * screenPalm, Math.abs(image[4].x-image[2].x)) &&
      image[4].y < knuckleTop - .18 * screenPalm * aspect &&
      image[4].y < image[3].y && image[3].y < image[2].y;
    const fistPose = curled && !thumbsUp && (indexTucked || ratio >= .60);
    const pinched = pinch.update(!fistPose && (pinch.active ? ratio < 0.60 : ratio <= 0.35), now);
    const fist = closed.update(fistPose && !pinched, now);
    const extendedPalm = straight >= 3 && extension.every(Boolean);
    const openPose = extendedPalm && ratio > 0.60;
    const palm = open.update(openPose, now);
    // Open palm starts the burst. Pinching and releasing a photo are independent.
    if (fist) spreading = false;
    else if (palm && !pinched) spreading = true;
    const closingPinch=pinched || ratio<=.35;
    const x=clamp(1-(pinched?(image[4].x+image[8].x)/2:image[8].x),0,1);
    const y=clamp(pinched?(image[4].y+image[8].y)/2:image[8].y,0,1);
    // Wrist and knuckles track palm translation independently of the fingertips.
    const px = 1 - palmBases.reduce((sum, i) => sum + image[i].x, 0) / palmBases.length;
    const py = palmBases.reduce((sum, i) => sum + image[i].y, 0) / palmBases.length;
    const canSteer = !closingPinch && !fistPose && !fist && !thumbsUp;
    // A moving palm can have a relaxed thumb while its four fingers stay extended.
    const wavingPalm = canSteer && extendedPalm && ratio > .46;
    const motion = trackPalmMotion(wavingPalm ? { x: px, y: py } : null, screenPalm, aspect, now);
    const steering = canSteer && !motion.blocksSteering;
    let turnRadians=0, tiltRadians=0;
    if(steering){
      if(!palmAnchor || now-lastSeen>250) palmAnchor={x:px,y:py};
      // Remove the dead zone from each displacement instead of sending it
      // back as a jump when the hand starts moving slowly.
      const deadZone=.003;
      const nextX=clamp(palmAnchor.x,px-deadZone,px+deadZone);
      const nextY=clamp(palmAnchor.y,py-deadZone,py+deadZone);
      turnRadians=(nextX-palmAnchor.x)*2*Math.PI;
      tiltRadians=(nextY-palmAnchor.y)*Math.PI;
      palmAnchor.x=nextX;
      palmAnchor.y=nextY;
    }else palmAnchor=null;
    if (point) {
      const dt = clamp((now - lastSeen) / 1000, 0.008, 0.12);
      const speed = Math.hypot(x - point.x, y - point.y) / dt;
      // Low cutoff at rest damps landmark noise. Open the filter quickly
      // during a deliberate sweep so the pointer catches up within a frame.
      const motion = clamp((speed - .10) / 1.1, 0, 1);
      const alpha = 1 - Math.exp(-2 * Math.PI * (1.8 + 19 * motion * motion) * dt);
      point.x += (x - point.x) * alpha;
      point.y += (y - point.y) * alpha;
    } else {
      point = { x, y };
    }
    lastSeen = now;
    return { visible: true, ...point, pinched, palm: !pinched && palm, spreading, fist: !pinched && fist,
      dropGift: motion.dropGift, sweeping: motion.sweeping, sweepRadians: motion.sweepRadians,
      steering, turnRadians, tiltRadians };
  };
}
