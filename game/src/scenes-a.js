// scenes-a.js — the first three hand-crafted scenes: Harbour Market, Alpine
// Village and Night Observatory. Each painter takes a flags object; the left
// panel paints the base flags and the right panel paints base + every
// difference's change, so the two pictures differ in exactly the listed spots.

import {
  PANEL_W, PANEL_H, skyGradient, circle, ellipse, rect, roundRect, poly, line,
  sun, moon, cloud, bird, starField, hillBand, waterBand, house, pineTree,
  roundTree, person, boat, flowerPatch, grassTufts, bunting, lampPost, cat,
} from './paint.js';
import { makeRng } from './random.js';

// ---------------------------------------------------------------- Harbour
/** Quay dressing shared by both harbour panels: flower boxes, stall
 *  signs and lanterns, buoys, rope coils and lighthouse railings. */
function paintHarbourDetails(c) {
  bird(c, 382, 64, 0.7, '#2c4a66');
  bird(c, 66, 146, 0.65, '#2c4a66');
  // Flower boxes under the house windows.
  for (const [x, y] of [[35, 228], [79, 228], [120, 235], [158, 235],
    [198, 226], [245, 226], [289, 237], [325, 237]]) {
    rect(c, x - 2, y, 18, 6, '#7a4a2b');
    circle(c, x + 2, y - 2, 3.4, '#e63946');
    circle(c, x + 8, y - 3.4, 3.4, '#ffd94d');
    circle(c, x + 14, y - 2, 3.4, '#f15bb5');
  }
  // Stall signs, hanging lanterns and fruit crates.
  for (const x of [58, 224, 368]) {
    rect(c, x, 322, 34, 15, '#fdf6e3');
    circle(c, x + 8, 329, 3.6, '#e63946');
    circle(c, x + 17, 329, 3.6, '#f4842c');
    circle(c, x + 26, 329, 3.6, '#7bc950');
  }
  for (const x of [24, 140, 190, 306, 334, 450]) {
    line(c, x, 282, x, 292, '#5d3d28', 2);
    circle(c, x, 297, 5, '#ffd94d');
    circle(c, x, 297, 9, 'rgba(255,217,77,0.3)');
  }
  person(c, 258, 354, 0.68, '#f15bb5', '#4361ee', '#8a5a3b', null);
  // Flower pots, rope coil and cobbles on the quay.
  for (const x of [348, 440]) {
    poly(c, [[x - 8, 350], [x + 8, 350], [x + 5, 336], [x - 5, 336]], '#c65d21');
    circle(c, x - 4, 332, 4.4, '#e63946');
    circle(c, x + 4, 330, 4.4, '#ffd94d');
    circle(c, x, 326, 4.4, '#f15bb5');
  }
  c.strokeStyle = '#d9c39a';
  c.lineWidth = 3;
  for (const r of [10, 6.5, 3]) {
    c.beginPath();
    c.ellipse(182, 359, r + 4, r * 0.55, 0, 0, Math.PI * 2);
    c.stroke();
  }
  for (let x = 16; x < PANEL_W; x += 42) ellipse(c, x, 358, 9, 2.6, 'rgba(90,60,35,0.35)');
  // Lighthouse railing and foam at its rocks.
  line(c, 476, 136, 514, 136, '#33415c', 2.6);
  for (let x = 480; x <= 510; x += 7.5) line(c, x, 136, x, 144, '#33415c', 1.8);
  ellipse(c, 470, 272, 22, 4.5, 'rgba(255,255,255,0.65)');
  ellipse(c, 522, 276, 18, 4, 'rgba(255,255,255,0.55)');
  // Buoys bobbing in the harbour water.
  for (const [x, y] of [[42, 410], [524, 416]]) {
    poly(c, [[x - 9, y + 8], [x + 9, y + 8], [x + 5, y - 8], [x - 5, y - 8]], '#e63946');
    rect(c, x - 7, y - 1, 14, 4.5, '#fdf6e3');
    ellipse(c, x, y + 12, 15, 3.4, 'rgba(255,255,255,0.5)');
  }
}

