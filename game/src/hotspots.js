// Every clickable thing in Ternwick, room by room: 48 hotspots in all.
// A hotspot says where it sits, what its label reads, where Wren stands to
// use it, and what kind of answer it gives: look, take, talk, exit or use.
// Twelve of them carry a readable clue (CLUE_IDS below).

export const HOTSPOTS = [
  // ---- Bell Loft -------------------------------------------------------
  { id: "loft-bell-frame", room: "loft", x: 520, y: 60, w: 240, h: 190, label: "Loft Bell (no clapper)", standX: 640, kind: "use", look: "The great loft bell hangs silent. Its clapper is gone, and Odo calls that a curse." },
  { id: "loft-rope", room: "loft", x: 770, y: 90, w: 46, h: 210, label: "Frayed Bell Rope", standX: 760, kind: "look", clue: "frayed-rope", look: "The rope is frayed to threads where it rubs the beam. No curse. Just wear, and a clapper that slipped its pin." },
  { id: "loft-odo", room: "loft", x: 300, y: 190, w: 110, h: 160, label: "Master Odo", standX: 430, kind: "talk", npc: "odo", look: "Master Odo, bell-founder, beard full of bronze dust. He believes what he is told, like everyone here." },
  { id: "loft-tablet", room: "loft", x: 150, y: 270, w: 90, h: 44, label: "Wax Tablet", standX: 210, kind: "take", item: "wax-tablet", look: "Odo's market order, pressed in wax. Unsealed, Sef will not read it." },
  { id: "loft-thimble", room: "loft", x: 920, y: 278, w: 60, h: 36, label: "Brass Thimble", standX: 940, kind: "take", item: "thimble", look: "Ila's thimble, left here after mending the loft curtains. She has been pricking her thumbs since." },
  { id: "loft-window", room: "loft", x: 1030, y: 60, w: 170, h: 150, label: "Loft Window", standX: 1100, kind: "look", clue: "dawn-coming", look: "Through the window: cloud-sea, lanterns, and the first grey seam of dawn. The bells must ring before it opens." },
  { id: "loft-exit-market", room: "loft", x: 1150, y: 230, w: 110, h: 130, label: "Stairs to Market Row", standX: 1160, kind: "exit", to: "market", look: "Stairs down to Market Row, where Sef is already arguing with the dark." },
  { id: "loft-exit-gate", room: "loft", x: 20, y: 230, w: 110, h: 130, label: "Ladder to Dawn Gate", standX: 120, kind: "exit", to: "gate", look: "The ladder to the Dawn Gate. Five tuned bells, then one sunrise to ring in." },
  { id: "loft-castings", room: "loft", x: 60, y: 90, w: 170, h: 110, label: "Small Castings", standX: 170, kind: "look", clue: "bronze-sound", look: "Three small bells from the new pour, hung to cool. You tap one with a knuckle: it sings, clear and true. Sound bronze, whatever Odo fears." },

  // ---- Market Row ------------------------------------------------------
  { id: "market-sef", room: "market", x: 430, y: 185, w: 115, h: 165, label: "Sef the Stallholder", standX: 560, kind: "talk", npc: "sef", look: "Sef sells ribbons, seeds and opinions. Today he is certain about all three." },
  { id: "market-ribbon", room: "market", x: 300, y: 275, w: 95, h: 40, label: "Blue Ribbon", standX: 360, kind: "take", item: "blue-ribbon", look: "A spool of blue ribbon. Sef would pay you to take it. Blue curdles luck, he says." },
  { id: "market-seeds", room: "market", x: 560, y: 275, w: 95, h: 40, label: "Seed Packet", standX: 600, kind: "take", item: "seed-packet", look: "Dawn-bell seeds. Sow warm, says the packet, or they sleep through spring." },
  { id: "market-bell", room: "market", x: 760, y: 80, w: 150, h: 150, label: "Market Bell", standX: 830, kind: "use", look: "The market bell. Sef rings it when he believes the market may open, and not one minute before." },
  { id: "market-board", room: "market", x: 960, y: 120, w: 150, h: 130, label: "Notice Board", standX: 1010, kind: "look", clue: "market-rule", look: "NOTICE: The market opens at the market bell. The bell rings at true dawn. By order of the Tide Chart." },
  { id: "market-exit-loft", room: "market", x: 20, y: 230, w: 100, h: 130, label: "Stairs to Bell Loft", standX: 120, kind: "exit", to: "loft", look: "Back up to Odo's loft." },
  { id: "market-exit-yard", room: "market", x: 1150, y: 230, w: 110, h: 130, label: "Lane to Net Yard", standX: 1150, kind: "exit", to: "yard", look: "A lane smelling of tar and salt, down to Ila's yard." },
  { id: "market-exit-barge", room: "market", x: 1130, y: 60, w: 130, h: 110, label: "Gangplank to Tea Barge", standX: 1130, kind: "exit", to: "barge", look: "The gangplank to Noor's tea barge, rocking gently on cloud." },
  { id: "market-vault-door", room: "market", x: 130, y: 120, w: 130, h: 230, label: "Vault Door (copper lock)", standX: 270, kind: "use", look: "The Clock Vault door. A copper lock, a copper key somewhere, and Anselm inside with the town's one true hour." },
  { id: "market-seed-sacks", room: "market", x: 700, y: 262, w: 92, h: 46, label: "Seed Sacks", standX: 735, kind: "look", clue: "seed-warmth", look: "Sacks of dawn-bell seed stacked by the stall. The print on every sack reads the same: SOW WARM, OR THEY SLEEP THROUGH SPRING." },
  { id: "market-bunting", room: "market", x: 320, y: 112, w: 130, h: 42, label: "Dawn Bunting", standX: 420, kind: "look", look: "Paper bunting strung for dawn market, red and gold. Sef hangs it the night before, then pretends the market opens by accident." },

  // ---- Net-Mender's Yard ----------------------------------------------
  { id: "yard-ila", room: "yard", x: 560, y: 190, w: 115, h: 160, label: "Ila the Net-Mender", standX: 690, kind: "talk", npc: "ila", look: "Ila mends nets and holds strong views on brass. Both are storm-related." },
  { id: "yard-nets", room: "yard", x: 150, y: 110, w: 330, h: 190, label: "Fishing Nets", standX: 320, kind: "look", clue: "clapper-in-nets", look: "Something heavy snagged in the nets last week, Ila said. Something that rang when the wind shook it." },
  { id: "yard-exit-market", room: "yard", x: 1150, y: 230, w: 110, h: 130, label: "Lane to Market Row", standX: 1150, kind: "exit", to: "market", look: "Back to the lanterns of Market Row." },
  { id: "yard-mended-net", room: "yard", x: 700, y: 148, w: 164, h: 150, label: "Mended Net", standX: 782, kind: "look", clue: "net-knots", look: "Last spring's torn net, mended with double knots and a patch of green twine. Ila's work held through the gale that tore the singles beside it." },

  // ---- Tea Barge -------------------------------------------------------
  { id: "barge-noor", room: "barge", x: 820, y: 185, w: 115, h: 160, label: "Captain Noor", standX: 800, kind: "talk", npc: "noor", look: "Captain Noor pours tea for the whole harbour and keeps the copper key on her belt." },
  { id: "barge-kettle", room: "barge", x: 300, y: 265, w: 95, h: 50, label: "Copper Kettle", standX: 350, kind: "take", item: "kettle", look: "Noor's kettle, polished by steam and gossip. She lends it to anyone with a plan." },
  { id: "barge-tap", room: "barge", x: 470, y: 200, w: 70, h: 120, label: "Rainwater Tap", standX: 500, kind: "use", look: "A rainwater tap over a barrel. Cold, clean, and exactly kettle-sized." },
  { id: "barge-bell", room: "barge", x: 140, y: 70, w: 140, h: 140, label: "Barge Bell (green crust)", standX: 220, kind: "use", look: "The barge bell wears a crust of green harbour-mould. It would ring like a bucket. Steam might persuade it." },
  { id: "barge-scarf", room: "barge", x: 1020, y: 250, w: 100, h: 55, label: "Silk Scarf", standX: 1050, kind: "take", item: "silk-scarf", look: "A silk scarf left by a passenger. It smells of woodsmoke, which bees find calming." },
  { id: "barge-exit-market", room: "barge", x: 20, y: 230, w: 100, h: 130, label: "Gangplank to Market", standX: 120, kind: "exit", to: "market", look: "Back across the gangplank to Market Row." },
  { id: "barge-exit-garden", room: "barge", x: 1150, y: 60, w: 110, h: 120, label: "Rope Bridge to Garden", standX: 1140, kind: "exit", to: "garden", look: "A rope bridge to Moss's rooftop garden, swaying over the cloud-sea." },
  { id: "barge-tea-chest", room: "barge", x: 698, y: 262, w: 84, h: 44, label: "Tea Chest", standX: 738, kind: "look", clue: "tea-leaf", look: "Noor's tea chest, stencilled in her own hand: CLOUD-LEAF, RAINWATER, NOTHING ELSE. The harbour's great secret, printed on the box." },

  // ---- Clock Vault -----------------------------------------------------
  { id: "vault-keeper", room: "vault", x: 300, y: 190, w: 115, h: 160, label: "Keeper Anselm", standX: 430, kind: "talk", npc: "keeper", look: "Anselm winds the vault clock and believes, firmly, whatever he was last told about it." },
  { id: "vault-clock", room: "vault", x: 540, y: 50, w: 200, h: 230, label: "Vault Clock", standX: 640, kind: "use", look: "The town clock. Its hands point at an hour nobody can name. The Tide Chart could name it." },
  { id: "vault-bell", room: "vault", x: 850, y: 90, w: 150, h: 150, label: "Vault Bell", standX: 920, kind: "use", look: "The vault bell rings the hour the clock believes in. Set the clock true, and the bell follows." },
  { id: "vault-chart-table", room: "vault", x: 1030, y: 260, w: 140, h: 60, label: "Chart Table", standX: 1060, kind: "look", clue: "clock-truth", look: "Anselm's notes: 'Clock drifts nine minutes a week. Reset against the Tide Chart at dawn.' He wrote it himself." },
  { id: "vault-exit-market", room: "vault", x: 20, y: 230, w: 100, h: 130, label: "Door to Market Row", standX: 120, kind: "exit", to: "market", look: "Out to Market Row, blinking in the lantern light." },
  { id: "vault-oil-can", room: "vault", x: 768, y: 258, w: 74, h: 48, label: "Oil Can and Tins", standX: 802, kind: "look", clue: "gear-oil", look: "Anselm's oil can, still warm from his hand, beside a row of dated tins: one a week, every week, back to spring. The gear teeth shine with fresh oil." },

  // ---- Rooftop Garden --------------------------------------------------
  { id: "garden-moss", room: "garden", x: 240, y: 195, w: 115, h: 155, label: "Moss the Gardener", standX: 370, kind: "talk", npc: "gardener", look: "Moss grows dawn-bells and talks to bees like neighbours. The bees, mostly, listen." },
  { id: "garden-hive", room: "garden", x: 520, y: 150, w: 120, h: 130, label: "Bee Hive", standX: 600, kind: "use", look: "A hive humming in its sleep. Dawn bees sting, Moss says, unless smoke tells them a calmer story." },
  { id: "garden-soil", room: "garden", x: 720, y: 280, w: 220, h: 60, label: "Flower Bed", standX: 820, kind: "use", look: "Rich dark soil, raked and ready. It wants warm seeds and a visit from bees." },
  { id: "garden-jar", room: "garden", x: 1000, y: 270, w: 80, h: 50, label: "Bee Jar", standX: 1020, kind: "take", item: "bee-jar", look: "A jam jar with a punched lid, kept for bee errands." },
  { id: "garden-bell", room: "garden", x: 1080, y: 70, w: 140, h: 140, label: "Garden Bell (in the vines)", standX: 1090, kind: "use", look: "The garden bell hides in unopened dawn-bell vines. Pollinated flowers would pull the vines aside." },
  { id: "garden-exit-barge", room: "garden", x: 20, y: 230, w: 100, h: 130, label: "Rope Bridge to Barge", standX: 120, kind: "exit", to: "barge", look: "Back over the rope bridge to Noor's barge." },
  { id: "garden-rain-barrel", room: "garden", x: 122, y: 258, w: 82, h: 70, label: "Rain Barrel", standX: 214, kind: "look", clue: "rain-barrel", look: "A barrel of caught cloud-rain, full to the brim. Every vine on the trellis leans toward it, thirsty as a rumour." },

  // ---- Dawn Gate -------------------------------------------------------
  { id: "gate-dawn-bell", room: "gate", x: 510, y: 140, w: 260, h: 195, label: "The Dawn Bell", standX: 640, kind: "use", look: "The Dawn Bell. Five tuned bells answer it, and then the sun does. Ring it when the town is ready to believe." },
  { id: "gate-view", room: "gate", x: 900, y: 80, w: 260, h: 170, label: "Cloud-Sea View", standX: 1000, kind: "look", clue: "sunrise-near", look: "The cloud-sea is turning gold at the edges. Whatever the town believes at sunrise, it will believe all day." },
  { id: "gate-exit-loft", room: "gate", x: 20, y: 230, w: 110, h: 130, label: "Ladder to Bell Loft", standX: 130, kind: "exit", to: "loft", look: "Down the ladder to Odo's loft." },
];

// The twelve readable clues hidden across the seven rooms. Truths stand
// on these; the HUD counts them as CLUES x/12.
export const CLUE_IDS = HOTSPOTS.filter((h) => h.clue).map((h) => h.clue);
export const CLUE_TOTAL = CLUE_IDS.length;

export function hotspotsInRoom(roomId) {
  return HOTSPOTS.filter((h) => h.room === roomId);
}

export function hotspotById(id) {
  return HOTSPOTS.find((h) => h.id === id) ?? null;
}

export function hotspotAt(roomId, x, y) {
  const list = hotspotsInRoom(roomId);
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}
