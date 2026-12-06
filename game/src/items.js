// Inventory objects and their combinations.
// Twelve distinct objects can be carried. Three pairs combine into new
// tools; the rest earn their keep by being used on the right hotspot.

export const ITEMS = {
  "wax-tablet": {
    name: "Wax Tablet",
    look: "Odo's order for the market, pressed in warm wax. It needs a ribbon seal.",
    glyph: "tablet",
    colour: "#e8c87a",
  },
  "thimble": {
    name: "Brass Thimble",
    look: "Ila's thimble, dented by a thousand nets. She would know it blindfold.",
    glyph: "thimble",
    colour: "#c9973f",
  },
  "blue-ribbon": {
    name: "Blue Ribbon",
    look: "Sef cannot sell it fast enough. He swears blue ribbon curdles luck.",
    glyph: "ribbon",
    colour: "#4a7fc9",
  },
  "seed-packet": {
    name: "Seed Packet",
    look: "Dawn-bells, the packet says. Sow warm, or they sleep through spring.",
    glyph: "seeds",
    colour: "#7fae4c",
  },
  "brass-clapper": {
    name: "Brass Clapper",
    look: "The loft bell's missing voice, fished out of Ila's nets.",
    glyph: "clapper",
    colour: "#d9a441",
  },
  "sealed-letter": {
    name: "Sealed Letter",
    look: "Wax tablet tied with blue ribbon. Sef respects a proper seal.",
    glyph: "letter",
    colour: "#efe0b8",
  },
  "tide-chart": {
    name: "Tide Chart",
    look: "Printed hours for dawn, tide and market bell. Facts, in ink, that anyone may check.",
    glyph: "chart",
    colour: "#bcd3e8",
  },
  "kettle": {
    name: "Copper Kettle",
    look: "Noor's kettle. Empty it is a drum; filled and steaming it is a tool.",
    glyph: "kettle",
    colour: "#b87333",
  },
  "silk-scarf": {
    name: "Silk Scarf",
    look: "Smells faintly of woodsmoke. Bees grow thoughtful around smoke.",
    glyph: "scarf",
    colour: "#c95f7a",
  },
  "copper-key": {
    name: "Copper Key",
    look: "Heavy as a promise. The vault door has waited all night for it.",
    glyph: "key",
    colour: "#c9973f",
  },
  "bee-jar": {
    name: "Bee Jar",
    look: "A jam jar with a punched lid. Empty, it waits. Full, it hums.",
    glyph: "jar",
    colour: "#f0d060",
  },
  "steamed-seeds": {
    name: "Steamed Seeds",
    look: "Dawn-bell seeds woken by kettle steam. They want soil, quickly.",
    glyph: "sprout",
    colour: "#5f9e3f",
  },
};

export const COMBINATIONS = [
  {
    a: "wax-tablet",
    b: "blue-ribbon",
    makes: "sealed-letter",
    consumes: ["wax-tablet", "blue-ribbon"],
    text: "You tie the ribbon round the wax and press your thumb into the seal. A proper letter.",
  },
  {
    a: "kettle",
    b: "seed-packet",
    makes: "steamed-seeds",
    consumes: ["seed-packet"],
    needsFlag: "kettleFilled",
    blockedText: "Cold seeds in a cold kettle. The packet said: sow warm. Fill the kettle first.",
    text: "Steam sighs through the packet. Inside, the dawn-bell seeds stir and split.",
  },
  {
    a: "silk-scarf",
    b: "bee-jar",
    makes: null,
    setsFlag: "jarCalmed",
    consumes: [],
    text: "You drape the smoke-sweet scarf over the jar mouth. Whatever goes in now will go in calmly.",
  },
];

export function findCombination(firstId, secondId) {
  return COMBINATIONS.find(
    (c) =>
      (c.a === firstId && c.b === secondId) || (c.a === secondId && c.b === firstId),
  );
}

export function itemName(itemId) {
  return ITEMS[itemId] ? ITEMS[itemId].name : itemId;
}
