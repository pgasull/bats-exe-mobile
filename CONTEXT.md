# BATS.EXE — Project Context

Last updated: 2026-12-24

## 1. Product summary

BATS.EXE is an original, mobile-first vertical arcade shoot-'em-up inspired by the broad gameplay ideas of *Invasion of the Mutant Space Bats of Doom*. The player controls a spacecraft and fights mutant space bats. The project uses its own code, artwork, audio, tuning and level content; the reference game's source code and assets are not used.

## 2. v1.0 product definition

The agreed target is a **10–15 minute successful run** with **five progressively challenging stages followed by one final boss**. This duration is a playtesting target, not a guarantee.

A complete run should include authored waves, four crystal-based weapon upgrades, independent heart pickups, bonus-round content, a final boss, victory/Game Over results, score and best-score persistence, and a clean restart loop.

Presentation includes:
- A spacecraft-cockpit title screen with only `NEW GAME` interactive.
- An original 2D wormhole/warp launch animation.
- `STAGE X` → `READY?` → `GO!` introductions before stages.

## 3. Product pillars

1. **Immediate arcade action** — responsive movement, continuous firing and clear feedback.
2. **Readable enemy patterns** — distinct silhouettes, movement and attack behaviours.
3. **Active player skill** — positioning and dodging matter; no default auto-aim.
4. **Meaningful upgrades** — each crystal visibly changes the weapon or combat conditions.
5. **Authored progression** — five stages, bonus content and a final boss.
6. **Mobile-first quality** — portrait layout, multitouch controls and reliable performance.

## 4. Core gameplay and controls

### Gameplay
- Portrait-oriented playfield; the player spacecraft starts in the lower area.
- Mutant bats enter in authored formations and can break formation to dive toward the player's position.
- Player projectiles travel upward; standard enemy projectiles travel vertically downward without a pre-shot telegraph or player tracking.
- Enemy destruction awards score. The player starts with three lives and receives temporary invulnerability after damage.
- Stage progress is based on completed authored waves, not elapsed time.

### Controls
**Mobile:** virtual joystick on the left and dedicated hold-to-fire control on the right. Movement and firing support separate simultaneous touch pointers.

**Desktop:** WASD or arrow keys to move; Space to fire.

## 5. Crystal and pickup design

Four timed crystal upgrades are implemented:
- **Green:** faster firing cadence.
- **Red:** three-shot spread.
- **Blue:** slows enemy movement.
- **White:** stronger, faster projectiles.

Each upgrade lasts 9 seconds. Collecting the same colour refreshes its timer. Upgrade timers pause during stage-introduction transitions and resume with the remaining duration preserved.

A separate heart pickup grants one extra life immediately. It is independent of the four weapon upgrades.

Current pickup rules are deterministic and unit-tested through an injected random source. Current tuning includes a 7.5% crystal drop chance per eligible enemy kill, a 2-second minimum interval between crystal drops, and a heart chance/guarantee/cooldown policy. Balance remains subject to playtesting; do not change it during structural refactoring without a separate decision.

All pickups expire after 8 seconds or when they leave the lower playfield margin.

## 6. Current campaign implementation

Five authored stages and wave definitions are present. `CampaignDirector` owns stage/wave progression; `WaveDirector` creates formations. Stage introductions and a persistent progress bar are integrated into `GameScene`.

Current playtest tuning doubles the authored enemy count in every wave compared with the previous campaign baseline. The Brute pursuit speed is 94.5 px/s.\n\nThe current campaign is not yet a complete v1.0 run:
- Bonus rounds and their score rewards are not implemented.
- Stage 5 currently leads to a final-boss placeholder, not a playable boss.
- Victory/results flow and best-score persistence are not implemented.

## 7. Current technical baseline

- Phaser 3.90
- TypeScript 5.9
- Vite 7
- vite-plugin-pwa
- Vitest 3
- Node.js 22 (repository runtime via `.nvmrc`)
- GitHub Actions with `npm ci`, typecheck, unit tests, production build and GitHub Pages deployment
- Static hosting at [https://pgasull.github.io/bats-exe-mobile/](https://pgasull.github.io/bats-exe-mobile/)

No backend is required for the current game. Native iOS/Android packaging is explicitly deferred.

## 8. Architecture and quality baseline

`GameScene` remains the Phaser orchestration point for input, rendering, object lifecycle, collisions, HUD, campaign timing and side effects. Deterministic gameplay rules are being extracted incrementally into pure TypeScript modules:

- `CampaignDirector` — campaign lifecycle and progress.
- `PickupDropPolicy` — crystal/heart drop decisions.
- `RunState` — score and lives.
- `CombatResolver` — collision-radius and target-selection rules.
- `EnemyBehavior` — enemy movement and shot timing.
- `ProjectileBehavior` — projectile movement and playfield bounds.
- `PickupBehavior` — pickup movement, expiry and collection checks.
- `WeaponSystem` — timed weapon upgrades.
- `WaveDirector` — authored wave formation generation.

The Vitest suite currently contains 43 deterministic unit tests across these gameplay systems. Phaser scene integration and real-device behaviour are not covered by those unit tests.

The delivery gate for each technical refactoring slice is:

1. Implementation.
2. Unit testing.
3. Typecheck, tests and production build.
4. Documentation.
5. Only then begin the next slice.

## 9. v1.0 roadmap and current status

1. **M1 — Combat foundations and enemy behaviours:** basic ship movement, firing, formations, diver movement, enemy vertical shots, collision, score, lives and damage feedback are implemented. Additional enemy variety and complete combat QA remain.
2. **M2 — Crystals and weapon progression:** four timed upgrades, independent heart pickup, HUD indicators and deterministic drop rules are implemented. Balance and full-run QA remain.
3. **M3 — Five-stage campaign and bonus rounds:** five authored stages, wave progression, stage intros and progress HUD are implemented. Bonus rounds and score rewards remain.
4. **M4 — Final boss, victory and results:** pending; Stage 5 currently ends at a placeholder.
5. **M5 — Cockpit start screen and launch presentation:** implemented; includes the cockpit screen, interactive `NEW GAME` control and original 2D warp sequence.
6. **M6 — Functional QA and release gate:** pending; validate a complete run, mobile/desktop behaviour, PWA lifecycle and production release.

The project is a playable prototype, not yet a v1.0-complete game.

## 10. Version 2 and non-goals

Only after the v1.0 gameplay and presentation release gate, consider additional visual/audio polish, richer effects, pause/settings, accessibility and performance refinements.

Current non-goals:
- Do not add Capacitor or native iOS/Android projects yet.
- Do not introduce a heavyweight entity-component framework or dependency-injection container.
- Do not add object pooling or physics without profiling evidence.
- Do not add dependencies without a concrete need.
- Do not copy protected assets or source code from the reference game.
- Do not turn the game into an auto-aim arena-survival game.

## 11. Repository documentation

- [README](README.md) — public project overview, setup and status.
- [Gameplay strategy and roadmap](STRATEGY.md) — design pillars, gameplay decisions and milestone acceptance criteria.
- [Technical health audit](TECHNICAL_HEALTH.md) — engineering findings and incremental refactoring plan.
