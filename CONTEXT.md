# BATS.EXE — Project Context

Last updated: 2026-12-21

## 1. Product summary

BATS.EXE is a mobile-first arcade shooter inspired by the classic DOS title *Invasion of the Mutant Space Bats of Doom*. The intent is to capture the broad arcade structure and gameplay ideas without copying its source code, artwork, sound, levels or other protected assets.

This is a spacecraft game. The player does not control a bat.

## 2. v1.0 product definition

The agreed v1.0 target is a **10–15 minute successful run** structured as **five stages followed by one final boss**.

The run should include authored enemy waves, a rising difficulty curve, five crystal/weapon upgrade families and bonus-round moments. It ends in either:
- **Victory:** the player defeats the final boss after Stage 5.
- **Game Over:** the player loses all lives before completing the run.

Both outcomes should show the final score and allow a clean restart. Best-score persistence is included in the v1.0 scope.

The 10–15 minute duration is a target to validate and tune through playtesting. Exact wave counts, stage themes and bonus-round placement remain to be designed.

The v1.0 presentation scope also includes an original spacecraft-cockpit title screen with only `NEW GAME` interactive, a short 2D wormhole/warp launch animation into gameplay, and animated `STAGE X` → `READY?` → `GO!` introductions before each stage.

## 3. Product pillars

1. **Immediate arcade action** — fast to understand, responsive controls and short feedback loops.
2. **Readable enemy patterns** — enemies should have distinct silhouettes, movement and attack behaviours.
3. **Skillful movement and shooting** — the player must position, aim through movement and dodge; combat should not become passive auto-aim survival.
4. **Meaningful upgrades** — crystals and weapon changes should visibly alter how the ship fights.
5. **Stage-based progression** — five authored stages, escalating challenge, bonus rounds and a final boss.
6. **Mobile-first quality** — portrait layout, comfortable touch targets, reliable multitouch and performance on phones.

## 4. Reference and interpretation

The primary creative reference is *Invasion of the Mutant Space Bats of Doom*.

Preserve the broad experience:
- A vertically oriented arcade shooter.
- A player-controlled spacecraft.
- Mutant space bats as the central enemy family.
- Formation movement, swooping/diving attacks and increasingly complex waves.
- Continuous firing and weapon upgrades.
- Coloured crystal pickups with different effects.
- Bonus challenges, score chasing and stage progression.

BATS.EXE should establish its own visual language, enemy designs, sound, balancing and stage content. Treat the reference as design inspiration rather than a specification to reproduce asset-for-asset.

## 5. Player experience

### Core loop

1. Start at an original spacecraft-cockpit title screen.
2. Activate `NEW GAME` and watch the short wormhole/warp launch sequence.
3. See the `STAGE X` → `READY?` → `GO!` introduction.
4. Enter the stage and read the incoming formation.
5. Move the ship to find safe lanes and firing positions.
6. Hold fire while dodging enemy movement and attacks.
7. Destroy enemies and collect dropped crystals.
8. Use upgrades to handle denser or more complex waves.
9. Complete the stage, receive score/rewards and continue through the next stage introduction.
10. Complete all five stages and defeat the final boss to win.

### Controls

**Mobile**
- Left-side virtual joystick controls ship movement on touch-capable devices.
- Hide the virtual joystick and FIRE button on devices without touch input; desktop uses keyboard controls.
- Separate right-side fire button; holding it fires continuously.
- Controls must support simultaneous movement and firing using independent touch pointers.
- Keep touch zones away from device edges and system gesture areas.

**Desktop**
- Arrow keys or WASD for movement.
- Space to fire.
- Preserve the ability to test the full game without a touchscreen.

## 6. v1.0 campaign outline

| Segment | Intended role |
|---|---|
| Stage 1 | Teach the core enemy patterns and establish the combat rhythm. |
| Stage 2 | Increase pressure and introduce additional enemy behaviour combinations. |
| Stage 3 | Test positioning and weapon choices with denser, mixed waves. |
| Stage 4 | Raise the challenge with elite variants and more demanding attack patterns. |
| Stage 5 | Deliver the hardest regular-stage sequence and prepare the player for the finale. |
| Final boss | Multi-phase encounter that tests movement, firing and use of upgrades. |

Bonus rounds are pacing/reward moments within the five-stage campaign, not additional numbered stages. Exact wave counts, themes and bonus placement remain open design work.

## 7. Crystal design target

- **Green:** faster shots / improved firing cadence.
- **Red:** wider spread or additional weapon streams.
- **Blue:** temporarily slows enemy movement or projectiles.
- **White:** stronger or upgraded weapon state.
- **Purple:** contributes to an extra-life meter.

Durations, stacking/refresh rules, drop rates and balancing are not yet final.

## 8. Current technical baseline

- Phaser 3.90
- TypeScript 5.9
- Vite 7
- vite-plugin-pwa
- Node.js 22
- GitHub Pages deployment through GitHub Actions
- Portrait-first responsive canvas
- Reusable virtual joystick in `src/controls/VirtualJoystick.ts`

## 9. Current prototype status

