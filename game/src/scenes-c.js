// scenes-c.js — revision scenes 7-12: Neon Rain City, Sunny Farm, Rocket
// Launch, Jungle Waterfall, Cosy Bakery and Cherry Blossom Park. Same
// contract as scenes-a/b: each painter takes a flags object, the left panel
// paints the base flags and the right panel paints base + every difference's
// change, so the two pictures differ in exactly the listed spots (missing,
// added, recoloured and moved objects). Ten differences per scene.

import {
  PANEL_W, PANEL_H, skyGradient, circle, ellipse, rect, roundRect, poly, line,
  sun, moon, cloud, bird, starField, hillBand, house,
  roundTree, person, bunting, lampPost, cat, fish, palmTree, flowerPatch,
  grassTufts,
} from './paint.js';
import { makeRng } from './random.js';

function starShape(c, x, y, r, col) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? r * 0.45 : r;
    pts.push([x + Math.cos(a) * rad, y + Math.sin(a) * rad]);
  }
  poly(c, pts, col);
}

// ------------------------------------------------------------ Neon Rain City
function paintCity(c, f) {
  const rng = makeRng(7707);
  skyGradient(c, '#0e1433', '#1d3a5f', '#3a2c5e');
  moon(c, 424, 46, 20, '#fdf6e3', '#16224a');
  starField(c, rng, 50, 110, 'rgba(255,255,255,0.7)');
  // Tower blocks with lit windows.
  const tower = (x, w, top, col, seed) => {
    rect(c, x, top, w, 352 - top, col);
    for (let wy = top + 16; wy < 336; wy += 30) {
      for (let wx = x + 10; wx < x + w - 14; wx += 26) {
        const lit = ((wx * 7 + wy * 13 + seed) % 5) < 3;
        rect(c, wx, wy, 14, 18, lit ? '#ffd968' : '#22345c');
      }
    }
  };
  tower(0, 150, 66, '#1b2a52', 3);
  tower(160, 130, 44, '#16224a', 7);
  tower(448, 112, 58, '#1b2a52', 11);
  tower(298, 140, 96, '#142040', 5);
  // The one window that goes dark (drawn over the tower grid).
  rect(c, 206, 84, 16, 20, f.windowLit ? '#ffe9a8' : '#0c142e');
  rect(c, 206, 84, 16, 20, 'rgba(0,0,0,0)');
  line(c, 214, 84, 214, 104, '#0e1433', 2);
  // Neon oval sign on the left tower.
  ellipse(c, 92, 118, 30, 44, 'rgba(10,10,30,0.85)');
  c.strokeStyle = f.neon;
  c.lineWidth = 5;
  c.beginPath();
  c.ellipse(92, 118, 26, 40, 0, 0, Math.PI * 2);
  c.stroke();
  starShape(c, 92, 104, 13, f.neon);
  line(c, 76, 132, 108, 132, f.neon, 5);
  line(c, 82, 144, 102, 144, f.neon, 5);
  circle(c, 92, 118, 46, 'rgba(255,120,200,0.10)');
  // Arrow sign on the right tower (vanishes).
  if (f.arrowSign) {
    poly(c, [[466, 84], [502, 84], [502, 72], [528, 96], [502, 120], [502, 108], [466, 108]], '#2ec4b6');
    circle(c, 484, 96, 7, '#0e3a36');
  }
  // Shopfront left with striped awning and poster.
  rect(c, 14, 246, 168, 106, '#24365e');
  rect(c, 28, 292, 64, 60, '#ffe9a8');
  rect(c, 104, 292, 64, 60, '#bfe6f7');
  for (let i = 0; i < 6; i++) {
    poly(c, [[14 + i * 28, 262], [42 + i * 28, 262], [36 + i * 28, 240], [20 + i * 28, 240]],
      i % 2 ? '#fdf6e3' : '#e63946');
  }
  rect(c, 46, 256, 44, 34, f.poster);
  starShape(c, 68, 273, 11, '#ffffff');
  // Tram centre, stripe + headlight are differences.
  roundRect(c, 238, 248, 220, 96, 18, '#e8eef7');
  rect(c, 238, 282, 220, 20, f.tramStripe);
  for (let i = 0; i < 5; i++) rect(c, 254 + i * 40, 258, 30, 20, '#9fd4e8');
  rect(c, 238, 330, 220, 14, '#33415c');
  circle(c, 282, 352, 15, '#22222e');
  circle(c, 282, 352, 6, '#9fb0c9');
  circle(c, 414, 352, 15, '#22222e');
  circle(c, 414, 352, 6, '#9fb0c9');
  circle(c, 440, 326, 10, f.headlight ? '#ffe9a8' : '#5a6b8c');
  if (f.headlight) circle(c, 440, 326, 20, 'rgba(255,233,168,0.35)');
  line(c, 348, 248, 348, 222, '#9fb0c9', 4);
  line(c, 322, 222, 374, 222, '#9fb0c9', 4);
  // Traffic light right.
  line(c, 502, 352, 502, 178, '#333a4d', 6);
  roundRect(c, 486, 178, 32, 76, 9, '#22222e');
  circle(c, 502, 196, 10, f.traffic === 'red' ? '#e63946' : '#5a2430');
  circle(c, 502, 216, 10, '#8a6d1f');
  circle(c, 502, 236, 10, f.traffic === 'green' ? '#2ee66b' : '#1d4a30');
  // Wet street, lane dashes, puddle reflections.
  rect(c, 0, 352, PANEL_W, PANEL_H - 352, '#1a2447');
  for (let x = 12; x < PANEL_W; x += 64) rect(c, x, 388, 34, 6, 'rgba(255,255,255,0.55)');
  ellipse(c, 92, 404, 52, 9, 'rgba(241,91,181,0.4)');
  ellipse(c, 348, 412, 66, 10, 'rgba(46,196,182,0.35)');
  ellipse(c, 502, 398, 40, 8, 'rgba(255,217,77,0.35)');
  if (f.puddle) {
    ellipse(c, 248, 402, 44, 9, 'rgba(255,217,77,0.75)');
    ellipse(c, 248, 402, 26, 5, 'rgba(255,255,255,0.65)');
  }
  // Umbrella pedestrian foreground left.
  person(c, 158, 402, 1.15, '#4361ee', '#22222e', '#f2c29b', null);
  c.fillStyle = f.umbrella;
  c.beginPath();
  c.arc(158, 338, 46, Math.PI, 0);
  c.quadraticCurveTo(135, 326, 112, 338);
  c.quadraticCurveTo(158, 322, 204, 338);
  c.closePath();
  c.fill();
  line(c, 158, 292, 158, 368, '#d9d9e6', 3.5);
  for (const dx of [-30, 0, 30]) line(c, 158, 296, 158 + dx, 334, 'rgba(0,0,0,0.25)', 2.4);
  person(c, 206, 396, 0.95, '#f15bb5', '#33415c', '#c68642', '#ffd94d');
  if (f.cat) cat(c, 452, 402, 1.0, '#e8eef7', '#e63946');
  lampPost(c, 196, 356, 0.95, true);
  // Rain streaks (same both panels).
  c.strokeStyle = 'rgba(190,225,255,0.5)';
  c.lineWidth = 1.8;
  for (let i = 0; i < 90; i++) {
    const x = (i * 61) % PANEL_W;
    const y = (i * 47) % 400;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x - 5, y + 15);
    c.stroke();
  }
}