function paintHarbour(c, f) {
  const rng = makeRng(1101);
  skyGradient(c, '#5fb6ee', '#a8dcf5', '#fdf0d0');
  sun(c, 478, 60, 29, '#ffd94d', 'rgba(255,214,90,0.55)');
  cloud(c, 108, 56, 1.05, 'rgba(255,255,255,0.95)');
  cloud(c, 298, 40, 0.8, 'rgba(255,255,255,0.9)');
  cloud(c, 418, 116, 0.66, 'rgba(255,255,255,0.85)');
  bird(c, 178, 92, 1.1, '#2c4a66');
  if (f.gull) bird(c, 228, 68, 1.25, '#2c4a66');
  bird(c, 150, 124, 0.9, '#2c4a66');
  bird(c, 340, 96, 0.85, '#2c4a66');
  hillBand(c, 232, 46, '#7fb98e', rng, 56);
  hillBand(c, 258, 30, '#5d9c72', rng, 48);

  // Lighthouse on the point, right side.
  poly(c, [[462, 268], [528, 268], [512, 238], [478, 238]], '#8d99ae');
  poly(c, [[478, 240], [512, 240], [506, 150], [484, 150]], '#f7f3e8');
  poly(c, [[481, 214], [509, 214], [507, 188], [483, 188]], f.stripe);
  poly(c, [[485, 168], [505, 168], [504, 152], [486, 152]], f.stripe);
  rect(c, 480, 134, 30, 18, '#33415c');
  rect(c, 487, 138, 16, 11, '#ffe9a8');
  poly(c, [[476, 136], [495, 118], [514, 136]], '#c0392b');
  rect(c, 490, 222, 10, 18, '#33415c');

  // Row of harbour houses.
  house(c, 26, 198, 76, 66, '#fdf0d5', '#c0392b', '#7a4a2b', false);
  house(c, 112, 208, 66, 56, '#d8f3dc', f.roof, '#5d3d28', true);
  house(c, 188, 194, 82, 70, '#ffe5ec', '#4361ee', '#7a4a2b', false);
  house(c, 282, 210, 62, 54, '#fff3b0', '#e07a2f', '#5d3d28', true);
  roundTree(c, 372, 266, 0.9, '#2d6a4f', '#40916c', '#e63946');
  roundTree(c, 424, 272, 0.7, '#2d6a4f', '#52b788', null);

  // Market stalls along the quay.
  const stall = (x, awning, fruitA, fruitB) => {
    rect(c, x, 316, 104, 34, '#8a5a3b');
    rect(c, x - 4, 308, 112, 10, '#6b4630');
    line(c, x + 4, 316, x + 4, 282, '#5d3d28', 5);
    line(c, x + 100, 316, x + 100, 282, '#5d3d28', 5);
    for (let i = 0; i < 6; i++) {
      poly(c, [[x - 8 + i * 20, 284], [x + 12 + i * 20, 284], [x + 6 + i * 20, 264], [x - 2 + i * 20, 264]],
        i % 2 ? '#fdf6e3' : awning);
    }
    for (let i = 0; i < 7; i++) circle(c, x + 14 + i * 13, 302, 6, i % 2 ? fruitA : fruitB);
    for (let i = 0; i < 6; i++) circle(c, x + 20 + i * 13, 293, 5.4, i % 2 ? fruitB : fruitA);
  };
  stall(30, '#e63946', '#f4842c', '#e63946');
  stall(196, f.awning, '#ffd94d', '#7bc950');
  stall(340, '#4361ee', '#9b5de5', '#f15bb5');
  person(c, 162, 350, 1.05, '#4361ee', '#33415c', '#f2c29b', '#ffd94d');
  person(c, 322, 352, 1.0, '#e63946', '#5d3d28', '#c68642', null);
  bunting(c, 36, 258, 196, 250, 26, ['#e63946', '#ffd94d', '#4361ee', '#2ec4b6'], 9);
  bunting(c, 300, 252, 452, 262, 24, ['#f15bb5', '#ffd94d', '#2ec4b6', '#e63946'], 8);

  // Quay, crates, barrels and the harbour cat.
  rect(c, 0, 350, PANEL_W, 16, '#9c7a5c');
  for (let x = 8; x < PANEL_W; x += 34) line(c, x, 350, x, 366, 'rgba(90,60,35,0.5)', 2);
  rect(c, 452, 318, 30, 30, '#b07d4f');
  line(c, 452, 318, 482, 348, '#7a4a2b', 3);
  line(c, 482, 318, 452, 348, '#7a4a2b', 3);
  rect(c, 458, 292, 26, 26, '#c1915f');
  line(c, 458, 292, 484, 318, '#7a4a2b', 3);
  ellipse(c, 512, 322, 13, 17, '#7a4a2b');
  rect(c, 499, 312, 26, 5, '#5d3d28');
  rect(c, 499, 330, 26, 5, '#5d3d28');
  if (f.cat) cat(c, 404, 350, 1.05, '#3a3a4a', '#e63946');
  lampPost(c, 140, 352, 0.95, false);
  lampPost(c, 492, 352, 0.95, false);

  // Water and boats.
  waterBand(c, 366, '#2e8fb8', '#1668a0', rng, 'rgba(255,255,255,0.5)');
  boat(c, 118, 386, 1.0, '#8a4b2a', '#fdf6e3', f.flag ? '#e63946' : null);
  boat(c, 296, 398, 0.88, '#33415c', f.sail, '#ffd94d');
  boat(c, 452, 390, 0.62, '#6b4630', '#bfe6f7', '#2ec4b6');
  ellipse(c, 210, 414, 16, 5, 'rgba(255,255,255,0.55)');
  ellipse(c, 380, 420, 20, 5, 'rgba(255,255,255,0.45)');
  paintHarbourDetails(c);
}

