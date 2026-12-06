// The Sayings Journal: Ternwick's belief board.
// Twelve slots, one per neighbourly conviction, each stamped TRUTH or LIE
// with the exact words Wren left behind. Below: rooms cleared, clues read,
// and the score arithmetic in full. Press J to open or close.

import { BELIEF_SLOTS, BELL_IDS, beliefsDecided, bellsTuned, roomsVisited } from "./state.js";
import { ROOM_ORDER, ROOMS } from "./rooms.js";
import { scoreBreakdown, bellwrightRank } from "./scoring.js";

export function drawJournal(ctx, state) {
  ctx.save();
  ctx.fillStyle = "rgba(24,14,8,0.72)";
  ctx.fillRect(0, 0, 1280, 480);
  ctx.fillStyle = "#fdf3da";
  ctx.strokeStyle = "#8a6a3b";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(46, 30, 1188, 420, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#3a2410";
  ctx.font = "bold 25px Georgia, serif";
  ctx.fillText("SAYINGS JOURNAL — what Ternwick believes", 70, 68);
  ctx.font = "italic 14px Georgia, serif";
  ctx.fillText("Everyone believes the last thing you told them. These are the last things.", 70, 90);
  // belief grid: 2 columns x 6 rows
  BELIEF_SLOTS.forEach((slot, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 70 + col * 590;
    const y = 108 + row * 44;
    const belief = state.beliefs[slot.id];
    ctx.fillStyle = belief.decided ? (belief.kind === "truth" ? "#e4f0e0" : "#f6e0d8") : "#efe6d0";
    ctx.strokeStyle = "#b89a6a";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(x, y, 560, 38, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#3a2410";
    ctx.font = "bold 13px Georgia, serif";
    ctx.fillText(`${slot.npc} — ${slot.topic}`, x + 10, y + 16);
    ctx.font = "12px Georgia, serif";
    ctx.fillText(belief.text, x + 10, y + 31);
    ctx.font = "bold 12px Georgia, serif";
    ctx.fillStyle = belief.decided ? (belief.kind === "truth" ? "#2e7d74" : "#a83e2e") : "#8a7a5a";
    ctx.fillText(belief.decided ? belief.kind.toUpperCase() : "UNDECIDED", x + 468, y + 24);
  });
  // footer: progression + score
  const fy = 108 + 6 * 44 + 14;
  ctx.fillStyle = "#3a2410";
  ctx.font = "bold 15px Georgia, serif";
  ctx.fillText(`BELIEFS ${beliefsDecided(state)}/12   BELLS ${bellsTuned(state)}/5   ROOMS ${roomsVisited(state)}/7   CLUES ${Object.keys(state.clues).length}`, 70, fy);
  const roomsLine = ROOM_ORDER.map((id) => `${state.flags.visited[id] ? "[x]" : "[ ]"} ${ROOMS[id].name}`).join("   ");
  ctx.font = "12px Georgia, serif";
  ctx.fillText(roomsLine, 70, fy + 20);
  const score = scoreBreakdown(state);
  ctx.font = "bold 14px Georgia, serif";
  ctx.fillText(`SCORE: ${score.lines.join("   ")}   RANK: ${bellwrightRank(state)}`, 70, fy + 42);
  const bellsLine = BELL_IDS.map((id) => `${id} ${state.bells[id] ? "RINGS TRUE" : "silent"}`).join("   ");
  ctx.font = "12px Georgia, serif";
  ctx.fillText(bellsLine, 70, fy + 60);
  ctx.fillStyle = "#8a6a3b";
  ctx.font = "italic 13px Georgia, serif";
  ctx.fillText("Press J or click JOURNAL to close.", 1010, 68);
  ctx.restore();
}