export const cityScene = {
  id: 'city',
  name: 'Neon Rain City',
  sub: 'Level 7 · wet streets, bright signs',
  time: 150,
  paint: paintCity,
  base: {
    neon: '#f15bb5', windowLit: true, arrowSign: true, poster: '#f4842c',
    umbrella: '#e63946', tramStripe: '#2ec4b6', traffic: 'green',
    headlight: true, puddle: true, cat: true,
  },
  diffs: [
    { id: 'neon', x: 92, y: 118, r: 38, label: 'the neon sign turns cyan', change: { neon: '#22d3ee' } },
    { id: 'windowLit', x: 214, y: 94, r: 26, label: 'a tower window goes dark', change: { windowLit: false } },
    { id: 'arrowSign', x: 496, y: 96, r: 32, label: 'the arrow sign vanishes', change: { arrowSign: false } },
    { id: 'poster', x: 68, y: 273, r: 30, label: 'the shop poster turns violet', change: { poster: '#7b2cbf' } },
    { id: 'umbrella', x: 158, y: 322, r: 40, hitRx: 52, hitRy: 38, label: 'the umbrella turns yellow', change: { umbrella: '#ffd94d' } },
    { id: 'tramStripe', x: 338, y: 292, r: 34, hitRx: 84, hitRy: 30, label: 'the tram stripe turns orange', change: { tramStripe: '#f4842c' } },
    { id: 'traffic', x: 502, y: 216, r: 34, label: 'the traffic light turns red', change: { traffic: 'red' } },
    { id: 'headlight', x: 440, y: 326, r: 26, label: 'the tram headlight goes out', change: { headlight: false } },
    { id: 'puddle', x: 248, y: 402, r: 30, hitRx: 52, hitRy: 26, label: 'a golden puddle reflection dries up', change: { puddle: false } },
    { id: 'cat', x: 452, y: 388, r: 30, label: 'the city cat slips away', change: { cat: false } },
  ],
};

// --------------------------------------------------------------- Sunny Farm
function paintFarm(c, f) {
  const rng = makeRng(8808);
  skyGradient(c, '#5fb6ee', '#a8dcf5', '#fdf0d0');
  sun(c, 500, 56, 27, '#ffd94d', 'rgba(255,214,90,0.55)');
  cloud(c, 150, 52, 0.95, 'rgba(255,255,255,0.95)');
  cloud(c, 340, 78, 0.7, 'rgba(255,255,255,0.88)');
  bird(c, 252, 60, 0.9, '#2c4a66');
  hillBand(c, 258, 40, '#8fce7a', rng, 56);
  rect(c, 0, 292, PANEL_W, PANEL_H - 292, '#7bc950');
  // Ploughed field rows right.
  for (let i = 0; i < 6; i++) {
    line(c, 330 + i * 8, 430, 420 + i * 24, 336, 'rgba(122,84,44,0.55)', 5);
  }
  // Apple tree left (fruit colour is a difference).
  roundTree(c, 52, 338, 1.05, '#2d6a4f', '#40916c', f.apples);
  // Red barn with white-trim door and rooster weathervane.
  rect(c, 96, 216, 168, 122, '#c0392b');
  poly(c, [[84, 218], [180, 152], [276, 218]], '#7a3b2e');
  poly(c, [[96, 216], [180, 160], [264, 216], [252, 216], [180, 172], [108, 216]], '#fdf6e3');
  rect(c, 146, 262, 68, 76, f.barnDoor);
  line(c, 146, 262, 214, 338, '#fdf6e3', 5);
  line(c, 214, 262, 146, 338, '#fdf6e3', 5);
  rect(c, 160, 216, 40, 34, '#fdf6e3');
  line(c, 180, 216, 180, 250, '#7a3b2e', 4);
  line(c, 160, 233, 200, 233, '#7a3b2e', 4);
  if (f.weathervane) {
    line(c, 180, 152, 180, 126, '#33415c', 3.5);
    ellipse(c, 180, 120, 11, 7, '#33415c');
    circle(c, 190, 114, 5, '#33415c');
    poly(c, [[170, 118], [158, 106], [162, 124]], '#33415c');
    poly(c, [[192, 110], [198, 104], [198, 114]], '#e63946');
  }
  // Silo with coloured dome.
  rect(c, 284, 186, 54, 152, '#cfd8e6');
  for (let y = 210; y < 338; y += 26) line(c, 284, y, 338, y, 'rgba(120,140,170,0.6)', 3);
  c.fillStyle = f.siloRoof;
  c.beginPath();
  c.arc(311, 188, 30, Math.PI, 0);
  c.fill();
  rect(c, 302, 292, 18, 46, '#8a99b5');
  // Windmill right; one blade can vanish.
  line(c, 452, 338, 430, 150, '#8a6a55', 6);
  line(c, 452, 338, 474, 150, '#8a6a55', 6);
  line(c, 438, 262, 466, 262, '#8a6a55', 4);
  line(c, 434, 206, 470, 206, '#8a6a55', 4);
  const blade = (ang) => {
    const x = 452 + Math.cos(ang) * 52;
    const y = 118 + Math.sin(ang) * 52;
    line(c, 452, 118, x, y, '#5d3d28', 4);
    poly(c, [[x, y], [x - Math.sin(ang) * 15, y + Math.cos(ang) * 15],
      [452 + Math.cos(ang) * 26 - Math.sin(ang) * 15, 118 + Math.sin(ang) * 26 + Math.cos(ang) * 15]], '#fdf0d5');
  };
  blade(Math.PI * 0.25);
  blade(Math.PI * 0.75);
  blade(Math.PI * 1.25);
  if (f.windmillBlade) blade(-Math.PI * 0.25);
  circle(c, 452, 118, 8, '#c0392b');
  // Fence across the pasture.
  for (const y of [352, 368]) line(c, 0, y, 330, y, '#a9714b', 4.5);
  for (let x = 14; x < 330; x += 42) rect(c, x, 342, 7, 38, '#8a5a3b');
  // Cow left foreground.
  if (f.cow) {
    ellipse(c, 112, 382, 42, 24, '#fdf6e3');
    ellipse(c, 96, 376, 15, 11, '#3a3a4a');
    ellipse(c, 128, 390, 12, 9, '#3a3a4a');
    ellipse(c, 158, 372, 16, 13, '#fdf6e3');
    ellipse(c, 168, 380, 9, 7, '#f2b8c6');
    circle(c, 156, 368, 2.4, '#22222e');
    poly(c, [[146, 360], [138, 350], [150, 354]], '#e8d3ae');
    for (const x of [84, 104, 128, 144]) rect(c, x, 398, 8, 24, '#e8e0d0');
    ellipse(c, 118, 404, 11, 7, '#f2b8c6');
    line(c, 72, 372, 64, 402, '#3a3a4a', 4);
  }
  // Chickens centre.
  const chicken = (x, y, s) => {
    ellipse(c, x, y, 13 * s, 10 * s, '#ffffff');
    circle(c, x + 12 * s, y - 9 * s, 6.5 * s, '#ffffff');
    poly(c, [[x + 17 * s, y - 10 * s], [x + 24 * s, y - 7 * s], [x + 17 * s, y - 4 * s]], '#f4842c');
    circle(c, x + 12 * s, y - 16 * s, 3.4 * s, '#e63946');
    poly(c, [[x - 12 * s, y - 4 * s], [x - 20 * s, y - 14 * s], [x - 8 * s, y - 12 * s]], '#e8e0d0');
    line(c, x - 3 * s, y + 9 * s, x - 3 * s, y + 16 * s, '#f4842c', 2.4);
    line(c, x + 4 * s, y + 9 * s, x + 4 * s, y + 16 * s, '#f4842c', 2.4);
  };
  chicken(216, 398, 0.9);
  if (f.chicken) chicken(262, 390, 1.05);
  chicken(300, 406, 0.8);
  // Hay bale (vanishes).
  if (f.hayBale) {
    ellipse(c, 352, 404, 26, 18, '#e8c67e');
    c.strokeStyle = '#c9a95e';
    c.lineWidth = 3;
    for (const r of [18, 11, 5]) {
      c.beginPath();
      c.ellipse(352, 404, r, r * 0.68, 0, 0, Math.PI * 2);
      c.stroke();
    }
  }
  // Tractor right.
  rect(c, 404, 318, 58, 30, f.tractor);
  rect(c, 418, 284, 38, 38, f.tractor);
  rect(c, 424, 290, 26, 24, '#bfe6f7');
  rect(c, 458, 330, 30, 18, f.tractor);
  line(c, 466, 318, 466, 292, '#33415c', 5);
  circle(c, 428, 360, 24, '#22222e');
  circle(c, 428, 360, 11, '#ffd94d');
  circle(c, 478, 368, 15, '#22222e');
  circle(c, 478, 368, 7, '#ffd94d');
  person(c, 436, 318, 0.8, '#e63946', '#4361ee', '#8a5a3b', '#ffd94d');
  // Sunflowers right edge; the tall head can vanish.
  const sunflower = (x, y, s) => {
    line(c, x, 430, x, y + 14 * s, '#2d7a4f', 4.5);
    ellipse(c, x - 12 * s, y + 44 * s, 13 * s, 6 * s, '#35a06b');
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      ellipse(c, x + Math.cos(a) * 15 * s, y + Math.sin(a) * 15 * s, 8 * s, 4.5 * s, '#ffd94d');
    }
    circle(c, x, y, 11 * s, '#7a4a2b');
  };
  sunflower(524, 352, 0.85);
  if (f.sunflower) sunflower(516, 292, 1.1);
  flowerPatch(c, rng, 16, 320, 404, 426, 14, ['#ffffff', '#ffd94d', '#ff9ecb']);
  grassTufts(c, rng, 10, 550, 392, 426, 34, '#4a9c3f');
}

