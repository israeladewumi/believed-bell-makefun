// Shared painting helpers: warm dawn light, paper texture, and people.
// Every scene is drawn in code on canvas: gradients, hatching and speckled
// grain give the flat shapes a hand-painted, storybook warmth. Figures are
// built from silhouettes first (hat, beard, braid, scarf) so each neighbour
// reads at a glance, then given faces. A paper grain and vignette finish
// every frame, so stills read like printed storybook plates.

export function makeRng(seed) {
  let s = seed >>> 0;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function dawnSky(ctx, w, h, top = "#f6c177", mid = "#f2a65a", low = "#e8836b") {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, top);
  g.addColorStop(0.55, mid);
  g.addColorStop(1, low);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function speckle(ctx, seed, x, y, w, h, count, colour, alpha = 0.08) {
  const rng = makeRng(seed);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = colour;
  for (let i = 0; i < count; i++) {
    const px = x + rng() * w;
    const py = y + rng() * h;
    const r = 0.6 + rng() * 1.8;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function hatch(ctx, seed, x, y, w, h, colour, alpha = 0.1) {
  const rng = makeRng(seed);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = colour;
  ctx.lineWidth = 1;
  for (let i = 0; i < 26; i++) {
    const hx = x + rng() * w;
    const hy = y + rng() * h;
    const len = 8 + rng() * 22;
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(hx + len, hy + len * 0.35);
    ctx.stroke();
  }
  ctx.restore();
}

export function cloudSea(ctx, y, w, seed = 7) {
  const rng = makeRng(seed);
  ctx.save();
  for (let row = 0; row < 3; row++) {
    ctx.fillStyle = ["#f9e3c0", "#f4cf9e", "#eebd8d"][row];
    for (let i = 0; i < 16; i++) {
      const cx = (i / 15) * w + (rng() - 0.5) * 40;
      const cy = y + row * 16 + (rng() - 0.5) * 8;
      const r = 34 + rng() * 46;
      ctx.beginPath();
      ctx.ellipse(cx, cy, r, r * 0.36, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function roofTiles(ctx, x, y, w, h, colour) {
  ctx.save();
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x + w * 0.5, y);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(90,40,20,0.35)";
  ctx.lineWidth = 1.5;
  for (let i = 1; i < 5; i++) {
    const t = i / 5;
    ctx.beginPath();
    ctx.moveTo(x + w * 0.5 * t, y + h * t);
    ctx.lineTo(x + w - w * 0.5 * t, y + h * t);
    ctx.stroke();
  }
  ctx.restore();
}

export function lantern(ctx, x, y, t, scale = 1) {
  const flicker = 0.85 + 0.15 * Math.sin(t * 3 + x * 0.7);
  ctx.save();
  ctx.strokeStyle = "#5a3a22";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y - 26 * scale);
  ctx.lineTo(x, y - 8 * scale);
  ctx.stroke();
  const glow = ctx.createRadialGradient(x, y, 2, x, y, 30 * scale);
  glow.addColorStop(0, `rgba(255,214,120,${0.75 * flicker})`);
  glow.addColorStop(1, "rgba(255,180,80,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, 30 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f7b733";
  ctx.beginPath();
  ctx.ellipse(x, y, 9 * scale, 12 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#8a5a2a";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(x, y, 5 * scale, 12 * scale, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function bellShape(ctx, x, y, w, h, colour, tuned) {
  ctx.save();
  const g = ctx.createLinearGradient(x, y, x + w, y);
  g.addColorStop(0, colour);
  g.addColorStop(0.45, "#f3d27a");
  g.addColorStop(1, colour);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.5, y);
  ctx.bezierCurveTo(x + w * 0.2, y + h * 0.18, x + w * 0.16, y + h * 0.62, x + w * 0.08, y + h * 0.88);
  ctx.lineTo(x + w * 0.92, y + h * 0.88);
  ctx.bezierCurveTo(x + w * 0.84, y + h * 0.62, x + w * 0.8, y + h * 0.18, x + w * 0.5, y);
  ctx.fill();
  ctx.fillStyle = "#8a5a2a";
  ctx.fillRect(x + w * 0.04, y + h * 0.86, w * 0.92, h * 0.07);
  ctx.beginPath();
  ctx.arc(x + w * 0.5, y + h * 0.98, w * 0.07, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(90,50,15,0.5)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.3, y + h * 0.3);
  ctx.quadraticCurveTo(x + w * 0.5, y + h * 0.42, x + w * 0.7, y + h * 0.3);
  ctx.stroke();
  if (tuned) {
    ctx.strokeStyle = "rgba(255,240,180,0.9)";
    ctx.lineWidth = 2.5;
    for (const r of [w * 0.62, w * 0.8]) {
      ctx.beginPath();
      ctx.arc(x + w * 0.5, y + h * 0.55, r, -0.7, 0.7);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x + w * 0.5, y + h * 0.55, r, Math.PI - 0.7, Math.PI + 0.7);
      ctx.stroke();
    }
  }
  ctx.restore();
}

// One neighbour, drawn feet-up from floorY. opts: skin, coat, trim, hair,
// hat ("beard"|"turban"|"scarf"|"captain"|"glasses"|"straw"|"braid"),
// mood ("smile"|"stern"|"worried"|"joy"), skirt, scale, facing.
export function drawFigure(ctx, x, floorY, opts) {
  const s = opts.scale ?? 1;
  const h = 150 * s;
  const headR = 17 * s;
  const headY = floorY - h + headR;
  const shoulderY = headY + headR + 6 * s;
  ctx.save();
  ctx.translate(x, 0);
  ctx.scale(opts.facing ?? 1, 1);
  // shadow
  ctx.fillStyle = "rgba(80,40,10,0.25)";
  ctx.beginPath();
  ctx.ellipse(0, floorY + 4, 30 * s, 7 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  // legs / skirt
  if (opts.skirt) {
    ctx.fillStyle = opts.skirt;
    ctx.beginPath();
    ctx.moveTo(-13 * s, shoulderY + 38 * s);
    ctx.lineTo(13 * s, shoulderY + 38 * s);
    ctx.lineTo(24 * s, floorY - 2);
    ctx.lineTo(-24 * s, floorY - 2);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.fillStyle = opts.trousers ?? "#5a4632";
    ctx.fillRect(-13 * s, floorY - 52 * s, 10 * s, 50 * s);
    ctx.fillRect(3 * s, floorY - 52 * s, 10 * s, 50 * s);
    ctx.fillStyle = "#3a2a1a";
    ctx.fillRect(-15 * s, floorY - 4 * s, 14 * s, 5 * s);
    ctx.fillRect(2 * s, floorY - 4 * s, 14 * s, 5 * s);
  }
  // coat body
  ctx.fillStyle = opts.coat;
  ctx.beginPath();
  ctx.moveTo(-16 * s, shoulderY);
  ctx.lineTo(16 * s, shoulderY);
  ctx.lineTo(20 * s, shoulderY + 62 * s);
  ctx.lineTo(-20 * s, shoulderY + 62 * s);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = opts.trim ?? "#f3e2c2";
  ctx.fillRect(-3 * s, shoulderY + 4 * s, 6 * s, 54 * s);
  // arms
  ctx.strokeStyle = opts.coat;
  ctx.lineWidth = 9 * s;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-15 * s, shoulderY + 8 * s);
  ctx.lineTo(-24 * s, shoulderY + 44 * s);
  ctx.moveTo(15 * s, shoulderY + 8 * s);
  ctx.lineTo(24 * s, shoulderY + 44 * s);
  ctx.stroke();
  ctx.fillStyle = opts.skin;
  ctx.beginPath();
  ctx.arc(-24 * s, shoulderY + 47 * s, 5 * s, 0, Math.PI * 2);
  ctx.arc(24 * s, shoulderY + 47 * s, 5 * s, 0, Math.PI * 2);
  ctx.fill();
  // head
  ctx.fillStyle = opts.skin;
  ctx.beginPath();
  ctx.arc(0, headY, headR, 0, Math.PI * 2);
  ctx.fill();
  // hair / headwear
  ctx.fillStyle = opts.hair ?? "#4a3220";
  if (opts.hat === "beard") {
    ctx.beginPath();
    ctx.arc(0, headY - 4 * s, headR, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e8e0d0";
    ctx.beginPath();
    ctx.moveTo(-headR * 0.8, headY + 4 * s);
    ctx.quadraticCurveTo(0, headY + headR * 1.9, headR * 0.8, headY + 4 * s);
    ctx.quadraticCurveTo(0, headY + headR * 0.7, -headR * 0.8, headY + 4 * s);
    ctx.fill();
  } else if (opts.hat === "turban") {
    ctx.fillStyle = "#c9553e";
    ctx.beginPath();
    ctx.ellipse(0, headY - headR * 0.55, headR * 1.15, headR * 0.62, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f3d27a";
    ctx.beginPath();
    ctx.arc(headR * 0.5, headY - headR * 0.7, 4 * s, 0, Math.PI * 2);
    ctx.fill();
  } else if (opts.hat === "scarf") {
    ctx.fillStyle = "#7a9e7e";
    ctx.beginPath();
    ctx.arc(0, headY - 2 * s, headR * 1.08, Math.PI * 0.95, Math.PI * 2.05);
    ctx.fill();
    ctx.fillRect(-headR * 1.05, headY - 2 * s, 6 * s, 22 * s);
  } else if (opts.hat === "captain") {
    ctx.fillStyle = "#2e4a5a";
    ctx.fillRect(-headR * 1.05, headY - headR * 0.95, headR * 2.1, 7 * s);
    ctx.fillRect(-headR * 0.8, headY - headR * 1.45, headR * 1.6, headR * 0.6);
    ctx.fillStyle = "#f3d27a";
    ctx.fillRect(-headR * 0.8, headY - headR * 0.95, headR * 1.6, 3 * s);
  } else if (opts.hat === "glasses") {
    ctx.beginPath();
    ctx.arc(0, headY - 5 * s, headR, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 1.6 * s;
    ctx.beginPath();
    ctx.arc(-6 * s, headY + 1 * s, 5 * s, 0, Math.PI * 2);
    ctx.arc(6 * s, headY + 1 * s, 5 * s, 0, Math.PI * 2);
    ctx.stroke();
  } else if (opts.hat === "straw") {
    ctx.fillStyle = "#e8c87a";
    ctx.beginPath();
    ctx.ellipse(0, headY - headR * 0.6, headR * 1.7, headR * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, headY - headR * 0.85, headR * 0.9, headR * 0.5, 0, Math.PI, Math.PI * 2);
    ctx.fill();
  } else {
    // braid (Wren)
    ctx.beginPath();
    ctx.arc(0, headY - 4 * s, headR, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = opts.hair ?? "#3a2415";
    ctx.lineWidth = 5 * s;
    ctx.beginPath();
    ctx.moveTo(-headR * 0.8, headY);
    ctx.quadraticCurveTo(-headR * 1.3, headY + 22 * s, -headR * 0.9, headY + 40 * s);
    ctx.stroke();
  }
  // face
  ctx.fillStyle = "#2a1a10";
  ctx.beginPath();
  ctx.arc(-6 * s, headY + 1 * s, 1.8 * s, 0, Math.PI * 2);
  ctx.arc(6 * s, headY + 1 * s, 1.8 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#2a1a10";
  ctx.lineWidth = 1.6 * s;
  ctx.beginPath();
  if (opts.mood === "stern") {
    ctx.moveTo(-5 * s, headY + 9 * s);
    ctx.lineTo(5 * s, headY + 9 * s);
  } else if (opts.mood === "worried") {
    ctx.arc(0, headY + 13 * s, 4.5 * s, Math.PI * 1.15, Math.PI * 1.85);
  } else if (opts.mood === "joy") {
    ctx.arc(0, headY + 6 * s, 6 * s, Math.PI * 0.15, Math.PI * 0.85);
  } else {
    ctx.arc(0, headY + 7 * s, 5 * s, Math.PI * 0.2, Math.PI * 0.8);
  }
  ctx.stroke();
  // cheeks
  ctx.fillStyle = "rgba(220,120,90,0.35)";
  ctx.beginPath();
  ctx.arc(-10 * s, headY + 6 * s, 3.4 * s, 0, Math.PI * 2);
  ctx.arc(10 * s, headY + 6 * s, 3.4 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawWren(ctx, x, floorY, facing, walking, t) {
  const bob = walking ? Math.abs(Math.sin(t * 9)) * 3 : Math.sin(t * 1.6) * 1.2;
  drawFigure(ctx, x, floorY - bob, {
    skin: "#8a5a3b",
    coat: "#2e7d74",
    trim: "#f3d27a",
    trousers: "#4a3a5a",
    hair: "#2a1a10",
    hat: "braid",
    mood: "smile",
    facing,
    scale: 1.02,
  });
  // satchel
  ctx.save();
  ctx.fillStyle = "#a0522d";
  ctx.fillRect(x - 26, floorY - 62 - bob, 18, 15);
  ctx.fillStyle = "#f3d27a";
  ctx.fillRect(x - 26, floorY - 62 - bob, 18, 4);
  ctx.restore();
}

export function woodenFloor(ctx, y, w, h, seed = 3) {
  ctx.save();
  ctx.fillStyle = "#9a6a42";
  ctx.fillRect(0, y, w, h);
  ctx.strokeStyle = "rgba(60,35,15,0.4)";
  ctx.lineWidth = 2;
  for (let x = 0; x < w; x += 90) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 24, y + h);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(0, y + h * 0.5);
  ctx.lineTo(w, y + h * 0.5);
  ctx.stroke();
  ctx.restore();
  speckle(ctx, seed, 0, y, w, h, 220, "#5a3a1a", 0.12);
}

// A sky-harbour airship drifting over the rooftops, envelope, gondola and
// a wake of dawn cloud. Drawn small and warm so scenes feel inhabited.
export function airship(ctx, x, y, scale = 1, t = 0) {
  const bob = Math.sin(t * 0.7 + x * 0.01) * 3 * scale;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(scale, scale);
  ctx.fillStyle = "#e8a06a";
  ctx.beginPath();
  ctx.ellipse(0, 0, 86, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#c9553e";
  ctx.beginPath();
  ctx.moveTo(-86, 0);
  ctx.lineTo(-108, -16);
  ctx.lineTo(-104, 0);
  ctx.lineTo(-108, 16);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(120,60,30,0.55)";
  ctx.lineWidth = 2;
  for (const bx of [-48, 0, 48]) {
    ctx.beginPath();
    ctx.ellipse(bx, 0, 10, 25, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = "#5a3a22";
  ctx.beginPath();
  ctx.moveTo(-30, 20);
  ctx.lineTo(-18, 34);
  ctx.moveTo(30, 20);
  ctx.lineTo(18, 34);
  ctx.stroke();
  ctx.fillStyle = "#7a4a28";
  ctx.fillRect(-26, 34, 52, 14);
  ctx.fillStyle = "#f3d27a";
  for (const wx of [-16, -4, 8]) ctx.fillRect(wx, 38, 7, 6);
  ctx.fillStyle = "rgba(249,227,192,0.8)";
  ctx.beginPath();
  ctx.ellipse(-120, 10, 26, 7, 0, 0, Math.PI * 2);
  ctx.ellipse(-148, 14, 18, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Paper bunting on a sagging string between two points.
export function bunting(ctx, x1, y1, x2, y2, sag = 26) {
  const colours = ["#c9553e", "#f3d27a", "#2e7d74", "#e8836b", "#f3e2c2"];
  ctx.save();
  ctx.strokeStyle = "rgba(90,58,34,0.75)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  const n = Math.max(4, Math.floor(Math.abs(x2 - x1) / 34));
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n;
    const px = x1 + (x2 - x1) * u;
    const py = y1 + (y2 - y1) * u + sag * 2 * u * (1 - u);
    ctx.fillStyle = colours[i % colours.length];
    ctx.beginPath();
    ctx.moveTo(px - 8, py);
    ctx.lineTo(px + 8, py);
    ctx.lineTo(px, py + 15);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

// A stack of market crates and sacks, goods spilling a little.
export function crateStack(ctx, x, y, seed = 5) {
  const rng = makeRng(seed);
  ctx.save();
  for (const [cx, cy, w, h] of [[0, 0, 54, 40], [58, 6, 48, 34], [14, -34, 44, 34]]) {
    ctx.fillStyle = "#a8763a";
    ctx.fillRect(x + cx, y + cy, w, h);
    ctx.strokeStyle = "#5a3a22";
    ctx.lineWidth = 2;
    ctx.strokeRect(x + cx, y + cy, w, h);
    ctx.beginPath();
    ctx.moveTo(x + cx, y + cy + h / 2);
    ctx.lineTo(x + cx + w, y + cy + h / 2);
    ctx.stroke();
  }
  const goods = ["#c9553e", "#f3d27a", "#7fae4c", "#c95f7a"];
  for (let i = 0; i < 9; i++) {
    ctx.fillStyle = goods[Math.floor(rng() * goods.length)];
    ctx.beginPath();
    ctx.arc(x + 18 + rng() * 36, y - 38 - rng() * 6, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#d9c49a";
  ctx.beginPath();
  ctx.ellipse(x + 122, y + 22, 17, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#8a6a3b";
  ctx.beginPath();
  ctx.moveTo(x + 108, y + 8);
  ctx.quadraticCurveTo(x + 122, y + 2, x + 136, y + 8);
  ctx.stroke();
  ctx.restore();
}

// A rooftop chimney with a curl of morning smoke.
export function chimney(ctx, x, y, t = 0) {
  ctx.save();
  ctx.fillStyle = "#8a5a4a";
  ctx.fillRect(x, y, 20, 34);
  ctx.fillStyle = "#6a4234";
  ctx.fillRect(x - 3, y - 5, 26, 8);
  ctx.fillStyle = "rgba(253,243,218,0.75)";
  for (let i = 0; i < 3; i++) {
    const sway = Math.sin(t * 0.9 + i * 1.7 + x) * 4;
    ctx.beginPath();
    ctx.ellipse(x + 10 + sway + i * 7, y - 16 - i * 13, 8 + i * 4, 5 + i * 2, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// A harbour gull, two arcs and a body.
export function gull(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.strokeStyle = "#fff3d0";
  ctx.lineWidth = 2.4 * scale;
  ctx.beginPath();
  ctx.arc(x - 10 * scale, y, 10 * scale, Math.PI * 1.1, Math.PI * 1.9);
  ctx.arc(x + 10 * scale, y, 10 * scale, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  ctx.restore();
}

// A fixed paper grain over the whole frame: the same seeded speckle every
// frame, so the picture feels printed rather than rendered. Drawn last,
// at whisper alpha, over scene and HUD alike.
export function drawPaperGrain(ctx, w = 1280, h = 480) {
  const rng = makeRng(20261207);
  ctx.save();
  for (let i = 0; i < 900; i++) {
    const px = rng() * w;
    const py = rng() * h;
    const r = 0.5 + rng() * 1.3;
    ctx.fillStyle = rng() > 0.5 ? "rgba(90,58,30,0.05)" : "rgba(255,248,230,0.05)";
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// A soft dawn vignette: corners fall gently into shadow so the eye (and
// the thumbnail) lands on the lit middle of the scene.
export function drawVignette(ctx, w = 1280, h = 480) {
  ctx.save();
  const g = ctx.createRadialGradient(w / 2, h / 2, h * 0.42, w / 2, h / 2, w * 0.62);
  g.addColorStop(0, "rgba(43,26,12,0)");
  g.addColorStop(1, "rgba(43,26,12,0.22)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}
