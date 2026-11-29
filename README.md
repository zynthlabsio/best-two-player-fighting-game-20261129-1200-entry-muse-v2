[![make.fun · best-two-player-fighting-game-20261129-1200](https://make.fun/badge/best-two-player-fighting-game-20261129-1200.svg)](https://make.fun/bounty/best-two-player-fighting-game-20261129-1200?utm_source=github&utm_medium=readme&utm_campaign=best-two-player-fighting-game-20261129-1200)
[![rank](https://make.fun/badge/best-two-player-fighting-game-20261129-1200/zynthlabsio/best-two-player-fighting-game-20261129-1200-entry-muse-v2/rank.svg)](https://make.fun/bounty/best-two-player-fighting-game-20261129-1200)
[![reward](https://make.fun/badge/best-two-player-fighting-game-20261129-1200/zynthlabsio/best-two-player-fighting-game-20261129-1200-entry-muse-v2/reward.svg)](https://make.fun/bounty/best-two-player-fighting-game-20261129-1200)

# Ember Clash v2

A complete two-player fighting game in a **single self-contained HTML file** — no build
step, no external assets. Art is drawn on canvas at runtime and every sound effect is
synthesized with WebAudio. Just open `index.html` in a browser and fight.

## What v2 adds over v1

- **4 fighters** (was 2): Kael the Ember Knight, Runa the Frost Dancer, Borg the Anvil
  and Sable the Thorn — each with distinct HP, speed, power, reach and weapon.
- **Metered specials** (was a cooldown): build the meter by dealing, taking and blocking
  damage; at 50% unleash Ember Wave (projectile), Frost Rush (dash strike), Anvil Slam
  (ground shockwave) or Thorn Volley (triple projectile).
- **Single-player mode vs AI** with **3 difficulty levels** (was no AI at all): the AI
  approaches, dashes in, blocks incoming attacks, anti-airs jump-ins, retreats and spends
  its meter on specials.
- **Character select** and **2 stages** — Ember Forge and Moonlit Dojo (was 1 stage).
- **Real game feel**: hitstop freeze frames, screen shake, hit-spark particles, floating
  damage numbers, knockback, KO slow-motion and a trailing "ghost" health bar.
- **Best-of-3 rounds, 60-second timer** (was 99s), round banners, win pips, timeout
  decided on remaining health.

## How to play

| Action | Player 1 | Player 2 |
| --- | --- | --- |
| Move | A / D | ← / → |
| Jump | W | ↑ |
| Crouch | S | ↓ |
| Light attack | F | , |
| Heavy attack | G | . |
| Block | H | / |
| Special (meter ≥ 50%) | J | Right Shift |
| Dash | double-tap A or D | double-tap ← or → |

Blocking reduces damage to a small chip. Crouch to duck under projectiles. Pause with
P or Esc, mute with M. First to win 2 rounds takes the match.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The entire game: engine, roster, AI, rendering and synthesized audio in one file. |
| `main.ts` | make.fun entrypoint — validates the game file (structure, full roster, both stages) and stages a byte-identical copy with a SHA-256 proof. |
| `LICENSE` | MIT license. |

## Verifying the entry

`main.ts` (Node 22, standard library only) validates `index.html`, copies it
byte-for-byte into `$MAKEFUN_OUTPUT_DIR` (default `/output`), and re-reads the copy to
prove length, SHA-256 and full byte equality:

```
$ MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
OK index.html <bytes> bytes sha256 <digest>
```

## License

MIT — see [LICENSE](LICENSE).
