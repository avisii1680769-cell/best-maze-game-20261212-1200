# Lantern Labyrinth — The Sunken Atlas

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/avisii1680769-cell/best-maze-game-20261212-1200/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/avisii1680769-cell/best-maze-game-20261212-1200/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

An original offline Canvas 2D exploration game. Descend five seeded, braided atlas-vault mazes: Moss Crypt, Flooded Archive, Ember Vault, Violet Deep and Gilded Heart. Recover brass keys, chart the fog, collect dead-end stars and escape through the golden gate. Guardians patrol, chase in line of sight and retreat from lantern flares. Pulsing grates punish careless routes.

Oil drains slowly, faster while sprinting; flares cost 12 oil. Flasks restore 35 oil. Empty oil leaves a tiny lantern radius: **a guardian catching you with zero oil ends the run**. Keys unlock each gate (one on depths 1–2, two thereafter). Walk into the unlocked gate to finish. Clear depth five to win. Your field atlas, timer, steps, shards and score track the journey.

## Controls

| Input | Action |
|---|---|
| WASD / arrows | Move, with acceleration and corner sliding |
| Shift | Sprint using stamina |
| Space | Lantern flare: reveal and repel |
| E | Read signpost / open nearby unlocked gate |
| C / right-click | Drop a limited chalk marker |
| Left-click explored corridor | Follow shortest known route, shown as dots |
| P / Esc | Pause / resume |
| H | Field guide |
| M | Mute / unmute |
| R | Restart current depth, retaining run totals |
| Enter / overlay click | Begin / next depth / restart finished run |
| V | Toggle reduced motion |
| F | Fullscreen |

HUD buttons also pause, mute, open help and retry. Audio begins on the first input. All visual art, particles and sounds are authored in code. No game libraries, downloads, storage, cookies or network calls.

## Run it

Node 22.18+ or Node 24, standard library only:

```sh
node serve.ts
# Open http://127.0.0.1:8080
npm test
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The builder copies `game/` and four checked-in JPEG screenshots and writes a canonical `dossier.json` using the unchanged vendored kit module. Repeating a build produces identical bytes.

`shots.json` lists deterministic screenshot states, rendered by the same game modules. `window.render_game_to_text`, `window.advanceTime(ms)` and `window.atlas` expose local state/simulation hooks for reproducible testing. `node tests/browser.mjs` runs Chromium integration scenarios and regenerates screenshots; it uses the preinstalled Playwright Core and Chromium paths in this task environment. Browser test tools are not included in the game or output runtime.

Source modules each own one job: maze generation, RNG, BFS paths, movement/collision, fog, items, guardians, effects, audio, input, world rendering, HUD, screenshot staging and loop orchestration.

MIT licensed. No submission or remote repository creation is performed by this project.
