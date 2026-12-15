// paint.js — shared drawing primitives every scene is built from: skies, sun
// and moon, clouds, hills, water, houses, trees, boats, people and critters.
// All original procedural art on canvas 2d; no image assets anywhere.

export const PANEL_W = 560;
export const PANEL_H = 430;

export function skyGradient(c, top, mid, bottom) {
  const g = c.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, top);
  g.addColorStop(0.55, mid);
  g.addColorStop(1, bottom);
  c.fillStyle = g;
  c.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function circle(c, x, y, r, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

export function ellipse(c, x, y, rx, ry, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  c.fill();
}

export function rect(c, x, y, w, h, fill) {
  c.fillStyle = fill;
  c.fillRect(x, y, w, h);
}

export function roundRect(c, x, y, w, h, r, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}

export function poly(c, points, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
  c.closePath();
  c.fill();
}

export function line(c, x1, y1, x2, y2, stroke, width) {
  c.strokeStyle = stroke;
  c.lineWidth = width || 2;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
}

export function sun(c, x, y, r, core, glow) {
  const g = c.createRadialGradient(x, y, r * 0.4, x, y, r * 3.2);
  g.addColorStop(0, glow);
  g.addColorStop(1, 'rgba(255,220,120,0)');
  c.fillStyle = g;
  c.beginPath();
  c.arc(x, y, r * 3.2, 0, Math.PI * 2);
  c.fill();
  circle(c, x, y, r, core);
  circle(c, x - r * 0.25, y - r * 0.25, r * 0.55, 'rgba(255,255,235,0.85)');
}

export function moon(c, x, y, r, fill, shadow) {
  circle(c, x, y, r, fill);
  circle(c, x + r * 0.45, y - r * 0.3, r * 0.82, shadow);
  circle(c, x - r * 0.35, y + r * 0.3, r * 0.14, 'rgba(190,200,220,0.8)');
  circle(c, x - r * 0.1, y - r * 0.45, r * 0.1, 'rgba(190,200,220,0.8)');
}

export function cloud(c, x, y, s, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.ellipse(x, y, 34 * s, 15 * s, 0, 0, Math.PI * 2);
  c.ellipse(x - 24 * s, y + 5 * s, 22 * s, 11 * s, 0, 0, Math.PI * 2);
  c.ellipse(x + 26 * s, y + 5 * s, 24 * s, 12 * s, 0, 0, Math.PI * 2);
  c.ellipse(x + 2 * s, y - 10 * s, 22 * s, 13 * s, 0, 0, Math.PI * 2);
  c.fill();
}

export function bird(c, x, y, s, stroke) {
  c.strokeStyle = stroke;
  c.lineWidth = 2.2 * s;
  c.lineCap = 'round';
  c.beginPath();
  c.arc(x - 7 * s, y, 7 * s, Math.PI * 1.15, Math.PI * 1.95);
  c.arc(x + 7 * s, y, 7 * s, Math.PI * 1.05, Math.PI * 1.85);
  c.stroke();
}

export function starField(c, rng, count, maxY, fill) {
  for (let i = 0; i < count; i++) {
    const x = rng() * PANEL_W;
    const y = rng() * maxY;
    const r = 0.8 + rng() * 1.7;
    circle(c, x, y, r, fill);
    if (rng() > 0.86) {
      line(c, x - r * 3, y, x + r * 3, y, 'rgba(255,255,255,0.35)', 1);
      line(c, x, y - r * 3, x, y + r * 3, 'rgba(255,255,255,0.35)', 1);
    }
  }
}

export function hillBand(c, baseY, amp, fill, rng, step) {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(0, PANEL_H);
  c.lineTo(0, baseY);
  for (let x = 0; x <= PANEL_W; x += step || 40) {
    c.quadraticCurveTo(x + 20, baseY - amp * (0.4 + rng()), x + 40, baseY - amp * rng() * 0.5);
  }
  c.lineTo(PANEL_W, PANEL_H);
  c.closePath();
  c.fill();
}

export function waterBand(c, topY, top, bottom, rng, sparkle) {
  const g = c.createLinearGradient(0, topY, 0, PANEL_H);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  c.fillStyle = g;
  c.fillRect(0, topY, PANEL_W, PANEL_H - topY);
  c.strokeStyle = sparkle;
  c.lineWidth = 2;
  c.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const x = rng() * (PANEL_W - 30);
    const y = topY + 8 + rng() * (PANEL_H - topY - 16);
    const w = 10 + rng() * 26;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + w / 2, y - 3, x + w, y);
    c.stroke();
  }
}