export const harbourScene = {
  id: 'harbour',
  name: 'Harbour Market',
  sub: 'Level 1 · warm-up on the quay',
  time: 180,
  paint: paintHarbour,
  base: { gull: true, stripe: '#c0392b', roof: '#2a9d8f', awning: '#2a9d8f', flag: true, sail: '#e63946', cat: true },
  diffs: [
    { id: 'gull', x: 228, y: 68, r: 30, label: 'a gull vanishes', change: { gull: false } },
    { id: 'stripe', x: 495, y: 201, r: 30, label: 'lighthouse stripes turn violet', change: { stripe: '#7b2cbf' } },
    { id: 'roof', x: 145, y: 188, r: 32, label: 'a cottage roof turns orange', change: { roof: '#f4842c' } },
    { id: 'awning', x: 248, y: 276, r: 34, label: 'the middle stall awning turns pink', change: { awning: '#f15bb5' } },
    { id: 'flag', x: 128, y: 310, r: 28, label: 'the little flag is gone', change: { flag: false } },
    { id: 'sail', x: 318, y: 352, r: 34, label: 'a red sail turns teal', change: { sail: '#2ec4b6' } },
    { id: 'cat', x: 404, y: 334, r: 32, label: 'the harbour cat slips away', change: { cat: false } },
  ],
};

// ----------------------------------------------------------------- Alpine
/** Village dressing shared by both alpine panels: wreaths, icicles, a
 *  wood pile, footprints in the snow and sled tracks on the lake ice. */
