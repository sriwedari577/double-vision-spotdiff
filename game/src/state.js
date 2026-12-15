// state.js — game state and rules: levels, timer, score, combo streaks,
// mistake penalties, limited hints, stars and win / lose transitions.

import { SCENES, diffAt, isFoundSpot, quadrantOf } from './differences.js';

export const WRONG_TIME_PENALTY = 5;
export const WRONG_SCORE_PENALTY = 25;
export const HINT_SCORE_COST = 50;
export const HINTS_PER_LEVEL = 3;

export function createState() {
  return {
    mode: 'title', // title | play | pause | win | lose | victory
    levelIdx: 0,
    found: new Set(),
    score: 0,
    totalScore: 0,
    combo: 0,
    bestCombo: 0,
    mistakes: 0,
    hintsLeft: HINTS_PER_LEVEL,
    hint: null, // { diffId, quadrant, until }
    timeLeft: SCENES[0].time,
    elapsed: 0,
    zoom: false,
    flicker: false, // hold Space: blink comparator overlays the panels
    flickerLatch: false, // quick-clicked FLICKER button: hands-free on
    highContrast: false,
    cursor: { x: 280, y: 215, visible: false },
    mouse: { x: -999, y: -999, panel: -1 },
    shakeUntil: 0,
    flashes: [], // { diffId, at } ring-pop animations
    message: '',
    messageUntil: 0,
    stars: SCENES.map(() => 0),
    unlocked: 1,
    lastFindLabel: '',
    frozen: false, // shot modes freeze the clock
  };
}

export function currentScene(state) {
  return SCENES[state.levelIdx];
}

export function remainingCount(state) {
  return currentScene(state).diffs.length - state.found.size;
}

export function startLevel(state, idx) {
  state.levelIdx = idx;
  state.mode = 'play';
  state.found = new Set();
  state.score = 0;
  state.combo = 0;
  state.bestCombo = 0;
  state.mistakes = 0;
  state.hintsLeft = HINTS_PER_LEVEL;
  state.hint = null;
  state.flicker = false;
  state.flickerLatch = false;
  state.timeLeft = currentScene(state).time;
  state.elapsed = 0;
  state.flashes = [];
  state.message = `${currentScene(state).name} — find ${currentScene(state).diffs.length} differences!`;
  state.messageUntil = performance.now() + 2600;
}

export function starsFor(state) {
  const scene = currentScene(state);
  const timeFrac = state.timeLeft / scene.time;
  if (state.mistakes === 0 && state.hintsLeft === HINTS_PER_LEVEL) return 3;
  if (timeFrac > 0.25 && state.mistakes <= 3) return 3;
  if (timeFrac > 0.08 && state.mistakes <= 6) return 2;
  return 1;
}

/**
 * A click at panel-local (x, y) on either picture.
 * Returns 'find' | 'miss' | 'again' | 'win' | 'ignored'.
 */
export function clickPanel(state, x, y, now) {
  if (state.mode !== 'play') return 'ignored';
  const scene = currentScene(state);
  const diff = diffAt(scene, state.found, x, y);
  if (diff) {
    state.found.add(diff.id);
    state.combo += 1;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    const gained = 100 + (state.combo - 1) * 25;
    state.score += gained;
    state.flashes.push({ diffId: diff.id, at: now });
    state.lastFindLabel = diff.label;
    if (state.hint && state.hint.diffId === diff.id) state.hint = null;
    if (state.found.size >= scene.diffs.length) {
      const timeBonus = Math.round(state.timeLeft) * 5;
      state.score += timeBonus;
      state.totalScore += state.score;
      state.stars[state.levelIdx] = Math.max(state.stars[state.levelIdx], starsFor(state));
      state.unlocked = Math.max(state.unlocked, Math.min(SCENES.length, state.levelIdx + 2));
      state.mode = state.levelIdx >= SCENES.length - 1 ? 'victory' : 'win';
      return 'win';
    }
    state.message = `Found: ${diff.label}  +${gained}`;
    state.messageUntil = now + 2200;
    return 'find';
  }
  if (isFoundSpot(scene, state.found, x, y)) {
    state.message = 'Already ringed — keep hunting!';
    state.messageUntil = now + 1400;
    return 'again';
  }
  state.mistakes += 1;
  state.combo = 0;
  state.score = Math.max(0, state.score - WRONG_SCORE_PENALTY);
  state.timeLeft = Math.max(0, state.timeLeft - WRONG_TIME_PENALTY);
  state.shakeUntil = now + 320;
  state.message = `Not a difference!  −${WRONG_TIME_PENALTY}s`;
  state.messageUntil = now + 1600;
  if (state.timeLeft <= 0) state.mode = 'lose';
  return 'miss';
}

/** Spend a hint: pulse the quadrant hiding one unfound difference. */
export function useHint(state, now) {
  if (state.mode !== 'play' || state.hintsLeft <= 0) return false;
  const scene = currentScene(state);
  const unfound = scene.diffs.filter((d) => !state.found.has(d.id));
  if (!unfound.length) return false;
  // Each hint points at a different hiding place, so a second hint is
  // never a repeat of a quadrant the player already searched.
  const diff = unfound[(HINTS_PER_LEVEL - state.hintsLeft) % unfound.length];
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - HINT_SCORE_COST);
  state.combo = 0;
  state.hint = { diffId: diff.id, quadrant: quadrantOf(diff), until: now + 4200 };
  state.message = `Hint: look ${state.hint.quadrant.name}  (−${HINT_SCORE_COST} pts)`;
  state.messageUntil = now + 2600;
  return true;
}

/** Advance the clock; returns 'lose' on the frame time runs out. */
export function tick(state, dtSeconds) {
  if (state.mode !== 'play' || state.frozen) return null;
  state.elapsed += dtSeconds;
  state.timeLeft -= dtSeconds;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    state.mode = 'lose';
    return 'lose';
  }
  return null;
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