export const farmScene = {
  id: 'farm',
  name: 'Sunny Farm',
  sub: 'Level 8 · barn, tractor and one shy cow',
  time: 150,
  paint: paintFarm,
  base: {
    apples: '#e63946', weathervane: true, barnDoor: '#fdf6e3', siloRoof: '#8a99b5',
    windmillBlade: true, cow: true, chicken: true, hayBale: true,
    tractor: '#2d8a5f', sunflower: true,
  },
  diffs: [
    { id: 'apples', x: 52, y: 272, r: 40, label: 'the apples turn golden', change: { apples: '#ffd94d' } },
    { id: 'weathervane', x: 180, y: 122, r: 28, label: 'the rooster weathervane flies off', change: { weathervane: false } },
    { id: 'barnDoor', x: 180, y: 300, r: 40, label: 'the barn door turns teal', change: { barnDoor: '#2ec4b6' } },
    { id: 'siloRoof', x: 311, y: 168, r: 32, label: 'the silo dome turns violet', change: { siloRoof: '#7b2cbf' } },
    { id: 'windmillBlade', x: 486, y: 88, r: 34, label: 'a windmill blade is missing', change: { windmillBlade: false } },
    { id: 'cow', x: 116, y: 384, r: 46, hitRx: 58, hitRy: 42, label: 'the cow wanders off', change: { cow: false } },
    { id: 'chicken', x: 264, y: 388, r: 28, label: 'a chicken scampers away', change: { chicken: false } },
    { id: 'hayBale', x: 352, y: 404, r: 30, label: 'the hay bale rolls away', change: { hayBale: false } },
    { id: 'tractor', x: 440, y: 322, r: 44, hitRx: 54, hitRy: 48, label: 'the tractor turns red', change: { tractor: '#e63946' } },
    { id: 'sunflower', x: 516, y: 292, r: 32, label: 'the tall sunflower head vanishes', change: { sunflower: false } },
  ],
};