function paintAlpineDetails(c) {
  for (const [x, y] of [[221, 316], [472, 292]]) {
    c.strokeStyle = '#2d6a4f';
    c.lineWidth = 4.5;
    c.beginPath();
    c.arc(x, y, 8, 0, Math.PI * 2);
    c.stroke();
    circle(c, x - 6, y - 5, 2.2, '#e63946');
    circle(c, x + 7, y + 3, 2.2, '#e63946');
    circle(c, x, y + 8, 2.2, '#ffd94d');
  }
  c.fillStyle = 'rgba(220,240,255,0.95)';
  for (const [x, y] of [[44, 258], [70, 252], [122, 258], [188, 274], [214, 270],
    [252, 274], [440, 252], [492, 246], [522, 252]]) {
    poly(c, [[x - 3, y], [x + 3, y], [x, y + 13]], 'rgba(220,240,255,0.95)');
  }
  // Stacked firewood beside the right chalet.
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 4 - row; i++) {
      circle(c, 492 + i * 13 + row * 6, 330 - row * 11, 6, '#a9714b');
      circle(c, 492 + i * 13 + row * 6, 330 - row * 11, 2.8, '#d9b98a');
    }
  }
  // Footprints from the middle chalet toward the sled.
  for (let i = 0; i < 6; i++) {
    ellipse(c, 222 - i * 3 + (i % 2) * 9, 340 + i * 8, 4.6, 2.4, 'rgba(150,180,215,0.65)');
  }
  // Sled tracks curving away across the snow.
  c.strokeStyle = 'rgba(150,180,215,0.8)';
  c.lineWidth = 2.4;
  for (const dy of [0, 7]) {
    c.beginPath();
    c.moveTo(196, 410 + dy);
    c.quadraticCurveTo(150, 420 + dy, 118, 414 + dy);
    c.stroke();
  }
  // Snow sparkles across the village ground.
  for (let i = 0; i < 26; i++) {
    const x = 18 + ((i * 83) % 524);
    const y = 336 + ((i * 37) % 82);
    circle(c, x, y, 1.7, 'rgba(255,255,255,0.95)');
  }
}

