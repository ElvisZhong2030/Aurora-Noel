// A critically damped response preserves velocity between camera samples.
const response = 35;

export function createTurnAxis() {
  let remaining = 0;
  let velocity = 0;

  return {
    add(delta) { remaining += delta; },
    advance(dt) {
      const decay = Math.exp(-response * dt);
      const slope = response * remaining - velocity;
      const next = (remaining + slope * dt) * decay;
      const turn = remaining - next;
      velocity = (velocity + response * slope * dt) * decay;
      remaining = next;
      return turn;
    },
    stop() { remaining = velocity = 0; },
  };
}