// ------------------------------------------------------------ Rocket Launch
function paintRocket(c, f) {
  const rng = makeRng(9909);
  skyGradient(c, '#141a42', '#3a2c5e', '#c65d3a');
  starField(c, rng, 90, 220, 'rgba(255,255,255,0.9)');
  // Ringless banded planet top-left (colour is a difference).
  circle(c, 84, 78, 30, f.planet);
  ellipse(c, 84, 66, 30, 8, 'rgba(255,255,255,0.35)');
  ellipse(c, 84, 92, 28, 7, 'rgba(0,0,0,0.18)');
  circle(c, 72, 84, 7, 'rgba(255,255,255,0.4)');
  moon(c, 168, 52, 15, '#fdf6e3', '#232050');
  // Satellite top-right (vanishes).
  if (f.satellite) {
    rect(c, 438, 74, 30, 20, '#cfd8e6');
    rect(c, 398, 68, 34, 30, '#4361ee');
    rect(c, 474, 68, 34, 30, '#4361ee');
    for (const x of [406, 418, 482, 494]) line(c, x, 68, x, 98, 'rgba(255,255,255,0.5)', 2);
    circle(c, 453, 84, 5, '#e63946');
    line(c, 453, 94, 453, 112, '#cfd8e6', 3);
    circle(c, 453, 116, 4, '#ffd94d');
  }
  hillBand(c, 330, 34, '#5a3d4a', rng, 60);
  rect(c, 0, 348, PANEL_W, PANEL_H - 348, '#7a5548');
  rect(c, 196, 348, 170, 14, '#9fb0c9');
  // Control building left with dish (dish colour is a difference).
  house(c, 28, 282, 104, 66, '#e8eef7', '#4361ee', '#33415c', true);
  line(c, 80, 252, 80, 272, '#33415c', 4);
  c.fillStyle = f.dish;
  c.beginPath();
  c.arc(80, 240, 24, Math.PI * 0.9, Math.PI * 1.95);
  c.quadraticCurveTo(80, 252, 58, 232);
  c.closePath();
  c.fill();
  line(c, 80, 240, 98, 222, '#33415c', 3);
  circle(c, 100, 220, 4, '#e63946');
  // Gantry tower right of the rocket, warning light on top.
  for (const x of [336, 372]) line(c, x, 348, x, 150, '#5a6b8c', 6);
  for (let y = 170; y < 348; y += 36) {
    line(c, 336, y, 372, y, '#5a6b8c', 4);
    line(c, 336, y + 36, 372, y, 'rgba(90,107,140,0.7)', 3);
  }
  rect(c, 300, 196, 44, 10, '#5a6b8c');
  rect(c, 300, 262, 44, 10, '#5a6b8c');
  circle(c, 354, 140, 9, f.gantryLight ? '#e63946' : '#5a2430');
  if (f.gantryLight) circle(c, 354, 140, 19, 'rgba(230,57,70,0.35)');
  // Rocket centre: nose, porthole, stripe, fins, flame.
  poly(c, [[250, 58], [282, 138], [218, 138]], '#e63946');
  rect(c, 218, 138, 64, 168, '#f7f3e8');
  rect(c, 218, 208, 64, 30, f.rocketStripe);
  circle(c, 250, 172, 17, '#33415c');
  circle(c, 250, 172, 12, f.porthole ? '#9fd4e8' : '#141a42');
  circle(c, 246, 168, 4, 'rgba(255,255,255,0.8)');
  poly(c, [[218, 250], [184, 330], [218, 330]], '#e63946');
  poly(c, [[282, 250], [316, 330], [282, 330]], '#e63946');
  rect(c, 232, 306, 36, 24, '#33415c');
  poly(c, [[238, 330], [262, 330], [250, 376]], '#f4842c');
  poly(c, [[244, 330], [256, 330], [250, 360]], '#ffd94d');
  starShape(c, 250, 262, 12, '#4361ee');
  // Smoke clouds at the pad; one puff can vanish.
  for (const [x, y, r] of [[196, 368, 26], [308, 366, 28], [250, 388, 34], [168, 396, 20], [336, 394, 22]]) {
    circle(c, x, y, r, 'rgba(240,238,248,0.92)');
  }
  if (f.smokePuff) circle(c, 214, 404, 21, 'rgba(255,255,255,0.98)');
  // Astronaut left foreground (backpack colour is a difference).
  person(c, 140, 408, 1.25, '#f7f3e8', '#cfd8e6', '#f2c29b', null);
  circle(c, 140, 356, 15, 'rgba(191,230,247,0.75)');
  c.strokeStyle = '#f7f3e8';
  c.lineWidth = 3.5;
  c.beginPath();
  c.arc(140, 356, 15, 0, Math.PI * 2);
  c.stroke();
  rect(c, 116, 368, 16, 30, f.backpack);
  rect(c, 152, 374, 12, 9, '#e63946');
  // Flag on the right (vanishes).
  if (f.flag) {
    line(c, 424, 348, 424, 282, '#cfd8e6', 4);
    poly(c, [[424, 282], [462, 292], [424, 304]], '#2ec4b6');
    starShape(c, 438, 293, 6, '#ffffff');
  }
  // Rover right foreground (vanishes).
  if (f.rover) {
    rect(c, 424, 366, 66, 24, '#cfd8e6');
    rect(c, 442, 348, 30, 20, '#9fb0c9');
    circle(c, 457, 358, 6, '#33415c');
    line(c, 486, 366, 506, 336, '#9fb0c9', 4);
    circle(c, 508, 334, 5, '#e63946');
    for (const x of [436, 458, 480]) {
      circle(c, x, 398, 11, '#33415c');
      circle(c, x, 398, 4.5, '#ffd94d');
    }
    rect(c, 430, 372, 20, 10, '#4361ee');
  }
  for (let i = 0; i < 18; i++) {
    ellipse(c, 16 + ((i * 83) % 528), 398 + ((i * 29) % 26), 7, 3, 'rgba(90,60,50,0.6)');
  }
}

export const rocketScene = {
  id: 'rocket',
  name: 'Rocket Launch',
  sub: 'Level 9 · three, two, one… spot it',
  time: 145,
  paint: paintRocket,
  base: {
    planet: '#f2b880', satellite: true, dish: '#e8eef7', gantryLight: true,
    rocketStripe: '#4361ee', porthole: true, smokePuff: true,
    backpack: '#f4842c', flag: true, rover: true,
  },
  diffs: [
    { id: 'planet', x: 84, y: 78, r: 36, label: 'the planet turns teal', change: { planet: '#2ec4b6' } },
    { id: 'satellite', x: 453, y: 84, r: 40, hitRx: 62, hitRy: 36, label: 'the satellite drifts away', change: { satellite: false } },
    { id: 'dish', x: 80, y: 240, r: 32, label: 'the dish turns golden', change: { dish: '#f4b942' } },
    { id: 'gantryLight', x: 354, y: 140, r: 28, label: 'the gantry warning light goes out', change: { gantryLight: false } },
    { id: 'porthole', x: 250, y: 172, r: 28, label: 'the porthole goes dark', change: { porthole: false } },
    { id: 'rocketStripe', x: 250, y: 223, r: 34, hitRx: 46, hitRy: 30, label: 'the rocket stripe turns violet', change: { rocketStripe: '#7b2cbf' } },
    { id: 'backpack', x: 128, y: 382, r: 30, label: "the astronaut's backpack turns pink", change: { backpack: '#f15bb5' } },
    { id: 'smokePuff', x: 214, y: 404, r: 28, label: 'a smoke puff blows away', change: { smokePuff: false } },
    { id: 'flag', x: 442, y: 302, r: 32, label: 'the launch flag is gone', change: { flag: false } },
    { id: 'rover', x: 458, y: 378, r: 40, hitRx: 52, hitRy: 40, label: 'the rover drives off', change: { rover: false } },
  ],
};

