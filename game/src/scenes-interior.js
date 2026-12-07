// Painted scenes for Ternwick's far side: Captain Noor's tea barge, the
// Clock Vault, Moss's rooftop garden, and the Dawn Gate where the town
// decides what sunrise means. State shows in the paint: a steamed bell
// shines, a set clock steadies, pollinated flowers open gold. Small
// hand-made details (a cross-stitched sail patch, dated oil tins) keep
// every room feeling lived in at thumbnail size.

import { dawnSky, speckle, hatch, cloudSea, lantern, bellShape, drawFigure, woodenFloor, makeRng, airship, bunting, crateStack, gull } from "./paint.js";

export function paintBarge(ctx, state, t) {
  dawnSky(ctx, 1280, 372, "#f6c177", "#eda25e", "#dd7e5e");
  airship(ctx, 215, 66, 0.58, t);
  gull(ctx, 430, 58, 0.85);
  gull(ctx, 1010, 50, 0.75);
  cloudSea(ctx, 300, 1280, 23);
  // hull and deck
  ctx.fillStyle = "#7a4a28";
  ctx.beginPath();
  ctx.moveTo(60, 372);
  ctx.lineTo(140, 300);
  ctx.lineTo(1140, 300);
  ctx.lineTo(1220, 372);
  ctx.closePath();
  ctx.fill();
  woodenFloor(ctx, 332, 1280, 40, 9);
  // mast, sail, rigging
  ctx.fillStyle = "#5a3a22";
  ctx.fillRect(628, 30, 14, 300);
  ctx.fillStyle = "#f3e2c2";
  ctx.beginPath();
  ctx.moveTo(642, 40);
  ctx.quadraticCurveTo(820, 120, 648, 230);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(90,58,34,0.6)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(635, 34);
  ctx.lineTo(160, 300);
  ctx.moveTo(635, 34);
  ctx.lineTo(1120, 300);
  ctx.moveTo(635, 120);
  ctx.lineTo(240, 300);
  ctx.moveTo(635, 120);
  ctx.lineTo(1040, 300);
  ctx.stroke();
  // ratlines up the shrouds, and a stitched patch on the sail
  ctx.lineWidth = 1.4;
  for (let i = 1; i <= 5; i++) {
    const u = i / 6;
    ctx.beginPath();
    ctx.moveTo(635 - 395 * u, 120 + 180 * u);
    ctx.lineTo(635 - 475 * u, 34 + 266 * u);
    ctx.moveTo(635 + 405 * u, 120 + 180 * u);
    ctx.lineTo(635 + 485 * u, 34 + 266 * u);
    ctx.stroke();
  }
  ctx.fillStyle = "#dfc491";
  ctx.fillRect(716, 118, 44, 34);
  ctx.strokeStyle = "#8a5a2a";
  ctx.lineWidth = 1.8;
  ctx.setLineDash([4, 3]);
  ctx.strokeRect(716, 118, 44, 34);
  ctx.setLineDash([]);
  // cross-stitches holding the patch, and a tea-leaf sewn at its heart
  ctx.strokeStyle = "#a83e2e";
  ctx.lineWidth = 1.6;
  for (const sx of [724, 738, 752]) {
    ctx.beginPath();
    ctx.moveTo(sx - 3, 123);
    ctx.lineTo(sx + 3, 129);
    ctx.moveTo(sx + 3, 123);
    ctx.lineTo(sx - 3, 129);
    ctx.moveTo(sx - 3, 143);
    ctx.lineTo(sx + 3, 149);
    ctx.moveTo(sx + 3, 143);
    ctx.lineTo(sx - 3, 149);
    ctx.stroke();
  }
  ctx.fillStyle = "#5f9e3f";
  ctx.beginPath();
  ctx.ellipse(738, 136, 7, 4, -0.5, 0, Math.PI * 2);
  ctx.fill();
  // lanterns hung along the rigging
  lantern(ctx, 430, 196, t, 0.7);
  lantern(ctx, 845, 190, t, 0.7);
  ctx.fillStyle = "#c9553e";
  ctx.beginPath();
  ctx.moveTo(642, 36);
  ctx.lineTo(690, 46);
  ctx.lineTo(642, 58);
  ctx.closePath();
  ctx.fill();
  // barge bell, green crust until steamed
  ctx.fillStyle = "#5a3a22";
  ctx.fillRect(140, 62, 140, 14);
  bellShape(ctx, 152, 78, 116, 112, state.flags.bargeSteamed ? "#d9a441" : "#7a8a5a", state.bells.barge);
  if (!state.flags.bargeSteamed) {
    speckle(ctx, 71, 160, 90, 100, 90, 130, "#4a6a3a", 0.5);
    ctx.fillStyle = "#2e4a1a";
    ctx.font = "bold 13px Georgia, serif";
    ctx.fillText("green crust!", 165, 205);
  }
  // stove and kettle
  ctx.fillStyle = "#4a3a3a";
  ctx.fillRect(280, 296, 120, 44);
  ctx.fillStyle = "#e8836b";
  ctx.beginPath();
  ctx.arc(340, 318, 12, 0, Math.PI * 2);
  ctx.fill();
  if (!state.taken["barge-kettle"]) {
    ctx.fillStyle = "#b87333";
    ctx.beginPath();
    ctx.ellipse(347, 284, 30, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(370, 268, 16, 7);
    ctx.strokeStyle = "#7a4a1e";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(347, 272, 16, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  if (state.flags.kettleFilled) {
    ctx.save();
    ctx.strokeStyle = "rgba(255,250,240,0.8)";
    ctx.lineWidth = 3;
    for (const sx of [330, 347, 364]) {
      ctx.beginPath();
      ctx.moveTo(sx, 250);
      ctx.quadraticCurveTo(sx + Math.sin(t * 2 + sx) * 6, 230, sx, 212);
      ctx.stroke();
    }
    ctx.restore();
  }
  // rainwater tap and barrel
  ctx.fillStyle = "#8a5a34";
  ctx.fillRect(468, 268, 64, 72);
  ctx.strokeStyle = "#5a3a22";
  ctx.strokeRect(468, 268, 64, 72);
  ctx.strokeStyle = "#7a8a9a";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(500, 200);
  ctx.lineTo(500, 232);
  ctx.lineTo(522, 232);
  ctx.stroke();
  ctx.fillStyle = "#4a7fc9";
  ctx.beginPath();
  ctx.arc(522, 248 + (Math.sin(t * 3) * 3 + 3), 4, 0, Math.PI * 2);
  ctx.fill();
  // cargo crates and a coiled rope crowd the deck by the tap
  crateStack(ctx, 540, 300, 23);
  ctx.strokeStyle = "#d9b878";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(560, 328, 20, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(560, 328, 11, 0, Math.PI * 2);
  ctx.stroke();
  // the tea chest, stencilled with the harbour's worst-kept secret
  ctx.fillStyle = "#6a4526";
  ctx.fillRect(698, 268, 86, 40);
  ctx.strokeStyle = "#3a2a1a";
  ctx.lineWidth = 2;
  ctx.strokeRect(698, 268, 86, 40);
  ctx.beginPath();
  ctx.moveTo(698, 282);
  ctx.lineTo(784, 282);
  ctx.stroke();
  ctx.fillStyle = "#f3d27a";
  ctx.font = "bold 12px Georgia, serif";
  ctx.fillText("TEA", 728, 300);
  ctx.fillStyle = "#7fae4c";
  ctx.beginPath();
  ctx.ellipse(712, 296, 6, 3.4, -0.6, 0, Math.PI * 2);
  ctx.fill();
  // tea table, cups, scarf
  ctx.fillStyle = "#6a4526";
  ctx.fillRect(980, 300, 170, 14);
  ctx.fillStyle = "#f3e2c2";
  for (const cx of [1000, 1040, 1080]) {
    ctx.fillRect(cx, 286, 20, 14);
  }
  ctx.save();
  ctx.strokeStyle = "rgba(255,250,240,0.75)";
  ctx.lineWidth = 2.4;
  for (const cx of [1010, 1050]) {
    ctx.beginPath();
    ctx.moveTo(cx, 282);
    ctx.quadraticCurveTo(cx + Math.sin(t * 2 + cx) * 4, 268, cx, 256);
    ctx.stroke();
  }
  ctx.restore();
  if (!state.taken["barge-scarf"]) {
    ctx.fillStyle = "#c95f7a";
    ctx.beginPath();
    ctx.moveTo(1015, 262);
    ctx.quadraticCurveTo(1065, 250, 1110, 268);
    ctx.quadraticCurveTo(1065, 282, 1015, 262);
    ctx.fill();
    ctx.fillStyle = "#8a2e44";
    ctx.font = "bold 12px Georgia, serif";
    ctx.fillText("silk scarf", 1024, 246);
  }
  lantern(ctx, 240, 130, t, 0.9);
  lantern(ctx, 1080, 110, t, 0.9);
  // rope bridge hint to the garden
  ctx.strokeStyle = "#d9b878";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(1140, 150);
  ctx.quadraticCurveTo(1210, 190, 1280, 160);
  ctx.stroke();
  drawFigure(ctx, 877, 346, {
    skin: "#5a3a26", coat: "#2e4a5a", trim: "#f3d27a", trousers: "#2a2a3a",
    hair: "#1a120a", hat: "captain", mood: state.beliefs["noor.vault"].decided ? "smile" : "stern",
  });
  // copper key glint on her belt until given
  if (!state.inventory.includes("copper-key") && !state.flags.vaultOpen) {
    ctx.fillStyle = "#f3d27a";
    ctx.beginPath();
    ctx.arc(902, 292, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(900, 296, 4, 10);
  }
  speckle(ctx, 73, 0, 0, 1280, 372, 480, "#6a4020", 0.06);
}

export function paintVault(ctx, state, t) {
  const g = ctx.createLinearGradient(0, 0, 0, 372);
  g.addColorStop(0, "#4a3a4a");
  g.addColorStop(1, "#6a4a3a");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 372);
  hatch(ctx, 81, 0, 0, 1280, 320, "#2a1a2a", 0.14);
  // stone arches
  ctx.strokeStyle = "rgba(240,220,190,0.25)";
  ctx.lineWidth = 10;
  for (const ax of [200, 640, 1080]) {
    ctx.beginPath();
    ctx.arc(ax, 190, 150, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  // great clock
  ctx.save();
  ctx.fillStyle = "#3a2a3a";
  ctx.fillRect(540, 46, 200, 240);
  ctx.strokeStyle = "#c9973f";
  ctx.lineWidth = 5;
  ctx.strokeRect(540, 46, 200, 240);
  ctx.fillStyle = "#f3e2c2";
  ctx.beginPath();
  ctx.arc(640, 140, 76, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#8a6a3b";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(640, 140, 76, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(640 + Math.cos(a) * 64, 140 + Math.sin(a) * 64);
    ctx.lineTo(640 + Math.cos(a) * 72, 140 + Math.sin(a) * 72);
    ctx.stroke();
  }
  const hourAngle = state.flags.clockSet ? -Math.PI / 2 : -Math.PI / 2 + 0.9 + Math.sin(t * 0.8) * 0.05;
  ctx.strokeStyle = "#2a1a10";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(640, 140);
  ctx.lineTo(640 + Math.cos(hourAngle) * 44, 140 + Math.sin(hourAngle) * 44);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(640, 140);
  ctx.lineTo(640 + Math.cos(hourAngle + 2.2) * 62, 140 + Math.sin(hourAngle + 2.2) * 62);
  ctx.stroke();
  // pendulum
  const swing = Math.sin(t * 2) * 0.22;
  ctx.strokeStyle = "#c9973f";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(640, 220);
  ctx.lineTo(640 + Math.sin(swing) * 52, 272);
  ctx.stroke();
  ctx.fillStyle = "#f3d27a";
  ctx.beginPath();
  ctx.arc(640 + Math.sin(swing) * 52, 276, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // gears
  for (const [gx, gy, gr] of [[470, 120, 34], [820, 110, 28], [790, 250, 22]]) {
    ctx.save();
    ctx.translate(gx, gy);
    ctx.rotate(t * 0.4 + gx);
    ctx.fillStyle = "#a8763a";
    for (let i = 0; i < 8; i++) {
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-4, -gr - 6, 8, 12);
    }
    ctx.beginPath();
    ctx.arc(0, 0, gr, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#4a3a4a";
    ctx.beginPath();
    ctx.arc(0, 0, gr * 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // vault bell
  ctx.fillStyle = "#2a1a2a";
  ctx.fillRect(850, 84, 150, 14);
  bellShape(ctx, 862, 100, 126, 122, "#c9973f", state.bells.vault);
  // chart table
  ctx.fillStyle = "#5a3a22";
  ctx.fillRect(1030, 308, 150, 14);
  ctx.fillStyle = "#bcd3e8";
  ctx.fillRect(1045, 284, 90, 24);
  ctx.strokeStyle = "#4a6a8a";
  ctx.beginPath();
  ctx.moveTo(1052, 300);
  ctx.quadraticCurveTo(1085, 288, 1128, 298);
  ctx.stroke();
  ctx.fillStyle = "#2a4a6a";
  ctx.font = "bold 11px Georgia, serif";
  ctx.fillText("notes: drifts 9 min/wk", 1036, 278);
  // oil can and a shelf of dated tins beside the clock
  ctx.fillStyle = "#2a1a2a";
  ctx.fillRect(758, 302, 96, 10);
  ctx.fillStyle = "#b87333";
  ctx.beginPath();
  ctx.ellipse(786, 288, 13, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(794, 272, 16, 5);
  ctx.strokeStyle = "#7a4a1e";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(786, 280, 9, Math.PI, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = ["#8a6a3b", "#a8763a", "#c9973f"][i];
    ctx.fillRect(812 + i * 15, 284, 11, 18);
  }
  ctx.fillStyle = "#f3d27a";
  ctx.font = "bold 10px Georgia, serif";
  ctx.fillText("oil, weekly", 762, 262);
  // a pinned star chart and hanging counterweights dress the walls
  ctx.fillStyle = "#2a3a5a";
  ctx.fillRect(118, 92, 150, 104);
  ctx.strokeStyle = "#c9b8e8";
  ctx.lineWidth = 2;
  ctx.strokeRect(118, 92, 150, 104);
  ctx.fillStyle = "#f3e2c2";
  for (const [sx, sy] of [[140, 116], [176, 104], [210, 128], [160, 150], [226, 162], [192, 178], [132, 172]]) {
    ctx.beginPath();
    ctx.arc(sx, sy, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = "rgba(201,184,232,0.7)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(140, 116);
  ctx.lineTo(176, 104);
  ctx.lineTo(210, 128);
  ctx.lineTo(226, 162);
  ctx.stroke();
  ctx.fillStyle = "#f3e2c2";
  ctx.font = "bold 10px Georgia, serif";
  ctx.fillText("DAWN STARS", 152, 190);
  ctx.strokeStyle = "#8a6a3b";
  ctx.lineWidth = 2.5;
  for (const wx of [1000, 1046]) {
    ctx.beginPath();
    ctx.moveTo(wx, 60);
    ctx.lineTo(wx, 150);
    ctx.stroke();
    ctx.fillStyle = "#a8763a";
    ctx.fillRect(wx - 9, 150, 18, 26);
  }
  lantern(ctx, 180, 100, t, 1);
  lantern(ctx, 1120, 90, t, 0.9);
  woodenFloor(ctx, 340, 1280, 32, 15);
  drawFigure(ctx, 357, 350, {
    skin: "#e8b88a", coat: "#4a3a5a", trim: "#c9b8e8", trousers: "#2a2438",
    hair: "#d8d0c0", hat: "glasses", mood: state.beliefs["keeper.clock"].decided ? "smile" : "worried", scale: 1.08,
  });
  speckle(ctx, 83, 0, 0, 1280, 372, 460, "#1a1020", 0.1);
}

export function paintGarden(ctx, state, t) {
  dawnSky(ctx, 1280, 372, "#f6c177", "#f0a868", "#e0886b");
  cloudSea(ctx, 316, 1280, 29);
  // rooftops below
  ctx.fillStyle = "#b85c3e";
  ctx.beginPath();
  ctx.moveTo(0, 372);
  ctx.lineTo(0, 330);
  ctx.lineTo(220, 306);
  ctx.lineTo(480, 330);
  ctx.lineTo(760, 304);
  ctx.lineTo(1040, 330);
  ctx.lineTo(1280, 308);
  ctx.lineTo(1280, 372);
  ctx.closePath();
  ctx.fill();
  // garden platform and soil
  ctx.fillStyle = "#7a5a38";
  ctx.fillRect(60, 330, 1160, 16);
  ctx.fillStyle = "#4a3220";
  ctx.fillRect(715, 296, 235, 38);
  ctx.strokeStyle = "#2e4a1a";
  ctx.lineWidth = 3;
  ctx.strokeRect(715, 296, 235, 38);
  const rng = makeRng(91);
  if (state.flags.flowersGrown) {
    for (let i = 0; i < 9; i++) {
      const fx = 735 + i * 26 + rng() * 8;
      ctx.strokeStyle = "#5f9e3f";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(fx, 300);
      ctx.quadraticCurveTo(fx + 4, 272, fx, 256);
      ctx.stroke();
      if (state.flags.pollinated) {
        ctx.fillStyle = "#f3d27a";
        for (let p = 0; p < 5; p++) {
          const a = (p / 5) * Math.PI * 2;
          ctx.beginPath();
          ctx.ellipse(fx + Math.cos(a) * 8, 250 + Math.sin(a) * 8, 7, 4, a, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = "#c9553e";
        ctx.beginPath();
        ctx.arc(fx, 250, 4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = "#7fae4c";
        ctx.beginPath();
        ctx.ellipse(fx, 250, 6, 10, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else {
    ctx.fillStyle = "#f3e2c2";
    ctx.font = "bold 14px Georgia, serif";
    ctx.fillText("ready soil", 790, 290);
  }
  // beehive
  ctx.save();
  ctx.fillStyle = "#e8c87a";
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.ellipse(580, 268 - i * 24, 56 - i * 7, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#a8763a";
    ctx.stroke();
  }
  ctx.fillStyle = "#4a3220";
  ctx.beginPath();
  ctx.ellipse(580, 272, 12, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // bees
  ctx.fillStyle = "#3a2a10";
  for (let i = 0; i < 6; i++) {
    const bx = 540 + ((t * 30 + i * 47) % 90);
    const by = 200 + Math.sin(t * 3 + i * 2) * 14 + i * 6;
    ctx.beginPath();
    ctx.ellipse(bx, by, 5, 3.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f3d27a";
    ctx.fillRect(bx - 1, by - 3, 2, 6);
    ctx.fillStyle = "#3a2a10";
  }
  ctx.restore();
  // bee jar on its shelf
  ctx.fillStyle = "#6a4526";
  ctx.fillRect(990, 314, 100, 12);
  if (!state.taken["garden-jar"]) {
    ctx.fillStyle = "rgba(240,230,190,0.85)";
    ctx.fillRect(1014, 276, 34, 38);
    ctx.strokeStyle = "#8a6a3b";
    ctx.strokeRect(1014, 276, 34, 38);
    ctx.fillStyle = "#c9973f";
    ctx.fillRect(1011, 268, 40, 9);
  }
  // garden bell in vines
  ctx.fillStyle = "#5a3a22";
  ctx.fillRect(1080, 64, 140, 14);
  bellShape(ctx, 1092, 80, 116, 114, "#d9a441", state.bells.garden);
  ctx.strokeStyle = "#5f9e3f";
  ctx.lineWidth = 4;
  const vineSpread = state.flags.pollinated ? 26 : 0;
  for (const vx of [1095 - vineSpread, 1150, 1205 + vineSpread]) {
    ctx.beginPath();
    ctx.moveTo(vx, 70);
    ctx.quadraticCurveTo(vx + 14, 130, vx - 6, 200);
    ctx.stroke();
    ctx.fillStyle = "#7fae4c";
    ctx.beginPath();
    ctx.ellipse(vx + 8, 120, 10, 5, 0.6, 0, Math.PI * 2);
    ctx.fill();
  }
  if (state.flags.pollinated) {
    ctx.fillStyle = "#f3d27a";
    ctx.font = "bold 14px Georgia, serif";
    ctx.fillText("the bell is free!", 1085, 222);
  }
  // trellis and watering can
  ctx.strokeStyle = "#8a5a34";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(420, 330);
  ctx.lineTo(420, 190);
  ctx.moveTo(500, 330);
  ctx.lineTo(500, 190);
  ctx.moveTo(420, 220);
  ctx.lineTo(500, 220);
  ctx.stroke();
  ctx.fillStyle = "#4a7a8a";
  ctx.fillRect(650, 300, 44, 30);
  ctx.fillRect(692, 306, 22, 7);
  // the rain barrel the vines lean toward, full of caught cloud-rain
  ctx.fillStyle = "#7a8a9a";
  ctx.fillRect(126, 268, 74, 62);
  ctx.strokeStyle = "#4a5a6a";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(126, 268, 74, 62);
  ctx.beginPath();
  ctx.moveTo(126, 288);
  ctx.lineTo(200, 288);
  ctx.moveTo(126, 310);
  ctx.lineTo(200, 310);
  ctx.stroke();
  ctx.fillStyle = "#bcd3e8";
  ctx.beginPath();
  ctx.ellipse(163, 268, 36, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#4a7fc9";
  ctx.beginPath();
  ctx.arc(163, 252 + (Math.sin(t * 2.6) * 3 + 3), 3.6, 0, Math.PI * 2);
  ctx.fill();
  // pots in a row, and two butterflies over the beds
  for (const [px, pc] of [[440, "#c9553e"], [472, "#e8c87a"], [504, "#7fae4c"]]) {
    ctx.fillStyle = "#a85a3a";
    ctx.beginPath();
    ctx.moveTo(px, 330);
    ctx.lineTo(px + 24, 330);
    ctx.lineTo(px + 20, 308);
    ctx.lineTo(px + 4, 308);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = pc;
    ctx.beginPath();
    ctx.arc(px + 12, 302, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 2; i++) {
    const bx = 660 + ((t * 22 + i * 130) % 200);
    const by = 210 + Math.sin(t * 3 + i * 2.4) * 16;
    const flap = Math.sin(t * 14 + i) * 0.5;
    ctx.fillStyle = i ? "#c95f7a" : "#f3d27a";
    ctx.beginPath();
    ctx.ellipse(bx - 6, by, 7, 4.4, -0.5 - flap, 0, Math.PI * 2);
    ctx.ellipse(bx + 6, by, 7, 4.4, 0.5 + flap, 0, Math.PI * 2);
    ctx.fill();
  }
  lantern(ctx, 150, 110, t, 0.9);
  drawFigure(ctx, 297, 348, {
    skin: "#a06a42", coat: "#5a7a3a", trim: "#e8c87a", trousers: "#6a5a3a",
    hair: "#3a2415", hat: "straw", mood: state.beliefs["gardener.bees"].decided ? "joy" : "smile",
  });
  speckle(ctx, 93, 0, 0, 1280, 372, 480, "#5a6a2a", 0.06);
}

export function paintGate(ctx, state, t) {
  const g = ctx.createLinearGradient(0, 0, 0, 372);
  g.addColorStop(0, "#f9d976");
  g.addColorStop(0.5, "#f2a65a");
  g.addColorStop(1, "#e8836b");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 372);
  // rising sun
  const sunGlow = ctx.createRadialGradient(640, 300, 10, 640, 300, 340);
  sunGlow.addColorStop(0, "rgba(255,246,200,0.95)");
  sunGlow.addColorStop(1, "rgba(255,200,110,0)");
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, 1280, 372);
  ctx.fillStyle = "#fff6d8";
  ctx.beginPath();
  ctx.arc(640, 306, 58, 0, Math.PI * 2);
  ctx.fill();
  cloudSea(ctx, 300, 1280, 37);
  // stone gate pillars and the long beam the five answering bells hang from
  ctx.fillStyle = "#8a6a52";
  ctx.fillRect(430, 120, 54, 220);
  ctx.fillRect(796, 120, 54, 220);
  ctx.fillRect(220, 44, 840, 16);
  ctx.fillRect(430, 100, 420, 24);
  ctx.strokeStyle = "rgba(60,40,20,0.4)";
  ctx.lineWidth = 2;
  for (let y = 150; y < 330; y += 34) {
    ctx.beginPath();
    ctx.moveTo(430, y);
    ctx.lineTo(484, y);
    ctx.moveTo(796, y);
    ctx.lineTo(850, y);
    ctx.stroke();
  }
  ctx.fillStyle = "#3a2a18";
  ctx.font = "bold 17px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("DAWN GATE", 640, 118);
  ctx.textAlign = "left";
  // five answering bells along the beam, lit gold as they tune
  const bellOrder = ["loft", "market", "barge", "vault", "garden"];
  bellOrder.forEach((id, i) => {
    const bx = 330 + i * 145;
    const tuned = state.bells[id];
    ctx.strokeStyle = "#5a3a22";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(bx + 27, 58);
    ctx.lineTo(bx + 27, 76);
    ctx.stroke();
    bellShape(ctx, bx, 76, 54, 54, tuned ? "#f3d27a" : "#9a8a7a", tuned);
    ctx.fillStyle = tuned ? "#5a3a10" : "#6a5a4a";
    ctx.font = "bold 12px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(id.toUpperCase(), bx + 27, 148);
    ctx.textAlign = "left";
  });
  // the Dawn Bell, hung clear below the answering row
  bellShape(ctx, 540, 168, 200, 162, "#e0aa3e", false);
  // banners at the outer edges
  for (const [bx, colour] of [[130, "#c9553e"], [1090, "#2e7d74"]]) {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(bx, 70);
    ctx.lineTo(bx + 56, 70);
    ctx.lineTo(bx + 48, 170);
    ctx.lineTo(bx + 28, 152);
    ctx.lineTo(bx + 8, 170);
    ctx.closePath();
    ctx.fill();
  }
  woodenFloor(ctx, 338, 1280, 34, 19);
  // bunting under the beam and lanterns on the pillars
  bunting(ctx, 492, 132, 788, 132, 20);
  lantern(ctx, 457, 196, t, 0.9);
  lantern(ctx, 823, 196, t, 0.9);
  // neighbours gathered on the right in dawn light, clear of the finale
  // choices, which sit on the left
  drawFigure(ctx, 985, 350, { skin: "#7a4a2e", coat: "#7a9e7e", skirt: "#5a7a5e", hair: "#1a120a", hat: "scarf", mood: "smile", scale: 0.88 });
  drawFigure(ctx, 1085, 350, { skin: "#c98a5a", coat: "#7a4a28", hair: "#e8e0d0", hat: "beard", mood: "smile", scale: 0.92 });
  drawFigure(ctx, 1175, 350, { skin: "#5a3a26", coat: "#2e4a5a", hair: "#1a120a", hat: "captain", mood: "joy", scale: 0.92 });
  speckle(ctx, 97, 0, 0, 1280, 372, 520, "#8a5a20", 0.06);
}
