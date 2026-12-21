// A critically damped response preserves velocity between camera samples.
export function createTurnAxis(movingResponse = 35, restingResponse = movingResponse) {
  let remaining = 0;
  let velocity = 0;
  let resting = true;

  return {
    add(delta) {
      remaining += delta;
      resting = delta === 0;
    },
    advance(dt) {
      const response = resting ? restingResponse : movingResponse;
      const decay = Math.exp(-response * dt);
      const slope = response * remaining - velocity;
      const next = (remaining + slope * dt) * decay;
      const turn = remaining - next;
      velocity = (velocity + response * slope * dt) * decay;
      remaining = next;
      return turn;
    },
    stop() {
      remaining = velocity = 0;
      resting = true;
    },
  };
}