// ---------------------------------------------------------- Jungle Waterfall
function paintJungle(c, f) {
  const rng = makeRng(1010);
  skyGradient(c, '#bfe8c9', '#7bc98a', '#2d7a4f');
  sun(c, 512, 48, 24, '#fff3b0', 'rgba(255,240,170,0.55)');
  // Rainbow over the falls (vanishes).
  if (f.rainbow) {
    const bands = ['#e63946', '#f4842c', '#ffd94d', '#7bc950', '#4361ee'];
    bands.forEach((col, i) => {
      c.strokeStyle = col;
      c.lineWidth = 7;
      c.beginPath();
      c.arc(280, 196, 118 - i * 8, Math.PI * 1.08, Math.PI * 1.92);
      c.stroke();
    });
  }
  // Cliffs and waterfall centre.
  poly(c, [[196, 430], [216, 120], [268, 92], [292, 430]], '#5a7a5e');
  poly(c, [[292, 430], [300, 92], [352, 120], [372, 430]], '#4a6b50');
  rect(c, 252, 104, 64, 252, '#bfe6f7');
  for (let i = 0; i < 7; i++) {
    line(c, 262 + i * 8, 112, 258 + i * 9, 348, i % 2 ? '#ffffff' : '#7fcbe8', 4.5);
  }
  for (const [x, y, r] of [[252, 362, 20], [284, 372, 26], [316, 362, 20], [284, 352, 18]]) {
    circle(c, x, y, r, 'rgba(255,255,255,0.9)');
  }
  // Pool and river.
  ellipse(c, 280, 392, 190, 40, '#2e9db8');
  ellipse(c, 280, 386, 164, 31, '#4fc3d9');
  for (let i = 0; i < 12; i++) {
    ellipse(c, 130 + ((i * 67) % 310), 372 + ((i * 23) % 40), 15, 3.4, 'rgba(255,255,255,0.5)');
  }
  // Jungle walls: layered trees and big leaves both sides.
  for (const [x, y, s] of [[52, 300, 1.5], [128, 316, 1.2], [452, 308, 1.35], [524, 330, 1.5], [196, 330, 0.95], [384, 332, 0.95]]) {
    roundTree(c, x, y, s, '#1d5c3a', '#2d8a5f', null);
  }
  palmTree(c, 36, 392, 1.1, 1, '#2d8a5f', null);
  palmTree(c, 532, 398, 1.05, -1, '#35a06b', null);
  for (const [x, y, a] of [[24, 120, 0.7], [540, 150, -0.7], [36, 210, 0.9], [528, 238, -0.9]]) {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    ellipse(c, 0, 0, 44, 15, '#35a06b');
    line(c, -42, 0, 42, 0, '#1d5c3a', 3);
    c.restore();
  }
  // Vines hanging from the canopy.
  c.strokeStyle = '#1d5c3a';
  c.lineWidth = 3.5;
  for (const x of [120, 176, 392, 440]) {
    c.beginPath();
    c.moveTo(x, 0);
    c.quadraticCurveTo(x + 14, 70, x - 6, 132);
    c.stroke();
    ellipse(c, x + 4, 58, 11, 6, '#35a06b');
    ellipse(c, x - 2, 104, 11, 6, '#2d8a5f');
  }
  // Parrot on a left branch (body colour is a difference).
  line(c, 40, 176, 150, 158, '#6b4630', 7);
  ellipse(c, 96, 138, 15, 22, f.parrot);
  circle(c, 96, 112, 12, f.parrot);
  poly(c, [[106, 108], [120, 114], [106, 120]], '#f4f4f4');
  circle(c, 99, 110, 2.4, '#14202e');
  poly(c, [[84, 156], [74, 196], [92, 160]], '#4361ee');
  ellipse(c, 96, 142, 9, 15, 'rgba(255,255,255,0.35)');
  // Banana bunch hanging left of the falls (vanishes).
  if (f.bananas) {
    line(c, 196, 150, 196, 176, '#2d7a4f', 4);
    for (const dx of [-14, -5, 5, 14]) {
      c.strokeStyle = '#ffd94d';
      c.lineWidth = 7;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(196, 178);
      c.quadraticCurveTo(196 + dx, 196, 196 + dx * 1.5, 214);
      c.stroke();
    }
  }
  // Toucan on a right branch (beak colour is a difference).
  line(c, 356, 206, 452, 188, '#6b4630', 7);
  ellipse(c, 398, 172, 16, 21, '#22222e');
  circle(c, 398, 146, 12, '#22222e');
  ellipse(c, 398, 178, 10, 14, '#fdf6e3');
  poly(c, [[408, 140], [442, 150], [408, 158]], f.toucanBeak);
  circle(c, 401, 144, 2.6, '#ffffff');
  poly(c, [[388, 190], [380, 224], [396, 194]], '#22222e');
  // Monkey swinging right (vanishes).
  if (f.monkey) {
    line(c, 482, 150, 482, 204, '#1d5c3a', 4);
    ellipse(c, 482, 238, 16, 20, '#8a6742');
    circle(c, 482, 212, 13, '#a97c50');
    circle(c, 468, 210, 6, '#a97c50');
    circle(c, 496, 210, 6, '#a97c50');
    ellipse(c, 482, 216, 8, 6, '#e8d3ae');
    circle(c, 478, 210, 1.9, '#14202e');
    circle(c, 486, 210, 1.9, '#14202e');
    line(c, 482, 224, 482, 196, '#8a6742', 6);
    line(c, 470, 250, 456, 272, '#8a6742', 6);
    line(c, 494, 250, 508, 270, '#8a6742', 6);
    c.strokeStyle = '#8a6742';
    c.lineWidth = 4.5;
    c.beginPath();
    c.moveTo(496, 252);
    c.quadraticCurveTo(522, 240, 516, 216);
    c.stroke();
  }
  // Butterfly top-right (vanishes).
  if (f.butterfly) {
    ellipse(c, 442, 92, 15, 10, '#f15bb5');
    ellipse(c, 470, 92, 15, 10, '#f15bb5');
    ellipse(c, 444, 108, 11, 8, '#9b5de5');
    ellipse(c, 468, 108, 11, 8, '#9b5de5');
    ellipse(c, 456, 100, 4, 13, '#22222e');
    line(c, 456, 88, 446, 76, '#22222e', 2);
    line(c, 456, 88, 466, 76, '#22222e', 2);
  }
  // Big hibiscus bush left (flower vanishes).
  circle(c, 64, 322, 34, '#1d5c3a');
  circle(c, 40, 300, 24, '#2d8a5f');
  circle(c, 90, 302, 24, '#26503c');
  if (f.hibiscus) {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      circle(c, 64 + Math.cos(a) * 12, 300 + Math.sin(a) * 12, 10, '#f15bb5');
    }
    circle(c, 64, 300, 6, '#ffd94d');
  }
  flowerPatch(c, rng, 16, 180, 356, 380, 8, ['#ff9ecb', '#ffd94d']);
  flowerPatch(c, rng, 400, 544, 356, 382, 8, ['#ff9ecb', '#ffffff']);
  // Frog on a lily pad (colour is a difference).
  ellipse(c, 128, 398, 30, 10, '#2d8a5f');
  ellipse(c, 128, 384, 16, 12, f.frog);
  circle(c, 119, 372, 6, f.frog);
  circle(c, 137, 372, 6, f.frog);
  circle(c, 119, 371, 2.6, '#14202e');
  circle(c, 137, 371, 2.6, '#14202e');
  ellipse(c, 128, 390, 10, 6, 'rgba(255,255,255,0.55)');
  // Jumping fish in the pool (vanishes).
  if (f.jumpingFish) {
    c.strokeStyle = 'rgba(255,255,255,0.8)';
    c.lineWidth = 3;
    c.beginPath();
    c.arc(238, 362, 30, Math.PI * 1.15, Math.PI * 1.85);
    c.stroke();
    fish(c, 238, 338, 0.85, '#f4842c', '#e63946', false);
    ellipse(c, 210, 366, 13, 4, 'rgba(255,255,255,0.8)');
    ellipse(c, 266, 366, 13, 4, 'rgba(255,255,255,0.8)');
  }
  // Canoe with a paddler (hull colour is a difference).
  poly(c, [[292, 392], [392, 392], [368, 414], [316, 414]], f.canoe);
  rect(c, 292, 386, 100, 8, '#6b4630');
  person(c, 342, 390, 0.95, '#ffd94d', '#4361ee', '#8a5a3b', '#e63946');
  line(c, 356, 360, 382, 402, '#8a5a3b', 4.5);
  ellipse(c, 342, 420, 48, 5, 'rgba(255,255,255,0.45)');
  grassTufts(c, rng, 10, 550, 404, 428, 26, '#1d5c3a');
}

