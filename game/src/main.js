// Engine for The Bell That Believes You: input, walking, dialogue flow,
// inventory handling and the render loop. Clicking a hotspot walks Wren
// to it, then acts. Clicking an object selects it for use on a hotspot;
// clicking it again starts a combination with a second object.

import { createState, giveItem, removeItem, setBelief, addClue, bellsTuned } from "./state.js";
import { award, totalScore, scoreMultiplier, formatScore } from "./scoring.js";
import { checkMedals, medalsEarned, MEDAL_TOTAL } from "./medals.js";
import { ROOMS } from "./rooms.js";
import { HOTSPOTS, hotspotsInRoom, hotspotById, hotspotAt } from "./hotspots.js";
import { ITEMS, findCombination, itemName } from "./items.js";
import { DIALOGUES, availableChoices } from "./dialogue.js";
import { useHotspot, useItemOn, applyDialogueEffect } from "./puzzles.js";
import { FINALE_CHOICES, resolveEnding, drawEnding } from "./endings.js";
import { drawWren, drawPaperGrain, drawVignette } from "./paint.js";
import { paintLoft, paintMarket, paintYard } from "./scenes-harbor.js";
import { paintBarge, paintVault, paintGarden, paintGate } from "./scenes-interior.js";
import {
  SCENE_H, INVENTORY_Y, drawRuleBanner, drawCounters, drawScorePanel,
  drawHotspotMarkers, drawHotspotLabel, drawDialogueBar, drawChoices,
  choiceRects, drawInventory, inventoryRects, drawToast,
} from "./hud.js";
import { drawJournal } from "./journal.js";
import { applyStaging } from "./staging.js";

const PAINTERS = {
  paintLoft, paintMarket, paintYard, paintBarge, paintVault, paintGarden, paintGate,
};

const canvas = document.getElementById("stage");
const ctx = canvas.getContext("2d");
const fallback = document.getElementById("fallback");
if (fallback) fallback.style.display = "none";

let state = createState();
const params = new URLSearchParams(location.search);
const shot = params.get("shot");
if (shot) applyStaging(state, shot);
else {
  state.message = {
    speaker: "Wren",
    text: "Five bells must ring true before dawn, and everyone here believes the last thing they were told. Start with the frayed rope and Odo's bench.",
  };
}

function say(speaker, text) {
  state.message = { speaker, text };
  state.messageUntil = performance.now() + 9000;
}

// Toasts announce the rule paying off: a belief just written into a
// neighbour, a medal just earned. Six seconds on screen, then gone.
function showToast(title, body) {
  state.toast = { title, body, until: performance.now() + 6000 };
}

// After any deed, settle the medal wall and announce fresh honours.
function refreshProgress() {
  const fresh = checkMedals(state);
  if (fresh.length > 0) {
    const medal = fresh[fresh.length - 1];
    showToast(
      `MEDAL EARNED — ${medal.name.toUpperCase()}`,
      `${medal.hint}. Medals ${medalsEarned(state)}/${MEDAL_TOTAL} — see the journal wall (J).`,
    );
  }
  return fresh;
}

function travel(roomId) {
  const from = state.room;
  state.room = roomId;
  state.dialogue = null;
  state.selectedItem = null;
  state.combineFirst = null;
  if (!state.flags.visited[roomId]) {
    state.flags.visited[roomId] = true;
    award(state, "room", `entered ${ROOMS[roomId].name}`);
  }
  const reverse = HOTSPOTS.find((h) => h.room === roomId && h.kind === "exit" && h.to === from);
  state.playerX = reverse ? reverse.standX : 640;
  state.playerTargetX = state.playerX;
  state.pendingAction = null;
  refreshProgress();
}

function openDialogue(npcId) {
  const tree = DIALOGUES[npcId];
  if (!tree) return;
  const choices = availableChoices(state, npcId);
  if (choices.length === 0) {
    state.dialogue = {
      npc: npcId,
      speaker: tree.speaker,
      text: "That is all I have to believe today, Wren. The bells, now.",
      choices: [{ text: "(Step away)", close: true }],
    };
    return;
  }
  state.dialogue = { npc: npcId, speaker: tree.speaker, text: tree.greeting, choices };
}

function openFinale() {
  state.dialogue = {
    finale: true,
    speaker: "The Dawn Bell",
    text: "Five bells answer. The sun is listening. What will Ternwick believe at sunrise?",
    choices: FINALE_CHOICES,
  };
}

function handleResult(result) {
  if (!result) return;
  if (result.travel) travel(result.travel);
  if (result.talk) openDialogue(result.talk);
  if (result.finale) openFinale();
  if (result.text) say("Wren", result.text);
  if (result.ok) {
    state.selectedItem = null;
    state.combineFirst = null;
  }
}

