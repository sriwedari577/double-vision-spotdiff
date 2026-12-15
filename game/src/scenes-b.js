// scenes-b.js — the last three hand-crafted scenes: Coral Reef, Autumn Fair
// and Desert Oasis. Same contract as scenes-a.js: painters take a flags
// object, and each listed difference flips exactly one flag on the right.

import {
  PANEL_W, PANEL_H, skyGradient, circle, ellipse, rect, roundRect, poly, line,
  sun, cloud, bird, hillBand, house, roundTree, person, flowerPatch,
  grassTufts, bunting, lampPost, cat, fish, coral, palmTree,
} from './paint.js';
import { makeRng } from './random.js';

// ------------------------------------------------------------------- Reef
/** Reef dressing shared by both panels: a small fish school, plankton,
 *  anemones, shells and a crab on the sand. */
function paintReefDetails(c) {
  // Plankton motes drifting in the light.
  for (let i = 0; i < 42; i++) {
    const x = 16 + ((i * 97) % 528);
    const y = 24 + ((i * 53) % 300);
    circle(c, x, y, 1.6, 'rgba(255,255,255,0.5)');
  }
  // A school of little silver fish crossing the mid-water.
  for (let i = 0; i < 7; i++) {
    fish(c, 60 + i * 34, 268 + (i % 3) * 14, 0.42, '#cfe8f5', '#8fc3dd', false);
  }
  fish(c, 392, 176, 0.55, '#ffd94d', '#f4842c', true);
  fish(c, 150, 300, 0.5, '#ff9ecb', '#e56ba8', false);
  // Anemones waving between the corals.
  for (const [x, col] of [[226, '#ff9ecb'], [340, '#7bf1a8'], [440, '#ffd94d']]) {
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + (i - 2.5) * 0.36;
      line(c, x, 416, x + Math.cos(a) * 17, 416 + Math.sin(a) * 17, col, 4);
      circle(c, x + Math.cos(a) * 18, 416 + Math.sin(a) * 18, 3.2, col);
    }
  }
  // Shells scattered on the sand and a crab keeping watch.
  for (const [x, y, col] of [[188, 420, '#ffd6e8'], [404, 422, '#ffe9a8'], [34, 420, '#ffffff']]) {
    c.fillStyle = col;
    c.beginPath();
    c.arc(x, y, 8, Math.PI, 0);
    c.fill();
    line(c, x - 5, y, x - 3, y - 6, 'rgba(160,110,90,0.7)', 1.8);
    line(c, x + 5, y, x + 3, y - 6, 'rgba(160,110,90,0.7)', 1.8);
  }
  ellipse(c, 466, 414, 13, 8, '#e63946');
  circle(c, 461, 405, 2.2, '#10202e');
  circle(c, 471, 405, 2.2, '#10202e');
  circle(c, 449, 408, 6, '#e63946');
  circle(c, 483, 408, 6, '#e63946');
  for (const dx of [-12, -6, 6, 12]) line(c, 466 + dx, 418, 466 + dx * 1.7, 426, '#c0392b', 2.6);
}