export function house(c, x, y, w, h, wall, roof, door, winLit) {
  rect(c, x, y, w, h, wall);
  poly(c, [[x - 6, y + 2], [x + w / 2, y - h * 0.52], [x + w + 6, y + 2]], roof);
  rect(c, x + w * 0.4, y + h * 0.45, w * 0.2, h * 0.55, door);
  circle(c, x + w * 0.55, y + h * 0.74, 2, '#ffe9a8');
  const win = winLit ? '#ffd968' : '#9fd4e8';
  rect(c, x + w * 0.12, y + h * 0.2, w * 0.18, h * 0.24, win);
  rect(c, x + w * 0.7, y + h * 0.2, w * 0.18, h * 0.24, win);
  line(c, x + w * 0.21, y + h * 0.2, x + w * 0.21, y + h * 0.44, 'rgba(60,40,20,0.55)', 2);
  line(c, x + w * 0.79, y + h * 0.2, x + w * 0.79, y + h * 0.44, 'rgba(60,40,20,0.55)', 2);
  rect(c, x + w * 0.68, y - h * 0.42, w * 0.12, h * 0.3, '#8a6a55');
}

export function pineTree(c, x, y, s, dark, light) {
  rect(c, x - 3 * s, y - 14 * s, 6 * s, 14 * s, '#6b4630');
  poly(c, [[x - 20 * s, y - 10 * s], [x, y - 52 * s], [x + 20 * s, y - 10 * s]], dark);
  poly(c, [[x - 15 * s, y - 34 * s], [x, y - 70 * s], [x + 15 * s, y - 34 * s]], light);
  poly(c, [[x - 10 * s, y - 56 * s], [x, y - 86 * s], [x + 10 * s, y - 56 * s]], dark);
}

export function roundTree(c, x, y, s, dark, light, fruit) {
  rect(c, x - 4 * s, y - 34 * s, 8 * s, 34 * s, '#6b4630');
  circle(c, x, y - 58 * s, 30 * s, dark);
  circle(c, x - 22 * s, y - 42 * s, 20 * s, light);
  circle(c, x + 22 * s, y - 42 * s, 20 * s, dark);
  circle(c, x, y - 78 * s, 20 * s, light);
  if (fruit) {
    const spots = [[-14, -62], [10, -70], [18, -44], [-20, -40], [0, -52], [-6, -84]];
    for (const [dx, dy] of spots) circle(c, x + dx * s, y + dy * s, 3.4 * s, fruit);
  }
}

export function person(c, x, y, s, shirt, pants, skin, hat) {
  line(c, x, y - 18 * s, x - 6 * s, y, pants, 4.5 * s);
  line(c, x, y - 18 * s, x + 6 * s, y, pants, 4.5 * s);
  line(c, x, y - 34 * s, x, y - 17 * s, shirt, 7 * s);
  line(c, x, y - 31 * s, x - 9 * s, y - 20 * s, shirt, 4 * s);
  line(c, x, y - 31 * s, x + 9 * s, y - 23 * s, shirt, 4 * s);
  circle(c, x, y - 40 * s, 6 * s, skin);
  if (hat) {
    ellipse(c, x, y - 45 * s, 9 * s, 2.6 * s, hat);
    rect(c, x - 5 * s, y - 52 * s, 10 * s, 7 * s, hat);
  }
}

export function boat(c, x, y, s, hull, sail, flag) {
  poly(c, [[x - 34 * s, y], [x + 34 * s, y], [x + 24 * s, y + 16 * s], [x - 24 * s, y + 16 * s]], hull);
  rect(c, x - 34 * s, y - 4 * s, 68 * s, 5 * s, '#5d3d28');
  line(c, x, y - 2 * s, x, y - 62 * s, '#5d3d28', 3.5 * s);
  poly(c, [[x + 3 * s, y - 60 * s], [x + 3 * s, y - 8 * s], [x + 30 * s, y - 8 * s]], sail);
  poly(c, [[x - 3 * s, y - 54 * s], [x - 3 * s, y - 8 * s], [x - 24 * s, y - 8 * s]], sail);
  if (flag) poly(c, [[x, y - 62 * s], [x + 16 * s, y - 57 * s], [x, y - 52 * s]], flag);
  ellipse(c, x, y + 22 * s, 30 * s, 4 * s, 'rgba(255,255,255,0.35)');
}

export function flowerPatch(c, rng, x0, x1, y0, y1, count, colors) {
  for (let i = 0; i < count; i++) {
    const x = x0 + rng() * (x1 - x0);
    const y = y0 + rng() * (y1 - y0);
    line(c, x, y, x, y - 7, '#3d7a3a', 1.6);
    const col = colors[Math.floor(rng() * colors.length) % colors.length];
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(c, x + Math.cos(a) * 3.4, y - 9 + Math.sin(a) * 3.4, 2.8, col);
    }
    circle(c, x, y - 9, 2.2, '#fff3b0');
  }
}

export function grassTufts(c, rng, x0, x1, y0, y1, count, stroke) {
  c.strokeStyle = stroke;
  c.lineWidth = 1.8;
  c.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const x = x0 + rng() * (x1 - x0);
    const y = y0 + rng() * (y1 - y0);
    c.beginPath();
    c.moveTo(x, y); c.lineTo(x - 4, y - 9);
    c.moveTo(x + 3, y); c.lineTo(x + 3, y - 11);
    c.moveTo(x + 6, y); c.lineTo(x + 10, y - 8);
    c.stroke();
  }
}