export const jungleScene = {
  id: 'jungle',
  name: 'Jungle Waterfall',
  sub: 'Level 10 · parrots, rainbows and a shy monkey',
  time: 140,
  paint: paintJungle,
  base: {
    rainbow: true, parrot: '#e63946', bananas: true, toucanBeak: '#f4842c',
    monkey: true, butterfly: true, hibiscus: true, frog: '#7bc950',
    jumpingFish: true, canoe: '#a9714b',
  },
  diffs: [
    { id: 'parrot', x: 96, y: 132, r: 36, label: 'the parrot turns blue', change: { parrot: '#4361ee' } },
    { id: 'rainbow', x: 280, y: 86, r: 40, hitRx: 74, hitRy: 38, label: 'the rainbow fades away', change: { rainbow: false } },
    { id: 'butterfly', x: 456, y: 98, r: 32, label: 'the butterfly flutters off', change: { butterfly: false } },
    { id: 'bananas', x: 196, y: 198, r: 32, label: 'the banana bunch is picked', change: { bananas: false } },
    { id: 'toucanBeak', x: 414, y: 156, r: 34, label: "the toucan's beak turns teal", change: { toucanBeak: '#2ec4b6' } },
    { id: 'monkey', x: 482, y: 232, r: 40, label: 'the monkey swings away', change: { monkey: false } },
    { id: 'hibiscus', x: 64, y: 300, r: 32, label: 'the big hibiscus closes', change: { hibiscus: false } },
    { id: 'frog', x: 128, y: 382, r: 30, label: 'the frog turns orange', change: { frog: '#f4842c' } },
    { id: 'jumpingFish', x: 238, y: 342, r: 34, label: 'the jumping fish dives', change: { jumpingFish: false } },
    { id: 'canoe', x: 342, y: 400, r: 36, hitRx: 56, hitRy: 30, label: 'the canoe turns violet', change: { canoe: '#7b2cbf' } },
  ],
};

// --------------------------------------------------------------- Cosy Bakery
function paintBakery(c, f) {
  const rng = makeRng(1111);
  rect(c, 0, 0, PANEL_W, 352, '#f7e3c3');
  for (let x = 0; x < PANEL_W; x += 56) line(c, x, 0, x, 352, 'rgba(220,180,130,0.35)', 2);
  rect(c, 0, 352, PANEL_W, PANEL_H - 352, '#a9714b');
  for (let x = -40; x < PANEL_W; x += 64) line(c, x, 430, x + 40, 352, 'rgba(90,55,30,0.5)', 3);
  bunting(c, 16, 30, 544, 30, 30, ['#e63946', '#ffd94d', '#2ec4b6', '#f15bb5'], 13);
  // Window left with curtains (curtain colour is a difference).
  c.save();
  c.beginPath();
  c.rect(36, 76, 132, 158);
  c.clip();
  rect(c, 36, 76, 132, 158, '#bfe6f7');
  sun(c, 132, 108, 16, '#ffd94d', 'rgba(255,214,90,0.5)');
  hillBand(c, 226, 20, '#8fce7a', rng, 40);
  c.restore();
  c.strokeStyle = '#8a5a3b';
  c.lineWidth = 7;
  c.strokeRect(36, 76, 132, 158);
  line(c, 102, 76, 102, 234, '#8a5a3b', 5);
  line(c, 36, 155, 168, 155, '#8a5a3b', 5);
  poly(c, [[36, 76], [78, 76], [62, 234], [36, 234]], f.curtains);
  poly(c, [[168, 76], [126, 76], [142, 234], [168, 234]], f.curtains);
  rect(c, 28, 234, 148, 10, '#8a5a3b');
  // Hanging lamps; the middle one can go out.
  const lamp = (x, lit) => {
    line(c, x, 0, x, 62, '#5d3d28', 3.5);
    poly(c, [[x - 26, 92], [x + 26, 92], [x + 12, 60], [x - 12, 60]], '#c0392b');
    circle(c, x, 96, 9, lit ? '#ffe9a8' : '#9fb0c9');
    if (lit) circle(c, x, 96, 30, 'rgba(255,225,150,0.4)');
  };
  lamp(216, true);
  lamp(280, f.lampLit);
  lamp(344, true);
  // Menu board centre with a star (star vanishes).
  roundRect(c, 226, 136, 116, 80, 8, '#33415c');
  c.strokeStyle = '#8a5a3b';
  c.lineWidth = 5;
  c.beginPath();
  c.roundRect(226, 136, 116, 80, 8);
  c.stroke();
  for (let i = 0; i < 3; i++) {
    line(c, 242, 158 + i * 20, 300, 158 + i * 20, 'rgba(255,255,255,0.75)', 4);
    circle(c, 318, 158 + i * 20, 4, '#ffd94d');
  }
  if (f.menuStar) starShape(c, 284, 196, 11, '#ffd94d');
  // Wall clock right (hands move — a moved difference).
  circle(c, 452, 86, 34, '#fdf6e3');
  c.strokeStyle = '#8a5a3b';
  c.lineWidth = 6;
  c.beginPath();
  c.arc(452, 86, 34, 0, Math.PI * 2);
  c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(c, 452 + Math.cos(a) * 26, 86 + Math.sin(a) * 26, 2.2, '#5d3d28');
  }
  const handA = f.clockHands ? -Math.PI / 2 : Math.PI * 0.22;
  line(c, 452, 86, 452 + Math.cos(handA) * 22, 86 + Math.sin(handA) * 22, '#22222e', 4.5);
  line(c, 452, 86, 452 + 15, 86 + 9, '#e63946', 3.5);
  circle(c, 452, 86, 4, '#22222e');
  // Shelves right with jars and loaves; one loaf + one jar are differences.
  const shelf = (y) => {
    rect(c, 364, y, 176, 9, '#8a5a3b');
    line(c, 378, y + 9, 378, y + 24, '#6b4630', 4);
    line(c, 526, y + 9, 526, y + 24, '#6b4630', 4);
  };
  const jar = (x, y, col) => {
    roundRect(c, x - 13, y - 36, 26, 36, 6, 'rgba(220,240,250,0.85)');
    rect(c, x - 13, y - 22, 26, 22, col);
    rect(c, x - 14, y - 42, 28, 8, '#c0392b');
  };
  const loaf = (x, y) => {
    ellipse(c, x, y - 10, 24, 13, '#e0a458');
    for (const dx of [-12, 0, 12]) line(c, x + dx - 5, y - 18, x + dx + 5, y - 10, '#b97f3e', 3);
  };
  shelf(206);
  shelf(262);
  if (f.loaf) loaf(392, 206);
  loaf(452, 206);
  jar(508, 206, '#f15bb5');
  jar(392, 262, '#e63946');
  jar(440, 262, f.jar);
  loaf(500, 262);
  // Counter centre-left with cake stand (top cake colour is a difference).
  rect(c, 150, 306, 252, 80, '#8a5a3b');
  rect(c, 142, 296, 268, 14, '#fdf0d5');
  for (let x = 172; x < 390; x += 44) rect(c, x, 322, 30, 48, 'rgba(253,240,213,0.35)');
  line(c, 210, 296, 210, 272, '#9fb0c9', 5);
  ellipse(c, 210, 272, 40, 7, '#cfd8e6');
  rect(c, 180, 248, 60, 24, '#fdf6e3');
  rect(c, 188, 228, 44, 20, f.cake);
  for (const dx of [-14, 0, 14]) circle(c, 210 + dx, 224, 5.5, '#e63946');
  c.fillStyle = 'rgba(200,235,250,0.35)';
  c.beginPath();
  c.arc(210, 272, 44, Math.PI, 0);
  c.fill();
  // Bread basket + croissants on the counter.
  poly(c, [[286, 296], [366, 296], [354, 272], [298, 272]], '#b07d4f');
  loaf(312, 274);
  loaf(344, 272);
  person(c, 118, 352, 1.1, '#f15bb5', '#4361ee', '#c68642', '#ffffff');
  // Oven right with glowing window (glow can go out).
  rect(c, 424, 292, 100, 96, '#5a6b8c');
  rect(c, 424, 292, 100, 16, '#33415c');
  for (const x of [442, 474, 506]) circle(c, x, 300, 5.5, '#cfd8e6');
  roundRect(c, 440, 322, 68, 44, 8, f.ovenGlow ? '#ffb36b' : '#22222e');
  if (f.ovenGlow) {
    ellipse(c, 474, 352, 22, 9, '#f4842c');
    circle(c, 474, 344, 26, 'rgba(255,180,90,0.35)');
  }
  line(c, 436, 316, 512, 316, '#cfd8e6', 5);
  // Potted plant left (flower vanishes) and cat on the rug (cat vanishes).
  poly(c, [[34, 352], [74, 352], [66, 316], [42, 316]], '#c65d21');
  for (const a of [-0.7, -0.3, 0.1, 0.5]) {
    line(c, 54, 318, 54 + Math.sin(a) * 34, 318 - Math.cos(a) * 38, '#2d7a4f', 4);
    ellipse(c, 54 + Math.sin(a) * 38, 314 - Math.cos(a) * 40, 12, 6, '#35a06b');
  }
  if (f.plantFlower) {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      circle(c, 54 + Math.cos(a) * 8, 272 + Math.sin(a) * 8, 6.5, '#f15bb5');
    }
    circle(c, 54, 272, 4.5, '#ffd94d');
  }
  ellipse(c, 150, 406, 86, 17, '#c0392b');
  ellipse(c, 150, 406, 62, 12, '#e07a2f');
  if (f.cat) cat(c, 150, 402, 1.1, '#e88b3a', '#4361ee');
  ellipse(c, 330, 410, 54, 12, 'rgba(253,240,213,0.4)');
}