function performHotspot(hotspot) {
  if (state.ending) return;
  if (state.selectedItem && hotspot.kind !== "exit") {
    handleResult(useItemOn(state, state.selectedItem, hotspot.id));
    refreshProgress();
    return;
  }
  switch (hotspot.kind) {
    case "exit":
      travel(hotspot.to);
      say("Wren", `${ROOMS[hotspot.to].name}. ${ROOMS[hotspot.to].subtitle}.`);
      break;
    case "take": {
      if (state.taken[hotspot.id]) {
        say("Wren", hotspot.look);
        break;
      }
      state.taken[hotspot.id] = true;
      giveItem(state, hotspot.item);
      state.stats.takes += 1;
      award(state, "take", `took the ${itemName(hotspot.item)}`);
      say("Wren", `Taken: ${itemName(hotspot.item)}. ${ITEMS[hotspot.item].look}`);
      break;
    }
    case "look": {
      if (hotspot.clue && addClue(state, hotspot.clue, hotspot.look)) {
        award(state, "clue", `clue: ${hotspot.clue}`);
        say("Wren", `${hotspot.look} (Clue noted in the journal.)`);
      } else {
        say("Wren", hotspot.look);
      }
      break;
    }
    case "talk":
      openDialogue(hotspot.npc);
      break;
    case "use":
      handleResult(useHotspot(state, hotspot.id));
      break;
    default:
      say("Wren", hotspot.look ?? "Nothing happens.");
  }
  refreshProgress();
}

function walkToAndAct(hotspot) {
  state.playerTargetX = hotspot.standX;
  state.pendingAction = () => performHotspot(hotspot);
}

function chooseDialogue(choice) {
  if (!state.dialogue) return;
  if (choice.close) {
    state.dialogue = null;
    return;
  }
  if (choice.back) {
    openDialogue(state.dialogue.npc);
    return;
  }
  if (state.dialogue.finale) {
    if (choice.belief) {
      const slot = state.beliefs[choice.belief.slot];
      slot.decided = true;
      slot.kind = choice.belief.kind;
      slot.text = choice.belief.text;
      if (choice.belief.kind === "truth") state.truths += 1;
      else state.lies += 1;
      award(state, choice.belief.kind, "the final saying");
    }
    state.dialogue = null;
    resolveEnding(state, choice.id);
    checkMedals(state);
    return;
  }
  const npcId = state.dialogue.npc;
  const tree = DIALOGUES[npcId];
  let effectText = "";
  if (choice.belief) {
    setBelief(state, choice.belief.slot, choice.belief.kind, choice.belief.text);
    if (choice.belief.kind === "truth") state.truths += 1;
    else state.lies += 1;
    const points = award(state, choice.belief.kind, `told ${tree.speaker}`);
    checkMedals(state);
    const mult = scoreMultiplier(state);
    showToast(
      `BELIEF SET — ${tree.speaker.toUpperCase()} NOW BELIEVES`,
      `"${choice.belief.text}"  ${choice.belief.kind.toUpperCase()} +${formatScore(points)} x${mult.toFixed(2)} = ${formatScore(Math.round(points * mult))}`,
    );
  }
  if (choice.effect) effectText = applyDialogueEffect(state, choice.effect);
  state.dialogue = {
    npc: npcId,
    speaker: tree.speaker,
    text: effectText ? `${choice.reply} ${effectText}` : choice.reply,
    choices: [
      { text: "Ask something else", back: true },
      { text: "(Step away)", close: true },
    ],
  };
}

function attemptCombine(firstId, secondId) {
  const combo = findCombination(firstId, secondId);
  state.combineFirst = null;
  state.selectedItem = null;
  if (!combo) {
    say("Wren", `${itemName(firstId)} and ${itemName(secondId)} have nothing to say to each other.`);
    return;
  }
  if (combo.needsFlag && !state.flags[combo.needsFlag]) {
    say("Wren", combo.blockedText);
    return;
  }
  for (const consumed of combo.consumes) removeItem(state, consumed);
  if (combo.makes) giveItem(state, combo.makes);
  if (combo.setsFlag) state.flags[combo.setsFlag] = true;
  state.stats.combos += 1;
  award(state, "combo", `combined ${itemName(firstId)} + ${itemName(secondId)}`);
  say("Wren", combo.text);
  refreshProgress();
}

function clickInventory(itemId) {
  if (state.combineFirst && state.combineFirst !== itemId) {
    attemptCombine(state.combineFirst, itemId);
    return;
  }
  if (state.selectedItem === itemId) {
    state.combineFirst = itemId;
    state.selectedItem = null;
    return;
  }
  state.selectedItem = itemId;
  state.combineFirst = null;
}