function paintReef(c, f) {
  const rng = makeRng(4404);
  skyGradient(c, '#37b6d9', '#1a86b8', '#0d5a8a');
  // Sun rays slanting through the water.
  c.fillStyle = 'rgba(255,255,220,0.16)';
  for (const x of [40, 150, 270, 400]) {
    poly(c, [[x, 0], [x + 46, 0], [x + 120, 300], [x + 56, 300]], 'rgba(255,255,220,0.13)');
  }
  ellipse(c, 280, 8, 300, 20, 'rgba(255,255,255,0.35)');
  // Distant rock silhouettes and sandy floor.
  hillBand(c, 356, 60, '#0f6d96', rng, 64);
  rect(c, 0, 384, PANEL_W, PANEL_H - 384, '#f2d492');
  hillBand(c, 398, 12, '#e8c67e', rng, 52);
  for (let i = 0; i < 30; i++) {
    ellipse(c, rng() * PANEL_W, 396 + rng() * 28, 3 + rng() * 5, 2, 'rgba(190,150,90,0.6)');
  }

  // Coral garden.
  coral(c, 66, 400, 1.25, f.coralA);
  coral(c, 150, 408, 0.9, '#f15bb5');
  coral(c, 486, 402, 1.35, '#ff8c42');
  coral(c, 410, 412, 0.85, '#9b5de5');
  for (const [x, y, col] of [[104, 402, '#ffd94d'], [196, 410, '#2ec4b6'], [452, 414, '#f15bb5']]) {
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.32;
      line(c, x, y, x + Math.cos(a) * 22, y + Math.sin(a) * 22, col, 4.5);
      circle(c, x + Math.cos(a) * 23, y + Math.sin(a) * 23, 3.6, col);
    }
  }
  // Seaweed strands.
  c.strokeStyle = '#1d7a4f';
  c.lineWidth = 5;
  c.lineCap = 'round';
  for (const x of [28, 240, 262, 530]) {
    c.beginPath();
    c.moveTo(x, 420);
    c.bezierCurveTo(x - 14, 380, x + 14, 340, x - 6, 300);
    c.stroke();
  }

  // Fish school and the big striped fish.
  fish(c, 128, 120, 1.15, f.bigFish, '#f4842c', false);
  fish(c, 236, 84, 0.8, '#ffd94d', '#f4842c', false);
  fish(c, 300, 128, 0.7, '#2ec4b6', '#178a7d', false);
  fish(c, 356, 82, 0.62, '#f15bb5', '#c2187a', false);
  fish(c, 452, 150, 0.9, '#4361ee', '#2b3a9e', true);
  fish(c, 96, 208, 0.66, '#9b5de5', '#6d28b8', false);
  fish(c, 500, 232, 0.58, '#ffd94d', '#e0a800', true);

  // Turtle cruising mid-water.
  if (f.turtle) {
    ellipse(c, 330, 238, 44, 27, '#2d8a5f');
    ellipse(c, 330, 232, 36, 21, '#3fae74');
    for (const [dx, dy] of [[-18, -6], [2, -12], [20, -4], [-6, 6], [14, 8]]) {
      poly(c, [[330 + dx - 8, 232 + dy], [330 + dx, 232 + dy - 8], [330 + dx + 8, 232 + dy],
        [330 + dx, 232 + dy + 8]], '#2d8a5f');
    }
    circle(c, 382, 228, 11, '#57c98a');
    circle(c, 386, 225, 2, '#10202e');
    ellipse(c, 306, 264, 15, 7, '#57c98a');
    ellipse(c, 356, 264, 15, 7, '#57c98a');
  }

  // Jellyfish drifting top right.
  if (f.jelly) {
    c.fillStyle = 'rgba(255,160,220,0.85)';
    c.beginPath();
    c.arc(468, 66, 24, Math.PI, 0);
    c.quadraticCurveTo(468, 84, 444, 66);
    c.fill();
    circle(c, 458, 52, 3, 'rgba(255,255,255,0.8)');
    circle(c, 476, 48, 2.4, 'rgba(255,255,255,0.8)');
    c.strokeStyle = 'rgba(255,160,220,0.75)';
    c.lineWidth = 3;
    for (let i = 0; i < 5; i++) {
      const x = 450 + i * 9;
      c.beginPath();
      c.moveTo(x, 72);
      c.bezierCurveTo(x - 6, 92, x + 6, 106, x - 3, 126);
      c.stroke();
    }
  }
  // Seahorse by the coral.
  if (f.seahorse) {
    c.strokeStyle = '#f4b942';
    c.lineWidth = 8;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(206, 330);
    c.bezierCurveTo(192, 352, 214, 366, 204, 388);
    c.stroke();
    circle(c, 208, 324, 8, '#f4b942');
    poly(c, [[214, 320], [228, 324], [214, 330]], '#f4b942');
    circle(c, 206, 322, 1.8, '#10202e');
    poly(c, [[196, 344], [182, 336], [186, 356]], '#f4842c');
  }

  // Treasure chest, anchor and starfish on the sand.
  rect(c, 258, 378, 64, 34, '#7a4a2b');
  c.fillStyle = '#8a5a3b';
  c.beginPath();
  c.arc(290, 380, 32, Math.PI, 0);
  c.fill();
  rect(c, 258, 390, 64, 6, '#5d3d28');
  rect(c, 284, 384, 12, 16, '#ffd94d');
  circle(c, 290, 392, 3, '#8a6d00');
  if (f.gems) {
    circle(c, 272, 366, 6, '#e63946');
    circle(c, 290, 360, 7, '#2ec4b6');
    circle(c, 308, 366, 6, '#9b5de5');
    poly(c, [[290, 344], [296, 354], [290, 360], [284, 354]], '#ffd94d');
  }
  if (f.anchor) {
    line(c, 150, 356, 150, 404, '#4a5568', 6);
    line(c, 128, 368, 172, 368, '#4a5568', 5);
    c.strokeStyle = '#4a5568';
    c.lineWidth = 6;
    c.beginPath();
    c.arc(150, 392, 24, Math.PI * 0.15, Math.PI * 0.85);
    c.stroke();
    circle(c, 150, 350, 7, 'rgba(0,0,0,0)');
    c.strokeStyle = '#4a5568';
    c.lineWidth = 4;
    c.beginPath();
    c.arc(150, 348, 7, 0, Math.PI * 2);
    c.stroke();
  }
  const star = (x, y, r, col) => {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 ? r * 0.45 : r;
      pts.push([x + Math.cos(a) * rad, y + Math.sin(a) * rad]);
    }
    poly(c, pts, col);
    circle(c, x, y, 2.6, 'rgba(255,255,255,0.75)');
  };
  star(96, 402, 15, f.starfish);
  star(372, 420, 11, '#f15bb5');
  star(516, 416, 12, '#ff8c42');

  // Bubble columns (same positions both panels; one column can vanish).
  for (let i = 0; i < 14; i++) {
    const x = 196 + (rng() - 0.5) * 26;
    const y = 330 - i * 21 - rng() * 8;
    if (f.bubbles) {
      c.strokeStyle = 'rgba(255,255,255,0.85)';
      c.lineWidth = 1.8;
      c.beginPath();
      c.arc(x, y, 3.5 + (i % 3) * 1.6, 0, Math.PI * 2);
      c.stroke();
      circle(c, x - 1.6, y - 1.6, 1.2, 'rgba(255,255,255,0.9)');
    }
  }
  for (let i = 0; i < 9; i++) {
    const x = 428 + (rng() - 0.5) * 20;
    const y = 372 - i * 24 - rng() * 8;
    c.strokeStyle = 'rgba(255,255,255,0.7)';
    c.lineWidth = 1.6;
    c.beginPath();
    c.arc(x, y, 3 + (i % 3) * 1.4, 0, Math.PI * 2);
    c.stroke();
  }
  paintReefDetails(c);
}

