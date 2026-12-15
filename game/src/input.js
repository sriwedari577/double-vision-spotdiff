// input.js — mouse and keyboard: click either picture to ring a difference,
// arrow-key cursor with Enter to click, and the H / Z / P / L / C / M keys.

import { PANEL_W, PANEL_H } from './paint.js';
import { PANEL_LEFT_X, PANEL_RIGHT_X, PANEL_Y, layoutButtons } from './render.js';
import { SCENES } from './differences.js';
import { startLevel, clickPanel, useHint } from './state.js';
import { playFind, playMiss, playHint, playClick, playWin, playLose, setMuted, isMuted, unlockAudio } from './audio.js';

/** Which panel a view point is over (0 left, 1 right, -1 neither) + local xy. */
export function panelAt(x, y) {
  const ly = y - PANEL_Y;
  if (ly < 0 || ly > PANEL_H) return { panel: -1, x: 0, y: 0 };
  if (x >= PANEL_LEFT_X && x <= PANEL_LEFT_X + PANEL_W) {
    return { panel: 0, x: x - PANEL_LEFT_X, y: ly };
  }
  if (x >= PANEL_RIGHT_X && x <= PANEL_RIGHT_X + PANEL_W) {
    return { panel: 1, x: x - PANEL_RIGHT_X, y: ly };
  }
  return { panel: -1, x: 0, y: 0 };
}

function announce(text) {
  const el = document.getElementById('status');
  if (el) el.textContent = text;
}

export function doAction(state, id, now) {
  if (id === 'hint') {
    if (useHint(state, now)) { playHint(); announce(state.message); }
  } else if (id === 'flicker') {
    // Clicking the button toggles the comparator hands-free (holding Space
    // or holding the button is the momentary version; see attachInput).
    if (state.mode === 'play') {
      state.flickerLatch = !state.flickerLatch;
      state.flicker = state.flickerLatch;
      playClick();
    }
  } else if (id === 'zoom') {
    state.zoom = !state.zoom;
    playClick();
  } else if (id === 'pause') {
    if (state.mode === 'play') { state.mode = 'pause'; playClick(); }
  } else if (id === 'resume') {
    if (state.mode === 'pause') { state.mode = 'play'; playClick(); }
  } else if (id === 'levels') {
    state.mode = 'title';
    playClick();
  } else if (id === 'contrast') {
    state.highContrast = !state.highContrast;
    playClick();
  } else if (id === 'sound') {
    setMuted(!isMuted());
    if (!isMuted()) playClick();
  } else if (id === 'play') {
    startLevel(state, 0);
    playClick();
  } else if (id === 'replay') {
    startLevel(state, state.levelIdx);
    playClick();
  } else if (id === 'next') {
    const next = state.mode === 'victory' ? 0 : Math.min(SCENES.length - 1, state.levelIdx + 1);
    startLevel(state, next);
    playClick();
  } else if (id.startsWith('level:')) {
    const idx = Number(id.slice(6));
    if (idx < state.unlocked) {
      startLevel(state, idx);
      playClick();
    }
  }
}

/** A click in view coordinates: buttons first, then the pictures. */
export function handleClick(state, x, y, now) {
  for (const b of layoutButtons(state)) {
    if (state.mode !== 'play' && b.y >= 646) continue;
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
      doAction(state, b.id, now);
      return b.id;
    }
  }
  const hit = panelAt(x, y);
  if (hit.panel >= 0 && state.mode === 'play') {
    state.cursor.x = hit.x;
    state.cursor.y = hit.y;
    const result = clickPanel(state, hit.x, hit.y, now);
    if (result === 'find') { playFind(state.combo); announce(state.message); }
    if (result === 'miss') { playMiss(); announce(state.message); }
    if (result === 'win') { playWin(); announce('Level complete!'); }
    if (result === 'again') announce(state.message);
    if (state.mode === 'lose') playLose();
    return result;
  }
  return 'ignored';
}

