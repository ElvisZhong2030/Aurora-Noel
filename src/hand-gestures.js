const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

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

export function createGestureFilter() {
  let pinch, open, closed, point, lastSeen, missing, palmAnchor, spreading;
  // A held gift gesture must survive camera dropouts without firing again.
  const gift = hold(120, 120, 3);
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
      gift.interrupt();
      if (now - lastSeen >= lossTimeout) reset();
      else { pinch.interrupt(); open.interrupt(); closed.interrupt(); }
      return {
        visible: Boolean(point), x: point?.x ?? 0.5, y: point?.y ?? 0.5,
        pinched: pinch.active, palm: open.active, spreading, fist: closed.active, victory:false, dropGift:false,
        steering:false, turnRadians:0, tiltRadians:0,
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
    // For a thumbs-up the thumb must clear the folded fingers and point upward
    // in the camera image, even when the palm is turned sideways.
    const thumbRise = (image[2].y - image[4].y) / aspect;
    const knuckleTop = Math.min(image[5].y, image[6].y, image[9].y, image[10].y);
    const thumbsUp = curled && ratio > .60 &&
      thumbRise > Math.max(.40 * screenPalm, Math.abs(image[4].x-image[2].x)) &&
      image[4].y < knuckleTop - .18 * screenPalm * aspect &&
      image[4].y < image[3].y && image[3].y < image[2].y;
    const fistPose = curled && !thumbsUp && (indexTucked || ratio >= .60);
    const pinched = pinch.update(!fistPose && (pinch.active ? ratio < 0.60 : ratio <= 0.35), now);
    const fist = closed.update(fistPose && !pinched, now);
    const palm = open.update(straight >= 3 && extension.every(Boolean) && ratio > 0.60, now);
    // Open palm starts the burst. Pinching and releasing a photo are independent.
    if (fist) spreading = false;
    else if (palm && !pinched) spreading = true;
    const apart = distance(hand[8], hand[12]);
    const vPose = extension[0] === 2 && extension[1] === 2 &&
      extension[2] === 0 && extension[3] === 0 && ratio > .50 &&
      apart > Math.max(.32 * width, 1.20 * distance(hand[6], hand[10]));
    const giftPose = vPose || thumbsUp;
    const wasActive = gift.active;
    const giftActive = gift.update(giftPose && !pinched, now);
    const closingPinch=pinched || ratio<=.35;
    const x=clamp(1-(pinched?(image[4].x+image[8].x)/2:image[8].x),0,1);
    const y=clamp(pinched?(image[4].y+image[8].y)/2:image[8].y,0,1);
    const steering=!closingPinch && !fistPose && !fist && !giftPose && !giftActive;
    let turnRadians=0, tiltRadians=0;
    if(steering){
      // Wrist and four knuckles track translation without reacting to fingertip motion.
      const bases=[0,5,9,13,17];
      const px=1-bases.reduce((sum,i)=>sum+image[i].x,0)/bases.length;
      const py=bases.reduce((sum,i)=>sum+image[i].y,0)/bases.length;
      if(!palmAnchor || now-lastSeen>250) palmAnchor={x:px,y:py};
      // Remove the dead zone from each displacement instead of sending it
      // back as a jump when the hand starts moving slowly.
      const deadZone=.0035;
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
      victory:giftActive && vPose, thumbsUp:giftActive && thumbsUp,
      dropGift:giftActive && !wasActive, steering, turnRadians, tiltRadians };
  };
}
