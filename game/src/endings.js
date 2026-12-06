// The Dawn Gate finale and its three endings.
// Five tuned bells earn Wren one ringing. What she says while it rings —
// and whether the town's beliefs were built on truths or lies — decides
// what Ternwick believes at sunrise, and therefore all day.

import { award, totalScore, bellwrightRank, scoreBreakdown } from "./scoring.js";

export const FINALE_CHOICES = [
  {
    id: "ring-truth",
    text: "Ring, and tell the truth: \"Dawn came on its own. We only met it together.\"",
    belief: { slot: "odo.dawn", kind: "truth", text: "Dawn came on its own; the town met it together." },
  },
  {
    id: "ring-soft",
    text: "Ring softly, and say nothing at all. Let the bells do the talking.",
  },
  {
    id: "ring-lie",
    text: "Ring, and claim it: \"I raised the sun myself. Remember who did this.\"",
    belief: { slot: "odo.dawn", kind: "lie", text: "Wren raised the sun herself." },
  },
];

export const ENDINGS = {
  "dawn-chorus": {
    title: "ENDING: THE DAWN CHORUS",
    body: "Five bells, one sunrise, and a town that believes true things. Sef opens at the chart's hour, Ila mends without fearing brass, and Odo oils the rope he now knows was only frayed. Ternwick believes the truth at sunrise, so it believes it all day. Wren is named Bellwright of the Dawn.",
  },
  "quiet-bell": {
    title: "ENDING: THE QUIET BELL",
    body: "The bells ring, the sun rises, and the town believes a mixture: some truths, some of Wren's inventions, all of them load-bearing. Nobody is harmed. Nobody is quite free of the stories either. Wren keeps the rope, the journal, and a private list of things to set right tomorrow.",
  },
  "lie-that-rang": {
    title: "ENDING: THE LIE THAT RANG",
    body: "The Dawn Bell rings and Ternwick believes Wren raised the sun. By breakfast she is owed favours. By noon, miracles. A town that believes the last thing it was told will believe the next thing too, and Wren can already hear herself inventing it. The bells sound wonderful. That is the worrying part.",
  },
};

export function resolveEnding(state, choiceId) {
  let endingId = "quiet-bell";
  if (choiceId === "ring-lie") endingId = "lie-that-rang";
  else if (choiceId === "ring-truth" && state.truths >= state.lies) endingId = "dawn-chorus";
  else if (choiceId === "ring-truth") endingId = "quiet-bell";
  else if (choiceId === "ring-soft" && state.truths >= state.lies + 3) endingId = "dawn-chorus";
  award(state, "ending", "rang the Dawn Bell");
  state.ending = endingId;
  return endingId;
}

export function drawEnding(ctx, state) {
  const ending = ENDINGS[state.ending];
  if (!ending) return;
  ctx.save();
  // a light dim, so the five lit answering bells stay visible above the panel
  ctx.fillStyle = "rgba(24,14,8,0.52)";
  ctx.fillRect(0, 0, 1280, 480);
  ctx.fillStyle = "#fdf3da";
  ctx.strokeStyle = "#d9a441";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(230, 154, 820, 300, 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#3a2410";
  ctx.font = "bold 30px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(ending.title, 640, 198);
  ctx.font = "15px Georgia, serif";
  const words = ending.body.split(" ");
  const lines = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > 740 && line) {
      lines.push(line);
      line = word;
    } else line = test;
  }
  if (line) lines.push(line);
  lines.forEach((l, i) => ctx.fillText(l, 640, 226 + i * 21));
  const y = 236 + lines.length * 21 + 10;
  const score = scoreBreakdown(state);
  ctx.font = "bold 15px Georgia, serif";
  ctx.fillText(score.lines.join("    "), 640, y);
  ctx.font = "bold 20px Georgia, serif";
  ctx.fillText(`FINAL SCORE ${totalScore(state).toLocaleString("en-GB")}  —  ${bellwrightRank(state)}`, 640, y + 30);
  ctx.font = "14px Georgia, serif";
  ctx.fillText(`Truths told ${state.truths}   Lies told ${state.lies}   Bells tuned 5/5`, 640, y + 54);
  ctx.fillStyle = "#8a6a3b";
  ctx.font = "italic 14px Georgia, serif";
  ctx.fillText("Press R to play again. Try the other ringing.", 640, y + 78);
  ctx.textAlign = "left";
  ctx.restore();
}