export const reefScene = {
  id: 'reef',
  name: 'Coral Reef',
  sub: 'Level 4 · down where the turtle cruises',
  time: 165,
  paint: paintReef,
  base: {
    coralA: '#ff6b6b', bigFish: '#ff8c42', turtle: true, jelly: true,
    seahorse: true, gems: true, anchor: true, starfish: '#ffb703', bubbles: true,
  },
  diffs: [
    { id: 'coralA', x: 66, y: 356, r: 38, label: 'the big coral turns violet', change: { coralA: '#9b5de5' } },
    { id: 'bigFish', x: 128, y: 120, r: 36, label: 'the big fish turns blue', change: { bigFish: '#4361ee' } },
    { id: 'turtle', x: 338, y: 238, r: 48, hitRx: 58, hitRy: 40, label: 'the turtle swims off', change: { turtle: false } },
    { id: 'jelly', x: 468, y: 82, r: 38, label: 'the jellyfish drifts away', change: { jelly: false } },
    { id: 'seahorse', x: 204, y: 356, r: 34, label: 'the seahorse hides', change: { seahorse: false } },
    { id: 'gems', x: 290, y: 362, r: 34, label: 'the treasure gems vanish', change: { gems: false } },
    { id: 'anchor', x: 150, y: 380, r: 36, label: 'the old anchor is gone', change: { anchor: false } },
    { id: 'starfish', x: 96, y: 402, r: 22, label: 'a starfish turns teal', change: { starfish: '#2ec4b6' } },
    { id: 'bubbles', x: 196, y: 205, r: 44, hitRx: 42, hitRy: 122, label: 'a bubble column stops', change: { bubbles: false } },
  ],
};

// ------------------------------------------------------------------- Fair
/** Fairground dressing shared by both panels: early stars, a second
 *  string-light strand, hay bales and fallen leaves. */
