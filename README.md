# Granite & Frost — Curling

A complete, original curling game that plays **offline in a desktop browser**
from static files. No network requests, no external assets, no dependencies —
the whole game (art, physics, AI, synthesised sound) is one HTML file.

![Sheet](screenshots/01-aim.png)

## Run it

- **Play:** open `game/index.html` in Chrome (or any current desktop browser).
  It also works from `file://` — fully offline.
- **Build:** `node main.ts` (Node 22.18+) copies `game/` to `out/` and lists
  what was built.
- **Screenshot scenes:** `game/index.html?scene=aim`, `?scene=action`,
  `?scene=house`, `?scene=final` stage four frozen match moments (aiming with
  the predicted curl path, sweeping with a brush trail, a tense final end, and
  the match result) for capturing the entry screenshots.

## How to play

You are **Red**; the rival skip throws **Gold** (or switch to 2-player mode).
Each end both sides deliver 8 stones, alternating. The team with the stone
closest to the button scores one point per stone closer than the opponent's
best. The team that did not score gets the **hammer** (last stone) next end;
a blank end keeps the hammer where it is.

- **Aim** — move the mouse; a dotted line previews the curling path and where
  the stone will come to rest.
- **Power** — hold the mouse button (or `Space`) to charge the power bar,
  release to deliver.
- **Handle / spin** — `Q` / `E` (or the buttons) set in-turn / out-turn.
  A spinning stone curls sideways, more as it slows down — just like granite.
- **Sweep** — while your stone slides, hold the mouse (or `S`) and wiggle.
  Sweeping warms the ice: the stone runs farther and curls less. A brush
  trail marks the swept ice.
- **Rules that bite** — a stone that stops short of the hog line without
  touching another stone is removed; stones past the back line are out.
  Takeouts, guards, draws and freezes all work through real collisions.

Match length (2/4/6/8 ends) and rival strength (Rookie / Club / Champion)
are selectable. The rival reads the house: it draws to the button, throws
guards when ahead, and attempts takeouts when you are lying shot, with
aim/power error scaled by difficulty.

## What's inside

- `game/index.html` — the entire game: top-down sheet with house, hog/back/
  tee lines, pebble-textured ice, shaded granite stones with rotating
  handles, brush + brush trail, ice-chip particles, score bug showing score,
  end and hammer, and WebAudio-synthesised slide/clack/chime sounds.
- Physics core (`CurlingCore` in the same file): constant-friction ice,
  speed-dependent curl, sweep-modified friction and curl, elastic
  equal-mass collisions with restitution. It is DOM-free and unit-tested
  under Node (draw weight, curl, sweeping, collisions, scoring, and a full
  simulated match).
- `main.ts` — Node 22 build entry that writes `out/`.
- `screenshots/` — entry screenshots rendered from the game's own scenes.
- `LICENSE` — MIT.

## Controls summary

| Input | Action |
|---|---|
| Mouse move | Aim |
| Hold / release mouse or `Space` | Charge power / deliver |
| `Q` / `E` | In-turn / out-turn handle |
| Hold mouse or `S` + wiggle (stone sliding) | Sweep |
| Click ice (end over) | Next end |

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/ptau7/granite-and-frost/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/ptau7/granite-and-frost/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
