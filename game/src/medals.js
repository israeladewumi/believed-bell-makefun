// Bellwright medals: twelve honours for one honest (or dishonest) morning.
// Each medal is a plain predicate over the game state, checked after every
// deed. Earned medals turn gold on the journal's medal wall; unearned ones
// show their hint, so the wall doubles as a map of what the game rewards.

import { beliefsDecided, beliefsOfKind, bellsTuned, cluesFound, roomsVisited } from "./state.js";
import { CLUE_TOTAL } from "./hotspots.js";

export const MEDALS = [
  {
    id: "first-truth",
    name: "First True Saying",
    hint: "Tell one truth",
    test: (state) => beliefsOfKind(state, "truth") >= 1,
  },
  {
    id: "first-lie",
    name: "Silver Tongue",
    hint: "Tell one lie",
    test: (state) => beliefsOfKind(state, "lie") >= 1,
  },
  {
    id: "first-bell",
    name: "First Bell",
    hint: "Tune one bell",
    test: (state) => bellsTuned(state) >= 1,
  },
  {
    id: "three-bells",
    name: "Half the Morning",
    hint: "Tune three bells",
    test: (state) => bellsTuned(state) >= 3,
  },
  {
    id: "five-bells",
    name: "Full Peal",
    hint: "Tune all five bells",
    test: (state) => bellsTuned(state) >= 5,
  },
  {
    id: "sharp-eyes",
    name: "Sharp Eyes",
    hint: "Read six clues",
    test: (state) => cluesFound(state) >= 6,
  },
  {
    id: "read-everything",
    name: "Read Everything",
    hint: `Read all ${CLUE_TOTAL} clues`,
    test: (state) => cluesFound(state) >= CLUE_TOTAL,
  },
  {
    id: "every-mind",
    name: "Every Mind Set",
    hint: "Decide all 18 beliefs",
    test: (state) => beliefsDecided(state) >= 18,
  },
  {
    id: "honest-town",
    name: "Honest Town",
    hint: "18 beliefs, no lies",
    test: (state) => beliefsDecided(state) >= 18 && beliefsOfKind(state, "lie") === 0,
  },
  {
    id: "workshop-hands",
    name: "Workshop Hands",
    hint: "Make all 3 combinations",
    test: (state) => (state.stats?.combos ?? 0) >= 3,
  },
  {
    id: "every-corner",
    name: "Every Corner",
    hint: "Visit all 7 rooms",
    test: (state) => roomsVisited(state) >= 7,
  },
  {
    id: "dawn-bellwright",
    name: "Dawn Bellwright",
    hint: "Ring the Dawn Chorus",
    test: (state) => state.ending === "dawn-chorus",
  },
];

export const MEDAL_TOTAL = MEDALS.length;

export function medalsEarned(state) {
  return MEDALS.filter((medal) => state.medals[medal.id]).length;
}

// Marks every medal whose predicate now holds; returns the newly earned
// ones so the caller can announce them.
export function checkMedals(state) {
  const fresh = [];
  for (const medal of MEDALS) {
    if (!state.medals[medal.id] && medal.test(state)) {
      state.medals[medal.id] = true;
      fresh.push(medal);
    }
  }
  return fresh;
}

// The medal wall: twelve discs in a row, gold for earned, pale for the
// rest, each named, with the earning hint under the ones still missing.
// The wall is 62px tall; callers print the "MEDALS x/12" count themselves.
export function drawMedalWall(ctx, state, x, y, w) {
  ctx.save();
  const cellW = w / MEDAL_TOTAL;
  MEDALS.forEach((medal, i) => {
    const cx = x + cellW * i + cellW / 2;
    const cy = y + 14;
    const earned = Boolean(state.medals[medal.id]);
    // ribbon
    ctx.fillStyle = earned ? "#a83e2e" : "#c9b896";
    ctx.beginPath();
    ctx.moveTo(cx - 6, cy - 14);
    ctx.lineTo(cx + 6, cy - 14);
    ctx.lineTo(cx + 3, cy - 2);
    ctx.lineTo(cx - 3, cy - 2);
    ctx.closePath();
    ctx.fill();
    // disc
    const g = ctx.createRadialGradient(cx - 3, cy - 3, 2, cx, cy, 13);
    if (earned) {
      g.addColorStop(0, "#ffe9a8");
      g.addColorStop(1, "#d9a441");
    } else {
      g.addColorStop(0, "#f3ecd8");
      g.addColorStop(1, "#d8cba8");
    }
    ctx.fillStyle = g;
    ctx.strokeStyle = earned ? "#8a5a2a" : "#b89a6a";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // bell mark on the disc
    ctx.fillStyle = earned ? "#7a4a1e" : "#a08a5e";
    ctx.beginPath();
    ctx.moveTo(cx, cy - 6);
    ctx.quadraticCurveTo(cx - 5, cy - 1, cx - 5.5, cy + 3);
    ctx.lineTo(cx + 5.5, cy + 3);
    ctx.quadraticCurveTo(cx + 5, cy - 1, cx, cy - 6);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy + 5.5, 1.8, 0, Math.PI * 2);
    ctx.fill();
    // name, two short lines at most
    ctx.textAlign = "center";
    ctx.fillStyle = earned ? "#3a2410" : "#8a7a5a";
    ctx.font = "bold 9.5px Georgia, serif";
    const words = medal.name.split(" ");
    const mid = Math.ceil(words.length / 2);
    const line1 = words.slice(0, mid).join(" ");
    const line2 = words.slice(mid).join(" ");
    ctx.fillText(line1, cx, cy + 24);
    if (line2) ctx.fillText(line2, cx, cy + 35);
    ctx.font = "italic 8.5px Georgia, serif";
    ctx.fillStyle = earned ? "#2e7d74" : "#a08a5e";
    ctx.fillText(earned ? "EARNED" : medal.hint, cx, cy + 47);
    ctx.textAlign = "left";
  });
  ctx.restore();
}
