// render.js — everything drawn each frame: poster header with the big
// remaining counter, the two picture panels with found rings, hint quadrant,
// magnifier lens, progress dots, buttons and the title / win / pause cards.

import { PANEL_W, PANEL_H } from './paint.js';
import { SCENES, rightFlags, TOTAL_DIFFERENCES } from './differences.js';
import { currentScene, remainingCount, formatTime, HINTS_PER_LEVEL } from './state.js';
import { isMuted } from './audio.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const PANEL_LEFT_X = 36;
export const PANEL_RIGHT_X = 684;
export const PANEL_Y = 150;
// Win card sits below the panel tabs (tab bottom = PANEL_Y + 44) so it
// never covers the right panel's SPOT THE CHANGES tab.
export const WIN_CARD = { x: 430, y: 202, w: 420, h: 392 };

const FONT = 'Verdana, Geneva, Tahoma, sans-serif';
const panelCache = new Map();

/** Painted offscreen copy of one panel (side 0 = original, 1 = changed). */
export function panelCanvas(scene, side) {
  const key = `${scene.id}:${side}`;
  if (!panelCache.has(key)) {
    const cv = document.createElement('canvas');
    cv.width = PANEL_W;
    cv.height = PANEL_H;
    const c = cv.getContext('2d');
    scene.paint(c, side === 0 ? scene.base : rightFlags(scene));
    panelCache.set(key, cv);
  }
  return panelCache.get(key);
}

function text(c, str, x, y, size, color, align, weight) {
  c.font = `${weight || 700} ${size}px ${FONT}`;
  c.fillStyle = color;
  c.textAlign = align || 'left';
  c.textBaseline = 'middle';
  c.fillText(str, x, y);
}

function pill(c, x, y, w, h, fill, stroke) {
  c.beginPath();
  c.roundRect(x, y, w, h, h / 2);
  c.fillStyle = fill;
  c.fill();
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = 2.5;
    c.stroke();
  }
}

function card(c, x, y, w, h, fill) {
  c.save();
  c.shadowColor = 'rgba(0,0,0,0.45)';
  c.shadowBlur = 24;
  c.shadowOffsetY = 8;
  c.beginPath();
  c.roundRect(x, y, w, h, 22);
  c.fillStyle = fill;
  c.fill();
  c.restore();
  c.beginPath();
  c.roundRect(x, y, w, h, 22);
  c.strokeStyle = 'rgba(255,255,255,0.35)';
  c.lineWidth = 2;
  c.stroke();
}

/** Clickable buttons for the current mode; input.js hit-tests this list. */
export function layoutButtons(state) {
  const buttons = [];
  const bar = [
    ['hint', `HINT·${state.hintsLeft} (H)`],
    ['flicker', state.flicker ? '⚡ FLICKER ON' : '⚡ HOLD SPACE'],
    ['zoom', state.zoom ? 'ZOOM✓ (Z)' : 'ZOOM (Z)'],
    ['pause', 'PAUSE (P)'],
    ['levels', 'LEVELS (L)'],
    ['contrast', state.highContrast ? 'RINGS✓ (C)' : 'RINGS (C)'],
    ['sound', isMuted() ? 'MUTED (M)' : 'SOUND (M)'],
  ];
  let x = 1280 - 36;
  for (let i = bar.length - 1; i >= 0; i--) {
    const w = bar[i][1].length * 8.4 + 24;
    x -= w;
    buttons.push({ id: bar[i][0], label: bar[i][1], x, y: 646, w, h: 42 });
    x -= 10;
  }
  if (state.mode === 'title') {
    buttons.push({ id: 'play', label: '▶  PLAY LEVEL 1', x: 490, y: 604, w: 300, h: 52, big: true });
    SCENES.forEach((scene, i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      buttons.push({
        id: `level:${i}`, label: scene.name,
        x: 56 + col * 296, y: 168 + row * 140, w: 280, h: 128, card: true,
      });
    });
  }
  if (state.mode === 'win' || state.mode === 'victory') {
    buttons.push({ id: 'next', label: state.mode === 'victory' ? 'PLAY AGAIN' : 'NEXT LEVEL ▶', x: 500, y: 474, w: 280, h: 50, big: true });
    buttons.push({ id: 'replay', label: 'REPLAY', x: 458, y: 534, w: 172, h: 42 });
    buttons.push({ id: 'levels', label: 'LEVEL MAP', x: 644, y: 534, w: 178, h: 42 });
  }
  if (state.mode === 'lose') {
    buttons.push({ id: 'replay', label: 'TRY AGAIN', x: 490, y: 478, w: 300, h: 54, big: true });
    buttons.push({ id: 'levels', label: 'LEVEL MAP', x: 540, y: 544, w: 200, h: 44 });
  }
  if (state.mode === 'pause') {
    buttons.push({ id: 'resume', label: 'RESUME', x: 490, y: 392, w: 300, h: 54, big: true });
    buttons.push({ id: 'replay', label: 'RESTART LEVEL', x: 440, y: 458, w: 200, h: 44 });
    buttons.push({ id: 'levels', label: 'LEVEL MAP', x: 660, y: 458, w: 180, h: 44 });
  }
  return buttons;
}