export function handleKey(state, key, now) {
  const step = 26;
  const move = (dx, dy) => {
    state.cursor.visible = true;
    state.cursor.x = Math.max(8, Math.min(PANEL_W - 8, state.cursor.x + dx));
    state.cursor.y = Math.max(8, Math.min(PANEL_H - 8, state.cursor.y + dy));
  };
  switch (key) {
    case 'ArrowLeft': move(-step, 0); return 'move';
    case 'ArrowRight': move(step, 0); return 'move';
    case 'ArrowUp': move(0, -step); return 'move';
    case 'ArrowDown': move(0, step); return 'move';
    case ' ':
      return handleKeyDown(state, key, now);
    case 'Enter':
      if (state.mode === 'play') {
        state.cursor.visible = true;
        const px = PANEL_LEFT_X + state.cursor.x;
        return handleClick(state, px, PANEL_Y + state.cursor.y, now);
      }
      if (state.mode === 'title') { doAction(state, 'play', now); return 'play'; }
      if (state.mode === 'win' || state.mode === 'victory') { doAction(state, 'next', now); return 'next'; }
      if (state.mode === 'lose') { doAction(state, 'replay', now); return 'replay'; }
      if (state.mode === 'pause') { doAction(state, 'resume', now); return 'resume'; }
      return 'ignored';
    case 'h': case 'H': doAction(state, 'hint', now); return 'hint';
    case 'z': case 'Z': doAction(state, 'zoom', now); return 'zoom';
    case 'p': case 'P':
      if (state.mode === 'play') doAction(state, 'pause', now);
      else if (state.mode === 'pause') doAction(state, 'resume', now);
      return 'pause';
    case 'Escape':
      if (state.mode === 'pause') doAction(state, 'resume', now);
      else if (state.mode === 'play') doAction(state, 'pause', now);
      return 'pause';
    case 'l': case 'L': doAction(state, 'levels', now); return 'levels';
    case 'c': case 'C': doAction(state, 'contrast', now); return 'contrast';
    case 'm': case 'M': doAction(state, 'sound', now); return 'sound';
    case 'n': case 'N':
      if (state.mode === 'win' || state.mode === 'victory') { doAction(state, 'next', now); return 'next'; }
      return 'ignored';
    default: return 'ignored';
  }
}

/** Key press: holding Space in play runs the flicker comparator. Outside
 *  play, Space keeps its old job of advancing cards / starting level 1. */
export function handleKeyDown(state, key, now) {
  if (key !== ' ') return handleKey(state, key, now);
  if (state.mode === 'play') {
    if (!state.flicker) { state.flicker = true; playClick(); }
    return 'flicker-on';
  }
  if (state.mode === 'title') { doAction(state, 'play', now); return 'play'; }
  if (state.mode === 'win' || state.mode === 'victory') { doAction(state, 'next', now); return 'next'; }
  if (state.mode === 'lose') { doAction(state, 'replay', now); return 'replay'; }
  if (state.mode === 'pause') { doAction(state, 'resume', now); return 'resume'; }
  return 'ignored';
}

/** Key release: letting go of Space restores the two still pictures. */
export function handleKeyUp(state, key) {
  if (key === ' ' && state.flicker && !state.flickerLatch) {
    state.flicker = false;
    return 'flicker-off';
  }
  return 'ignored';
}

/** FLICKER button pressed: comparator on while held, whatever the latch. */
export function flickerButtonPress(state) {
  if (state.mode !== 'play') return false;
  state.flicker = true;
  return true;
}

/**
 * FLICKER button released after `heldMs`: a quick click (< 300 ms) toggles
 * the hands-free latch; a longer hold was momentary and restores the latch.
 */
export function flickerButtonRelease(state, heldMs) {
  if (heldMs < 300) state.flickerLatch = !state.flickerLatch;
  state.flicker = state.flickerLatch;
  return state.flicker ? 'flicker-latched' : 'flicker-off';
}

/** Wire canvas mouse + window keyboard to the state. */
export function attachInput(canvas, state, toView) {
  let flickerButtonHeldAt = 0;
  canvas.addEventListener('pointermove', (ev) => {
    const p = toView(ev);
    const hit = panelAt(p.x, p.y);
    state.mouse.x = p.x;
    state.mouse.y = p.y;
    state.mouse.panel = hit.panel;
  });
  canvas.addEventListener('pointerdown', (ev) => {
    unlockAudio();
    const p = toView(ev);
    // Holding the FLICKER button is momentary, like holding Space.
    const btn = layoutButtons(state).find((b) => b.id === 'flicker'
      && p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h);
    if (btn && flickerButtonPress(state)) {
      flickerButtonHeldAt = performance.now();
      playClick();
      return;
    }
    handleClick(state, p.x, p.y, performance.now());
  });
  const releaseFlickerButton = () => {
    if (flickerButtonHeldAt) {
      flickerButtonRelease(state, performance.now() - flickerButtonHeldAt);
      flickerButtonHeldAt = 0;
    }
  };
  canvas.addEventListener('pointerup', releaseFlickerButton);
  canvas.addEventListener('pointerleave', releaseFlickerButton);
  canvas.addEventListener('pointercancel', releaseFlickerButton);
  window.addEventListener('keydown', (ev) => {
    unlockAudio();
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(ev.key)) {
      ev.preventDefault();
    }
    if (ev.key === ' ' && ev.repeat) return; // hold, don't retrigger
    handleKeyDown(state, ev.key, performance.now());
  });
  window.addEventListener('keyup', (ev) => {
    handleKeyUp(state, ev.key);
  });
  window.addEventListener('blur', () => {
    state.flicker = state.flickerLatch;
    flickerButtonHeldAt = 0;
  });
}