function paintFairDetails(c) {
  for (let i = 0; i < 30; i++) {
    const x = 14 + ((i * 71) % 532);
    const y = 14 + ((i * 29) % 96);
    circle(c, x, y, 1.5, 'rgba(255,255,255,0.75)');
  }
  // Second string-light strand sagging over the pumpkin patch.
  c.strokeStyle = 'rgba(40,26,50,0.8)';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(24, 330);
  c.quadraticCurveTo(150, 362, 282, 332);
  c.stroke();
  for (let i = 0; i < 8; i++) {
    const t = (i + 0.5) / 8;
    const x = (1 - t) * (1 - t) * 24 + 2 * (1 - t) * t * 150 + t * t * 282;
    const y = (1 - t) * (1 - t) * 330 + 2 * (1 - t) * t * 362 + t * t * 332;
    circle(c, x, y + 6, 4.2, '#ffe9a8');
    circle(c, x, y + 6, 8.5, 'rgba(255,233,168,0.32)');
  }
  // Hay bales and fallen leaves on the fairground earth.
  for (const [x, y] of [[30, 418], [528, 418]]) {
    ellipse(c, x, y, 21, 14, '#e8c67e');
    c.strokeStyle = '#c9a95e';
    c.lineWidth = 2.4;
    for (const r of [14, 8]) {
      c.beginPath();
      c.ellipse(x, y, r, r * 0.66, 0, 0, Math.PI * 2);
      c.stroke();
    }
  }
  for (let i = 0; i < 34; i++) {
    const x = 14 + ((i * 61) % 532);
    const y = 356 + ((i * 23) % 66);
    ellipse(c, x, y, 5.5, 2.8, ['#e88b3a', '#d96f32', '#ffd94d', '#c65d21'][i % 4]);
  }
}