function drawButton(c, b, state) {
  if (b.card) return; // level cards are drawn by the title screen itself
  const active = (b.id === 'zoom' && state.zoom) || (b.id === 'contrast' && state.highContrast)
    || (b.id === 'flicker' && state.flicker);
  const fill = b.big ? '#22c55e' : active ? '#f4b942' : 'rgba(255,255,255,0.13)';
  pill(c, b.x, b.y, b.w, b.h, fill, b.big ? '#bbf7d0' : 'rgba(255,255,255,0.4)');
  text(c, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, b.big ? 23 : 13.5,
    b.big || active ? '#10241a' : '#ffffff', 'center', 800);
}

function drawBackdrop(c) {
  const g = c.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, '#1d1745');
  g.addColorStop(0.6, '#241b52');
  g.addColorStop(1, '#171233');
  c.fillStyle = g;
  c.fillRect(0, 0, VIEW_W, VIEW_H);
  c.fillStyle = 'rgba(255,255,255,0.07)';
  for (let x = 30; x < VIEW_W; x += 64) {
    for (let y = 24; y < VIEW_H; y += 64) {
      c.beginPath();
      c.arc(x + ((y / 64) % 2) * 32, y, 2.2, 0, Math.PI * 2);
      c.fill();
    }
  }
}