The project has a playable combat prototype with:
- Original procedural spacecraft and mutant bat visuals.
- Retro title/start screen with animated starfield and a New Game transition.
- Touch-capable devices: virtual joystick and dedicated hold-to-fire button. Non-touch desktop: keyboard controls only.
- Simultaneous movement and firing.
- Coordinated V-shaped and staggered enemy formations with shared weaving movement.
- Diver enemy behaviour.
- Player projectiles and standard enemy shots that travel vertically downward without a pre-shot visual cue; enemy hits, score, three lives, damage feedback and game-over/restart.
- Procedural audio synthesis for menu and combat feedback/music.
- PWA setup and automated GitHub Pages deployment.

The prototype is **not yet v1.0 complete**. The current standard enemy attack is a simple vertical projectile with no telegraph or visual action before firing. A future guided-rocket attack is reserved as a boss mechanic; its visual treatment and cadence (initial idea: roughly every 10 seconds) remain to be designed. The broader enemy roster and additional attack patterns still need design, implementation and playtesting. Crystal pickups and initial weapon upgrades are now implemented as an early M2 increment; balancing and QA remain. The authored five-stage campaign, bonus rounds, final boss, victory/results flow and best-score persistence are still pending.

The first entity display classes are separated into `src/game/entities/` (`PlayerShip`, `MutantBat` and `PlayerProjectile`). `GameScene` still coordinates much of movement, spawning, collision checks, score and input; further system extraction should happen incrementally alongside gameplay features.

## 10. v1.0 roadmap and release gate

1. **M1 — Combat foundations and enemy behaviours:** complete enemy roster and attacks, telegraphs, reliable collisions and lifecycle.
2. **M2 — Crystals and weapon progression:** five pickup effects, weapon state, HUD feedback and extra-life meter. Initial implementation is in progress.
3. **M3 — Five-stage campaign and bonus rounds:** authored waves, stage transitions with `STAGE / READY? / GO!` introductions, difficulty curve, bonus content and best score.
4. **M4 — Final boss, victory and results:** multi-phase boss, victory/Game Over results and clean restart.
5. **M5 — Title screen and launch cinematic:** spacecraft-cockpit start screen, one interactive `NEW GAME` control and an original 2D wormhole/warp sequence into gameplay.
6. **M6 — Functional QA and release:** complete 10–15 minute run, real-device controls, presentation/transition checks, PWA/offline checks, build and deployment.

**v1.0 is complete only when** a player can start a run, complete all five stages and bonus content, defeat the final boss, see a victory result and restart; Game Over must also work cleanly. The 10–15 minute target must be validated through playtesting.

## 11. Version 2 scope

Only after the v1.0 gameplay and presentation release gate:
- Further original pixel-art detail and animation.
- Pause/settings and additional menu/results refinements.
- Refined music and sound design.
- More elaborate particles, explosions, transitions and restrained screen shake.
- Fine difficulty/weapon/score balancing.
- Accessibility and extended performance/device polish.

## 12. Engineering principles

- Keep gameplay entities and systems small, cohesive and independently testable where practical.
- Separate input, player, enemy, projectile, pickup, wave, campaign and HUD responsibilities.
- Prefer deterministic, data-driven enemy patterns and stage definitions over large scene methods.
- Use Phaser Arcade Physics where it fits the collision model; avoid unnecessary physics complexity.
- Keep gameplay tunable through named constants/configuration rather than scattered magic numbers.
- Build placeholder visuals with reusable procedural/vector shapes first; replace them with original art as the game stabilises.
- Keep mobile input multitouch-safe and clean up listeners/timers when scenes shut down.
- Make incremental, reviewable commits and run typecheck/build after meaningful changes.
- Do not add external assets or dependencies without a clear need.

## 13. Non-goals

- Do not turn the game into a top-down arena-survival or roguelite auto-aim game.
- Do not make automatic targeting the default combat mechanic.
- Do not use the original game's extracted sprites, music, sound effects, level data or source code.
- Do not overbuild menus, meta-progression or monetisation before the v1.0 campaign is complete.


## Latest UI feedback — 2026-12-21
- Playtest feedback: crystal visibility, weapon effects and HUD readability are good. Shorten pickup lifetime from 10 to 8 seconds.
- Consolidate run HUD into a grey, bordered bottom footer: lives left, level centred, ship power-ups and purple life-charge on the right. Keep touch controls above the footer.


## Mobile HUD and title refinement — 2026-12-21
- Touch-device footer height is 54px; desktop footer remains 72px. Existing three-column footer organisation is unchanged.
- Player ship can move lower, closer to the footer, removing the previous excessive invisible bottom margin.
- In-game BATS.EXE label is small (13px, matching score) and the sector subtitle is removed.
- Cockpit start screen carries the larger vintage sci-fi BATS.EXE title treatment.


## Power-up and drop tuning — 2026-12-21
- Retain four timed crystal upgrades (green, red, blue, white), each lasting 9 seconds and refreshed by collecting the same colour again.
- Show four compact icon-and-outline bars in the footer; each bar drains in real time. Remove colour-name labels.
- Remove purple crystals and the accumulated-life meter.
- Add a separate, rare heart pickup that grants one extra life immediately.
- Reduce crystal drop chance from 18% to 10% per enemy kill and enforce a minimum 2-second interval between crystal drops.
- Heart drop is independent: 1% chance per enemy kill with a 12-second minimum interval. Crystal and heart pickups expire after 8 seconds.