function paintFair(c, f) {
  const rng = makeRng(5505);
  skyGradient(c, '#5a3d99', '#c65d8f', '#ffb36b');
  sun(c, 84, 330, 34, '#ffdf8e', 'rgba(255,180,90,0.5)');
  cloud(c, 180, 62, 0.95, 'rgba(255,205,220,0.8)');
  cloud(c, 452, 46, 0.8, 'rgba(255,205,220,0.7)');
  if (f.sunsetBird) bird(c, 320, 70, 1.0, '#3a2c5e');
  bird(c, 366, 92, 0.85, '#3a2c5e');
  rect(c, 0, 336, PANEL_W, PANEL_H - 336, '#7a4a3a');
  rect(c, 0, 336, PANEL_W, 14, '#96604a');
  grassTufts(c, rng, 8, 552, 398, 426, 30, '#a9714b');

  // Ferris wheel, centrepiece.
  const wx = 400;
  const wy = 176;
  const wr = 118;
  line(c, wx, wy, wx - 62, 344, '#33415c', 7);
  line(c, wx, wy, wx + 62, 344, '#33415c', 7);
  c.strokeStyle = '#fdf6e3';
  c.lineWidth = 5;
  c.beginPath();
  c.arc(wx, wy, wr, 0, Math.PI * 2);
  c.stroke();
  c.lineWidth = 3;
  c.beginPath();
  c.arc(wx, wy, wr * 0.72, 0, Math.PI * 2);
  c.stroke();
  const cabinCols = ['#e63946', '#ffd94d', '#2ec4b6', '#f15bb5', '#4361ee', '#f4842c', '#7bc950', '#9b5de5'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    const x = wx + Math.cos(a) * wr;
    const y = wy + Math.sin(a) * wr;
    line(c, wx, wy, x, y, 'rgba(253,246,227,0.75)', 2.5);
    if (i === 2 && !f.cabin) continue;
    const col = i === 6 ? f.cabinColor : cabinCols[i];
    roundRect(c, x - 15, y - 2, 30, 24, 7, col);
    rect(c, x - 10, y + 3, 20, 10, '#dff4ff');
    line(c, x, y - 8, x, y - 2, '#33415c', 3);
  }
  circle(c, wx, wy, 13, '#ffd94d');
  circle(c, wx, wy, 7, '#f4842c');
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    circle(c, wx + Math.cos(a) * wr, wy + Math.sin(a) * wr, 3.2,
      i % 2 ? '#ffe9a8' : '#ff9ecb');
  }

  // Striped fair tents.
  const tent = (x, y, w, h, stripe) => {
    for (let i = 0; i < 6; i++) {
      poly(c, [[x + (w / 6) * i, y], [x + (w / 6) * (i + 1), y], [x + w / 2, y - h]],
        i % 2 ? '#fdf6e3' : stripe);
    }
    rect(c, x + 6, y, w - 12, 44, '#8a5a3b');
    poly(c, [[x + w / 2 - 15, y + 44], [x + w / 2, y + 6], [x + w / 2 + 15, y + 44]], '#4a2c3a');
    line(c, x + w / 2, y - h, x + w / 2, y - h - 18, '#33415c', 3);
    poly(c, [[x + w / 2, y - h - 18], [x + w / 2 + 20, y - h - 12], [x + w / 2, y - h - 6]], stripe);
  };
  tent(28, 292, 150, 96, f.tentStripe);
  tent(196, 306, 116, 74, '#4361ee');
  bunting(c, 40, 216, 300, 238, 34, ['#ffd94d', '#e63946', '#2ec4b6', '#f15bb5'], 11);
  // String lights between two poles.
  line(c, 150, 348, 150, 252, '#4a2c3a', 5);
  line(c, 330, 348, 330, 252, '#4a2c3a', 5);
  c.strokeStyle = 'rgba(40,26,50,0.8)';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(150, 254);
  c.quadraticCurveTo(240, 292, 330, 254);
  c.stroke();
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.5) / 9;
    const x = (1 - t) * (1 - t) * 150 + 2 * (1 - t) * t * 240 + t * t * 330;
    const y = (1 - t) * (1 - t) * 254 + 2 * (1 - t) * t * 292 + t * t * 254;
    if (i === 4 && !f.bulb) continue;
    circle(c, x, y + 7, 4.6, '#ffe9a8');
    circle(c, x, y + 7, 9, 'rgba(255,233,168,0.35)');
  }

  // Autumn trees, pumpkin patch, scarecrow.
  roundTree(c, 512, 352, 1.05, '#c65d21', '#e88b3a', '#ffd94d');
  roundTree(c, 40, 372, 0.8, '#a63d2f', '#d96f32', null);
  const pumpkin = (x, y, r, face) => {
    ellipse(c, x, y, r, r * 0.82, '#f4842c');
    ellipse(c, x, y, r * 0.55, r * 0.82, '#e8761f');
    rect(c, x - 2.5, y - r * 0.98, 5, 8, '#3d7a3a');
    if (face) {
      poly(c, [[x - r * 0.45, y - 3], [x - r * 0.18, y - 3], [x - r * 0.32, y + 4]], '#4a2c14');
      poly(c, [[x + r * 0.18, y - 3], [x + r * 0.45, y - 3], [x + r * 0.32, y + 4]], '#4a2c14');
      c.strokeStyle = '#4a2c14';
      c.lineWidth = 2.6;
      c.beginPath();
      c.arc(x, y + 3, r * 0.42, Math.PI * 0.15, Math.PI * 0.85);
      c.stroke();
    }
  };
  pumpkin(120, 396, 24, f.pumpkinFace);
  pumpkin(168, 406, 17, false);
  pumpkin(84, 410, 15, false);
  if (f.pumpkin) pumpkin(214, 400, 19, true);
  // Scarecrow guarding the patch.
  line(c, 268, 412, 268, 338, '#7a4a2b', 5);
  line(c, 240, 356, 296, 350, '#7a4a2b', 4.5);
  poly(c, [[252, 344], [284, 344], [290, 386], [246, 386]], '#4361ee');
  rect(c, 258, 386, 8, 24, '#5d3d28');
  rect(c, 272, 386, 8, 24, '#5d3d28');
  circle(c, 268, 332, 12, '#f2d492');
  circle(c, 264, 330, 1.7, '#4a2c14');
  circle(c, 272, 330, 1.7, '#4a2c14');
  ellipse(c, 268, 322, 19, 4.5, f.scareHat);
  rect(c, 258, 306, 20, 16, f.scareHat);
  // Balloon seller's bunch.
  person(c, 452, 412, 1.05, '#2ec4b6', '#5a3d99', '#c68642', null);
  const balloons = [[430, 322, '#e63946'], [452, 306, f.balloon], [476, 320, '#ffd94d'], [442, 292, '#4361ee']];
  for (const [x, y, col] of balloons) {
    line(c, 460, 372, x, y + 16, 'rgba(50,36,70,0.65)', 1.6);
    ellipse(c, x, y, 14, 17, col);
    ellipse(c, x - 4, y - 6, 4.5, 7, 'rgba(255,255,255,0.5)');
  }
  person(c, 356, 414, 1.0, '#e63946', '#33415c', '#f2c29b', '#ffd94d');
  cat(c, 318, 420, 0.95, '#e88b3a', '#4361ee');
  flowerPatch(c, rng, 16, 544, 404, 426, 12, ['#ffb36b', '#ff9ecb', '#ffd94d']);
  paintFairDetails(c);
}