function drawHeader(c, state, now) {
  const scene = currentScene(state);
  const remain = remainingCount(state);
  text(c, 'DOUBLE VISION', 36, 38, 37, '#ffffff', 'left', 900);
  text(c, `12 Scenes · ${TOTAL_DIFFERENCES} Differences · Flicker Comparator`,
    38, 72, 15, '#ffd94d', 'left', 800);
  text(c, 'Spot the difference — click either picture, both ring it',
    38, 94, 13, '#c9c2ff', 'left', 600);
  // The big counter: readable in one glance, centre top.
  const counter = `${remain} REMAINING · ${state.found.size} FOUND`;
  pill(c, 466, 16, 392, 62, remain === 0 ? '#22c55e' : '#ffd94d', '#ffffff');
  text(c, counter, 662, 48, 28, '#241b52', 'center', 900);
  // Timer and score pills, top right.
  const urgent = state.timeLeft <= 30 && state.mode === 'play';
  const blink = urgent && Math.floor(now / 300) % 2 === 0;
  pill(c, 872, 16, 164, 62, blink ? '#e63946' : 'rgba(255,255,255,0.13)', urgent ? '#ffb3ba' : 'rgba(255,255,255,0.4)');
  text(c, 'TIME', 954, 32, 12, urgent ? '#ffe3e6' : '#c9c2ff', 'center', 800);
  text(c, formatTime(state.timeLeft), 954, 58, 30, '#ffffff', 'center', 900);
  pill(c, 1050, 16, 194, 62, 'rgba(255,255,255,0.13)', 'rgba(255,255,255,0.4)');
  text(c, 'SCORE', 1147, 32, 12, '#c9c2ff', 'center', 800);
  text(c, String(state.totalScore + (state.mode === 'win' || state.mode === 'victory' ? 0 : state.score)),
    1147, 58, 30, '#ffd94d', 'center', 900);
  // Scene strip: level name, progress dots, combo + hints.
  text(c, `${scene.sub.split('·')[0].trim().toUpperCase()} — ${scene.name.toUpperCase()}`,
    38, 116, 21, '#ffffff', 'left', 900);
  const total = scene.diffs.length;
  const dotGap = 34;
  const dotsX = 640 - ((total - 1) * dotGap) / 2;
  scene.diffs.forEach((diff, i) => {
    const found = state.found.has(diff.id);
    c.beginPath();
    c.arc(dotsX + i * dotGap, 116, 11, 0, Math.PI * 2);
    c.fillStyle = found ? '#22e07a' : 'rgba(255,255,255,0.16)';
    c.fill();
    c.strokeStyle = found ? '#bbf7d0' : 'rgba(255,255,255,0.55)';
    c.lineWidth = 2.5;
    c.stroke();
    if (found) {
      c.strokeStyle = '#0c2e1a';
      c.lineWidth = 3;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(dotsX + i * dotGap - 5, 116);
      c.lineTo(dotsX + i * dotGap - 1.5, 120);
      c.lineTo(dotsX + i * dotGap + 5.5, 111);
      c.stroke();
    }
  });
  const comboTxt = state.combo >= 2 ? `COMBO ×${state.combo}  ·  ` : '';
  text(c, `${comboTxt}HINTS ${'●'.repeat(state.hintsLeft)}${'○'.repeat(HINTS_PER_LEVEL - state.hintsLeft)}  ·  MISSES ${state.mistakes}`,
    1244, 116, 17, state.combo >= 2 ? '#ffb36b' : '#c9c2ff', 'right', 800);
  // Time-pressure bar across the top of the panels.
  const frac = Math.max(0, state.timeLeft / scene.time);
  pill(c, 36, 136, 1208, 7, 'rgba(255,255,255,0.15)');
  if (frac > 0) pill(c, 36, 136, Math.max(14, 1208 * frac), 7, urgent ? '#e63946' : '#2ec4b6');
}

function drawFoundRing(c, x, y, r, state, pop) {
  const rr = r * (pop || 1);
  c.save();
  c.shadowColor = state.highContrast ? '#000000' : 'rgba(34,224,122,0.9)';
  c.shadowBlur = state.highContrast ? 0 : 12;
  c.beginPath();
  c.arc(x, y, rr, 0, Math.PI * 2);
  c.strokeStyle = state.highContrast ? '#ffe600' : '#22e07a';
  c.lineWidth = state.highContrast ? 9 : 6;
  if (state.highContrast) c.setLineDash([14, 8]);
  c.stroke();
  c.restore();
  c.beginPath();
  c.arc(x, y, rr, 0, Math.PI * 2);
  c.strokeStyle = state.highContrast ? '#000000' : '#ffffff';
  c.lineWidth = 2;
  c.stroke();
  // Check badge at the ring's top-right.
  const bx = x + rr * 0.72;
  const by = y - rr * 0.72;
  c.beginPath();
  c.arc(bx, by, 12, 0, Math.PI * 2);
  c.fillStyle = state.highContrast ? '#ffe600' : '#22e07a';
  c.fill();
  c.strokeStyle = '#ffffff';
  c.lineWidth = 2.5;
  c.stroke();
  c.strokeStyle = '#0c2e1a';
  c.lineWidth = 3.4;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(bx - 5.5, by);
  c.lineTo(bx - 1.5, by + 4.5);
  c.lineTo(bx + 6, by - 4.5);
  c.stroke();
}

