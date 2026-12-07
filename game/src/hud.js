// Heads-up display: the rule banner, progression counters, the score
// panel with its arithmetic spelled out, belief and medal toasts, hotspot
// labels, the dialogue bar and the inventory strip. Everything a reader
// needs to follow the morning is printed here, in every frame.

import { ITEMS, itemName } from "./items.js";
import { scoreBreakdown, bellwrightRank } from "./scoring.js";
import { beliefsDecided, bellsTuned, cluesFound, roomsVisited, BELIEF_SLOTS, BELL_IDS } from "./state.js";
import { ROOMS } from "./rooms.js";
import { HOTSPOTS, CLUE_TOTAL } from "./hotspots.js";
import { medalsEarned, MEDAL_TOTAL } from "./medals.js";

export const SCENE_H = 372;
export const DIALOGUE_Y = 372;
export const INVENTORY_Y = 424;

function panel(ctx, x, y, w, h, fill = "rgba(43,28,16,0.88)") {
  ctx.save();
  ctx.fillStyle = fill;
  ctx.strokeStyle = "#d9a441";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 9);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export function drawRuleBanner(ctx) {
  ctx.save();
  panel(ctx, 330, 8, 620, 34, "rgba(90,44,20,0.92)");
  ctx.fillStyle = "#ffe9b8";
  ctx.font = "bold 17px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("RULE: Everyone believes the last thing you told them.", 640, 31);
  ctx.textAlign = "left";
  ctx.restore();
}

// The next thing dawn needs, in one short line: the first silent bell
// and the belief or object that will wake it.
export function objectiveFor(state) {
  if (state.ending) return "Dawn has rung. Press R to play again.";
  const next = {
    loft: "NEXT: find the loft bell's clapper",
    market: "NEXT: convince Sef dawn is true",
    barge: "NEXT: steam the barge bell clean",
    vault: "NEXT: set the vault clock true",
    garden: "NEXT: wake the garden vines with bees",
  };
  for (const id of BELL_IDS) {
    if (!state.bells[id]) return next[id];
  }
  return "NEXT: ring the Dawn Bell at the Dawn Gate";
}

export function drawCounters(ctx, state) {
  ctx.save();
  panel(ctx, 10, 8, 308, 140);
  ctx.fillStyle = "#ffe9b8";
  ctx.font = "bold 18px Georgia, serif";
  ctx.fillText(ROOMS[state.room].name.toUpperCase(), 22, 32);
  ctx.font = "bold 15px Georgia, serif";
  ctx.fillStyle = "#f3e2c2";
  ctx.fillText(`BELIEFS SET ${beliefsDecided(state)}/${BELIEF_SLOTS.length}`, 22, 55);
  ctx.fillText(`BELLS TUNED ${bellsTuned(state)}/${BELL_IDS.length}`, 22, 75);
  ctx.fillText(`ROOMS ${roomsVisited(state)}/7   TRUTH ${state.truths}  LIE ${state.lies}`, 22, 95);
  ctx.fillText(`CLUES ${cluesFound(state)}/${CLUE_TOTAL}   MEDALS ${medalsEarned(state)}/${MEDAL_TOTAL}`, 22, 115);
  ctx.font = "italic bold 12.5px Georgia, serif";
  ctx.fillStyle = "#f3d27a";
  ctx.fillText(objectiveFor(state), 22, 135);
  // bell pips
  BELL_IDS.forEach((id, i) => {
    ctx.fillStyle = state.bells[id] ? "#f3d27a" : "#6a5a4a";
    ctx.beginPath();
    ctx.arc(196 + i * 24, 48, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#2a1a10";
    ctx.lineWidth = 1.4;
    ctx.stroke();
  });
  ctx.restore();
}

export function drawScorePanel(ctx, state) {
  const score = scoreBreakdown(state);
  ctx.save();
  panel(ctx, 962, 8, 308, 140);
  ctx.fillStyle = "#ffe9b8";
  ctx.font = "bold 16px Georgia, serif";
  ctx.fillText("SCORE", 976, 32);
  ctx.font = "bold 14px Georgia, serif";
  ctx.fillStyle = "#f3d27a";
  ctx.fillText(bellwrightRank(state).toUpperCase(), 1040, 32);
  ctx.font = "bold 15px Georgia, serif";
  ctx.fillStyle = "#f3e2c2";
  score.lines.forEach((line, i) => {
    ctx.fillText(line, 976, 53 + i * 17);
  });
  ctx.restore();
}

// A toast is the rule paying off in public: a belief just set, a medal
// just earned, with the points arithmetic attached. It sits under the
// rule banner for a few seconds, then the morning moves on.
export function drawToast(ctx, state) {
  if (!state.toast) return;
  ctx.save();
  panel(ctx, 330, 48, 620, 62, "rgba(255,244,214,0.97)");
  ctx.fillStyle = "#a83e2e";
  ctx.font = "bold 14px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(state.toast.title, 640, 68);
  ctx.fillStyle = "#3a2410";
  ctx.font = "13px Georgia, serif";
  const lines = wrapText(ctx, state.toast.body, 580);
  lines.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, 640, 86 + i * 15);
  });
  ctx.textAlign = "left";
  ctx.restore();
}