export const fairScene = {
  id: 'fair',
  name: 'Autumn Fair',
  sub: 'Level 5 · ferris lights at golden hour',
  time: 160,
  paint: paintFair,
  base: {
    cabin: true, cabinColor: '#7bc950', tentStripe: '#e63946', bulb: true,
    pumpkinFace: true, pumpkin: true, scareHat: '#f4b942', balloon: '#f15bb5',
    sunsetBird: true,
  },
  diffs: [
    { id: 'cabin', x: 354, y: 282, r: 34, label: 'a ferris cabin is missing', change: { cabin: false } },
    { id: 'cabinColor', x: 447, y: 78, r: 34, label: 'a ferris cabin turns orange', change: { cabinColor: '#ff8c42' } },
    { id: 'tentStripe', x: 103, y: 246, r: 42, label: 'the big tent turns violet', change: { tentStripe: '#7b2cbf' } },
    { id: 'bulb', x: 240, y: 280, r: 30, label: 'a string-light bulb is out', change: { bulb: false } },
    { id: 'pumpkinFace', x: 120, y: 396, r: 32, label: 'the big pumpkin loses its grin', change: { pumpkinFace: false } },
    { id: 'pumpkin', x: 214, y: 398, r: 26, label: 'a pumpkin rolls away', change: { pumpkin: false } },
    { id: 'scareHat', x: 268, y: 316, r: 32, label: "the scarecrow's hat turns teal", change: { scareHat: '#178a7d' } },
    { id: 'balloon', x: 452, y: 306, r: 32, label: 'a balloon turns green', change: { balloon: '#7bc950' } },
    { id: 'sunsetBird', x: 320, y: 70, r: 30, label: 'a dusk bird vanishes', change: { sunsetBird: false } },
  ],
};

// ------------------------------------------------------------------ Oasis
/** Oasis dressing shared by both panels: pyramid brick courses, dune
 *  contour lines, pond fish, palm shadows and footprints in the sand. */
function paintOasisDetails(c) {
  cloud(c, 160, 118, 0.55, 'rgba(255,255,255,0.8)');
  // Brick courses on the far pyramid.
  c.strokeStyle = 'rgba(160,120,70,0.55)';
  c.lineWidth = 2;
  for (let i = 1; i <= 4; i++) {
    const y = 238 - i * 16;
    const inset = i * 13;
    line(c, 428 + inset, y, 556 - inset, y, 'rgba(160,120,70,0.55)', 2);
  }
  // Dune contour lines sweeping the empty sand.
  c.strokeStyle = 'rgba(205,165,95,0.7)';
  c.lineWidth = 2.4;
  for (const [x, y, w] of [[206, 252, 130], [60, 424, 190]]) {
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + w / 2, y - 14, x + w, y);
    c.stroke();
  }
  // Fish shadows gliding under the pond surface.
  ellipse(c, 132, 392, 15, 4.5, 'rgba(20,110,140,0.55)');
  poly(c, [[118, 392], [108, 386], [108, 398]], 'rgba(20,110,140,0.55)');
  ellipse(c, 222, 372, 12, 4, 'rgba(20,110,140,0.5)');
  poly(c, [[233, 372], [242, 367], [242, 377]], 'rgba(20,110,140,0.5)');
  // Palm shadows raking across the sand.
  c.strokeStyle = 'rgba(190,150,85,0.65)';
  c.lineWidth = 7;
  c.lineCap = 'round';
  for (const [x, y, dx, dy] of [[64, 354, 42, 12], [304, 348, 52, 18]]) {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + dx, y + dy);
    c.stroke();
  }
  // Footprints from the pond to the tent.
  for (let i = 0; i < 7; i++) {
    ellipse(c, 292 + i * 9, 372 + (i % 2) * 8 - i * 2, 5, 2.6, 'rgba(190,150,85,0.8)');
  }
  // An extra pot by the tent wall.
  ellipse(c, 500, 368, 10, 13, '#9b5de5');
  rect(c, 496, 350, 8, 7, '#9b5de5');
}