function canvasPos(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 1280,
    y: ((event.clientY - rect.top) / rect.height) * 480,
  };
}

canvas.addEventListener("mousemove", (event) => {
  const { x, y } = canvasPos(event);
  state.mouseX = x;
  state.mouseY = y;
  state.hoverHotspot = y < SCENE_H ? hotspotAt(state.room, x, y) : null;
  canvas.style.cursor = state.hoverHotspot ? "pointer" : "default";
});

canvas.addEventListener("click", (event) => {
  canvas.focus();
  const { x, y } = canvasPos(event);
  if (state.ending) return;
  if (x >= 1140 && x <= 1268 && y >= INVENTORY_Y + 7 && y <= INVENTORY_Y + 49) {
    state.showJournal = !state.showJournal;
    return;
  }
  if (state.showJournal) {
    state.showJournal = false;
    return;
  }
  for (const r of choiceRects(state)) {
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
      chooseDialogue(r.choice);
      return;
    }
  }
  for (const r of inventoryRects(state)) {
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
      clickInventory(r.itemId);
      return;
    }
  }
  if (state.dialogue) return;
  if (y < SCENE_H) {
    const hotspot = hotspotAt(state.room, x, y);
    if (hotspot) walkToAndAct(hotspot);
    else {
      const room = ROOMS[state.room];
      state.playerTargetX = Math.max(room.walkMinX, Math.min(room.walkMaxX, x));
      state.pendingAction = null;
    }
  }
});

canvas.addEventListener("contextmenu", (event) => {
  event.preventDefault();
  const { x, y } = canvasPos(event);
  for (const r of inventoryRects(state)) {
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
      say("Wren", `${itemName(r.itemId)}: ${ITEMS[r.itemId].look}`);
      return;
    }
  }
  if (y < SCENE_H) {
    const hotspot = hotspotAt(state.room, x, y);
    if (hotspot) say("Wren", hotspot.look ?? hotspot.label);
  }
});

canvas.addEventListener("keydown", (event) => {
  const room = ROOMS[state.room];
  if (event.key === "ArrowLeft") {
    state.playerTargetX = Math.max(room.walkMinX, state.playerX - 90);
    state.pendingAction = null;
    event.preventDefault();
  } else if (event.key === "ArrowRight") {
    state.playerTargetX = Math.min(room.walkMaxX, state.playerX + 90);
    state.pendingAction = null;
    event.preventDefault();
  } else if (event.key === "e" || event.key === "E" || event.key === "Enter") {
    if (state.dialogue || state.ending) return;
    const near = hotspotsInRoom(state.room)
      .filter((h) => Math.abs(h.standX - state.playerX) < 110)
      .sort((a, b) => Math.abs(a.standX - state.playerX) - Math.abs(b.standX - state.playerX))[0];
    if (near) performHotspot(near);
  } else if (event.key === "j" || event.key === "J") {
    state.showJournal = !state.showJournal;
  } else if (event.key === "Escape") {
    state.showJournal = false;
    state.dialogue = null;
    state.selectedItem = null;
    state.combineFirst = null;
  } else if (event.key === "r" || event.key === "R") {
    if (state.ending) {
      state = createState();
      say("Wren", "Dawn again. Five bells, eighteen beliefs, twelve medals, and everything you say will be believed.");
    }
  } else if (/^[1-9]$/.test(event.key) && state.dialogue) {
    const idx = Number(event.key) - 1;
    const choice = state.dialogue.choices?.[idx];
    if (choice) chooseDialogue(choice);
  }
});

let lastTime = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  const t = now / 1000;
  // walking
  const dx = state.playerTargetX - state.playerX;
  if (Math.abs(dx) > 2) {
    state.walking = true;
    state.facing = dx > 0 ? 1 : -1;
    state.playerX += Math.sign(dx) * Math.min(Math.abs(dx), 300 * dt);
  } else {
    state.walking = false;
    if (state.pendingAction) {
      const action = state.pendingAction;
      state.pendingAction = null;
      action();
    }
  }
  if (state.message && now > state.messageUntil && !state.dialogue) state.message = null;
  if (state.toast && now > state.toast.until) state.toast = null;
  // render
  const room = ROOMS[state.room];
  PAINTERS[room.painter](ctx, state, t);
  drawWren(ctx, state.playerX, room.floorY, state.facing, state.walking, t);
  const roomHotspots = hotspotsInRoom(state.room);
  drawHotspotMarkers(ctx, state, roomHotspots, t);
  for (const id of state.forcedLabels) {
    const h = hotspotById(id);
    if (h && h.room === state.room) drawHotspotLabel(ctx, h);
  }
  if (state.hoverHotspot && !state.forcedLabels.includes(state.hoverHotspot.id)) {
    drawHotspotLabel(ctx, state.hoverHotspot);
  }
  drawCounters(ctx, state);
  drawRuleBanner(ctx);
  drawScorePanel(ctx, state);
  drawDialogueBar(ctx, state);
  drawChoices(ctx, state);
  drawInventory(ctx, state);
  if (!state.ending) drawToast(ctx, state);
  if (state.showJournal) drawJournal(ctx, state);
  if (state.ending) drawEnding(ctx, state);
  drawVignette(ctx);
  drawPaperGrain(ctx);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
