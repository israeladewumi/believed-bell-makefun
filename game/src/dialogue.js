// Conversations in Ternwick, where everyone believes the last thing told.
// Each choice that matters writes a belief into the Sayings Journal: a truth
// (worth more, and it raises the score multiplier) or a lie (faster, and it
// follows Wren to the Dawn Gate). Truths usually need a clue or an object
// first; lies are always available, which is exactly their temptation.

export const DIALOGUES = {
  odo: {
    speaker: "Master Odo",
    greeting: "Wren. The loft bell has no voice and dawn has no patience. They say the bell is cursed. What do you say?",
    choices: [
      {
        id: "odo-curse-truth",
        text: "No curse, Master. Look: the rope frayed and the clapper slipped its pin.",
        needsClue: "frayed-rope",
        belief: { slot: "odo.curse", kind: "truth", text: "The rope frayed; there is no curse." },
        reply: "Frayed... aye. Threads, not omens. Fit a clapper, then, and let us hear her.",
      },
      {
        id: "odo-curse-lie",
        text: "I lifted the curse at midnight. Salt, string, the whole rite.",
        belief: { slot: "odo.curse", kind: "lie", text: "Wren lifted the curse at midnight." },
        reply: "Lifted it? Then fit the clapper quickly, before it thinks of returning.",
      },
      {
        id: "odo-dawn-truth",
        text: "Dawn comes at the chart's hour, Master, bells or no bells. We ring to meet it, not to summon it.",
        needsClue: "dawn-coming",
        belief: { slot: "odo.dawn", kind: "truth", text: "Dawn keeps the chart's hour." },
        reply: "Meet it, then. A founder should know his own sunrise.",
      },
      {
        id: "odo-dawn-lie",
        text: "Dawn waits for your say-so, Master. The sun takes orders from this loft.",
        belief: { slot: "odo.dawn", kind: "lie", text: "The sun takes orders from the loft." },
        reply: "Hah. Then my say-so is: hurry.",
      },
      {
        id: "odo-tablet",
        text: "About the wax tablet on your bench...",
        reply: "My market order. Seal it with ribbon, or Sef will use it to prop his stall. Then he will hand over the Tide Chart.",
      },
    ],
  },
  ila: {
    speaker: "Ila the net-mender",
    greeting: "Mind the nets, Wren. Something brass rang in them last week and I have not slept since. Brass draws storms, everyone knows.",
    choices: [
      {
        id: "ila-thimble",
        text: "Your thimble, Ila. Found it in Odo's loft. Trade you for the brass thing in your nets?",
        needsItem: "thimble",
        belief: { slot: "ila.brass", kind: "truth", text: "Brass in a net is lost property, not weather." },
        effect: "give-clapper",
        reply: "My thimble! And the brass thing is a bell clapper, look. Take it. Lost property, that is all it ever was.",
      },
      {
        id: "ila-brass-lie",
        text: "Brass keeps storms off, Ila. That clapper was guarding your nets. I will guard it now.",
        belief: { slot: "ila.brass", kind: "lie", text: "Brass keeps storms off the nets." },
        effect: "give-clapper",
        reply: "Guarding them... then guard it well, Wren. And keep the storms on your side of the lane.",
      },
      {
        id: "ila-storm-truth",
        text: "Last spring's storm came off the cloud-sea, Ila. The nets rang because the wind shook them, not the other way round.",
        needsClue: "clapper-in-nets",
        belief: { slot: "ila.storm", kind: "truth", text: "Wind shook the nets; the storm came from the sea." },
        reply: "Wind first, ringing after. Aye. That order of things I can live with.",
      },
      {
        id: "ila-storm-lie",
        text: "The storm came because someone rang a spoon at midnight. I have it on good authority.",
        belief: { slot: "ila.storm", kind: "lie", text: "A spoon rung at midnight called the storm." },
        reply: "A spoon! I knew it. No cutlery after dark in this yard, hear me?",
      },
    ],
  },
  sef: {
    speaker: "Sef the stallholder",
    greeting: "Ribbons! Seeds! Certainty! Blue ribbon curdles luck, the market opens when I say, and I am never wrong before breakfast.",
    choices: [
      {
        id: "sef-letter",
        text: "Odo's order, Sef. Sealed with ribbon, pressed in wax. The Tide Chart, if you please.",
        needsItem: "sealed-letter",
        belief: { slot: "sef.ribbon", kind: "truth", text: "A sealed order outranks a superstition." },
        effect: "give-chart",
        reply: "A proper seal... Fine. The chart is yours. And take the ribbon's luck with you, whatever it is.",
      },
      {
        id: "sef-dawn-truth",
        text: "The chart prints true dawn, Sef, and your own notice board says the bell rings at true dawn. Ring it and open.",
        needsItem: "tide-chart",
        belief: { slot: "sef.dawn", kind: "truth", text: "The market bell rings at the chart's dawn." },
        reply: "My own board against me. Ring the bell, Wren. The market opens at true dawn.",
      },
      {
        id: "sef-dawn-lie",
        text: "The chart moved dawn earlier this year, Sef. The bell is already late.",
        belief: { slot: "sef.dawn", kind: "lie", text: "The chart moved dawn earlier." },
        reply: "Earlier? Then ring it before the customers believe I am slow!",
      },
      {
        id: "sef-ribbon-lie",
        text: "Blue ribbon scares the tax man, Sef. That is its whole purpose.",
        belief: { slot: "sef.ribbon", kind: "lie", text: "Blue ribbon scares the tax man." },
        reply: "Scares him? Then blue is my best colour. Wren, you are a treasure.",
      },
    ],
  },
  noor: {
    speaker: "Captain Noor",
    greeting: "Tea, Wren? The vault key stays on my belt until someone explains the flood down there. I will not drown a clock.",
    choices: [
      {
        id: "noor-vault-truth",
        text: "No flood, Captain. The chart's tide table and Anselm's dry notes agree: the vault floor is dry as toast.",
        needsItem: "tide-chart",
        belief: { slot: "noor.vault", kind: "truth", text: "The vault is dry; the chart and notes agree." },
        effect: "give-key",
        reply: "Dry as toast. Take the key, then, and tell Anselm his clock is wanted.",
      },
      {
        id: "noor-vault-lie",
        text: "The vault dried overnight, Captain. I checked at midnight. Bone dry, smells of cedar.",
        belief: { slot: "noor.vault", kind: "lie", text: "The vault dried overnight." },
        effect: "give-key",
        reply: "Cedar, is it. Well. The key is yours. Mind you bring back a dry story.",
      },
      {
        id: "noor-dawn-truth",
        text: "Sail at the chart's hour, Captain. The grey seam on the cloud-sea says dawn keeps its appointments.",
        needsClue: "dawn-coming",
        belief: { slot: "noor.dawn", kind: "truth", text: "The barge sails at the chart's hour." },
        reply: "Appointments kept. I like a sky that behaves. Tea first, then dawn.",
      },
      {
        id: "noor-dawn-lie",
        text: "The harbourmaster moved sailing to first bell. Word came down an hour ago.",
        belief: { slot: "noor.dawn", kind: "lie", text: "Sailing moved to first bell." },
        reply: "First bell! Then pour faster, Wren, and hold my tea.",
      },
    ],
  },
  keeper: {
    speaker: "Keeper Anselm",
    greeting: "Mind the gears. The vault clock keeps the town's hour, and I keep the clock. Unless you have come to tell me otherwise.",
    choices: [
      {
        id: "keeper-clock-truth",
        text: "Your own notes, Anselm: the clock drifts nine minutes a week. Set it by the Tide Chart and the bell rings true.",
        needsClue: "clock-truth",
        belief: { slot: "keeper.clock", kind: "truth", text: "The clock drifts; reset it by the chart." },
        reply: "My own handwriting. Drifts nine minutes... Set it by the chart, Wren. Gently.",
      },
      {
        id: "keeper-clock-lie",
        text: "Your clock is perfect, Anselm. It told me so itself, twice.",
        belief: { slot: "keeper.clock", kind: "lie", text: "The clock is perfect and said so." },
        reply: "Twice! Then wind it and let the bell agree with it.",
      },
      {
        id: "keeper-key-truth",
        text: "The key came from Noor's belt by her own hand, Anselm. Key-holders knock twice; I knocked twice.",
        needsItem: "copper-key",
        belief: { slot: "keeper.key", kind: "truth", text: "Noor lent the key; Wren knocked twice." },
        reply: "Twice. I counted. Proper. The vault is yours to wind.",
      },
      {
        id: "keeper-key-lie",
        text: "The key chose me in a dream, Anselm. It rolled across the floor and stopped at my boot.",
        belief: { slot: "keeper.key", kind: "lie", text: "The key chose Wren in a dream." },
        reply: "A key with judgement. Who am I to argue with a dream?",
      },
    ],
  },
  gardener: {
    speaker: "Moss the gardener",
    greeting: "Softly, Wren. The bees are dreaming and dawn-bells are shy. Tell me something true about my garden.",
    choices: [
      {
        id: "gardener-bees-truth",
        text: "Smoke-calmed bees do not sting, Moss. The scarf on the jar proves it: calm in, calm out.",
        needsFlag: "jarCalmed",
        belief: { slot: "gardener.bees", kind: "truth", text: "Smoke-calmed bees do not sting." },
        reply: "Calm in, calm out. That is bee law and garden law. Carry them gently.",
      },
      {
        id: "gardener-bees-lie",
        text: "Bees sting only liars, Moss. You are perfectly safe, and so am I.",
        belief: { slot: "gardener.bees", kind: "lie", text: "Bees sting only liars." },
        reply: "Only liars! Then we are two honest gardeners. Mind the hive all the same.",
      },
      {
        id: "gardener-dawn-truth",
        text: "The garden wakes when the flowers open, Moss, and the flowers open for bees. We are nearly there.",
        needsFlag: "flowersGrown",
        belief: { slot: "gardener.dawn", kind: "truth", text: "Flowers open for bees; then the garden wakes." },
        reply: "Nearly there. The vines can feel it. So can I.",
      },
      {
        id: "gardener-dawn-lie",
        text: "The garden wakes when you whistle, Moss. It has been waiting for a tune.",
        belief: { slot: "gardener.dawn", kind: "lie", text: "The garden wakes at Moss's whistle." },
        reply: "A tune! Then I shall whistle the dawn in myself. Later. Softly.",
      },
    ],
  },
};

export function choiceAvailable(state, choice) {
  if (choice.needsClue && !state.clues[choice.needsClue]) return false;
  if (choice.needsItem && !state.inventory.includes(choice.needsItem)) return false;
  if (choice.needsFlag && !state.flags[choice.needsFlag]) return false;
  if (choice.belief && state.beliefs[choice.belief.slot]?.decided) return false;
  return true;
}

export function availableChoices(state, npcId) {
  const tree = DIALOGUES[npcId];
  if (!tree) return [];
  return tree.choices.filter((choice) => choiceAvailable(state, choice));
}
