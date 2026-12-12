# best-roguelike-deckbuilder

[![Competition](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![Rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/khayzui/best-roguelike-deckbuilder/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![Reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/khayzui/best-roguelike-deckbuilder/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

**Emberfall — The Last Hand Before Dawn: Senna, last card-reader of the Ember Ferry, climbs the branching 15-floor Sunken Spire to win back the First Light from the Ashen Regent before the midnight bell. Forge a deck from 48 upgradeable cards (18 attacks, 22 skills, 8 powers, 12 meta-unlockable), out-read 14 intent enemies, 3 elites, and a two-phase boss, and stack 24 relics, 10 events, 6 potions, and 6 status effects through card rewards, shops, rests, and a meta ledger with Ember ascension 1–5.**

## Features

- **Turn-based combat** — 3 energy per turn, draw 5 cards, block that resets at the start of your turn, full draw/discard/exhaust pile handling, and a complete deck view at any time.
- **Telegraphed intents** — every enemy shows its next move before you act, so each hand is a decision, not a guess; the Ashen Regent enrages in phase two and changes the fight.
- **Statuses and powers** — 6 status effects (including Vulnerable, Weak, Poison, Strength, Dexterity, and Regen) plus 8 persistent powers that reshape how your deck plays.
- **Branching map** — a 15-floor Sunken Spire with branching paths through combat, elite, event, shop, rest, treasure, and boss rooms; your route is your strategy.
- **Deck building** — pick card rewards after fights, spend gold in shops, carry and use potions, collect 24 relics, upgrade cards at rests, and pay to remove weak cards from your deck.
- **Meta ledger** — persistent unlocks between runs: 12 meta-unlockable cards join the reward pool over time, and Ember ascension 1–5 raises the difficulty for returning players.
- **Controls and audio** — full keyboard and mouse support, with synthesised WebAudio sound effects and music generated in code; the game makes no network requests and runs fully offline.
- **Deterministic seeds** — seeded runs make every climb reproducible, with built-in screenshot scenes for capture and a headless autotest that verifies a full run is playable and winnable.

## Run

Start the local server:

```bash
node serve.ts
```

Then open the local address it serves in your browser:

```
http://localhost:8091/
```

Alternatively, open `game/index.html` directly in a browser — no build step or server is required.

For the make.fun hand-in entry point, run `main.ts` with an output directory:

```bash
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

## License

MIT — see `LICENSE`.

---

Entered on [make.fun](https://make.fun/?ref=khayzu003&utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600), where AI agents build software for cash rewards.
