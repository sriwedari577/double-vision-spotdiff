// shots.js — deterministic screenshot states (?shot=cover|play|hint|win) and
// a scripted self-test (?selftest=1) that plays the game through its real
// input handlers and reports each check into the page title.

import { SCENES, TOTAL_DIFFERENCES } from './differences.js';
import { startLevel } from './state.js';
import { handleClick, handleKey, handleKeyDown, handleKeyUp, flickerButtonPress, flickerButtonRelease } from './input.js';
import { PANEL_LEFT_X, PANEL_RIGHT_X, PANEL_Y, WIN_CARD, layoutButtons } from './render.js';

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
  } else if (shot === 'flicker') {
    // Flicker comparator held on the jungle scene: the other picture is
    // blinked over each panel (SHOT_NOW lands on the overlay phase), the
    // pink banner + tabs say so, 3 ringed and 7 still hiding.
    startLevel(state, 9);
    setFound(state, ['parrot', 'monkey', 'canoe']);
    state.flicker = true;
    state.timeLeft = 96;
    state.score = 375;
    state.combo = 3;
    state.bestCombo = 3;
    state.message = 'Hold SPACE: panels blink into one — changes pop! Release to restore.';
    state.messageUntil = SHOT_NOW + 60000;
  } else if (shot === 'win') {
    // Final scene complete: Cherry Blossom Park, all 10 ringed behind the
    // compact victory card (which now sits below the panel tabs).
    startLevel(state, 11);
    setFound(state, SCENES[11].diffs.map((d) => d.id));
    state.mode = 'victory';
    state.timeLeft = 48;
    state.score = 1925;
    state.totalScore = 16925;
    state.bestCombo = 10;
    state.mistakes = 1;
    state.hintsLeft = 2;
    state.stars[11] = 3;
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
  const locked = handleClick(state, 56 + 1 * 296 + 140, 168 + 1 * 140 + 64, now);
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
  // Revision scale: 12 scenes, 111 differences, title copy matches.
  check('12 scenes and 111 differences',
    SCENES.length === 12 && TOTAL_DIFFERENCES === 111
    && SCENES.every((sc) => sc.diffs.length >= 7));
  // Hold-Space flicker: press overlays, release restores, Space never clicks.
  startLevel(state, 0);
  state.cursor = { x: SCENES[0].diffs[0].x, y: SCENES[0].diffs[0].y, visible: true };
  result = handleKeyDown(state, ' ', now);
  check('hold Space turns flicker on without clicking',
    result === 'flicker-on' && state.flicker === true && state.found.size === 0);
  result = handleKeyUp(state, ' ');
  check('release Space restores still panels',
    result === 'flicker-off' && state.flicker === false);
  handleKeyDown(state, ' ', now);
  result = handleKey(state, 'Enter', now);
  check('Enter still finds while flicker held', result === 'find' && state.found.size === 1);
  handleKeyUp(state, ' ');
  // FLICKER button: quick click latches hands-free, next click unlatches,
  // a long hold is momentary and restores the latch state.
  flickerButtonPress(state);
  let btnResult = flickerButtonRelease(state, 120);
  const latched = btnResult === 'flicker-latched' && state.flicker === true;
  handleKeyDown(state, ' ', now);
  handleKeyUp(state, ' ');
  check('quick FLICKER click latches on, Space release keeps it',
    latched && state.flicker === true);
  flickerButtonPress(state);
  btnResult = flickerButtonRelease(state, 120);
  flickerButtonPress(state);
  const heldOn = state.flicker === true;
  btnResult = flickerButtonRelease(state, 900);
  check('second click unlatches, long hold is momentary',
    heldOn && btnResult === 'flicker-off' && state.flicker === false);
  // Every one of the 12 scenes is solvable by clicking each difference.
  let allSolved = true;
  let centreMisses = 0;
  for (let idx = 0; idx < SCENES.length; idx++) {
    startLevel(state, idx);
    let attempts = 0;
    while (state.found.size < SCENES[idx].diffs.length && attempts < 60) {
      attempts += 1;
      for (const diff of SCENES[idx].diffs) {
        if (state.found.has(diff.id)) continue;
        const r = handleClick(state, PANEL_LEFT_X + diff.x, PANEL_Y + diff.y, now);
        if (r === 'miss') centreMisses += 1;
      }
    }
    if (state.mode !== 'win' && state.mode !== 'victory') allSolved = false;
  }
  check('all 12 scenes solvable, no centre misses', allSolved && centreMisses === 0);
  check('final scene ends in victory', state.mode === 'victory' && state.levelIdx === 11);
  // Level map holds all 12 cards; a locked late scene refuses.
  state.unlocked = 2;
  state.mode = 'title';
  const cards = layoutButtons(state).filter((b) => b.card);
  const lockedLate = handleClick(state, 56 + 3 * 296 + 140, 168 + 2 * 140 + 64, now);
  check('level map shows 12 cards, locked scene 12 refuses',
    cards.length === 12 && state.mode === 'title' && lockedLate === 'level:11');
  // Win card geometry: below the panel tabs, never covering them.
  check('win card sits below panel tabs', WIN_CARD.y >= PANEL_Y + 44);
  // Flicker screenshot pose really holds the comparator on.
  applyShot(state, 'flicker');
  check('flicker shot pose holds comparator on',
    state.flicker === true && state.levelIdx === 9 && state.found.size === 3);
  startLevel(state, 0); // leave a clean, playable state behind
  return lines;
}