function paintOasis(c, f) {
  const rng = makeRng(6606);
  skyGradient(c, '#4db8e8', '#a8dcf5', '#ffe8bd');
  sun(c, 82, 66, 31, '#ffd94d', 'rgba(255,214,90,0.55)');
  cloud(c, 300, 52, 0.9, 'rgba(255,255,255,0.92)');
  cloud(c, 470, 96, 0.7, 'rgba(255,255,255,0.85)');
  bird(c, 210, 84, 1.05, '#2c4a66');
  if (f.bird) bird(c, 262, 62, 1.2, '#2c4a66');
  bird(c, 392, 128, 0.85, '#2c4a66');
  // Distant dunes and a far pyramid silhouette.
  hillBand(c, 252, 52, '#eec27e', rng, 70);
  poly(c, [[428, 238], [492, 158], [556, 238]], '#dcb06e');
  poly(c, [[492, 158], [556, 238], [492, 238]], '#cfa35c');
  hillBand(c, 300, 34, '#f4d492', rng, 60);
  rect(c, 0, 316, PANEL_W, PANEL_H - 316, '#f7dd9f');
  for (let i = 0; i < 26; i++) {
    const x = rng() * PANEL_W;
    const y = 330 + rng() * 88;
    c.strokeStyle = 'rgba(205,165,95,0.65)';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + 18, y - 4, x + 38, y);
    c.stroke();
  }

  // Oasis pond with lilies and reeds.
  ellipse(c, 168, 378, 128, 40, '#3fb6c9');
  ellipse(c, 168, 372, 112, 33, '#63cfe0');
  ellipse(c, 128, 366, 34, 7, 'rgba(255,255,255,0.55)');
  ellipse(c, 216, 386, 26, 6, 'rgba(255,255,255,0.45)');
  const lily = (x, y, flower) => {
    ellipse(c, x, y, 15, 6, '#2d8a5f');
    if (flower) {
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        circle(c, x + Math.cos(a) * 4.5, y - 4 + Math.sin(a) * 2.6, 3.6, '#ff9ecb');
      }
      circle(c, x, y - 4, 2.6, '#ffd94d');
    }
  };
  lily(112, 384, f.lily);
  lily(196, 364, true);
  lily(238, 390, false);
  c.strokeStyle = '#2d7a4f';
  c.lineWidth = 3.4;
  c.lineCap = 'round';
  for (const x of [52, 64, 282, 294]) {
    c.beginPath();
    c.moveTo(x, 392);
    c.quadraticCurveTo(x - 5, 362, x + 3, 338);
    c.stroke();
    ellipse(c, x + 3, 334, 4, 10, '#8a5a3b');
  }
  palmTree(c, 66, 356, 1.2, 1, '#2d8a5f', f.dates ? '#f4842c' : null);
  palmTree(c, 300, 348, 1.0, -1, '#35a06b', '#f4842c');
  palmTree(c, 520, 340, 0.85, -1, '#2d8a5f', '#e63946');

  // Traveller's tent with carpet and jars.
  poly(c, [[352, 356], [430, 272], [508, 356]], '#fdf0d5');
  poly(c, [[352, 356], [430, 272], [470, 356]], f.tentShade);
  poly(c, [[408, 356], [430, 306], [452, 356]], '#5a3d2e');
  line(c, 430, 272, 430, 250, '#7a4a2b', 3.5);
  poly(c, [[430, 250], [452, 256], [430, 262]], '#e63946');
  poly(c, [[366, 398], [494, 398], [516, 420], [344, 420]], f.carpet);
  poly(c, [[384, 404], [476, 404], [490, 415], [370, 415]], 'rgba(255,255,255,0.35)');
  const jar = (x, y, s, col) => {
    ellipse(c, x, y, 11 * s, 15 * s, col);
    rect(c, x - 4.5 * s, y - 20 * s, 9 * s, 8 * s, col);
    ellipse(c, x, y - 20 * s, 6 * s, 2.6 * s, '#5a3d2e');
    line(c, x - 10 * s, y - 4 * s, x + 10 * s, y - 4 * s, 'rgba(255,255,255,0.55)', 2.4 * s);
  };
  jar(368, 390, 1.0, f.jar);
  jar(522, 392, 0.85, '#4361ee');
  lampPost(c, 330, 410, 0.9, f.lantern);

  // Camel resting by the tent (shifted right, clear of the palm dates).
  c.save();
  c.translate(24, 0);
  ellipse(c, 128, 300, 40, 21, '#d9a05b');
  ellipse(c, 112, 282, 17, 15, '#d9a05b');
  ellipse(c, 146, 282, 17, 15, '#cf9450');
  roundRect(c, 112, 264, 34, 20, 6, f.saddle);
  rect(c, 112, 278, 34, 6, '#ffd94d');
  c.strokeStyle = '#d9a05b';
  c.lineWidth = 11;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(162, 292);
  c.quadraticCurveTo(188, 272, 186, 244);
  c.stroke();
  ellipse(c, 192, 240, 15, 9, '#d9a05b');
  circle(c, 196, 236, 2.2, '#3a2a18');
  line(c, 182, 230, 178, 220, '#b97f3e', 4);
  line(c, 96, 316, 92, 342, '#c98f45', 7);
  line(c, 118, 318, 120, 342, '#c98f45', 7);
  line(c, 146, 318, 150, 342, '#c98f45', 7);
  line(c, 164, 314, 170, 340, '#c98f45', 7);
  c.strokeStyle = '#b97f3e';
  c.lineWidth = 4.5;
  c.beginPath();
  c.moveTo(90, 296);
  c.quadraticCurveTo(76, 316, 82, 334);
  c.stroke();
  c.restore();
  person(c, 252, 342, 1.0, '#fdf6e3', '#c0392b', '#8a5a3b', '#e63946');

  // Cactus with a flower, rocks and a scorpion-free corner.
  const cactus = (x, y, s, flower) => {
    roundRect(c, x - 9 * s, y - 64 * s, 18 * s, 64 * s, 9 * s, '#2d8a5f');
    roundRect(c, x - 26 * s, y - 46 * s, 11 * s, 26 * s, 5.5 * s, '#35a06b');
    rect(c, x - 20 * s, y - 30 * s, 14 * s, 9 * s, '#35a06b');
    roundRect(c, x + 15 * s, y - 54 * s, 11 * s, 30 * s, 5.5 * s, '#35a06b');
    rect(c, x + 6 * s, y - 34 * s, 14 * s, 9 * s, '#35a06b');
    for (let i = 0; i < 6; i++) circle(c, x - 4 * s + (i % 2) * 8 * s, y - 12 * s - i * 9 * s, 1.4 * s, '#dff5e2');
    if (flower) {
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        circle(c, x + Math.cos(a) * 5.5 * s, y - 68 * s + Math.sin(a) * 3.6 * s, 4 * s, '#ff9ecb');
      }
      circle(c, x, y - 68 * s, 3 * s, '#ffd94d');
    }
  };
  cactus(36, 330, 0.95, f.cactusFlower);
  cactus(540, 416, 0.7, true);
  if (f.rock) {
    poly(c, [[452, 424], [468, 402], [492, 404], [502, 424]], '#b8a88e');
    poly(c, [[468, 402], [492, 404], [484, 424], [464, 424]], '#a08e72');
  }
  poly(c, [[24, 424], [38, 408], [56, 410], [62, 424]], '#b8a88e');
  grassTufts(c, rng, 320, 548, 404, 426, 16, '#c9a95e');
  flowerPatch(c, rng, 330, 470, 408, 424, 7, ['#ff9ecb', '#ffffff']);
  paintOasisDetails(c);
}

