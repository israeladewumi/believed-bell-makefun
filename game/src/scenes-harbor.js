// Painted scenes for the harbour side of Ternwick: the Bell Loft where
// Wren apprentices, lantern-lit Market Row, and Ila's net-mender's yard.
// Props sit where their hotspots sit, so what looks usable is usable.

import { dawnSky, speckle, hatch, cloudSea, roofTiles, lantern, bellShape, drawFigure, woodenFloor, makeRng, airship, bunting, crateStack, chimney, gull } from "./paint.js";

export function paintLoft(ctx, state, t) {
  // warm timber interior, window light from the right
  const g = ctx.createLinearGradient(0, 0, 1280, 372);
  g.addColorStop(0, "#8a5a34");
  g.addColorStop(0.6, "#a06a3c");
  g.addColorStop(1, "#c98d54");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 372);
  hatch(ctx, 11, 0, 0, 1280, 320, "#5a3a1a", 0.12);
  // roof beams
  ctx.fillStyle = "#5a3a22";
  for (const bx of [80, 380, 680, 980]) ctx.fillRect(bx, 0, 26, 300);
  ctx.fillRect(0, 26, 1280, 22);
  // window with dawn outside
  ctx.save();
  ctx.fillStyle = "#f6c177";
  ctx.fillRect(1038, 68, 154, 134);
  cloudSea(ctx, 168, 1280, 21);
  ctx.fillStyle = "#f9e3c0";
  ctx.beginPath();
  ctx.arc(1115, 120, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#5a3a22";
  ctx.lineWidth = 7;
  ctx.strokeRect(1038, 68, 154, 134);
  ctx.beginPath();
  ctx.moveTo(1115, 68);
  ctx.lineTo(1115, 202);
  ctx.moveTo(1038, 135);
  ctx.lineTo(1192, 135);
  ctx.stroke();
  ctx.restore();
  // bell frame and bell
  ctx.fillStyle = "#4a3220";
  ctx.fillRect(505, 48, 270, 20);
  ctx.fillRect(520, 48, 18, 210);
  ctx.fillRect(742, 48, 18, 210);
  bellShape(ctx, 555, 70, 170, 165, "#c9973f", state.bells.loft);
  if (!state.flags.clapperFitted) {
    ctx.save();
    ctx.fillStyle = "#3a2410";
    ctx.font = "bold 15px Georgia, serif";
    ctx.fillText("no clapper!", 600, 252);
    ctx.restore();
  }
  // frayed rope
  ctx.save();
  ctx.strokeStyle = "#d9b878";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(793, 60);
  ctx.quadraticCurveTo(786, 180, 796, 300);
  ctx.stroke();
  ctx.strokeStyle = "#b8935a";
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(792, 120 + i * 9);
    ctx.lineTo(780 - (i % 3) * 5, 128 + i * 9);
    ctx.stroke();
  }
  ctx.restore();
  // workbench with tablet and thimble
  ctx.fillStyle = "#6a4526";
  ctx.fillRect(120, 306, 200, 16);
  ctx.fillRect(880, 306, 200, 16);
  ctx.fillRect(135, 322, 14, 30);
  ctx.fillRect(290, 322, 14, 30);
  ctx.fillRect(895, 322, 14, 30);
  ctx.fillRect(1050, 322, 14, 30);
  if (!state.taken["loft-tablet"]) {
    ctx.fillStyle = "#e8c87a";
    ctx.fillRect(160, 282, 70, 24);
    ctx.strokeStyle = "#8a6a3b";
    ctx.strokeRect(160, 282, 70, 24);
    ctx.fillStyle = "#8a6a3b";
    ctx.font = "11px Georgia, serif";
    ctx.fillText("order", 178, 298);
  }
  if (!state.taken["loft-thimble"]) {
    ctx.fillStyle = "#d9a441";
    ctx.beginPath();
    ctx.arc(950, 296, 13, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(937, 296, 26, 8);
  }
  // tools and castings on the wall: three small bells from the new pour
  ctx.fillStyle = "#7a4a28";
  ctx.fillRect(60, 90, 170, 110);
  bellShape(ctx, 72, 108, 46, 46, "#a8763a", false);
  bellShape(ctx, 124, 108, 46, 46, "#b8863f", false);
  bellShape(ctx, 176, 108, 46, 46, "#c9973f", false);
  ctx.fillStyle = "#f3e2c2";
  ctx.font = "bold 11px Georgia, serif";
  ctx.fillText("new pour — tap them", 82, 182);
  // hanging tools under the castings board
  ctx.strokeStyle = "#d9d0c0";
  ctx.lineWidth = 3;
  for (const tx of [84, 112, 140, 168, 196]) {
    ctx.beginPath();
    ctx.moveTo(tx, 212);
    ctx.lineTo(tx + 4, 236);
    ctx.stroke();
    ctx.fillStyle = "#8a6a3b";
    ctx.fillRect(tx - 2, 204, 8, 10);
  }
  // shelf of jars, moulds and bronze ingots by the window
  ctx.fillStyle = "#5a3a22";
  ctx.fillRect(826, 196, 190, 12);
  ctx.fillRect(826, 248, 190, 12);
  for (const [jx, jc] of [[840, "#7fae4c"], [868, "#c95f7a"], [896, "#e8c87a"], [924, "#4a7fc9"]]) {
    ctx.fillStyle = jc;
    ctx.fillRect(jx, 172, 18, 24);
    ctx.fillStyle = "#3a2a1a";
    ctx.fillRect(jx + 3, 166, 12, 6);
  }
  ctx.fillStyle = "#c9973f";
  for (let i = 0; i < 3; i++) ctx.fillRect(850 + i * 34, 232, 28, 14);
  bellShape(ctx, 962, 214, 34, 34, "#a8763a", false);
  // window light shaft across the floor
  ctx.save();
  ctx.fillStyle = "rgba(255,233,184,0.16)";
  ctx.beginPath();
  ctx.moveTo(1050, 210);
  ctx.lineTo(1180, 210);
  ctx.lineTo(1010, 348);
  ctx.lineTo(880, 348);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // rope coil and a sleeping cat by the bench
  ctx.strokeStyle = "#d9b878";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(450, 330, 22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(450, 330, 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#4a3a2a";
  ctx.beginPath();
  ctx.ellipse(262, 338, 26, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(240, 332, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(234, 326);
  ctx.lineTo(232, 318);
  ctx.lineTo(240, 324);
  ctx.moveTo(246, 326);
  ctx.lineTo(248, 318);
  ctx.lineTo(252, 325);
  ctx.fill();
  lantern(ctx, 430, 90, t, 1);
  lantern(ctx, 880, 90, t, 0.9);
  woodenFloor(ctx, 340, 1280, 32, 5);
  drawFigure(ctx, 355, 348, {
    skin: "#c98a5a", coat: "#7a4a28", trim: "#e8d8b8", trousers: "#4a3a2a",
    hair: "#e8e0d0", hat: "beard", mood: state.beliefs["odo.curse"].decided ? "smile" : "stern",
  });
  speckle(ctx, 31, 0, 0, 1280, 372, 500, "#3a2410", 0.07);
}

export function paintMarket(ctx, state, t) {
  dawnSky(ctx, 1280, 372);
  // sun seam and distant rooftops
  ctx.fillStyle = "#fff3d0";
  ctx.beginPath();
  ctx.arc(1050, 92, 44, 0, Math.PI * 2);
  ctx.fill();
  airship(ctx, 470, 74, 0.92, t);
  gull(ctx, 250, 52, 0.9);
  gull(ctx, 880, 44, 0.8);
  ctx.fillStyle = "#c9704a";
  for (const [rx, rw] of [[40, 220], [300, 180], [700, 240], [980, 200]]) {
    roofTiles(ctx, rx, 96, rw, 70, "#b85c3e");
    ctx.fillStyle = "#e8c9a0";
    ctx.fillRect(rx + 14, 166, rw - 28, 90);
    ctx.fillStyle = "#c9704a";
  }
  chimney(ctx, 150, 108, t);
  chimney(ctx, 800, 104, t);
  chimney(ctx, 1075, 110, t);
  // lit windows in the house walls, the town waking up
  ctx.fillStyle = "#f7c95e";
  for (const [wx, wy] of [[80, 190], [130, 210], [340, 196], [420, 214], [740, 192], [830, 212], [1020, 196], [1100, 214]]) {
    ctx.fillRect(wx, wy, 16, 20);
  }
  cloudSea(ctx, 268, 1280, 13);
  // cobbled row
  ctx.fillStyle = "#c9a06a";
  ctx.fillRect(0, 300, 1280, 72);
  speckle(ctx, 41, 0, 300, 1280, 72, 420, "#7a5a30", 0.16);
  // Sef's stall: awning, ribbons, seeds
  ctx.save();
  ctx.fillStyle = "#8a5a34";
  ctx.fillRect(270, 300, 420, 18);
  ctx.fillRect(285, 318, 16, 34);
  ctx.fillRect(655, 318, 16, 34);
  const awn = ctx.createLinearGradient(260, 150, 700, 150);
  awn.addColorStop(0, "#c9553e");
  awn.addColorStop(0.5, "#e8836b");
  awn.addColorStop(1, "#c9553e");
  ctx.fillStyle = awn;
  ctx.beginPath();
  ctx.moveTo(255, 210);
  ctx.lineTo(315, 150);
  ctx.lineTo(645, 150);
  ctx.lineTo(705, 210);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(120,50,25,0.5)";
  for (let i = 1; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(255 + i * 75, 210 - (i % 2) * 8);
    ctx.lineTo(315 + i * 55, 152);
    ctx.stroke();
  }
  ctx.fillStyle = "#f3e2c2";
  ctx.font = "bold 20px Georgia, serif";
  ctx.fillText("SEF'S RIBBONS + SEEDS", 350, 196);
  ctx.restore();
  // ribbon spools
  const rng = makeRng(55);
  const ribbonColours = ["#c9553e", "#e8c87a", "#7fae4c", "#c95f7a", "#f3e2c2"];
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = ribbonColours[i];
    ctx.fillRect(300 + i * 26, 268, 18, 32);
  }
  if (!state.taken["market-ribbon"]) {
    ctx.fillStyle = "#4a7fc9";
    ctx.fillRect(318, 262, 22, 40);
    ctx.fillStyle = "#dbe8fa";
    ctx.font = "bold 11px Georgia, serif";
    ctx.fillText("BLUE", 317, 256);
  }
  if (!state.taken["market-seeds"]) {
    ctx.fillStyle = "#7fae4c";
    ctx.fillRect(568, 268, 70, 34);
    ctx.fillStyle = "#2e4a1a";
    ctx.font = "bold 12px Georgia, serif";
    ctx.fillText("DAWN-BELLS", 566, 262);
  }
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = ["#e8c87a", "#c95f7a", "#7fae4c"][i];
    ctx.fillRect(600 + i * 30, 278, 24, 24);
  }
  void rng;
  // jars, a scale and hanging ribbons crowd the stall counter
  for (const [jx, jc] of [[428, "#c95f7a"], [452, "#7fae4c"], [476, "#e8c87a"]]) {
    ctx.fillStyle = jc;
    ctx.fillRect(jx, 282, 16, 20);
    ctx.fillStyle = "#5a3a22";
    ctx.fillRect(jx + 2, 278, 12, 5);
  }
  ctx.strokeStyle = "#5a3a22";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(530, 302);
  ctx.lineTo(530, 272);
  ctx.moveTo(512, 278);
  ctx.lineTo(548, 278);
  ctx.stroke();
  ctx.fillStyle = "#c9973f";
  ctx.beginPath();
  ctx.ellipse(514, 286, 9, 4, 0, 0, Math.PI);
  ctx.ellipse(546, 286, 9, 4, 0, 0, Math.PI);
  ctx.fill();
  ctx.lineWidth = 4;
  for (const [rx2, rc] of [[668, "#c9553e"], [682, "#4a7fc9"], [696, "#f3d27a"]]) {
    ctx.strokeStyle = rc;
    ctx.beginPath();
    ctx.moveTo(rx2, 206);
    ctx.quadraticCurveTo(rx2 + 4, 232, rx2 - 2, 258);
    ctx.stroke();
  }
  // dawn bunting over the stall, and the seed sacks stacked at its end
  bunting(ctx, 300, 126, 680, 126, 30);
  for (const [sx, sy] of [[704, 282], [738, 282], [721, 258]]) {
    ctx.fillStyle = "#d9c49a";
    ctx.beginPath();
    ctx.ellipse(sx, sy + 12, 17, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#8a6a3b";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(sx - 10, sy);
    ctx.quadraticCurveTo(sx, sy - 5, sx + 10, sy);
    ctx.stroke();
  }
  ctx.fillStyle = "#5a3a22";
  ctx.font = "bold 10px Georgia, serif";
  ctx.fillText("SOW WARM", 700, 250);
  // fruit crates by the notice board
  crateStack(ctx, 1128, 300, 41);
  // market bell on its post
  ctx.fillStyle = "#5a3a22";
  ctx.fillRect(825, 210, 16, 120);
  ctx.fillRect(760, 70, 150, 16);
  bellShape(ctx, 775, 88, 120, 118, "#c9973f", state.bells.market);
  // notice board
  ctx.fillStyle = "#6a4526";
  ctx.fillRect(965, 125, 140, 120);
  ctx.fillStyle = "#f3e2c2";
  ctx.fillRect(975, 135, 120, 100);
  ctx.fillStyle = "#3a2a18";
  ctx.font = "bold 13px Georgia, serif";
  ctx.fillText("NOTICE", 1005, 155);
  ctx.font = "11px Georgia, serif";
  ctx.fillText("Market opens at", 982, 176);
  ctx.fillText("the market bell.", 982, 191);
  ctx.fillText("Bell rings at", 982, 206);
  ctx.fillText("TRUE DAWN.", 982, 221);
  // vault door, left: green once Noor's key has turned in it
  ctx.fillStyle = state.flags.vaultOpen ? "#4a6a5a" : "#5a4a3a";
  ctx.fillRect(140, 130, 110, 220);
  ctx.strokeStyle = "#c9973f";
  ctx.lineWidth = 4;
  ctx.strokeRect(140, 130, 110, 220);
  ctx.beginPath();
  ctx.arc(195, 240, 20, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#f3d27a";
  ctx.font = "bold 12px Georgia, serif";
  // lettered below the counters panel so the sign always reads whole
  ctx.fillText(state.flags.vaultOpen ? "VAULT OPEN" : "CLOCK VAULT", 150, 172);
  // lanterns strung over the row
  ctx.strokeStyle = "rgba(90,58,34,0.7)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 60);
  ctx.quadraticCurveTo(640, 120, 1280, 50);
  ctx.stroke();
  for (const lx of [180, 420, 660, 900, 1140]) lantern(ctx, lx, 84 + (lx % 3) * 6, t, 0.85);
  // background shoppers for depth, kept left of the choice-chip zone so
  // nobody is ever hidden behind the dialogue choices
  drawFigure(ctx, 92, 342, { skin: "#6a4a30", coat: "#8a6a9e", skirt: "#6a4a7e", hair: "#1a120a", hat: "scarf", mood: "smile", scale: 0.82 });
  drawFigure(ctx, 706, 348, { skin: "#e8b88a", coat: "#4a7a8a", trousers: "#3a3a4a", hair: "#5a3a22", hat: "straw", mood: "joy", scale: 0.8 });
  drawFigure(ctx, 330, 350, { skin: "#a06a42", coat: "#e8836b", trousers: "#4a5a7a", hair: "#2a1a10", hat: "cap", mood: "joy", scale: 0.6 });
  drawFigure(ctx, 487, 350, {
    skin: "#a06a42", coat: "#a83e2e", trim: "#f3d27a", trousers: "#5a3a2a",
    hair: "#2a1a10", hat: "turban", mood: state.beliefs["sef.dawn"].decided ? "joy" : "stern",
  });
  speckle(ctx, 43, 0, 0, 1280, 372, 520, "#7a4a20", 0.06);
}

export function paintYard(ctx, state, t) {
  dawnSky(ctx, 1280, 372, "#f2b880", "#e89a5e", "#d97e5e");
  cloudSea(ctx, 290, 1280, 17);
  ctx.fillStyle = "#b08a5a";
  ctx.fillRect(0, 310, 1280, 62);
  speckle(ctx, 61, 0, 310, 1280, 62, 380, "#6a4a26", 0.16);
  // net frames with strung nets
  for (const fx of [150, 330]) {
    ctx.fillStyle = "#5a3a22";
    ctx.fillRect(fx, 105, 12, 215);
    ctx.fillRect(fx + 150, 105, 12, 215);
    ctx.fillRect(fx, 105, 162, 12);
    ctx.strokeStyle = "rgba(240,230,200,0.85)";
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 9; i++) {
      ctx.beginPath();
      ctx.moveTo(fx + 8 + i * 18, 118);
      ctx.lineTo(fx + 8 + i * 18, 295);
      ctx.stroke();
    }
    for (let j = 0; j < 8; j++) {
      ctx.beginPath();
      ctx.moveTo(fx + 6, 125 + j * 22);
      ctx.quadraticCurveTo(fx + 80, 135 + j * 22, fx + 156, 125 + j * 22);
      ctx.stroke();
    }
  }
  // the snagged clapper glint, until Ila hands it over
  if (!state.inventory.includes("brass-clapper") && !state.flags.clapperFitted) {
    ctx.save();
    ctx.fillStyle = "#f3d27a";
    ctx.beginPath();
    ctx.arc(400, 210, 12 + Math.sin(t * 2.4) * 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#5a3a10";
    ctx.font = "bold 13px Georgia, serif";
    ctx.fillText("something brass!", 350, 190);
    ctx.restore();
  }
  // the mended net: a third frame, double knots and a green patch
  ctx.fillStyle = "#5a3a22";
  ctx.fillRect(700, 148, 12, 172);
  ctx.fillRect(852, 148, 12, 172);
  ctx.fillRect(700, 148, 164, 12);
  ctx.strokeStyle = "rgba(240,230,200,0.85)";
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 9; i++) {
    ctx.beginPath();
    ctx.moveTo(708 + i * 18, 162);
    ctx.lineTo(708 + i * 18, 308);
    ctx.stroke();
  }
  for (let j = 0; j < 7; j++) {
    ctx.beginPath();
    ctx.moveTo(706, 170 + j * 21);
    ctx.quadraticCurveTo(782, 180 + j * 21, 858, 170 + j * 21);
    ctx.stroke();
  }
  ctx.fillStyle = "rgba(95,158,63,0.55)";
  ctx.fillRect(758, 206, 62, 52);
  ctx.strokeStyle = "#2e4a1a";
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 4]);
  ctx.strokeRect(758, 206, 62, 52);
  ctx.setLineDash([]);
  ctx.fillStyle = "#2e4a1a";
  ctx.font = "bold 11px Georgia, serif";
  ctx.fillText("mended", 768, 200);
  // dye pots and a bucket by Ila's stool
  for (const [px, pc] of [[520, "#2e7d74"], [552, "#c95f7a"]]) {
    ctx.fillStyle = "#4a3a3a";
    ctx.beginPath();
    ctx.ellipse(px, 322, 15, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = pc;
    ctx.beginPath();
    ctx.ellipse(px, 318, 12, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#7a8a9a";
  ctx.fillRect(1030, 300, 34, 36);
  ctx.strokeStyle = "#4a5a6a";
  ctx.strokeRect(1030, 300, 34, 36);
  // barrels, rope coils, gulls
  ctx.fillStyle = "#8a5a34";
  for (const bx of [896, 956]) {
    ctx.fillRect(bx, 272, 48, 62);
    ctx.strokeStyle = "#5a3a22";
    ctx.strokeRect(bx, 272, 48, 62);
  }
  ctx.strokeStyle = "#d9b878";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(1095, 322, 28, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(1095, 322, 16, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#fff3d0";
  ctx.lineWidth = 2.4;
  for (const [gx, gy] of [[240, 60], [330, 44], [1060, 70]]) {
    ctx.beginPath();
    ctx.arc(gx - 10, gy, 10, Math.PI * 1.1, Math.PI * 1.9);
    ctx.arc(gx + 10, gy, 10, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  }
  lantern(ctx, 700, 110, t, 0.9);
  lantern(ctx, 1120, 130, t, 0.8);
  drawFigure(ctx, 617, 350, {
    skin: "#7a4a2e", coat: "#7a9e7e", trim: "#f3e2c2", skirt: "#5a7a5e",
    hair: "#1a120a", hat: "scarf", mood: state.beliefs["ila.brass"].decided ? "smile" : "worried",
  });
  speckle(ctx, 63, 0, 0, 1280, 372, 480, "#6a4020", 0.06);
}
