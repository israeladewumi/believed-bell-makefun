// Scoring for The Bell That Believes You.
// Every deed earns base points. Each truth Wren tells raises a multiplier,
// so honesty literally makes the whole morning worth more. The HUD prints
// the full arithmetic: base, truth count, multiplier and total, plus the
// most recent deed so the score always explains itself. A full honest
// morning is worth well over a million points; a morning of lies is not.

export const POINT_VALUES = {
  clue: 4000,
  take: 2500,
  truth: 12000,
  lie: 8000,
  combo: 15000,
  useOn: 9000,
  bell: 40000,
  room: 3000,
  ending: 50000,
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

export function formatScore(value) {
  return value.toLocaleString("en-GB");
}

export function lastAward(state) {
  return state.scoreLog.length > 0 ? state.scoreLog[state.scoreLog.length - 1] : null;
}

export function scoreBreakdown(state) {
  const mult = scoreMultiplier(state);
  const last = lastAward(state);
  return {
    base: state.baseScore,
    truths: state.truths,
    lies: state.lies,
    multiplier: mult,
    total: totalScore(state),
    lines: [
      `BASE ${formatScore(state.baseScore)}`,
      `TRUTHS ${state.truths} x ${MULTIPLIER_PER_TRUTH} = +${(MULTIPLIER_PER_TRUTH * state.truths).toFixed(2)}`,
      `MULTIPLIER x${mult.toFixed(2)}`,
      `TOTAL ${formatScore(totalScore(state))}`,
      last ? `LAST +${formatScore(last.points)} ${last.kind.toUpperCase()}` : "LAST —",
    ],
  };
}

export function bellwrightRank(state) {
  const total = totalScore(state);
  if (total >= 800000) return "Dawn Bellwright";
  if (total >= 550000) return "Master Ringer";
  if (total >= 350000) return "Bellwright";
  if (total >= 180000) return "Rope Hand";
  return "Bell Polisher";
}