function paintAlpine(c, f) {
  const rng = makeRng(2202);
  skyGradient(c, '#3d348b', '#7b6fb8', '#f2b8c6');
  moon(c, 70, 62, 24, '#fdf6e3', '#4a4196');
  starField(c, rng, 60, 150, 'rgba(255,255,255,0.85)');
  cloud(c, 430, 54, 0.9, 'rgba(255,214,230,0.75)');
  cloud(c, 250, 86, 0.7, 'rgba(255,214,230,0.6)');

  // Snow-capped peaks.
  const peak = (x, w, h, rock) => {
    poly(c, [[x, 268], [x + w / 2, 268 - h], [x + w, 268]], rock);
    poly(c, [[x + w * 0.36, 268 - h * 0.72], [x + w / 2, 268 - h], [x + w * 0.64, 268 - h * 0.72],
      [x + w * 0.55, 268 - h * 0.62], [x + w * 0.46, 268 - h * 0.68]], '#ffffff');
  };
  peak(-30, 230, 190, '#5a6b9c');
  peak(150, 260, 225, '#4a5a8c');
  peak(360, 240, 175, '#5a6b9c');
  if (f.peakFlag) {
    line(c, 280, 43, 280, 24, '#2c2c3e', 2.5);
    poly(c, [[280, 24], [298, 29], [280, 34]], '#e63946');
  }

  // Snowy ground and frozen lake.
  rect(c, 0, 262, PANEL_W, PANEL_H - 262, '#eef4fb');
  hillBand(c, 292, 16, '#dde9f6', rng, 60);
  ellipse(c, 392, 386, 138, 36, '#bfe0f2');
  ellipse(c, 392, 382, 118, 28, '#d6eefb');
  c.strokeStyle = 'rgba(120,170,210,0.7)';
  c.lineWidth = 1.6;
  for (let i = 0; i < 7; i++) {
    const x = 300 + rng() * 180;
    const y = 366 + rng() * 34;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + 16 + rng() * 22, y + 3 - rng() * 6);
    c.stroke();
  }

  // Chalets with lit windows and chimney smoke.
  const chalet = (x, y, w, h, wall, roof, lit, smoke) => {
    rect(c, x, y, w, h, wall);
    poly(c, [[x - 10, y + 4], [x + w / 2, y - h * 0.62], [x + w + 10, y + 4]], roof);
    poly(c, [[x - 10, y + 4], [x + w / 2, y - h * 0.62], [x + w + 10, y + 4],
      [x + w + 2, y + 10], [x + w / 2, y - h * 0.62 + 9], [x - 2, y + 10]], '#ffffff');
    rect(c, x + w * 0.42, y + h * 0.42, w * 0.18, h * 0.58, '#5d3d28');
    rect(c, x + w * 0.12, y + h * 0.24, w * 0.17, h * 0.26, lit ? '#ffd968' : '#33415c');
    rect(c, x + w * 0.71, y + h * 0.24, w * 0.17, h * 0.26, '#ffd968');
    rect(c, x + w * 0.72, y - h * 0.5, w * 0.13, h * 0.34, '#8a6a55');
    if (smoke) {
      circle(c, x + w * 0.79, y - h * 0.58, 6, 'rgba(255,255,255,0.85)');
      circle(c, x + w * 0.86, y - h * 0.72, 8.5, 'rgba(255,255,255,0.7)');
      circle(c, x + w * 0.96, y - h * 0.88, 11, 'rgba(255,255,255,0.5)');
    }
  };
  chalet(36, 252, 104, 78, '#a9714b', '#7a3b2e', true, f.smoke);
  chalet(176, 268, 88, 64, '#c1915f', '#5d3d28', f.windowLit, true);
  chalet(430, 246, 96, 72, '#96684a', '#6e3527', true, true);

  // Pine forest, one tree is a difference.
  pineTree(c, 158, 330, 1.15, '#1d4a38', '#2d6a4f');
  if (f.pine) pineTree(c, 300, 322, 1.3, '#1d4a38', '#2d6a4f');
  pineTree(c, 348, 336, 0.95, '#1d4a38', '#40916c');
  pineTree(c, 24, 368, 1.35, '#173d2e', '#2d6a4f');
  pineTree(c, 536, 344, 1.2, '#173d2e', '#2d6a4f');
  for (const [x, y] of [[158, 262], [348, 278], [24, 282], [536, 268]]) {
    ellipse(c, x, y, 13, 5, 'rgba(255,255,255,0.9)');
  }

  // Snowman with hat and scarf.
  circle(c, 96, 388, 26, '#ffffff');
  circle(c, 96, 344, 18, '#ffffff');
  circle(c, 96, 316, 12.5, '#ffffff');
  circle(c, 92, 313, 1.9, '#22222e');
  circle(c, 100, 313, 1.9, '#22222e');
  poly(c, [[96, 318], [114, 321], [96, 324]], '#f4842c');
  rect(c, 84, 326, 24, 7, f.scarf);
  rect(c, 100, 332, 7, 18, f.scarf);
  rect(c, 84, 292, 24, 13, '#33415c');
  rect(c, 79, 303, 34, 5, '#33415c');
  circle(c, 96, 344, 2.4, '#22222e');
  circle(c, 96, 356, 2.4, '#22222e');
  line(c, 80, 340, 58, 326, '#7a4a2b', 3.5);
  line(c, 112, 340, 134, 330, '#7a4a2b', 3.5);

  // Sled, skater and lamp.
  line(c, 196, 404, 258, 404, '#8a5a3b', 4);
  line(c, 204, 404, 204, 392, '#8a5a3b', 4);
  line(c, 248, 404, 248, 392, '#8a5a3b', 4);
  rect(c, 196, 384, 62, 9, f.sled);
  person(c, 226, 386, 0.92, '#4361ee', '#c0392b', '#f2c29b', '#ffd94d');
  person(c, 410, 398, 1.0, '#e63946', '#33415c', '#c68642', null);
  line(c, 402, 398, 392, 404, '#9fb6cc', 2.5);
  line(c, 418, 398, 428, 404, '#9fb6cc', 2.5);
  rect(c, 404, 352, 14, 6, f.skaterScarf);
  lampPost(c, 282, 392, 1.05, f.lampLit);
  flowerPatch(c, rng, 20, 540, 404, 424, 10, ['#ffffff', '#ffd6e8']);
  paintAlpineDetails(c);
}

