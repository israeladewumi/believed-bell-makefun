// The seven rooms of Ternwick, the sky-harbour town above the clouds.
// Each room names its painter, its walking floor and its neighbours.

export const ROOMS = {
  loft: {
    name: "Bell Loft",
    subtitle: "Master Odo's workshop, smelling of hot bronze",
    floorY: 348,
    walkMinX: 90,
    walkMaxX: 1190,
    painter: "paintLoft",
  },
  market: {
    name: "Market Row",
    subtitle: "Stalls opening under paper lanterns",
    floorY: 352,
    walkMinX: 70,
    walkMaxX: 1210,
    painter: "paintMarket",
  },
  yard: {
    name: "Net-Mender's Yard",
    subtitle: "Ila's nets strung like harp strings",
    floorY: 350,
    walkMinX: 90,
    walkMaxX: 1190,
    painter: "paintYard",
  },
  barge: {
    name: "Tea Barge",
    subtitle: "Captain Noor's deck, kettle always on",
    floorY: 346,
    walkMinX: 80,
    walkMaxX: 1200,
    painter: "paintBarge",
  },
  vault: {
    name: "Clock Vault",
    subtitle: "Anselm keeps the town's one true hour",
    floorY: 350,
    walkMinX: 100,
    walkMaxX: 1180,
    painter: "paintVault",
  },
  garden: {
    name: "Rooftop Garden",
    subtitle: "Moss grows dawn-bells above the harbour",
    floorY: 348,
    walkMinX: 80,
    walkMaxX: 1200,
    painter: "paintGarden",
  },
  gate: {
    name: "Dawn Gate",
    subtitle: "Five bells, one sunrise, no second chances",
    floorY: 352,
    walkMinX: 110,
    walkMaxX: 1170,
    painter: "paintGate",
  },
};

export const ROOM_ORDER = ["loft", "market", "yard", "barge", "vault", "garden", "gate"];

export function roomName(roomId) {
  return ROOMS[roomId] ? ROOMS[roomId].name : roomId;
}
