# BATS.EXE — Project Context

Last updated: 2026-12-20

## 1. Product summary

BATS.EXE is a mobile-first arcade shooter inspired by the classic DOS title *Invasion of the Mutant Space Bats of Doom*. The intent is to capture the original's recognisable arcade structure and gameplay ideas without copying its source code, artwork, sound, levels or other protected assets.

This is a spacecraft game. The player does not control a bat.

## 2. Product pillars

1. **Immediate arcade action** — fast to understand, responsive controls and short feedback loops.
2. **Readable enemy patterns** — enemies should have distinct silhouettes, movement and attack behaviours.
3. **Skillful movement and shooting** — the player must position, aim through movement and dodge; combat should not become passive auto-aim survival.
4. **Meaningful upgrades** — crystals and weapon changes should visibly alter how the ship fights.
5. **Stage-based progression** — authored waves, escalating challenge, memorable encounters and bonus stages.
6. **Mobile-first quality** — portrait layout, comfortable touch targets, reliable multitouch and performance on phones.

## 3. Reference and interpretation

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

## 4. Player experience

### Core loop

1. Enter a stage and read the incoming formation.
2. Move the ship to find safe lanes and firing positions.
3. Hold fire while dodging enemy movement and attacks.
4. Destroy enemies and collect dropped crystals.
5. Use upgrades to handle denser or more complex waves.
6. Complete the stage, receive a score/result and continue to the next challenge.

### Controls

**Mobile**
- Left-side virtual joystick controls ship movement.
- Separate right-side fire button; holding it fires continuously.
- Controls must support simultaneous movement and firing using independent touch pointers.
- Keep touch zones away from device edges and system gesture areas.

**Desktop**
- Arrow keys or WASD for movement.
- Keyboard fire control.
- Preserve the ability to test the full game without a touchscreen.

## 5. Current technical baseline

- Phaser 3.90
- TypeScript 5.9
- Vite 7
- vite-plugin-pwa
- Node.js 22
- GitHub Pages deployment through GitHub Actions
- Portrait-first responsive canvas
- Existing reusable virtual joystick in `src/controls/VirtualJoystick.ts`

## 6. Current prototype status

The project has reached a playable v0.3 combat prototype:
- Original procedural spacecraft and mutant bat visuals.
- Mobile virtual joystick and dedicated hold-to-fire button, plus desktop keyboard controls.
- Simultaneous movement and firing.
- Coordinated V-shaped and staggered enemy formations with shared weaving movement.
- Player projectiles, enemy hits, score, three lives, damage feedback and game-over/restart.
- PWA setup and automated GitHub Pages deployment.

The prototype does not yet include distinct enemy archetypes, diving attacks, enemy projectiles, pickups, weapon upgrades, authored stages, bonus rounds, bosses or audio. These remain planned work, not implemented features.

The first entity display classes are now separated into `src/game/entities/` (`PlayerShip`, `MutantBat` and `PlayerProjectile`). `GameScene` still coordinates movement, spawning, collision checks, score and input; further system extraction is the next architecture step.

## 7. Engineering principles

- Keep gameplay entities and systems small, cohesive and independently testable where practical.
- Separate input, player, enemy, projectile, pickup, wave and HUD responsibilities.
- Prefer deterministic, data-driven enemy patterns and stage definitions over large scene methods.
- Use Phaser Arcade Physics where it fits the collision model; avoid unnecessary physics complexity.
- Keep gameplay tunable through named constants/configuration rather than scattered magic numbers.
- Build placeholder visuals with reusable procedural/vector shapes first; replace them with original art as the game stabilises.
- Keep mobile input multitouch-safe and clean up listeners/timers when scenes shut down.
- Make incremental, reviewable commits and run typecheck/build after meaningful changes.
- Do not add external assets or dependencies without a clear need.

## 8. Non-goals

- Do not turn the game into a top-down arena-survival or roguelite auto-aim game.
- Do not make automatic targeting the default combat mechanic.
- Do not use the original game's extracted sprites, music, sound effects, level data or source code.
- Do not overbuild menus, meta-progression or monetisation before the core shooting loop is fun.
