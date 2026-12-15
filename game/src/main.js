// main.js — boot Double Vision: fit the 1280x720 stage into the window,
// run the frame loop, and honour ?shot= / ?selftest=1 for verification.

import { createState, tick } from './state.js';
import { drawFrame, VIEW_W, VIEW_H } from './render.js';
import { attachInput } from './input.js';
import { applyShot, runSelfTest, SHOT_NOW } from './shots.js';
import { playLose } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = VIEW_W;
canvas.height = VIEW_H;

function fitStage() {
  const scale = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
  const w = Math.floor(VIEW_W * scale);
  const h = Math.floor(VIEW_H * scale);
  canvas.style.width = `${w}px`;
  canvas.style.height = `${h}px`;
  canvas.style.left = `${Math.floor((window.innerWidth - w) / 2)}px`;
  canvas.style.top = `${Math.floor((window.innerHeight - h) / 2)}px`;
}
window.addEventListener('resize', fitStage);
fitStage();

function toView(ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - rect.left) / rect.width) * VIEW_W,
    y: ((ev.clientY - rect.top) / rect.height) * VIEW_H,
  };
}

const state = createState();
const params = new URLSearchParams(window.location.search);
const isShot = applyShot(state, params.get('shot'));
attachInput(canvas, state, toView);
window.__doubleVision = state;

if (params.get('selftest') === '1') {
  const lines = runSelfTest(state);
  const passed = lines.filter((l) => l.startsWith('PASS')).length;
  document.title = `SELFTEST ${passed}/${lines.length} ${passed === lines.length ? 'ALL PASS' : 'FAILURES'}`;
  document.body.dataset.selftest = lines.join(' | ');
  const el = document.getElementById('status');
  if (el) el.textContent = lines.join('. ');
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (!isShot) {
    if (tick(state, dt) === 'lose') playLose();
    drawFrame(ctx, state, now);
  } else {
    drawFrame(ctx, state, SHOT_NOW);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