export const alpineScene = {
  id: 'alpine',
  name: 'Alpine Village',
  sub: 'Level 2 · dusk over the frozen lake',
  time: 175,
  paint: paintAlpine,
  base: {
    peakFlag: true, smoke: true, windowLit: true, pine: true,
    scarf: '#e63946', sled: '#c0392b', skaterScarf: '#ffd94d', lampLit: true,
  },
  diffs: [
    { id: 'peakFlag', x: 288, y: 40, r: 26, label: 'the summit flag is gone', change: { peakFlag: false } },
    { id: 'smoke', x: 128, y: 196, r: 32, label: 'chimney smoke stops', change: { smoke: false } },
    { id: 'windowLit', x: 197, y: 293, r: 26, label: 'a chalet window goes dark', change: { windowLit: false } },
    { id: 'pine', x: 300, y: 272, r: 36, label: 'a tall pine is missing', change: { pine: false } },
    { id: 'scarf', x: 96, y: 330, r: 28, label: "the snowman's scarf turns teal", change: { scarf: '#2ec4b6' } },
    { id: 'sled', x: 227, y: 388, r: 32, label: 'the sled turns violet', change: { sled: '#7b2cbf' } },
    { id: 'skaterScarf', x: 411, y: 355, r: 26, label: "the skater's scarf turns pink", change: { skaterScarf: '#f15bb5' } },
    { id: 'lampLit', x: 306, y: 333, r: 30, label: 'the lake lamp goes out', change: { lampLit: false } },
  ],
};

// ------------------------------------------------------------- Observatory
/** Night-sky and grounds dressing shared by both observatory panels:
 *  a milky-way band, a constellation, window mullions, hut smoke, a
 *  fence, bushes and a signpost. */
function paintObservatoryDetails(c) {
  c.save();
  c.translate(330, 92);
  c.rotate(-0.5);
  ellipse(c, 0, 0, 210, 24, 'rgba(190,205,255,0.06)');
  ellipse(c, 0, 0, 170, 13, 'rgba(220,230,255,0.07)');
  c.restore();
  const constellation = [[140, 44], [172, 70], [205, 52], [232, 84], [214, 112]];
  c.strokeStyle = 'rgba(200,215,255,0.55)';
  c.lineWidth = 1.6;
  c.beginPath();
  constellation.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.stroke();
  for (const [x, y] of constellation) {
    circle(c, x, y, 3, '#ffffff');
    circle(c, x, y, 6.5, 'rgba(255,255,255,0.25)');
  }
  // Window mullions and brick courses on the observatory block.
  for (let x = 210; x < 356; x += 26) line(c, x + 7.5, 286, x + 7.5, 308, '#8a6d2f', 2);
  for (const y of [320, 334, 348]) line(c, 198, y, 362, y, 'rgba(90,110,150,0.35)', 2);
  rect(c, 258, 356, 46, 6, '#9fb0c9');
  rect(c, 250, 362, 62, 6, '#7e93b5');
  // Smoke curling from the annex hut chimney.
  circle(c, 116, 264, 5.5, 'rgba(220,228,245,0.75)');
  circle(c, 124, 252, 7.5, 'rgba(220,228,245,0.55)');
  circle(c, 134, 238, 9.5, 'rgba(220,228,245,0.38)');
  // Bushes along the buildings and a low fence across the grass.
  for (const [x, y, r] of [[186, 356, 17], [44, 358, 14], [140, 362, 12]]) {
    circle(c, x, y, r, '#1d3a2e');
    circle(c, x - r * 0.5, y + 4, r * 0.7, '#26503c');
    circle(c, x + r * 0.4, y - 5, 2.4, '#ffd6e8');
    circle(c, x - r * 0.3, y + 2, 2.4, '#b8c0ff');
  }
  c.strokeStyle = '#3a4a6e';
  c.lineWidth = 3.4;
  for (const [x0, x1] of [[16, 176], [446, 548]]) {
    line(c, x0, 404, x1, 404, '#3a4a6e', 3.4);
    line(c, x0, 416, x1, 416, '#3a4a6e', 3.4);
    for (let x = x0 + 6; x < x1; x += 32) line(c, x, 396, x, 422, '#46587e', 4);
  }
  // Signpost pointing up the path.
  line(c, 182, 402, 182, 366, '#6b4a33', 4.5);
  poly(c, [[182, 368], [214, 368], [222, 374], [214, 380], [182, 380]], '#8a6742');
  circle(c, 192, 374, 2.4, '#ffe9a8');
  circle(c, 203, 374, 2.4, '#ffe9a8');
}