export function bunting(c, x1, y1, x2, y2, sag, colors, flags) {
  c.strokeStyle = 'rgba(40,30,60,0.7)';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  c.stroke();
  for (let i = 0; i < flags; i++) {
    const t = (i + 0.5) / flags;
    const mx = (x1 + x2) / 2;
    const my = Math.max(y1, y2) + sag;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
    poly(c, [[x - 8, y], [x + 8, y], [x, y + 17]], colors[i % colors.length]);
  }
}

export function lampPost(c, x, y, s, lit) {
  line(c, x, y, x, y - 62 * s, '#333a4d', 4 * s);
  line(c, x, y - 62 * s, x + 14 * s, y - 62 * s, '#333a4d', 3.5 * s);
  circle(c, x + 16 * s, y - 56 * s, 6 * s, lit ? '#ffe9a8' : '#cfd8e6');
  if (lit) {
    const g = c.createRadialGradient(x + 16 * s, y - 56 * s, 2, x + 16 * s, y - 56 * s, 34 * s);
    g.addColorStop(0, 'rgba(255,225,150,0.55)');
    g.addColorStop(1, 'rgba(255,225,150,0)');
    c.fillStyle = g;
    c.beginPath();
    c.arc(x + 16 * s, y - 56 * s, 34 * s, 0, Math.PI * 2);
    c.fill();
  }
}

export function cat(c, x, y, s, fur, collar) {
  ellipse(c, x, y - 8 * s, 16 * s, 9 * s, fur);
  circle(c, x + 15 * s, y - 16 * s, 8 * s, fur);
  poly(c, [[x + 9 * s, y - 21 * s], [x + 11 * s, y - 29 * s], [x + 15 * s, y - 22 * s]], fur);
  poly(c, [[x + 16 * s, y - 22 * s], [x + 20 * s, y - 29 * s], [x + 22 * s, y - 20 * s]], fur);
  c.strokeStyle = fur;
  c.lineWidth = 4 * s;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 15 * s, y - 10 * s);
  c.quadraticCurveTo(x - 26 * s, y - 22 * s, x - 20 * s, y - 32 * s);
  c.stroke();
  circle(c, x + 17 * s, y - 17 * s, 1.4 * s, '#22222e');
  if (collar) line(c, x + 9 * s, y - 11 * s, x + 19 * s, y - 9 * s, collar, 3 * s);
}

export function fish(c, x, y, s, body, fin, flip) {
  const d = flip ? -1 : 1;
  ellipse(c, x, y, 20 * s, 9 * s, body);
  poly(c, [[x - d * 18 * s, y], [x - d * 30 * s, y - 10 * s], [x - d * 30 * s, y + 10 * s]], fin);
  poly(c, [[x - 2 * s, y - 8 * s], [x + 6 * s, y - 15 * s], [x + 9 * s, y - 6 * s]], fin);
  circle(c, x + d * 12 * s, y - 2 * s, 2.2 * s, '#10202e');
  line(c, x + d * 6 * s, y - 7 * s, x + d * 6 * s, y + 7 * s, 'rgba(255,255,255,0.5)', 2.4 * s);
}

export function coral(c, x, y, s, color) {
  c.strokeStyle = color;
  c.lineCap = 'round';
  const branch = (bx, by, len, ang, w, depth) => {
    const ex = bx + Math.cos(ang) * len;
    const ey = by + Math.sin(ang) * len;
    c.lineWidth = w;
    c.beginPath();
    c.moveTo(bx, by);
    c.lineTo(ex, ey);
    c.stroke();
    circle(c, ex, ey, w * 0.62, color);
    if (depth > 0) {
      branch(ex, ey, len * 0.72, ang - 0.5, w * 0.7, depth - 1);
      branch(ex, ey, len * 0.72, ang + 0.45, w * 0.7, depth - 1);
    }
  };
  branch(x, y, 30 * s, -Math.PI / 2, 7 * s, 3);
}

export function palmTree(c, x, y, s, lean, leaf, dates) {
  c.strokeStyle = '#8a6742';
  c.lineWidth = 7 * s;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x, y);
  c.quadraticCurveTo(x + lean * 18 * s, y - 55 * s, x + lean * 40 * s, y - 92 * s);
  c.stroke();
  const tx = x + lean * 40 * s;
  const ty = y - 92 * s;
  c.strokeStyle = leaf;
  c.lineWidth = 4.5 * s;
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.08 + i * 0.14);
    c.beginPath();
    c.moveTo(tx, ty);
    c.quadraticCurveTo(tx + Math.cos(a) * 34 * s, ty - Math.sin(a) * 30 * s - 8 * s,
      tx + Math.cos(a) * 52 * s, ty - Math.sin(a) * 22 * s + 16 * s);
    c.stroke();
  }
  if (dates) {
    circle(c, tx - 6 * s, ty + 8 * s, 4 * s, dates);
    circle(c, tx + 5 * s, ty + 10 * s, 4 * s, dates);
    circle(c, tx, ty + 14 * s, 4 * s, dates);
  }
}
