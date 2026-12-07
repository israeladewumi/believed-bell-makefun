// Central game state for The Bell That Believes You.
// One plain object holds everything: where Wren stands, what she carries,
// what each neighbour currently believes, and which bells already ring true.

export const BELIEF_SLOTS = [
  { id: "odo.curse", npc: "Master Odo", topic: "the loft bell's curse" },
  { id: "odo.dawn", npc: "Master Odo", topic: "when dawn really comes" },
  { id: "odo.bronze", npc: "Master Odo", topic: "the loft's new bronze" },
  { id: "ila.brass", npc: "Ila the net-mender", topic: "whether brass draws storms" },
  { id: "ila.storm", npc: "Ila the net-mender", topic: "the storm of last spring" },
  { id: "ila.knots", npc: "Ila the net-mender", topic: "which knots hold in a gale" },
  { id: "sef.ribbon", npc: "Sef the stallholder", topic: "blue ribbons and luck" },
  { id: "sef.dawn", npc: "Sef the stallholder", topic: "when the market may open" },
  { id: "sef.seeds", npc: "Sef the stallholder", topic: "whether seeds wake in the cold" },
  { id: "noor.vault", npc: "Captain Noor", topic: "whether the vault is flooded" },
  { id: "noor.dawn", npc: "Captain Noor", topic: "the barge's sailing hour" },
  { id: "noor.tea", npc: "Captain Noor", topic: "what harbour tea is brewed with" },
  { id: "keeper.clock", npc: "Keeper Anselm", topic: "the vault clock's setting" },
  { id: "keeper.key", npc: "Keeper Anselm", topic: "who may hold the copper key" },
  { id: "keeper.gears", npc: "Keeper Anselm", topic: "whether the gears need oil" },
  { id: "gardener.bees", npc: "Moss the gardener", topic: "whether bees sting at dawn" },
  { id: "gardener.dawn", npc: "Moss the gardener", topic: "when the garden wakes" },
  { id: "gardener.rain", npc: "Moss the gardener", topic: "whether rain feeds the vines" },
];

export const BELL_IDS = ["loft", "market", "barge", "vault", "garden"];

export function createState() {
  const beliefs = {};
  for (const slot of BELIEF_SLOTS) {
    beliefs[slot.id] = { decided: false, kind: null, text: "Not yet told." };
  }
  const bells = {};
  for (const id of BELL_IDS) bells[id] = false;
  return {
    room: "loft",
    playerX: 640,
    playerTargetX: 640,
    facing: 1,
    walking: false,
    pendingAction: null,
    inventory: [],
    selectedItem: null,
    combineFirst: null,
    beliefs,
    bells,
    truths: 0,
    lies: 0,
    baseScore: 0,
    scoreLog: [],
    journal: [],
    clues: {},
    stats: { combos: 0, takes: 0 },
    medals: {},
    toast: null,
    flags: {
      kettleFilled: false,
      jarCalmed: false,
      beesCaught: false,
      flowersGrown: false,
      pollinated: false,
      vaultOpen: false,
      clockSet: false,
      clapperFitted: false,
      bargeSteamed: false,
      visited: { loft: true },
    },
    taken: {},
    dialogue: null,
    message: null,
    messageUntil: 0,
    ending: null,
    showJournal: false,
    hoverHotspot: null,
    mouseX: 0,
    mouseY: 0,
    forcedLabels: [],
    started: true,
  };
}

export function beliefsDecided(state) {
  return BELIEF_SLOTS.filter((slot) => state.beliefs[slot.id].decided).length;
}

export function bellsTuned(state) {
  return BELL_IDS.filter((id) => state.bells[id]).length;
}

export function roomsVisited(state) {
  return Object.keys(state.flags.visited).length;
}

export function cluesFound(state) {
  return Object.keys(state.clues).length;
}

export function beliefsOfKind(state, kind) {
  return BELIEF_SLOTS.filter((slot) => state.beliefs[slot.id].decided && state.beliefs[slot.id].kind === kind).length;
}

export function setBelief(state, slotId, kind, text) {
  const slot = state.beliefs[slotId];
  if (!slot) return;
  if (slot.decided && slot.kind === kind) return;
  slot.decided = true;
  slot.kind = kind;
  slot.text = text;
  const meta = BELIEF_SLOTS.find((s) => s.id === slotId);
  state.journal.push({
    npc: meta ? meta.npc : slotId,
    topic: meta ? meta.topic : slotId,
    kind,
    text,
  });
}

export function hasItem(state, itemId) {
  return state.inventory.includes(itemId);
}

export function giveItem(state, itemId) {
  if (!state.inventory.includes(itemId)) state.inventory.push(itemId);
}

export function removeItem(state, itemId) {
  state.inventory = state.inventory.filter((id) => id !== itemId);
  if (state.selectedItem === itemId) state.selectedItem = null;
  if (state.combineFirst === itemId) state.combineFirst = null;
}

export function addClue(state, clueId, text) {
  if (state.clues[clueId]) return false;
  state.clues[clueId] = text;
  state.journal.push({ npc: "Clue", topic: clueId, kind: "clue", text });
  return true;
}