function paintObservatory(c, f) {
  const rng = makeRng(3303);
  skyGradient(c, '#0b1030', '#1b2452', '#3a2c5e');
  starField(c, rng, 170, 300, 'rgba(255,255,255,0.92)');
  moon(c, 492, 64, 27, '#fdf6e3', '#141a42');
  // Ringed planet, top left (clear of the panel tab label).
  circle(c, 86, 90, 21, '#f2b880');
  ellipse(c, 86, 90, 21, 7, 'rgba(214,140,90,0.8)');
  if (f.planetRing) {
    c.strokeStyle = '#ffd9a0';
    c.lineWidth = 5;
    c.beginPath();
    c.ellipse(86, 94, 40, 11, -0.32, 0, Math.PI * 2);
    c.stroke();
  }
  if (f.comet) {
    const g = c.createLinearGradient(330, 52, 238, 118);
    g.addColorStop(0, 'rgba(255,255,255,0.95)');
    g.addColorStop(1, 'rgba(140,220,255,0)');
    c.strokeStyle = g;
    c.lineWidth = 7;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(334, 50);
    c.lineTo(244, 114);
    c.stroke();
    circle(c, 338, 48, 7, '#ffffff');
    circle(c, 338, 48, 13, 'rgba(170,230,255,0.45)');
  }
  hillBand(c, 318, 42, '#1e2a4a', rng, 52);
  rect(c, 0, 330, PANEL_W, PANEL_H - 330, '#16223e');

  // Observatory building with dome and slit.
  rect(c, 196, 262, 168, 96, '#cdd6e4');
  rect(c, 196, 262, 168, 14, '#9fb0c9');
  for (let x = 210; x < 356; x += 26) rect(c, x, 286, 15, 22, '#ffd968');
  rect(c, 268, 314, 26, 44, '#33415c');
  circle(c, 288, 338, 2.4, '#ffe9a8');
  c.fillStyle = f.dome;
  c.beginPath();
  c.arc(280, 264, 72, Math.PI, 0);
  c.fill();
  c.strokeStyle = 'rgba(20,30,60,0.45)';
  c.lineWidth = 3;
  for (const dx of [-48, -24, 24, 48]) {
    c.beginPath();
    c.arc(280 + dx * 0.4, 264, 72 - Math.abs(dx) * 0.55, Math.PI, 0);
    c.stroke();
  }
  poly(c, [[268, 264], [292, 264], [300, 196], [282, 192]], '#10162e');
  // Telescope poking through the slit.
  c.save();
  c.translate(292, 232);
  c.rotate(-0.62);
  roundRect(c, -8, -58, 17, 66, 6, f.telescope);
  rect(c, -11, -66, 23, 12, '#33415c');
  rect(c, -4, 6, 9, 16, '#33415c');
  c.restore();
  circle(c, 292, 238, 9, '#33415c');

  // Annex hut, path and lamps.
  house(c, 56, 296, 76, 58, '#8d99ae', '#5a4a7a', '#33415c', f.hutWindow);
  poly(c, [[252, 430], [292, 358], [312, 358], [356, 430]], '#2a3a5e');
  for (let i = 0; i < 6; i++) ellipse(c, 292 + i * 6, 372 + i * 11, 15 + i * 3, 4, 'rgba(255,255,255,0.14)');
  lampPost(c, 238, 392, 0.95, true);
  lampPost(c, 352, 404, 1.0, f.pathLamp);
  lampPost(c, 150, 382, 0.85, true);

  // Pine silhouettes and the owl.
  pineTree(c, 452, 372, 1.5, '#0e1830', '#16264a');
  pineTree(c, 516, 392, 1.25, '#0e1830', '#1b2c52');
  pineTree(c, 24, 396, 1.3, '#0e1830', '#16264a');
  line(c, 452, 306, 414, 292, '#0e1830', 7);
  if (f.owl) {
    ellipse(c, 418, 274, 13, 17, '#8a6742');
    circle(c, 418, 258, 10.5, '#a97c50');
    poly(c, [[409, 252], [411, 242], [416, 250]], '#8a6742');
    poly(c, [[427, 252], [425, 242], [420, 250]], '#8a6742');
    circle(c, 414, 258, 3.4, '#ffe9a8');
    circle(c, 422, 258, 3.4, '#ffe9a8');
    circle(c, 414, 258, 1.5, '#141428');
    circle(c, 422, 258, 1.5, '#141428');
    poly(c, [[415, 263], [421, 263], [418, 268]], '#f4842c');
    ellipse(c, 418, 280, 8, 11, '#e8d3ae');
  }
  // Astronomer with a star chart.
  person(c, 402, 402, 1.05, '#7b2cbf', '#1b2452', '#f2c29b', '#ffd94d');
  rect(c, 410, 362, 26, 19, '#fdf6e3');
  circle(c, 418, 369, 2, '#4361ee');
  circle(c, 428, 375, 1.7, '#e63946');
  // Fireflies: the swarm over the left grass is the difference (it
  // drifts away on the right panel); the right-hand ones always stay,
  // so every vanished light sits inside the difference's hit ellipse.
  for (let i = 0; i < 20; i++) {
    const x = 24 + rng() * 206;
    const y = 350 + rng() * 64;
    if (f.fireflies || i < 4) {
      circle(c, x, y, 2.1, 'rgba(255,240,150,0.95)');
      circle(c, x, y, 5, 'rgba(255,240,150,0.25)');
    }
  }
  for (let i = 0; i < 14; i++) {
    const x = 262 + rng() * 278;
    const y = 344 + rng() * 72;
    circle(c, x, y, 2.1, 'rgba(255,240,150,0.95)');
    circle(c, x, y, 5, 'rgba(255,240,150,0.25)');
  }
  grassTufts(c, rng, 10, 550, 396, 426, 36, '#27406e');
  flowerPatch(c, rng, 16, 180, 398, 424, 9, ['#b8c0ff', '#ffd6e8']);
  paintObservatoryDetails(c);
}

