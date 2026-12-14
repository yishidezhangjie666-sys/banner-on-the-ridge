# Banner on the Ridge

[![Make the best turn-based tactics game](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261213-1600)
[![Rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/yishidezhangjie666-sys/banner-on-the-ridge/rank.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261213-1600)
[![Reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/yishidezhangjie666-sys/banner-on-the-ridge/reward.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261213-1600)

Keep four companions alive through a ridge ambush, a contested river crossing and Captain Varr’s fort. Rout the opposing force before each turn limit. Survivors recover 40% of maximum health between battles. A fallen companion stays behind for the rest of the campaign.

## Play locally

Run `node serve.ts` with Node 24 and open `http://127.0.0.1:8080/` in Chrome. Any static server rooted at `game/` also works. The game needs no installation, external assets or internet connection. Add `?seed=42` to try different combat rolls and enemy decisions.

Select a teal ally, then click or tap a blue square to move. Amber marks attack range. A gold ring on a blue square means both ranges overlap. Pick an enemy to see hit chance, damage and possible retaliation. Click the same enemy again or press Enter to commit. You can attack without moving. Undo reverses the most recent move until another move or action.

| Key | Action |
| --- | --- |
| Tab | Cycle ready allies |
| Esc | Cancel targeting or deselect |
| Enter | Confirm attack or continue |
| E | End your turn |
| T | Show enemy reach in red |
| P | Pause or resume |
| M | Toggle sound |

Orrin protects neighbors. Use Bulwark before the enemy closes, then send Tala to strike from two squares away. Ivy gains an extra square of reach on a ridge, but pines interrupt arrows. Sol’s Rally heals nearby allies and boosts their attacks for the round. Skills recharge after three rounds. Select an enemy outside your reach to inspect its position.

## Local checks and packaging

Run `node tests/smoke.mjs`. The four deterministic views in `shots.json` are designed for 1280×800. Put the captured JPEGs in `screenshots/` before running `MAKEFUN_OUTPUT_DIR=out node main.ts` with a fresh output directory. The kit library requires real renders to build the dossier.
