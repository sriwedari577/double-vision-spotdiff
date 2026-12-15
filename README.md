# Double Vision — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sriwedari577/double-vision-spotdiff/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sriwedari577/double-vision-spotdiff/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Two near-identical pictures side by side. Click a difference in **either**
picture and **both** pictures ring it. Find them all before the clock runs
out — a wrong click costs 5 seconds.

## The game

- **6 hand-drawn scenes, 51 differences** — Harbour Market (7), Alpine
  Village (8), Night Observatory (8), Coral Reef (9), Autumn Fair (9) and
  Desert Oasis (10). Every scene is original procedural canvas art; there
  are no image, font or sound files.
- Differences are missing, added, recoloured and vanished objects: a gull
  that slips away, lighthouse stripes turning violet, a turtle that swims
  off, a ferris cabin that never arrives.
- **Big counter up top** — "4 REMAINING · 3 FOUND" — plus progress dots, a
  centre "LEFT" column and a time-pressure bar.
- **Combo streaks** pay bonus points; misses break the streak and cost
  25 points and 5 seconds.
- **3 hints per level** pulse the quadrant hiding a difference (−50 pts),
  each hint pointing at a different hiding place. Long thin differences
  (a bubble column, a comet streak) accept a click anywhere along them.
- **2× magnifier lens** follows the mouse; **bold-ring mode** swaps the
  green rings for high-contrast yellow/black dashes.
- Level map with locks and 1–3 stars per scene, pause, win/lose cards,
  total score across the run, and synthesized WebAudio sounds for find,
  miss, hint and victory.

## Controls

| Input | Action |
| --- | --- |
| Mouse click | Ring a difference (either picture counts) |
| Arrow keys + Enter | Move the keyboard cursor (mirrored on both pictures) and click |
| H | Hint — pulse the hiding quadrant |
| Z | Toggle the 2× zoom lens |
| P / Esc | Pause / resume |
| L | Level map |
| C | Bold high-contrast rings |
| M | Sound on/off |
| N | Next level (on the win card) |

## Run it

Static files, no build step, no network:

```sh
node serve.ts        # then open http://localhost:8080
```

Deterministic screenshot poses: `?shot=cover|play|hint|win&seed=1`.
Scripted play-through check: `?selftest=1` (result in the page title).

## Layout

- `game/index.html` — the page; loads `game/src/main.js` as a module.
- `game/src/paint.js` — shared drawing primitives (skies, houses, boats…).
- `game/src/scenes-a.js` / `scenes-b.js` — the six scenes and their
  difference lists; the right panel is the same painter with flags flipped.
- `game/src/differences.js` — scene registry, hit-testing, hint quadrants.
- `game/src/state.js` — levels, timer, score, combo, hints, stars.
- `game/src/render.js` — header counter, panels, rings, lens, cards.
- `game/src/input.js` — mouse + keyboard.
- `game/src/audio.js` — WebAudio synth, no audio files.
- `game/src/shots.js` — screenshot poses and the self-test.
- `main.ts` — hand-in: copies `game/` + `screenshots/` to `/output` and
  writes `dossier.json` via the vendored make.fun library.

MIT licensed (see `LICENSE`).