export const observatoryScene = {
  id: 'observatory',
  name: 'Night Observatory',
  sub: 'Level 3 · count the stars, mind the owl',
  time: 170,
  paint: paintObservatory,
  base: {
    planetRing: true, comet: true, dome: '#e8eef7', telescope: '#c0392b',
    hutWindow: true, pathLamp: true, owl: true, fireflies: true,
  },
  diffs: [
    { id: 'planetRing', x: 86, y: 90, r: 40, hitRx: 50, hitRy: 38, label: 'the planet loses its ring', change: { planetRing: false } },
    { id: 'comet', x: 292, y: 80, r: 40, hitRx: 62, hitRy: 44, label: 'the comet streaks away', change: { comet: false } },
    { id: 'dome', x: 232, y: 226, r: 38, label: 'the dome turns mint', change: { dome: '#a8e6cf' } },
    { id: 'telescope', x: 318, y: 200, r: 34, label: 'the telescope turns gold', change: { telescope: '#f4b942' } },
    { id: 'hutWindow', x: 74, y: 319, r: 28, label: 'the hut window goes dark', change: { hutWindow: false } },
    { id: 'pathLamp', x: 376, y: 346, r: 32, label: 'a path lamp goes out', change: { pathLamp: false } },
    { id: 'owl', x: 418, y: 266, r: 32, label: 'the owl flies off', change: { owl: false } },
    { id: 'fireflies', x: 126, y: 386, r: 42, hitRx: 112, hitRy: 46, label: 'the left firefly swarm drifts away', change: { fireflies: false } },
  ],
};