export function drawHotspotMarkers(ctx, state, hotspots, t) {
  ctx.save();
  for (const h of hotspots) {
    if (h.kind === "take" && state.taken[h.id]) continue;
    const cx = h.x + h.w / 2;
    const cy = h.y + h.h / 2;
    const pulse = 3 + Math.sin(t * 3 + cx * 0.05) * 1.4;
    ctx.strokeStyle = "rgba(255,233,184,0.85)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, pulse + 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#ffe9b8";
    ctx.beginPath();
    ctx.arc(cx, cy, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawHotspotLabel(ctx, hotspot) {
  const cx = hotspot.x + hotspot.w / 2;
  const label = hotspot.label;
  ctx.save();
  ctx.font = "bold 14px Georgia, serif";
  const w = ctx.measureText(label).width + 22;
  const x = Math.max(6, Math.min(1280 - w - 6, cx - w / 2));
  let y = Math.max(48, hotspot.y - 30);
  // Keep chips clear of the counters and score panels along the top edge:
  // a label that would slide under either panel drops below its hotspot.
  const underTopPanel = y < 160 && (x < 330 || x + w > 950);
  if (underTopPanel) y = Math.min(SCENE_H - 34, hotspot.y + hotspot.h + 8);
  panel(ctx, x, y, w, 26, "rgba(255,244,214,0.96)");
  ctx.fillStyle = "#3a2410";
  ctx.textAlign = "center";
  ctx.fillText(label, x + w / 2, y + 18);
  ctx.textAlign = "left";
  ctx.restore();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function drawDialogueBar(ctx, state) {
  ctx.save();
  ctx.fillStyle = "#2b1c10";
  ctx.fillRect(0, DIALOGUE_Y, 1280, INVENTORY_Y - DIALOGUE_Y);
  ctx.strokeStyle = "#d9a441";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, DIALOGUE_Y + 1);
  ctx.lineTo(1280, DIALOGUE_Y + 1);
  ctx.stroke();
  const active = state.dialogue ?? state.message;
  if (active) {
    if (active.speaker) {
      ctx.fillStyle = "#f3d27a";
      ctx.font = "bold 15px Georgia, serif";
      ctx.fillText(active.speaker.toUpperCase(), 18, DIALOGUE_Y + 21);
    }
    ctx.fillStyle = "#fdf3da";
    ctx.font = "16px Georgia, serif";
    const lines = wrapText(ctx, active.text, 1240);
    lines.slice(0, 2).forEach((line, i) => {
      ctx.fillText(line, 18, DIALOGUE_Y + 41 + i * 0 + (active.speaker ? 0 : 2) + i * 18 - (lines.length > 1 ? 8 : 0));
    });
  } else {
    ctx.fillStyle = "#c9b896";
    ctx.font = "italic 15px Georgia, serif";
    ctx.fillText("Click a glowing hotspot to walk, look, talk or use. Keys: arrows walk, E interact, J journal.", 18, DIALOGUE_Y + 33);
  }
  ctx.restore();
}

// Choice chips stack upward from the dialogue bar, on the side opposite
// the speaker, so no character is ever hidden behind them. The finale
// keeps its crowd on the right, so its chips sit on the left.
export function choiceRects(state) {
  if (!state.dialogue || !state.dialogue.choices) return [];
  const rects = [];
  const w = 520;
  let onLeft = false;
  if (state.dialogue.finale) {
    onLeft = true;
  } else if (state.dialogue.npc) {
    const talk = HOTSPOTS.find((h) => h.kind === "talk" && h.npc === state.dialogue.npc);
    if (talk && talk.x + talk.w / 2 >= 640) onLeft = true;
  }
  const x = onLeft ? 14 : 1280 - w - 14;
  let y = DIALOGUE_Y - 12;
  const choices = state.dialogue.choices;
  for (let i = choices.length - 1; i >= 0; i--) {
    const h = 40;
    y -= h + 6;
    rects[i] = { x, y, w, h, choice: choices[i] };
  }
  return rects;
}

export function drawChoices(ctx, state) {
  const rects = choiceRects(state);
  ctx.save();
  rects.forEach((r, i) => {
    const hovered = state.mouseX >= r.x && state.mouseX <= r.x + r.w && state.mouseY >= r.y && state.mouseY <= r.y + r.h;
    panel(ctx, r.x, r.y, r.w, r.h, hovered ? "rgba(122,74,28,0.97)" : "rgba(255,244,214,0.97)");
    ctx.fillStyle = hovered ? "#ffe9b8" : "#3a2410";
    ctx.font = "bold 14px Georgia, serif";
    ctx.fillText(`${i + 1}.`, r.x + 10, r.y + 25);
    ctx.font = "14px Georgia, serif";
    const badgeRoom = r.choice.belief ? 60 : 0;
    const lines = wrapText(ctx, r.choice.text, r.w - 46 - badgeRoom);
    lines.slice(0, 2).forEach((line, li) => {
      ctx.fillText(line, r.x + 34, r.y + 17 + li * 15);
    });
    if (r.choice.belief) {
      ctx.fillStyle = r.choice.belief.kind === "truth" ? "#2e7d74" : "#a83e2e";
      ctx.font = "bold 11px Georgia, serif";
      ctx.fillText(r.choice.belief.kind.toUpperCase(), r.x + r.w - 52, r.y + 16);
    }
  });
  ctx.restore();
}

export function drawItemGlyph(ctx, glyph, x, y, size, colour) {
  ctx.save();
  ctx.translate(x, y);
  const s = size / 40;
  ctx.scale(s, s);
  ctx.fillStyle = colour;
  ctx.strokeStyle = "rgba(42,26,16,0.7)";
  ctx.lineWidth = 2 / s * 0.6;
  switch (glyph) {
    case "tablet":
      ctx.fillRect(-14, -10, 28, 20);
      ctx.strokeRect(-14, -10, 28, 20);
      ctx.beginPath();
      ctx.moveTo(-9, -3);
      ctx.lineTo(9, -3);
      ctx.moveTo(-9, 3);
      ctx.lineTo(5, 3);
      ctx.stroke();
      break;
    case "thimble":
      ctx.beginPath();
      ctx.arc(0, 4, 11, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(-11, 4, 22, 6);
      break;
    case "ribbon":
      ctx.fillRect(-6, -14, 12, 28);
      ctx.beginPath();
      ctx.moveTo(-6, 14);
      ctx.lineTo(0, 8);
      ctx.lineTo(6, 14);
      ctx.fill();
      break;
    case "seeds":
      ctx.fillRect(-12, -13, 24, 26);
      ctx.fillStyle = "#2e4a1a";
      ctx.beginPath();
      ctx.arc(0, -2, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "clapper":
      ctx.beginPath();
      ctx.arc(0, 6, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(-2, -14, 4, 14);
      break;
    case "letter":
      ctx.fillRect(-15, -10, 30, 20);
      ctx.strokeRect(-15, -10, 30, 20);
      ctx.strokeStyle = "#4a7fc9";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-15, 0);
      ctx.lineTo(15, 0);
      ctx.stroke();
      break;
    case "chart":
      ctx.fillRect(-14, -11, 28, 22);
      ctx.strokeStyle = "#4a6a8a";
      ctx.beginPath();
      ctx.moveTo(-10, 4);
      ctx.quadraticCurveTo(0, -6, 10, 2);
      ctx.stroke();
      break;
    case "kettle":
      ctx.beginPath();
      ctx.ellipse(0, 4, 13, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(10, -4, 8, 4);
      ctx.beginPath();
      ctx.arc(0, -6, 8, Math.PI, Math.PI * 2);
      ctx.stroke();
      break;
    case "scarf":
      ctx.beginPath();
      ctx.moveTo(-15, -6);
      ctx.quadraticCurveTo(0, -14, 15, -4);
      ctx.quadraticCurveTo(0, 4, -15, -6);
      ctx.fill();
      ctx.fillRect(8, -2, 6, 14);
      break;
    case "key":
      ctx.beginPath();
      ctx.arc(-6, 0, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(15, 0);
      ctx.moveTo(11, 0);
      ctx.lineTo(11, 6);
      ctx.moveTo(15, 0);
      ctx.lineTo(15, 7);
      ctx.stroke();
      break;
    case "jar":
      ctx.strokeRect(-10, -8, 20, 22);
      ctx.fillRect(-12, -13, 24, 5);
      ctx.beginPath();
      ctx.ellipse(0, 4, 5, 3.4, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "sprout":
      ctx.strokeStyle = "#2e6a1a";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 14);
      ctx.lineTo(0, -2);
      ctx.stroke();
      ctx.fillStyle = "#5f9e3f";
      ctx.beginPath();
      ctx.ellipse(-7, -6, 8, 4, -0.6, 0, Math.PI * 2);
      ctx.ellipse(7, -9, 8, 4, 0.6, 0, Math.PI * 2);
      ctx.fill();
      break;
    default:
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fill();
  }
  ctx.restore();
}

export function inventoryRects(state) {
  return state.inventory.map((itemId, i) => ({
    itemId,
    x: 12 + i * 58,
    y: INVENTORY_Y + 6,
    w: 52,
    h: 44,
  }));
}

export function drawInventory(ctx, state) {
  ctx.save();
  ctx.fillStyle = "#1e130b";
  ctx.fillRect(0, INVENTORY_Y, 1280, 480 - INVENTORY_Y);
  ctx.strokeStyle = "#d9a441";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, INVENTORY_Y + 1);
  ctx.lineTo(1280, INVENTORY_Y + 1);
  ctx.stroke();
  const rects = inventoryRects(state);
  if (rects.length === 0) {
    ctx.fillStyle = "#c9b896";
    ctx.font = "italic 14px Georgia, serif";
    ctx.fillText("Empty. Take the wax tablet and thimble in the loft.", 90, INVENTORY_Y + 32);
  }
  for (const r of rects) {
    const item = ITEMS[r.itemId];
    const isSelected = state.selectedItem === r.itemId;
    const isCombine = state.combineFirst === r.itemId;
    ctx.fillStyle = isCombine ? "#7a4a1e" : isSelected ? "#4a5a3a" : "#33241a";
    ctx.strokeStyle = isCombine ? "#f3d27a" : isSelected ? "#a8d88a" : "#8a6a3b";
    ctx.lineWidth = isSelected || isCombine ? 3 : 1.6;
    ctx.beginPath();
    ctx.roundRect(r.x, r.y, r.w, r.h, 7);
    ctx.fill();
    ctx.stroke();
    drawItemGlyph(ctx, item.glyph, r.x + r.w / 2, r.y + 18, 30, item.colour);
    ctx.fillStyle = "#fdf3da";
    ctx.font = "bold 9px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(item.name.split(" ").slice(-1)[0].toUpperCase(), r.x + r.w / 2, r.y + 40);
    ctx.textAlign = "left";
  }
  // hint / combine prompt, centre-right
  ctx.font = "14px Georgia, serif";
  ctx.fillStyle = "#ffe9b8";
  let hint = "Click an object, then a hotspot to use it. Click it twice to combine.";
  if (state.combineFirst) {
    hint = `COMBINE ${itemName(state.combineFirst)} with... click another object.`;
  } else if (state.selectedItem) {
    hint = `USE ${itemName(state.selectedItem)} on... click a hotspot. Right-click an object to look at it.`;
  }
  ctx.fillText(hint, 730, INVENTORY_Y + 24);
  ctx.fillStyle = "#c9b896";
  ctx.font = "12px Georgia, serif";
  ctx.fillText("J: Sayings Journal", 730, INVENTORY_Y + 42);
  // journal button
  panel(ctx, 1140, INVENTORY_Y + 7, 128, 42, "rgba(122,74,28,0.95)");
  ctx.fillStyle = "#ffe9b8";
  ctx.font = "bold 14px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("JOURNAL", 1204, INVENTORY_Y + 33);
  ctx.textAlign = "left";
  ctx.restore();
}
