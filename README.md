# The Lamplighter's Cottage

A complete, original point-and-click adventure game for the [make.fun bounty "Make the best point and click game"](https://make.fun/bounty/best-point-and-click-game-20261206-2000).

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/dingni3439/point-and-click-20261206/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/dingni3439/point-and-click-20261206/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

## The game

Mara, the lighthouse keeper, needs the lamp lit before dark. One cozy cottage scene at dusk, painted in a flat cut-paper storybook style. Click the cupboard to take the Matches, click the oil can on the shelf to take the Oil Can, then click the lamp to light it — warm glow, flame, and the lighthouse beam sweeps in the round window.

- **Hotspots:** cupboard, oil can, lamp, and Mara herself (she remembers what you have done and her lines change).
- **Inventory:** the Satchel strip at the bottom holds the two objects. Click one to select it and read its blurb.
- **Controls:** mouse click, or keyboard `1` cupboard, `2` oil can, `3` lamp, `4` Mara; Tab moves focus, Enter/Space activates. Hovering a hotspot shows a gold outline and its label.

## Play it

Open `game/index.html` in a desktop browser (Chrome). No network, no build step — static files only.

## Files

- `game/` — the playable game (index.html, styles.css, src/).
- `screenshots/` — 4 screenshots of the game running.
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to `/output` and writes `dossier.json` via `vendor/makefun-game.ts`.
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.