canvas.focus();

// Scripted playthrough for local verification: ?auto=playtest
function runPlaytest() {
  const steps = [];
  const check = (label, ok) => steps.push(`${ok ? "PASS" : "FAIL"} ${label}`);
  const go = (roomId) => travel(roomId);
  const act = (id) => performHotspot(hotspotById(id));
  const talk = (npc, choiceId) => {
    openDialogue(npc);
    const choice = state.dialogue.choices.find((c) => c.id === choiceId);
    if (!choice) throw new Error(`choice ${choiceId} unavailable`);
    chooseDialogue(choice);
    state.dialogue = null;
  };
  const useOn = (item, hotspotId) => {
    state.selectedItem = item;
    performHotspot(hotspotById(hotspotId));
  };
  try {
    go("loft");
    act("loft-tablet");
    act("loft-thimble");
    act("loft-rope");
    talk("odo", "odo-curse-truth");
    go("market");
    act("market-ribbon");
    act("market-seeds");
    attemptCombine("wax-tablet", "blue-ribbon");
    check("sealed letter made", state.inventory.includes("sealed-letter"));
    talk("sef", "sef-letter");
    check("tide chart received", state.inventory.includes("tide-chart"));
    talk("sef", "sef-dawn-truth");
    act("market-bell");
    go("yard");
    talk("ila", "ila-thimble");
    check("clapper received", state.inventory.includes("brass-clapper"));
    go("loft");
    useOn("brass-clapper", "loft-bell-frame");
    act("loft-bell-frame");
    go("barge");
    act("barge-kettle");
    act("barge-scarf");
    act("barge-tap");
    useOn("kettle", "barge-bell");
    act("barge-bell");
    talk("noor", "noor-vault-truth");
    check("copper key received", state.inventory.includes("copper-key"));
    go("market");
    useOn("copper-key", "market-vault-door");
    check("vault entered", state.room === "vault");
    act("vault-chart-table");
    talk("keeper", "keeper-clock-truth");
    useOn("tide-chart", "vault-clock");
    act("vault-bell");
    go("garden");
    act("garden-jar");
    attemptCombine("kettle", "seed-packet");
    check("steamed seeds made", state.inventory.includes("steamed-seeds"));
    useOn("steamed-seeds", "garden-soil");
    attemptCombine("silk-scarf", "bee-jar");
    useOn("bee-jar", "garden-hive");
    useOn("bee-jar", "garden-soil");
    act("garden-bell");
    check("five bells tuned", bellsTuned(state) === 5);
    go("gate");
    act("gate-dawn-bell");
    const finale = state.dialogue?.choices.find((c) => c.id === "ring-truth");
    chooseDialogue(finale);
    check("dawn chorus ending", state.ending === "dawn-chorus");
    check("medals earned on the honest route", medalsEarned(state) >= 7);
    check("score in the millions", totalScore(state) >= 1000000);
    // the other two ringings, resolved on fresh states
    const soft = createState();
    soft.lies = 5;
    check("quiet bell reachable", resolveEnding(soft, "ring-soft") === "quiet-bell");
    const claimed = createState();
    check("lie ending reachable", resolveEnding(claimed, "ring-lie") === "lie-that-rang");
    const outnumbered = createState();
    outnumbered.truths = 1;
    outnumbered.lies = 9;
    check("truth outnumbered stays quiet", resolveEnding(outnumbered, "ring-truth") === "quiet-bell");
  } catch (err) {
    steps.push(`ERROR ${err.message}`);
  }
  const result = {
    bells: bellsTuned(state),
    ending: state.ending,
    score: totalScore(state),
    truths: state.truths,
    lies: state.lies,
    medals: medalsEarned(state),
    steps,
  };
  window.__playtest = result;
  document.title = `PLAYTEST bells=${result.bells} ending=${result.ending} score=${result.score} medals=${result.medals}`;
}

window.__bell = { get state() { return state; }, performHotspot, travel };
if (params.get("auto") === "playtest") runPlaytest();
