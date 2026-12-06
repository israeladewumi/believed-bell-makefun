// Puzzle logic: using objects on hotspots, ringing bells, and the chain
// that leads from a frayed rope in the loft to five tuned bells at dawn.
// Every solution follows from something a neighbour believes or a clue
// Wren has read, never from trying every object on every thing.

import { award } from "./scoring.js";
import { giveItem, removeItem, bellsTuned } from "./state.js";

function tuneBell(state, bellId, text) {
  if (state.bells[bellId]) return { ok: true, text: "That bell already rings true." };
  state.bells[bellId] = true;
  award(state, "bell", `tuned the ${bellId} bell`);
  const count = bellsTuned(state);
  return {
    ok: true,
    bell: bellId,
    text: `${text} Bell ${count} of 5 rings true.`,
  };
}

function beliefDecided(state, slotId) {
  return Boolean(state.beliefs[slotId]?.decided);
}

// Plain click on a "use" hotspot: ring, wind, open, plant.
export function useHotspot(state, hotspotId) {
  switch (hotspotId) {
    case "loft-bell-frame": {
      if (!state.flags.clapperFitted) {
        return { ok: false, text: "No clapper, no voice. Ila's nets caught something brass last week." };
      }
      if (!beliefDecided(state, "odo.curse")) {
        return { ok: false, text: "Odo steps in front of the rope. \"Cursed,\" he says. Tell him something first." };
      }
      return tuneBell(state, "loft", "You pull the rope. The loft bell speaks, round and bronze and entirely un-cursed.");
    }
    case "market-bell": {
      if (!beliefDecided(state, "sef.dawn")) {
        return { ok: false, text: "Sef folds his arms. \"The market opens when I say.\" Tell him when dawn is." };
      }
      return tuneBell(state, "market", "The market bell rolls over the stalls. Sef, believing, throws his shutters wide.");
    }
    case "barge-bell": {
      if (!state.flags.bargeSteamed) {
        return { ok: false, text: "Thud. The green crust swallows the note. Steam, Wren. Steam persuades mould." };
      }
      return tuneBell(state, "barge", "Clean bronze at last. The barge bell rings across the cloud-sea.");
    }
    case "barge-tap": {
      if (!state.inventory.includes("kettle")) {
        return { ok: false, text: "Cold clean water, and nothing to carry it in. Noor's kettle sits by the stove." };
      }
      if (state.flags.kettleFilled) return { ok: true, text: "The kettle is already full and steaming gently." };
      state.flags.kettleFilled = true;
      award(state, "useOn", "filled the kettle");
      return { ok: true, text: "You fill the kettle and set it on the stove. Soon: steam, that great persuader." };
    }
    case "market-vault-door": {
      if (state.flags.vaultOpen) {
        return { ok: true, travel: "vault", text: "The vault door stands open. Gears tick beyond it." };
      }
      return { ok: false, text: "Locked. A copper lock wants a copper key, and Noor keeps it on her belt." };
    }
    case "vault-clock": {
      if (!beliefDecided(state, "keeper.clock") && !state.flags.clockSet) {
        return { ok: false, text: "Anselm hovers. \"The clock keeps the hour I keep.\" Tell him what hour that is." };
      }
      if (state.flags.clockSet) return { ok: true, text: "The clock ticks true now, hands steady on dawn." };
      state.flags.clockSet = true;
      award(state, "useOn", "wound the vault clock");
      return { ok: true, text: "You wind the clock. Its hands settle, relieved, on the true hour." };
    }
    case "vault-bell": {
      if (!state.flags.clockSet) {
        return { ok: false, text: "The vault bell rings whatever hour the clock believes. Set the clock first." };
      }
      return tuneBell(state, "vault", "The vault bell strikes the true hour, and every gear in the room agrees.");
    }
    case "garden-hive": {
      if (state.flags.beesCaught) return { ok: true, text: "The hive hums on, a few bees lighter and none the worse." };
      return { ok: false, text: "Sleeping bees. Waking them bare-handed is a story that ends with stings. A calmed jar, now..." };
    }
    case "garden-soil": {
      if (state.flags.pollinated) return { ok: true, text: "Dawn-bells nod open, gold-throated, pulling the vines aside." };
      if (state.flags.flowersGrown) return { ok: false, text: "Buds, tight as fists. They open for bees, Moss says. Bring bees." };
      return { ok: false, text: "Raked soil, waiting. It wants warm seeds: steamed, the packet said." };
    }
    case "garden-bell": {
      if (!state.flags.pollinated) {
        return { ok: false, text: "The bell hides in unopened vines. Pollinated flowers would pull them aside." };
      }
      return tuneBell(state, "garden", "You ring the garden bell through a curtain of opening dawn-bells.");
    }
    case "gate-dawn-bell": {
      const count = bellsTuned(state);
      if (count < 5) {
        return { ok: false, text: `The Dawn Bell waits. ${count} of 5 town bells ring true; it wants all five.` };
      }
      return { ok: true, finale: true, text: "Five bells answer. The sun is listening. What will Ternwick believe at sunrise?" };
    }
    default:
      return { ok: false, text: "Nothing happens. The town believes in better ideas." };
  }
}