export const bakeryScene = {
  id: 'bakery',
  name: 'Cosy Bakery',
  sub: 'Level 11 · warm bread and a sleeping cat',
  time: 135,
  paint: paintBakery,
  base: {
    curtains: '#2ec4b6', lampLit: true, menuStar: true, clockHands: true,
    loaf: true, jar: '#ffd94d', cake: '#f15bb5', ovenGlow: true,
    plantFlower: true, cat: true,
  },
  diffs: [
    { id: 'curtains', x: 70, y: 150, r: 40, hitRx: 44, hitRy: 62, label: 'the curtains turn pink', change: { curtains: '#f15bb5' } },
    { id: 'lampLit', x: 280, y: 88, r: 34, label: 'the middle lamp goes out', change: { lampLit: false } },
    { id: 'menuStar', x: 284, y: 190, r: 32, label: 'the menu star vanishes', change: { menuStar: false } },
    { id: 'clockHands', x: 452, y: 86, r: 38, label: 'the clock hands jump forward', change: { clockHands: false } },
    { id: 'loaf', x: 392, y: 192, r: 32, label: 'a loaf is sold', change: { loaf: false } },
    { id: 'jar', x: 440, y: 240, r: 30, label: 'the jam jar turns green', change: { jar: '#7bc950' } },
    { id: 'cake', x: 210, y: 240, r: 36, label: 'the top cake turns teal', change: { cake: '#2ec4b6' } },
    { id: 'plantFlower', x: 54, y: 276, r: 30, label: 'the plant flower closes', change: { plantFlower: false } },
    { id: 'cat', x: 150, y: 388, r: 36, label: 'the bakery cat slips away', change: { cat: false } },
    { id: 'ovenGlow', x: 474, y: 344, r: 38, label: 'the oven glow fades', change: { ovenGlow: false } },
  ],
};

