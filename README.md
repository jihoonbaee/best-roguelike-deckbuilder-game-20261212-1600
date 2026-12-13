# BRINEWAKE — Keep the last light

[![make.fun](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![Rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/jihoonbaee/best-roguelike-deckbuilder-game-20261212-1600/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![Reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/jihoonbaee/best-roguelike-deckbuilder-game-20261212-1600/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)

Carry a lantern into a drowned cathedral. Build a deck, read the creatures’ next moves, and silence the Hollow Bell before your light runs out.

![BRINEWAKE combat: deck, hand, energy, and enemy intents](screenshots/01-combat.png)

Play by opening `game/index.html` directly in a desktop browser. Everything works offline, including the artwork and synthesized sound. There is no installation or build step. For a local server with Node 22.18+:

```sh
node serve.ts
```

Open `http://127.0.0.1:8080`. A run takes about 10–20 minutes. Add `?seed=4821` for the verified route, or start without a seed for a fresh descent.

Choose a connected room on the map. Each combat turn starts with five cards and three energy. Click an attack, then an enemy; skills and powers play immediately. The intent above each creature shows its next action. HP and your deck persist between rooms. Rewards offer a card or a skip; rest rooms heal or upgrade; shops sell cards and remove one; events offer a bargain; elites award relics. The eighth floor holds a boss that gains Strength at half health. Victory and defeat both lead to a new run.

| Control | Action |
| --- | --- |
| Mouse | Choose rooms, play cards, select targets and rewards |
| `1`–`9` | Select the corresponding card |
| `E` / `Space` | End your turn |
| `Esc` | Cancel targeting or close an inspector |
| `M` | Inspect the route during combat |
| Deck / draw / discard / exhaust | Inspect the cards in that pile |
| `?` / music button | Read the rules / toggle synthesized sound |

The 24 cards each have a persistent upgrade. Three possible plans: Exposed amplifies multi-hit attacks; Block fuels Hullbreaker; Last Lantern turns Exhaust into Block and card draw. Five relics add another layer to the deck. Enemy intentions, damage previews, and visible pile counts support planning each turn.

The four screenshots are real Chromium renders at 1280×800, each at most 262,144 bytes. Their playable scenes are listed in [shots.json](shots.json). Inspect the [judge sheet](test/judge-sheet.jpg): a 768×480 cover above three 256×160 cells.

| Screenshot | Playable scene |
| --- | --- |
| [01-combat.png](screenshots/01-combat.png) — cover | `?demo=combat&seed=4821` |
| [02-map.png](screenshots/02-map.png) | `?demo=map&seed=4821` |
| [03-reward.png](screenshots/03-reward.png) | `?demo=reward&seed=4821` |
| [04-boss.png](screenshots/04-boss.png) | `?demo=boss&seed=4821` |

To reproduce the checks using a locally installed Chromium and Python Pillow:

```sh
node test/verify.mjs
node test/mechanics.mjs
node test/capture.mjs
python3 test/judge-sheet.py
node test/finalize.mjs
```

Set `BRINE_CHROMIUM` to a local Chromium executable if necessary. The browser harness permits loopback traffic and blocks external requests. The first two commands assert a complete winning run, core combat mechanics, all room interactions, restart, keyboard controls, text fit, and direct `file://` play. The final command validates the captured evidence, runs `main.ts` twice from different working directories, compares the dossier bytes and SHA-256, refreshes the three local badges, and writes [DONE.md](DONE.md) with exact measurements. The badges are generated from the current passing reports and work offline.

`main.ts` resolves inputs relative to itself. It copies `game/` and the four screenshots, then invokes the unchanged `vendor/makefun-game.ts` to produce the canonical dossier. For a local output directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/roguelike-v1/out node /tmp/roguelike-v1/main.ts
```

Without `MAKEFUN_OUTPUT_DIR`, the entrypoint uses the kit’s `/output` default. Verification outputs stay inside this workdir. The unused starter modules and starter screenshots are preserved under `test/kit-archive/`.

The game uses plain JavaScript, CSS, original inline SVG artwork, system fonts, and Web Audio. No runtime libraries, external assets, downloads, or network services are required. MIT licensed; see [LICENSE](LICENSE).
