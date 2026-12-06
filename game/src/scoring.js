// Scoring for The Bell That Believes You.
// Every deed earns base points. Each truth Wren tells raises a multiplier,
// so honesty literally makes the whole morning worth more. The HUD prints
// the full arithmetic: base, truth count, multiplier and total.

export const POINT_VALUES = {
  clue: 40,
  take: 25,
  truth: 120,
  lie: 80,
  combo: 150,
  useOn: 90,
  bell: 400,
  room: 30,
  ending: 500,
};

export const MULTIPLIER_PER_TRUTH = 0.25;
export const MULTIPLIER_CAP = 3;

export function scoreMultiplier(state) {
  return Math.min(MULTIPLIER_CAP, 1 + MULTIPLIER_PER_TRUTH * state.truths);
}

export function totalScore(state) {
  return Math.round(state.baseScore * scoreMultiplier(state));
}

export function award(state, kind, label) {
  const points = POINT_VALUES[kind] ?? 0;
  if (points <= 0) return 0;
  state.baseScore += points;
  state.scoreLog.push({ kind, label, points });
  return points;
}

export function scoreBreakdown(state) {
  const mult = scoreMultiplier(state);
  return {
    base: state.baseScore,
    truths: state.truths,
    lies: state.lies,
    multiplier: mult,
    total: totalScore(state),
    lines: [
      `BASE ${state.baseScore.toLocaleString("en-GB")}`,
      `TRUTHS ${state.truths} x ${MULTIPLIER_PER_TRUTH} = +${(MULTIPLIER_PER_TRUTH * state.truths).toFixed(2)}`,
      `MULTIPLIER x${mult.toFixed(2)}`,
      `TOTAL ${totalScore(state).toLocaleString("en-GB")}`,
    ],
  };
}

export function bellwrightRank(state) {
  const total = totalScore(state);
  if (total >= 8000) return "Dawn Bellwright";
  if (total >= 5500) return "Master Ringer";
  if (total >= 3500) return "Bellwright";
  if (total >= 1800) return "Rope Hand";
  return "Bell Polisher";
}