export const oasisScene = {
  id: 'oasis',
  name: 'Desert Oasis',
  sub: 'Level 6 · the hardest hunt, ten to find',
  time: 155,
  paint: paintOasis,
  base: {
    bird: true, dates: true, lily: true, tentShade: '#f2c29b', carpet: '#c0392b',
    jar: '#e07a2f', lantern: true, saddle: '#7b2cbf', cactusFlower: true, rock: true,
  },
  diffs: [
    { id: 'bird', x: 262, y: 62, r: 30, label: 'a desert bird vanishes', change: { bird: false } },
    { id: 'dates', x: 114, y: 252, r: 34, label: 'the palm dates are picked', change: { dates: false } },
    { id: 'lily', x: 112, y: 380, r: 30, label: 'a lily flower closes', change: { lily: false } },
    { id: 'tentShade', x: 392, y: 322, r: 40, label: 'the tent shade turns teal', change: { tentShade: '#2ec4b6' } },
    { id: 'carpet', x: 430, y: 400, r: 28, label: 'the carpet turns violet', change: { carpet: '#7b2cbf' } },
    { id: 'jar', x: 368, y: 384, r: 30, label: 'a clay jar turns green', change: { jar: '#2d8a5f' } },
    { id: 'lantern', x: 354, y: 356, r: 30, label: 'the lantern goes out', change: { lantern: false } },
    { id: 'saddle', x: 153, y: 274, r: 34, label: "the camel's saddle turns red", change: { saddle: '#e63946' } },
    { id: 'cactusFlower', x: 36, y: 262, r: 30, label: 'the cactus flower closes', change: { cactusFlower: false } },
    { id: 'rock', x: 477, y: 402, r: 24, label: 'a boulder rolls away', change: { rock: false } },
  ],
};
