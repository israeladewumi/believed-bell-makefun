// Screenshot staging: saved late-game states reached with ?shot=<name>.
// Each state is a moment a real player passes through — beliefs decided,
// bells tuned, satchel full — arranged so a still frame sells the game:
// cover (Market Row dialogue), barge (combining objects), board (the
// Sayings Journal at 17/18), climax (the Dawn Gate ending, bells lit).

import { giveItem, setBelief } from "./state.js";
import { DIALOGUES, availableChoices } from "./dialogue.js";

function decide(state, slot, kind, text) {
  setBelief(state, slot, kind, text);
  if (kind === "truth") state.truths += 1;
  else state.lies += 1;
}

function visitAll(state, rooms) {
  for (const room of rooms) state.flags.visited[room] = true;
}

function stageCover(state) {
  state.room = "market";
  state.playerX = 580;
  state.playerTargetX = 580;
  visitAll(state, ["loft", "market", "yard", "barge", "vault", "garden"]);
  for (const item of ["tide-chart", "kettle", "silk-scarf", "bee-jar", "copper-key"]) giveItem(state, item);
  Object.assign(state.flags, {
    kettleFilled: true, jarCalmed: true, beesCaught: true, flowersGrown: true,
    pollinated: true, vaultOpen: true, clockSet: true, clapperFitted: true, bargeSteamed: true,
  });
  state.taken = { "loft-tablet": true, "loft-thimble": true, "market-ribbon": true, "market-seeds": true, "barge-kettle": true, "barge-scarf": true, "garden-jar": true };
  state.clues = { "frayed-rope": "x", "dawn-coming": "x", "clapper-in-nets": "x", "market-rule": "x", "clock-truth": "x", "bronze-sound": "x", "net-knots": "x", "seed-warmth": "x", "tea-leaf": "x" };
  decide(state, "odo.curse", "truth", "The rope frayed; there is no curse.");
  decide(state, "odo.dawn", "truth", "Dawn keeps the chart's hour.");
  decide(state, "odo.bronze", "truth", "The loft bronze is sound; the castings sing.");
  decide(state, "ila.brass", "truth", "Brass in a net is lost property, not weather.");
  decide(state, "ila.storm", "truth", "Wind shook the nets; the storm came from the sea.");
  decide(state, "ila.knots", "truth", "Double knots hold in a gale.");
  decide(state, "sef.ribbon", "truth", "A sealed order outranks a superstition.");
  decide(state, "sef.seeds", "truth", "Dawn-bell seeds wake warm, or sleep.");
  decide(state, "noor.vault", "truth", "The vault is dry; the chart and notes agree.");
  decide(state, "noor.tea", "truth", "Harbour tea is cloud-leaf and rainwater.");
  decide(state, "noor.dawn", "lie", "Sailing moved to first bell.");
  decide(state, "keeper.clock", "lie", "The clock is perfect and said so.");
  decide(state, "gardener.bees", "lie", "Bees sting only liars.");
  state.bells = { loft: true, market: false, barge: true, vault: true, garden: true };
  state.baseScore = 4650;
  state.dialogue = {
    npc: "sef",
    speaker: DIALOGUES.sef.speaker,
    text: "One bell left, Wren, and it is mine. Tell me when dawn is, and make it convincing.",
    choices: availableChoices(state, "sef"),
  };
  state.forcedLabels = ["market-sef", "market-bell", "market-vault-door"];
}

function stageBarge(state) {
  state.room = "barge";
  state.playerX = 640;
  state.playerTargetX = 640;
  visitAll(state, ["loft", "market", "yard", "barge", "vault"]);
  for (const item of ["kettle", "seed-packet", "silk-scarf", "bee-jar", "tide-chart"]) giveItem(state, item);
  Object.assign(state.flags, {
    kettleFilled: true, jarCalmed: true, vaultOpen: true, clockSet: true, clapperFitted: true,
  });
  state.taken = { "loft-tablet": true, "loft-thimble": true, "market-ribbon": true, "market-seeds": true, "barge-kettle": true, "barge-scarf": true, "garden-jar": true };
  state.clues = { "frayed-rope": "x", "dawn-coming": "x", "clapper-in-nets": "x", "market-rule": "x", "tea-leaf": "x" };
  decide(state, "odo.curse", "truth", "The rope frayed; there is no curse.");
  decide(state, "ila.brass", "truth", "Brass in a net is lost property, not weather.");
  decide(state, "ila.storm", "lie", "A spoon rung at midnight called the storm.");
  decide(state, "sef.ribbon", "truth", "A sealed order outranks a superstition.");
  decide(state, "sef.dawn", "truth", "The market bell rings at the chart's dawn.");
  decide(state, "noor.vault", "truth", "The vault is dry; the chart and notes agree.");
  decide(state, "noor.tea", "truth", "Harbour tea is cloud-leaf and rainwater.");
  decide(state, "keeper.clock", "lie", "The clock is perfect and said so.");
  decide(state, "gardener.bees", "lie", "Bees sting only liars.");
  state.bells = { loft: true, market: true, barge: false, vault: true, garden: false };
  state.baseScore = 3400;
  state.combineFirst = "kettle";
  state.dialogue = {
    npc: "noor",
    speaker: DIALOGUES.noor.speaker,
    text: "Steam for the bell, seeds for the garden, and my kettle doing both. What else does dawn need from me?",
    choices: availableChoices(state, "noor"),
  };
  state.forcedLabels = ["barge-bell", "barge-tap", "barge-noor"];
}