// Using a carried object on a hotspot.
export function useItemOn(state, itemId, hotspotId) {
  const pair = `${itemId}->${hotspotId}`;
  switch (pair) {
    case "brass-clapper->loft-bell-frame": {
      if (state.flags.clapperFitted) return { ok: true, text: "The clapper already hangs true." };
      state.flags.clapperFitted = true;
      removeItem(state, "brass-clapper");
      award(state, "useOn", "fitted the clapper");
      return { ok: true, text: "The clapper seats with a soft bronze click. The bell has its voice back. Now Odo must believe it may speak." };
    }
    case "sealed-letter->market-sef": {
      return { ok: true, talk: "sef", text: "You hold out the sealed letter. Sef's eyes go to the ribbon first." };
    }
    case "thimble->yard-ila": {
      return { ok: true, talk: "ila", text: "You hold out the thimble. Ila's whole face changes." };
    }
    case "kettle->barge-tap": {
      return useHotspot(state, "barge-tap");
    }
    case "kettle->barge-bell": {
      if (!state.flags.kettleFilled) return { ok: false, text: "An empty kettle persuades nobody. Fill it at the tap." };
      if (state.flags.bargeSteamed) return { ok: true, text: "The bell is already clean and bright." };
      state.flags.bargeSteamed = true;
      award(state, "useOn", "steamed the barge bell");
      return { ok: true, text: "Steam blooms over the green crust. It sighs, slides, and lets the bronze shine. Ring it." };
    }
    case "copper-key->market-vault-door": {
      if (state.flags.vaultOpen) return { ok: true, travel: "vault", text: "Already open. In you go." };
      state.flags.vaultOpen = true;
      award(state, "useOn", "unlocked the vault");
      return { ok: true, travel: "vault", text: "The copper key turns like it was oiled by promises. The Clock Vault opens." };
    }
    case "tide-chart->vault-clock": {
      if (!beliefDecided(state, "keeper.clock")) {
        return { ok: false, text: "Anselm shakes his head. \"Charts are for sailors.\" Tell him about his own notes first." };
      }
      if (state.flags.clockSet) return { ok: true, text: "Chart and clock already agree." };
      state.flags.clockSet = true;
      award(state, "useOn", "set the clock by the chart");
      return { ok: true, text: "Chart beside clock, minute by minute, you walk the hands home to true dawn." };
    }
    case "tide-chart->market-sef": {
      return { ok: true, talk: "sef", text: "You unroll the chart. Sef reads print the way sailors read weather." };
    }
    case "tide-chart->barge-noor": {
      return { ok: true, talk: "noor", text: "You show Noor the tide table. She reads it twice, lips moving." };
    }
    case "bee-jar->garden-hive": {
      if (state.flags.beesCaught) return { ok: true, text: "The jar already hums with its passengers." };
      if (!state.flags.jarCalmed) {
        return { ok: false, text: "Bare jar, waking bees: a short story. Drape the smoke-sweet scarf over it first (combine scarf + jar)." };
      }
      state.flags.beesCaught = true;
      award(state, "useOn", "caught the bees");
      return { ok: true, text: "Smoke-sweet and patient, you scoop a drowsy handful of bees into the jar. They settle like embers." };
    }
    case "silk-scarf->garden-hive": {
      return { ok: false, text: "The scarf calms the jar, not the hive. Combine scarf + bee jar in your satchel." };
    }
    case "steamed-seeds->garden-soil": {
      if (state.flags.flowersGrown) return { ok: true, text: "The bed is already sprouting." };
      state.flags.flowersGrown = true;
      removeItem(state, "steamed-seeds");
      award(state, "useOn", "planted the dawn-bells");
      return { ok: true, text: "Warm seeds into warm soil. The bed shivers, and green fists push up: buds, tight and promising." };
    }
    case "bee-jar->garden-soil": {
      if (!state.flags.flowersGrown) return { ok: false, text: "No flowers yet. Bees cannot pollinate good intentions. Plant the steamed seeds first." };
      if (!state.flags.beesCaught) return { ok: false, text: "An empty jar pollinates nothing. Catch bees at the hive first." };
      if (state.flags.pollinated) return { ok: true, text: "The dawn-bells already stand open." };
      state.flags.pollinated = true;
      award(state, "useOn", "pollinated the dawn-bells");
      return { ok: true, text: "You lift the lid. Bees drift flower to flower, and the dawn-bells open gold, pulling the vines off the garden bell." };
    }
    default:
      return { ok: false, text: "That does not belong there. Ternwick believes in better ideas." };
  }
}

// Side effects a dialogue choice can trigger.
export function applyDialogueEffect(state, effect) {
  switch (effect) {
    case "give-clapper": {
      removeItem(state, "thimble");
      if (!state.inventory.includes("brass-clapper")) {
        giveItem(state, "brass-clapper");
        award(state, "take", "received the brass clapper");
      }
      return "Ila presses the brass clapper into your hands.";
    }
    case "give-chart": {
      removeItem(state, "sealed-letter");
      if (!state.inventory.includes("tide-chart")) {
        giveItem(state, "tide-chart");
        award(state, "take", "received the tide chart");
      }
      return "Sef hands over the Tide Chart, printed hours and all.";
    }
    case "give-key": {
      if (!state.inventory.includes("copper-key")) {
        giveItem(state, "copper-key");
        award(state, "take", "received the copper key");
      }
      return "Noor unhooks the copper key and gives it to you.";
    }
    default:
      return "";
  }
}