function drawPanel(c, state, side, now, shakeX) {
  const scene = currentScene(state);
  const px = (side === 0 ? PANEL_LEFT_X : PANEL_RIGHT_X) + shakeX;
  const py = PANEL_Y;
  c.save();
  c.shadowColor = 'rgba(0,0,0,0.5)';
  c.shadowBlur = 20;
  c.shadowOffsetY = 6;
  c.beginPath();
  c.roundRect(px - 5, py - 5, PANEL_W + 10, PANEL_H + 10, 16);
  c.fillStyle = '#ffffff';
  c.fill();
  c.restore();
  c.save();
  c.beginPath();
  c.roundRect(px, py, PANEL_W, PANEL_H, 11);
  c.clip();
  c.drawImage(panelCanvas(scene, side), px, py);
  // Flicker comparator (hold Space): blink the OTHER picture over this one
  // in place, so every changed object pops while the rest holds still.
  if (state.flicker && state.mode === 'play') {
    const phaseOn = Math.floor(now / 280) % 2 === 1;
    if (phaseOn) {
      c.globalAlpha = 0.8;
      c.drawImage(panelCanvas(scene, 1 - side), px, py);
      c.globalAlpha = 1;
    }
    c.strokeStyle = '#f15bb5';
    c.lineWidth = 6;
    c.strokeRect(px + 3, py + 3, PANEL_W - 6, PANEL_H - 6);
  }
  // Hint quadrant pulse on both pictures.
  if (state.hint && now < state.hint.until && state.mode === 'play') {
    const q = state.hint.quadrant;
    const pulse = 0.16 + 0.13 * Math.sin(now / 160);
    c.fillStyle = `rgba(255,217,77,${pulse.toFixed(3)})`;
    c.fillRect(px + q.col * PANEL_W / 2, py + q.row * PANEL_H / 2, PANEL_W / 2, PANEL_H / 2);
    c.strokeStyle = '#ffd94d';
    c.lineWidth = 4;
    c.setLineDash([16, 10]);
    c.strokeRect(px + q.col * PANEL_W / 2 + 4, py + q.row * PANEL_H / 2 + 4,
      PANEL_W / 2 - 8, PANEL_H / 2 - 8);
    c.setLineDash([]);
  }
  // Rings on every found difference, on BOTH pictures.
  for (const diff of scene.diffs) {
    if (!state.found.has(diff.id)) continue;
    const flash = state.flashes.find((fl) => fl.diffId === diff.id);
    let pop = 1;
    if (flash) {
      const age = (now - flash.at) / 550;
      if (age >= 0 && age < 1) pop = 1 + 0.55 * (1 - age) * Math.sin(age * Math.PI);
    }
    // Cap the drawn ring so bottom-edge differences ring whole, never
    // clipped by the panel edge.
    const rr = Math.min(Math.max(26, diff.r), diff.x, PANEL_W - diff.x,
      diff.y, PANEL_H - diff.y);
    drawFoundRing(c, px + diff.x, py + diff.y, rr, state, pop);
  }
  // Keyboard cursor, mirrored on both pictures.
  if (state.cursor.visible && state.mode === 'play') {
    const cx = px + state.cursor.x;
    const cy = py + state.cursor.y;
    c.strokeStyle = '#ffffff';
    c.lineWidth = 5;
    c.beginPath();
    c.arc(cx, cy, 17, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = '#e63946';
    c.lineWidth = 2.6;
    c.beginPath();
    c.arc(cx, cy, 17, 0, Math.PI * 2);
    c.moveTo(cx - 26, cy); c.lineTo(cx - 9, cy);
    c.moveTo(cx + 9, cy); c.lineTo(cx + 26, cy);
    c.moveTo(cx, cy - 26); c.lineTo(cx, cy - 9);
    c.moveTo(cx, cy + 9); c.lineTo(cx, cy + 26);
    c.stroke();
    c.beginPath();
    c.arc(cx, cy, 2.6, 0, Math.PI * 2);
    c.fillStyle = '#e63946';
    c.fill();
  }
  c.restore();
  // Panel tab label.
  const label = state.flicker && state.mode === 'play'
    ? (side === 0 ? 'ORIGINAL ⇄ CHANGES' : 'CHANGES ⇄ ORIGINAL')
    : (side === 0 ? 'ORIGINAL' : 'SPOT THE CHANGES');
  const tabY = state.flicker && state.mode === 'play' ? py + PANEL_H - 46 : py + 12;
  pill(c, px + 14, tabY, label.length * 10.4 + 26, 32,
    side === 0 ? 'rgba(29,23,69,0.82)' : 'rgba(192,57,43,0.88)', 'rgba(255,255,255,0.7)');
  text(c, label, px + 27 + (label.length * 10.4) / 2, tabY + 17, 15, '#ffffff', 'center', 900);
}

function drawMagnifier(c, state) {
  if (!state.zoom || state.mode !== 'play' || state.mouse.panel < 0) return;
  const scene = currentScene(state);
  const side = state.mouse.panel;
  const px = side === 0 ? PANEL_LEFT_X : PANEL_RIGHT_X;
  const lx = state.mouse.x - px;
  const ly = state.mouse.y - PANEL_Y;
  if (lx < 0 || ly < 0 || lx > PANEL_W || ly > PANEL_H) return;
  const R = 80;
  const zoom = 2.1;
  c.save();
  c.beginPath();
  c.arc(state.mouse.x, state.mouse.y, R, 0, Math.PI * 2);
  c.clip();
  c.fillStyle = '#ffffff';
  c.fillRect(state.mouse.x - R, state.mouse.y - R, R * 2, R * 2);
  const sw = (R * 2) / zoom;
  c.drawImage(panelCanvas(scene, side),
    lx - sw / 2, ly - sw / 2, sw, sw,
    state.mouse.x - R, state.mouse.y - R, R * 2, R * 2);
  // Found rings inside the lens too.
  for (const diff of scene.diffs) {
    if (!state.found.has(diff.id)) continue;
    const dx = state.mouse.x + (diff.x - lx) * zoom;
    const dy = state.mouse.y + (diff.y - ly) * zoom;
    if (Math.hypot(dx - state.mouse.x, dy - state.mouse.y) < R + 40) {
      drawFoundRing(c, dx, dy, Math.max(26, diff.r) * zoom, state, 1);
    }
  }
  c.restore();
  c.beginPath();
  c.arc(state.mouse.x, state.mouse.y, R, 0, Math.PI * 2);
  c.strokeStyle = '#ffd94d';
  c.lineWidth = 6;
  c.stroke();
  c.strokeStyle = '#241b52';
  c.lineWidth = 2;
  c.stroke();
  pill(c, state.mouse.x - 34, state.mouse.y + R - 14, 68, 30, '#ffd94d', '#ffffff');
  text(c, '2× ZOOM', state.mouse.x, state.mouse.y + R + 2, 14, '#241b52', 'center', 900);
}

function drawFooter(c, state, now) {
  // Cause -> effect caption, always visible under the pictures, clear of
  // the button row; the find/hint message pill sits in the gap below the
  // panels so it never covers a ring or a still-hidden difference.
  text(c, 'Click EITHER picture → both ring it.', 38, 652, 18, '#ffffff', 'left', 800);
  text(c, 'Hold SPACE → flicker: changes pop!', 38, 676, 15.5, '#ff9ecb', 'left', 800);
  text(c, 'Wrong click → −5 seconds · Mouse click · Arrows + Enter cursor · Hold Space flicker · H hint · Z zoom · P pause · L levels · C bold rings · M sound',
    38, 706, 13, '#9d94e8', 'left', 600);
  if (state.mode === 'play') {
    const live = state.message && now < state.messageUntil;
    const msg = live ? state.message
      : `${remainingCount(state)} still hiding — click either picture, or hold SPACE to flicker`;
    const w = Math.min(760, msg.length * 11.4 + 44);
    pill(c, 640 - w / 2, 588, w, 40, 'rgba(20,16,48,0.94)', live ? '#ffd94d' : 'rgba(255,255,255,0.35)');
    text(c, msg, 640, 609, 17.5, live ? '#ffe9a8' : '#c9c2ff', 'center', 800);
  }
}

function drawStars(c, cx, cy, earned, size) {
  for (let i = 0; i < 3; i++) {
    const x = cx + (i - 1) * (size * 2.1);
    const r = size * (i === 1 ? 1.18 : 1);
    const pts = [];
    for (let k = 0; k < 10; k++) {
      const a = -Math.PI / 2 + (k * Math.PI) / 5;
      const rad = k % 2 ? r * 0.46 : r;
      pts.push([x + Math.cos(a) * rad, cy + Math.sin(a) * rad]);
    }
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    pts.slice(1).forEach(([px, py]) => c.lineTo(px, py));
    c.closePath();
    c.fillStyle = i < earned ? '#ffd94d' : 'rgba(255,255,255,0.22)';
    c.fill();
    c.strokeStyle = i < earned ? '#f4a300' : 'rgba(255,255,255,0.4)';
    c.lineWidth = 2.5;
    c.stroke();
  }
}

function drawTitle(c, state) {
  text(c, 'DOUBLE VISION', 640, 48, 50, '#ffffff', 'center', 900);
  text(c, `12 Scenes · ${TOTAL_DIFFERENCES} Differences · Flicker Comparator (hold Space)`,
    640, 90, 21, '#ffd94d', 'center', 900);
  text(c, 'Two near-identical pictures — click every difference before the clock runs out. Hints, zoom lens, combos, stars.',
    640, 118, 15.5, '#c9c2ff', 'center', 600);
  text(c, 'CHOOSE A SCENE — FINISH ONE TO UNLOCK THE NEXT', 640, 146, 15, '#ffffff', 'center', 900);
  SCENES.forEach((scene, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const x = 56 + col * 296;
    const y = 168 + row * 140;
    const locked = i >= state.unlocked;
    card(c, x, y, 280, 128, locked ? 'rgba(40,34,80,0.95)' : '#2c2260');
    c.save();
    c.beginPath();
    c.roundRect(x + 9, y + 8, 262, 74, 9);
    c.clip();
    c.drawImage(panelCanvas(scene, 0), x + 9, y + 8, 262, 74);
    if (locked) {
      c.fillStyle = 'rgba(20,16,48,0.62)';
      c.fillRect(x + 9, y + 8, 262, 74);
    }
    c.restore();
    text(c, `${i + 1}. ${scene.name}`, x + 14, y + 98, scene.name.length > 17 ? 14.5 : 16.5, '#ffffff', 'left', 900);
    text(c, `${scene.diffs.length} to find`, x + 266, y + 98, 14, '#ffd94d', 'right', 800);
    if (locked) text(c, 'LOCKED — finish the scene before', x + 14, y + 118, 12, '#9d94e8', 'left', 700);
    else if (state.stars[i] > 0) drawStars(c, x + 50, y + 117, state.stars[i], 8.5);
    else text(c, scene.sub.split('·')[1].trim(), x + 14, y + 118, 12, '#9d94e8', 'left', 600);
  });
}

function drawEndCard(c, state) {
  const scene = currentScene(state);
  // Win cards dim lightly so both finished pictures and every ring stay
  // visible around the card; pause / lose dim harder.
  c.fillStyle = (state.mode === 'win' || state.mode === 'victory')
    ? 'rgba(14,10,38,0.38)' : 'rgba(14,10,38,0.55)';
  c.fillRect(0, 0, VIEW_W, VIEW_H);
  if (state.mode === 'pause') {
    card(c, 420, 218, 440, 300, '#2c2260');
    text(c, 'PAUSED', 640, 282, 44, '#ffffff', 'center', 900);
    text(c, `${scene.name} · ${remainingCount(state)} still hiding`, 640, 330, 18, '#c9c2ff', 'center', 700);
    return;
  }
  if (state.mode === 'lose') {
    card(c, 400, 196, 480, 404, '#2c2260');
    text(c, "TIME'S UP!", 640, 258, 46, '#ff8fa3', 'center', 900);
    text(c, `${scene.name} kept ${remainingCount(state)} secret${remainingCount(state) === 1 ? '' : 's'}.`,
      640, 306, 19, '#ffffff', 'center', 700);
    text(c, `Found ${state.found.size} of ${scene.diffs.length} · misses ${state.mistakes}`,
      640, 342, 17, '#c9c2ff', 'center', 600);
    text(c, `Score ${state.score}`, 640, 388, 30, '#ffd94d', 'center', 900);
    return;
  }
  // win / victory — compact card below the panel tabs, finished panels
  // and every ring visible either side, tabs never covered.
  card(c, WIN_CARD.x, WIN_CARD.y, WIN_CARD.w, WIN_CARD.h, '#2c2260');
  const title = state.mode === 'victory' ? 'ALL 12 SCENES SOLVED!' : 'LEVEL COMPLETE!';
  text(c, title, 640, 242, state.mode === 'victory' ? 32 : 38, '#7bf1a8', 'center', 900);
  text(c, `${scene.name} — all ${scene.diffs.length} differences ringed`,
    640, 274, 17, '#ffffff', 'center', 700);
  drawStars(c, 640, 318, state.stars[state.levelIdx], 24);
  const rows = [
    ['Time left', formatTime(state.timeLeft)],
    ['Best combo', `×${Math.max(1, state.bestCombo)}`],
    ['Misses', String(state.mistakes)],
    ['Hints left', String(state.hintsLeft)],
    ['Level score', String(state.score)],
    ['Total score', String(state.totalScore)],
  ];
  rows.forEach(([label, value], i) => {
    const y = 356 + i * 21;
    text(c, label, 500, y, 16.5, '#c9c2ff', 'left', 600);
    text(c, value, 780, y, 16.5, '#ffffff', 'right', 900);
  });
}

/** Draw one full frame. `now` is a millisecond timestamp. */
export function drawFrame(c, state, now) {
  drawBackdrop(c);
  if (state.mode === 'title') {
    drawTitle(c, state);
    for (const b of layoutButtons(state)) {
      if (b.y >= 646) continue;
      drawButton(c, b, state);
    }
    return;
  }
  const shaking = now < state.shakeUntil;
  const shakeX = shaking ? Math.sin(now / 18) * 7 : 0;
  drawHeader(c, state, now);
  drawPanel(c, state, 0, now, shakeX);
  drawPanel(c, state, 1, now, shakeX);
  // Centre column between the pictures: found / remaining at a glance.
  const remain = remainingCount(state);
  pill(c, 604, 300, 72, 128, 'rgba(255,255,255,0.1)', 'rgba(255,255,255,0.35)');
  text(c, String(remain), 640, 338, 42, '#ffd94d', 'center', 900);
  text(c, 'LEFT', 640, 372, 14, '#ffffff', 'center', 900);
  text(c, `${state.found.size}/${currentScene(state).diffs.length}`, 640, 402, 16, '#7bf1a8', 'center', 900);
  if (state.flicker && state.mode === 'play') {
    pill(c, 452, 158, 376, 38, '#f15bb5', '#ffffff');
    text(c, '⚡ FLICKER COMPARATOR — HOLD SPACE', 640, 178, 16.5, '#2a0a1e', 'center', 900);
  }
  drawMagnifier(c, state);
  drawFooter(c, state, now);
  if (state.mode !== 'play') drawEndCard(c, state);
  for (const b of layoutButtons(state)) {
    if (state.mode !== 'play' && b.y >= 646) continue; // overlays own the screen
    drawButton(c, b, state);
  }
}