function stageBoard(state) {
  stageCover(state);
  decide(state, "sef.dawn", "truth", "The market bell rings at the chart's dawn.");
  decide(state, "keeper.key", "truth", "Noor lent the key; Wren knocked twice.");
  decide(state, "keeper.gears", "truth", "The gears are oiled weekly, by Anselm.");
  decide(state, "gardener.dawn", "lie", "The garden wakes at Moss's whistle.");
  visitAll(state, ["gate"]);
  state.bells = { loft: true, market: true, barge: true, vault: true, garden: false };
  state.baseScore = 5300;
  state.dialogue = null;
  state.showJournal = true;
  state.forcedLabels = [];
}

function stageClimax(state) {
  state.room = "gate";
  state.playerX = 640;
  state.playerTargetX = 640;
  visitAll(state, ["loft", "market", "yard", "barge", "vault", "garden", "gate"]);
  for (const item of ["tide-chart", "copper-key", "bee-jar", "kettle", "silk-scarf"]) giveItem(state, item);
  Object.assign(state.flags, {
    kettleFilled: true, jarCalmed: true, beesCaught: true, flowersGrown: true,
    pollinated: true, vaultOpen: true, clockSet: true, clapperFitted: true, bargeSteamed: true,
  });
  state.taken = { "loft-tablet": true, "loft-thimble": true, "market-ribbon": true, "market-seeds": true, "barge-kettle": true, "barge-scarf": true, "garden-jar": true };
  state.clues = { "frayed-rope": "x", "dawn-coming": "x", "clapper-in-nets": "x", "market-rule": "x", "clock-truth": "x", "sunrise-near": "x", "bronze-sound": "x", "net-knots": "x", "seed-warmth": "x", "tea-leaf": "x", "gear-oil": "x", "rain-barrel": "x" };
  decide(state, "odo.curse", "truth", "The rope frayed; there is no curse.");
  decide(state, "odo.dawn", "truth", "Dawn keeps the chart's hour.");
  decide(state, "odo.bronze", "truth", "The loft bronze is sound; the castings sing.");
  decide(state, "ila.brass", "truth", "Brass in a net is lost property, not weather.");
  decide(state, "ila.storm", "truth", "Wind shook the nets; the storm came from the sea.");
  decide(state, "ila.knots", "truth", "Double knots hold in a gale.");
  decide(state, "sef.ribbon", "truth", "A sealed order outranks a superstition.");
  decide(state, "sef.dawn", "truth", "The market bell rings at the chart's dawn.");
  decide(state, "sef.seeds", "truth", "Dawn-bell seeds wake warm, or sleep.");
  decide(state, "noor.vault", "truth", "The vault is dry; the chart and notes agree.");
  decide(state, "noor.tea", "truth", "Harbour tea is cloud-leaf and rainwater.");
  decide(state, "noor.dawn", "lie", "Sailing moved to first bell.");
  decide(state, "keeper.clock", "truth", "The clock drifts; reset it by the chart.");
  decide(state, "keeper.key", "truth", "Noor lent the key; Wren knocked twice.");
  decide(state, "keeper.gears", "truth", "The gears are oiled weekly, by Anselm.");
  decide(state, "gardener.bees", "lie", "Bees sting only liars.");
  decide(state, "gardener.dawn", "lie", "The garden wakes at Moss's whistle.");
  state.bells = { loft: true, market: true, barge: true, vault: true, garden: true };
  state.baseScore = 5850;
  state.dialogue = null;
  state.ending = "dawn-chorus";
  state.forcedLabels = [];
}

export function applyStaging(state, shotName) {
  switch (shotName) {
    case "cover":
      stageCover(state);
      break;
    case "barge":
      stageBarge(state);
      break;
    case "board":
      stageBoard(state);
      break;
    case "climax":
      stageClimax(state);
      break;
    default:
      break;
  }
  return state;
}
