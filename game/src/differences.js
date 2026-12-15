// differences.js — the scene registry and the rules for telling the two
// panels apart: right-panel flags, click hit-testing and difference labels.

import { harbourScene, alpineScene, observatoryScene } from './scenes-a.js';
import { reefScene, fairScene, oasisScene } from './scenes-b.js';
import {
  cityScene, farmScene, rocketScene, jungleScene, bakeryScene, blossomScene,
} from './scenes-c.js';

export const SCENES = [
  harbourScene, alpineScene, observatoryScene, reefScene, fairScene, oasisScene,
  cityScene, farmScene, rocketScene, jungleScene, bakeryScene, blossomScene,
];

export const TOTAL_DIFFERENCES = SCENES.reduce((n, s) => n + s.diffs.length, 0);

/** Flags for the right-hand panel: base with every difference applied. */
export function rightFlags(scene) {
  const flags = { ...scene.base };
  for (const diff of scene.diffs) Object.assign(flags, diff.change);
  return flags;
}

/**
 * Normalised hit score for a panel-local click: <= 1 lands on the
 * difference. Most differences are circles (r + 6 slack); long thin ones
 * (a bubble column, a comet streak, a firefly swarm) declare hitRx/hitRy
 * so clicking anywhere along the changed object counts, not just its
 * centre — while the drawn ring stays a tidy circle of radius r.
 */
export function hitScore(diff, x, y) {
  const rx = diff.hitRx || diff.r + 6;
  const ry = diff.hitRy || diff.r + 6;
  const dx = (x - diff.x) / rx;
  const dy = (y - diff.y) / ry;
  return dx * dx + dy * dy;
}

/** The unfound difference a panel-local click lands on, or null. */
export function diffAt(scene, found, x, y) {
  let best = null;
  let bestScore = Infinity;
  for (const diff of scene.diffs) {
    if (found.has(diff.id)) continue;
    const score = hitScore(diff, x, y);
    if (score <= 1 && score < bestScore) {
      best = diff;
      bestScore = score;
    }
  }
  return best;
}

/** True when the click lands on an already-found difference (no penalty). */
export function isFoundSpot(scene, found, x, y) {
  return scene.diffs.some((diff) => found.has(diff.id) && hitScore(diff, x, y) <= 1);
}

/** Which quadrant of the panel a difference hides in, for hints. */
export function quadrantOf(diff) {
  return {
    col: diff.x < 280 ? 0 : 1,
    row: diff.y < 215 ? 0 : 1,
    name: `${diff.y < 215 ? 'top' : 'bottom'}-${diff.x < 280 ? 'left' : 'right'}`,
  };
}
