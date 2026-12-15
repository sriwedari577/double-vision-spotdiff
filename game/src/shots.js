// shots.js — deterministic screenshot states (?shot=cover|play|hint|win) and
// a scripted self-test (?selftest=1) that plays the game through its real
// input handlers and reports each check into the page title.

import { SCENES } from './differences.js';
import { startLevel } from './state.js';
import { handleClick, handleKey } from './input.js';
import { PANEL_LEFT_X, PANEL_RIGHT_X, PANEL_Y } from './render.js';

export const SHOT_NOW = 100000;

function setFound(state, ids) {
  state.found = new Set(ids);
  state.flashes = ids.map((id) => ({ diffId: id, at: SHOT_NOW - 10000 }));
}

/** Put the state into an exact, frozen screenshot pose. Returns true if shot. */
export function applyShot(state, shot) {
  if (!shot) return false;
  state.frozen = true;
  state.unlocked = SCENES.length;
  if (shot === 'cover') {
    startLevel(state, 0);
    setFound(state, ['stripe', 'awning', 'sail']);
    state.timeLeft = 134;
    state.score = 375;
    state.combo = 3;
    state.bestCombo = 3;
    state.message = 'Found: a red sail turns teal  +150';
    state.messageUntil = SHOT_NOW + 60000;
  } else if (shot === 'play') {
    startLevel(state, 2);
    setFound(state, ['planetRing', 'dome', 'owl', 'pathLamp']);
    state.timeLeft = 98;
    state.score = 475;
    state.combo = 2;
    state.bestCombo = 4;
    state.mistakes = 1;
    state.message = 'Found: the owl flies off  +125';
    state.messageUntil = SHOT_NOW + 60000;
  } else if (shot === 'hint') {
    startLevel(state, 3);
    setFound(state, ['bigFish', 'starfish']);
    state.timeLeft = 121;
    state.score = 175;
    state.combo = 0;
    state.hintsLeft = 2;
    state.hint = {
      diffId: 'turtle',
      quadrant: { col: 1, row: 1, name: 'bottom-right' },
      until: SHOT_NOW + 60000,
    };
    state.zoom = true;
    state.mouse = { x: PANEL_LEFT_X + 364, y: PANEL_Y + 230, panel: 0 };
    state.cursor = { x: 470, y: 300, visible: true };
    state.message = 'Hint: look bottom-right  (−50 pts) · zoom lens on';
    state.messageUntil = SHOT_NOW + 60000;
  } else if (shot === 'win') {
    // Level 5 complete: the ferris-wheel scene shows the difficulty ramp
    // (9 differences) behind the compact win card.
    startLevel(state, 4);
    setFound(state, SCENES[4].diffs.map((d) => d.id));
    state.mode = 'win';
    state.timeLeft = 52;
    state.score = 1925;
    state.totalScore = 1925;
    state.bestCombo = 9;
    state.mistakes = 1;
    state.hintsLeft = 2;
    state.stars[4] = 3;
    state.message = '';
    state.messageUntil = 0;
  } else if (shot.startsWith('scene')) {
    const idx = Math.max(0, Math.min(SCENES.length - 1, Number(shot.slice(5)) || 0));
    startLevel(state, idx);
    setFound(state, SCENES[idx].diffs.slice(0, 2).map((d) => d.id));
    state.timeLeft = 100;
    state.score = 225;
    state.combo = 2;
    state.message = '';
    state.messageUntil = 0;
  } else {
    return false;
  }
  return true;
}

/** Play a scripted game through the real handlers; returns check lines. */
export function runSelfTest(state) {
  const lines = [];
  const check = (name, ok) => lines.push(`${ok ? 'PASS' : 'FAIL'} ${name}`);
  const now = performance.now();
  startLevel(state, 0);
  const scene = SCENES[0];
  const first = scene.diffs[0];
  // Click a known difference on the RIGHT picture.
  let result = handleClick(state, PANEL_RIGHT_X + first.x, PANEL_Y + first.y, now);
  check('click right picture finds difference', result === 'find' && state.found.size === 1);
  // Clicking the same ring again is free.
  const scoreBefore = state.score;
  result = handleClick(state, PANEL_LEFT_X + first.x, PANEL_Y + first.y, now);
  check('re-click found ring, no penalty', result === 'again' && state.score === scoreBefore);
  // A wrong click costs time and score.
  const timeBefore = state.timeLeft;
  result = handleClick(state, PANEL_LEFT_X + 280, PANEL_Y + 415, now);
  check('wrong click penalised', result === 'miss' && state.timeLeft < timeBefore && state.mistakes === 1);
  // Hint spends one hint and names a quadrant.
  result = handleKey(state, 'h', now);
  check('hint pulses a quadrant', result === 'hint' && state.hintsLeft === 2 && !!state.hint);
  // Zoom and contrast toggles.
  handleKey(state, 'z', now);
  check('zoom toggles on', state.zoom === true);
  handleKey(state, 'c', now);
  check('bold rings toggle on', state.highContrast === true);
  handleKey(state, 'c', now);
  // Keyboard cursor moves and Enter clicks.
  state.cursor = { x: scene.diffs[1].x, y: scene.diffs[1].y, visible: true };
  handleKey(state, 'ArrowRight', now);
  handleKey(state, 'ArrowLeft', now);
  result = handleKey(state, 'Enter', now);
  check('keyboard cursor Enter finds difference', result === 'find' && state.found.size === 2);
  // Pause and resume.
  handleKey(state, 'p', now);
  check('pause opens', state.mode === 'pause');
  handleKey(state, 'p', now);
  check('pause resumes', state.mode === 'play');
  // Find the rest: level completes with stars.
  for (const diff of scene.diffs.slice(2)) {
    result = handleClick(state, PANEL_LEFT_X + diff.x, PANEL_Y + diff.y, now);
  }
  check('finding all wins the level', result === 'win' && state.mode === 'win');
  check('stars awarded', state.stars[0] >= 1 && state.stars[0] <= 3);
  check('next level unlocked', state.unlocked >= 2);
  // Next level starts fresh.
  handleKey(state, 'n', now);
  check('next level starts', state.mode === 'play' && state.levelIdx === 1 && state.found.size === 0);
  // Level map shows, locked levels refuse.
  handleKey(state, 'l', now);
  check('level map opens', state.mode === 'title');
  const locked = handleClick(state, 196 + 2 * 308 + 140, 252 + 168 + 76, now);
  check('locked level refuses click', state.mode === 'title' && locked === 'level:5');
  // Long thin differences accept a click anywhere along the object:
  // near the top of the reef bubble column, far from its centre.
  startLevel(state, 3);
  result = handleClick(state, PANEL_LEFT_X + 196, PANEL_Y + 96, now);
  check('bubble column top click finds difference',
    result === 'find' && state.found.has('bubbles'));
  // Consecutive hints point at different hiding places.
  startLevel(state, 0);
  handleKey(state, 'h', now);
  const firstHint = state.hint && state.hint.diffId;
  handleKey(state, 'h', now);
  check('second hint points elsewhere',
    !!firstHint && !!state.hint && state.hint.diffId !== firstHint && state.hintsLeft === 1);
  return lines;
}
