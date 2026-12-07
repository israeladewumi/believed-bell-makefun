# THE BELL THAT BELIEVES YOU

[![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/israeladewumi/believed-bell-makefun/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/israeladewumi/believed-bell-makefun/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![licence: MIT](https://img.shields.io/badge/licence-MIT-green.svg)](LICENSE)

**Everyone believes the last thing you told them.**

A point-and-click adventure set in Ternwick, a sky-harbour town above the clouds. Wren, a bell-founder's apprentice, has one night to tune five town bells before dawn. The catch is the town rule, printed on screen at all times: every neighbour believes the last thing you told them, even about themselves. Puzzles are solved by choosing what to say: a truth needs a clue or an object behind it and raises your score multiplier, while a lie is always available, faster, and follows you to the Dawn Gate.

## What is in the game

- 7 rooms: Bell Loft, Market Row, Net-Mender's Yard, Tea Barge, Clock Vault, Rooftop Garden, Dawn Gate
- 48 hotspots to look at, take from, talk to and use
- 12 inventory objects, 3 combinations (wax tablet + ribbon, kettle + seeds, scarf + bee jar) and a chain of use-on puzzles
- 18 beliefs to set across 6 neighbours (three convictions each), every truth standing on a clue or object and every lie always available, each stamped TRUTH or LIE in the Sayings Journal (press J)
- 12 readable clues hidden across the rooms; truths stand on them
- 12 Bellwright medals to earn (first truth, sharp eyes, honest town, full peal and more), shown on the journal's medal wall with hints for the ones still missing
- 5 bells to tune, then one ringing at the Dawn Gate
- 3 endings: The Dawn Chorus, The Quiet Bell, The Lie That Rang, each named on the ending screen with what the other ringings would have believed
- A visible score with its arithmetic on screen: base points, truth multiplier, total, the most recent deed, and a Bellwright rank; every belief set is announced with its points math, and the HUD always names the next bell dawn needs

## How to play

Open `game/index.html` in a desktop browser, or run `node serve.ts` and visit http://localhost:8080.

- Click a glowing hotspot: Wren walks there and acts (look, take, talk, use, travel).
- Click an object in the satchel, then a hotspot, to use it there. Click an object twice, then a second object, to combine them. Right-click anything to look at it.
- Dialogue choices marked TRUTH or LIE write a belief into the journal and announce it on screen with its score math. Truths usually need a clue first; lies never do. Press J any time to see every belief, the medal wall, and the full score arithmetic.
- Keyboard: arrow keys walk, E interacts with the nearest hotspot, 1-5 picks a dialogue line, J opens the journal, Esc closes panels, R restarts after an ending.

## Entry layout

`main.ts` hands the game in: it copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`. Run it locally with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`. The game itself is static files with no network requests: painted canvas scenes, code-drawn characters, and no libraries.

## Licence

MIT. See [LICENSE](LICENSE).