// ------------------------------------------------------- Cherry Blossom Park
function paintBlossom(c, f) {
  const rng = makeRng(1212);
  skyGradient(c, '#a8dcf5', '#ffd6e8', '#fdf0d0');
  sun(c, 64, 54, 25, '#fff3b0', 'rgba(255,240,170,0.6)');
  cloud(c, 300, 48, 0.85, 'rgba(255,255,255,0.92)');
  poly(c, [[120, 252], [280, 120], [440, 252]], '#9fb6d9');
  poly(c, [[248, 148], [280, 120], [312, 148], [296, 140], [282, 150], [266, 140]], '#ffffff');
  hillBand(c, 292, 30, '#a8dba8', rng, 56);
  rect(c, 0, 330, PANEL_W, PANEL_H - 330, '#8fce7a');
  // Kite top-left (vanishes).
  if (f.kite) {
    poly(c, [[120, 52], [148, 84], [120, 122], [92, 84]], '#e63946');
    poly(c, [[120, 52], [148, 84], [120, 84]], '#ffd94d');
    poly(c, [[120, 84], [92, 84], [120, 122]], '#2ec4b6');
    c.strokeStyle = 'rgba(60,50,80,0.7)';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(120, 122);
    c.quadraticCurveTo(104, 168, 132, 210);
    c.quadraticCurveTo(150, 240, 140, 282);
    c.stroke();
    for (const [x, y] of [[112, 152], [124, 186], [140, 224]]) {
      poly(c, [[x - 8, y], [x + 8, y], [x, y + 10]], '#f15bb5');
    }
  }
  // Torii gate left (colour is a difference).
  rect(c, 52, 216, 13, 118, f.torii);
  rect(c, 112, 216, 13, 118, f.torii);
  poly(c, [[30, 196], [147, 196], [138, 214], [39, 214]], f.torii);
  rect(c, 44, 232, 89, 11, f.torii);
  rect(c, 82, 214, 13, 34, f.torii);
  // Blossom trees; one canopy cluster can turn white.
  const blossomTree = (x, y, s, cluster) => {
    c.strokeStyle = '#5d3d28';
    c.lineWidth = 8 * s;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + 8 * s, y - 52 * s, x - 4 * s, y - 92 * s);
    c.stroke();
    line(c, x, y - 58 * s, x - 34 * s, y - 92 * s, '#5d3d28', 5 * s);
    line(c, x + 4 * s, y - 66 * s, x + 36 * s, y - 98 * s, '#5d3d28', 5 * s);
    for (const [dx, dy, r] of [[0, -118, 42], [-38, -96, 30], [38, -100, 32], [-14, -138, 30], [20, -134, 28]]) {
      circle(c, x + dx * s, y + dy * s, r * s, '#ffb7d5');
    }
    for (const [dx, dy, r] of [[-20, -112, 22], [24, -118, 20], [0, -96, 20]]) {
      circle(c, x + dx * s, y + dy * s, r * s, '#ff9ecb');
    }
    if (cluster) {
      for (const [dx, dy, r] of [[0, -122, 20], [-18, -112, 15], [18, -112, 15], [-8, -136, 14], [10, -134, 13]]) {
        circle(c, x + dx * s, y + dy * s, r * s, cluster);
      }
    }
    for (let i = 0; i < 12; i++) {
      circle(c, x - 44 * s + ((i * 37) % 88) * s, y - 150 * s + ((i * 23) % 70) * s, 3.4 * s, '#ffffff');
    }
  };
  blossomTree(196, 338, 0.95, null);
  blossomTree(300, 330, 1.05, f.blossomCluster);
  blossomTree(392, 340, 0.8, null);
  // Pagoda right; top roof colour is a difference.
  const tier = (cx, y, w, roof) => {
    rect(c, cx - w * 0.32, y, w * 0.64, 44, '#fdf0d5');
    rect(c, cx - 10, y + 12, 20, 32, '#7a3b2e');
    poly(c, [[cx - w / 2, y + 4], [cx, y - 30], [cx + w / 2, y + 4],
      [cx + w * 0.34, y + 12], [cx - w * 0.34, y + 12]], roof);
  };
  tier(470, 292, 118, '#33415c');
  tier(470, 238, 102, '#33415c');
  tier(470, 188, 88, f.pagodaRoof);
  line(c, 470, 158, 470, 132, '#f4b942', 4);
  circle(c, 470, 128, 6, '#f4b942');
  // Pond bottom with bridge over it (bridge colour is a difference).
  ellipse(c, 340, 398, 208, 38, '#63cfe0');
  ellipse(c, 340, 392, 182, 30, '#8fd8ec');
  for (let i = 0; i < 10; i++) {
    ellipse(c, 190 + ((i * 71) % 300), 380 + ((i * 19) % 34), 16, 3.4, 'rgba(255,255,255,0.55)');
  }
  c.strokeStyle = f.bridge;
  c.lineWidth = 13;
  c.beginPath();
  c.arc(280, 356, 104, Math.PI * 1.12, Math.PI * 1.88);
  c.stroke();
  c.lineWidth = 5;
  c.beginPath();
  c.arc(280, 340, 104, Math.PI * 1.14, Math.PI * 1.86);
  c.stroke();
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (1.16 + i * 0.113);
    line(c, 280 + Math.cos(a) * 104, 356 + Math.sin(a) * 104,
      280 + Math.cos(a) * 104, 340 + Math.sin(a) * 104, f.bridge, 4.5);
  }
  // Stone lantern (light can go out).
  rect(c, 206, 352, 16, 34, '#9fb0c9');
  rect(c, 196, 386, 36, 9, '#7e93b5');
  roundRect(c, 196, 320, 36, 32, 5, '#b8c6dc');
  rect(c, 204, 327, 20, 18, f.lanternLit ? '#ffe9a8' : '#4a5a7a');
  if (f.lanternLit) circle(c, 214, 336, 24, 'rgba(255,225,150,0.4)');
  poly(c, [[190, 320], [214, 300], [238, 320]], '#7e93b5');
  circle(c, 214, 296, 5, '#7e93b5');
  // Picnic blanket + basket + person left foreground.
  poly(c, [[52, 392], [168, 392], [188, 424], [36, 424]], f.blanket);
  for (let i = 0; i < 4; i++) line(c, 66 + i * 30, 392, 56 + i * 32, 424, 'rgba(255,255,255,0.65)', 4);
  rect(c, 116, 378, 36, 22, '#b07d4f');
  poly(c, [[116, 378], [152, 378], [144, 366], [124, 366]], '#8a5a3b');
  person(c, 84, 392, 0.95, '#4361ee', '#33415c', '#f2c29b', '#ffd94d');
  // Bicycle by the bridge (basket flowers vanish with it? basket is the diff).
  circle(c, 372, 348, 17, 'rgba(0,0,0,0)');
  c.strokeStyle = '#33415c';
  c.lineWidth = 3.5;
  for (const x of [372, 420]) {
    c.beginPath();
    c.arc(x, 348, 17, 0, Math.PI * 2);
    c.stroke();
  }
  line(c, 372, 348, 394, 322, '#e63946', 4);
  line(c, 394, 322, 420, 348, '#e63946', 4);
  line(c, 394, 322, 390, 348, '#e63946', 4);
  line(c, 390, 348, 372, 348, '#e63946', 4);
  line(c, 420, 348, 414, 316, '#33415c', 4);
  line(c, 404, 314, 424, 314, '#33415c', 4);
  rect(c, 386, 314, 18, 7, '#5d3d28');
  if (f.bikeBasket) {
    poly(c, [[424, 322], [448, 322], [443, 342], [429, 342]], '#b07d4f');
    circle(c, 430, 318, 6, '#f15bb5');
    circle(c, 439, 315, 6, '#ffd94d');
    circle(c, 447, 319, 5.5, '#e63946');
  }
  // Duck + koi in the pond.
  if (f.duck) {
    ellipse(c, 300, 402, 21, 12, '#fdf6e3');
    circle(c, 318, 390, 9, '#fdf6e3');
    poly(c, [[325, 388], [338, 392], [325, 396]], '#f4842c');
    circle(c, 320, 388, 2, '#14202e');
    ellipse(c, 296, 400, 11, 6, '#e8d3ae');
    ellipse(c, 300, 416, 24, 4, 'rgba(255,255,255,0.6)');
  }
  fish(c, 452, 404, 0.9, f.koi, '#ffffff', false);
  fish(c, 238, 416, 0.65, '#ffffff', '#f4842c', true);
  // Falling petals (same both panels).
  for (let i = 0; i < 34; i++) {
    const x = 20 + ((i * 79) % 520);
    const y = 90 + ((i * 53) % 320);
    ellipse(c, x, y, 5, 3, 'rgba(255,183,213,0.85)');
  }
  flowerPatch(c, rng, 16, 180, 404, 426, 8, ['#ff9ecb', '#ffffff']);
  grassTufts(c, rng, 10, 240, 398, 428, 20, '#4a9c3f');
}

export const blossomScene = {
  id: 'blossom',
  name: 'Cherry Blossom Park',
  sub: 'Level 12 · petals, pagoda and one last hunt',
  time: 130,
  paint: paintBlossom,
  base: {
    kite: true, torii: '#e63946', blossomCluster: '#ff9ecb', pagodaRoof: '#33415c',
    bridge: '#c0392b', lanternLit: true, blanket: '#e63946', bikeBasket: true,
    duck: true, koi: '#f4842c',
  },
  diffs: [
    { id: 'kite', x: 120, y: 86, r: 38, label: 'the kite flies away', change: { kite: false } },
    { id: 'torii', x: 88, y: 256, r: 44, hitRx: 58, hitRy: 62, label: 'the torii gate turns teal', change: { torii: '#178a7d' } },
    { id: 'blossomCluster', x: 300, y: 202, r: 34, label: 'a blossom cluster turns white', change: { blossomCluster: '#ffffff' } },
    { id: 'pagodaRoof', x: 470, y: 172, r: 38, label: 'the pagoda top roof turns violet', change: { pagodaRoof: '#7b2cbf' } },
    { id: 'bridge', x: 280, y: 262, r: 32, hitRx: 70, hitRy: 34, label: 'the bridge turns teal', change: { bridge: '#178a7d' } },
    { id: 'lanternLit', x: 214, y: 336, r: 32, label: 'the stone lantern goes out', change: { lanternLit: false } },
    { id: 'blanket', x: 112, y: 408, r: 34, hitRx: 62, hitRy: 28, label: 'the picnic blanket turns blue', change: { blanket: '#4361ee' } },
    { id: 'bikeBasket', x: 436, y: 330, r: 28, label: "the bicycle basket vanishes", change: { bikeBasket: false } },
    { id: 'duck', x: 306, y: 398, r: 32, label: 'the duck paddles off', change: { duck: false } },
    { id: 'koi', x: 452, y: 404, r: 30, label: 'the koi turns violet', change: { koi: '#9b5de5' } },
  ],
};
