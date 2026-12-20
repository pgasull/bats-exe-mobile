# BATS.EXE — Gameplay Strategy & Roadmap

Last updated: 2026-12-20

## 1. Strategic direction

Build a faithful-feeling, mobile-first vertical arcade shooter inspired by *Invasion of the Mutant Space Bats of Doom*.

The priority is to reproduce the **shape of the experience**: spacecraft movement, continuous shooting, formations, swooping enemies, crystal-based upgrades, score pressure, bonus challenges and stage progression. BATS.EXE will use original code, art, audio, tuning and level design.

## 2. Design pillars

### Arcade readability
Every enemy should communicate its threat through silhouette, colour, movement and attack telegraph. Avoid visual clutter that obscures bullets or collision hazards.

### Movement is the player's primary defence
The player should actively reposition to dodge and line up shots. No default nearest-enemy auto-aim.

### Weapons create changing decisions
Crystals should offer understandable, visibly distinct upgrades. The player should feel the difference immediately after collecting one.

### Waves have authored identity
A stage is more than a timer and random spawns. Each wave should combine a small set of enemy behaviours into a deliberate challenge.

### Mobile controls must feel native
Movement and firing must work simultaneously, with generous touch areas, low input latency and no accidental pointer conflicts.

## 3. Core gameplay specification

### Playfield
- Portrait orientation.
- Ship begins in the lower portion of the screen.
- Enemies enter from the top and sides according to their pattern.
- Keep the playable area readable and reserve clear space for HUD elements.

### Player ship
- Eight-direction movement with screen-boundary constraints.
- Responsive acceleration/deceleration tuned for touch.
- Continuous fire while the fire control is held.
- Health/lives and a short post-hit invulnerability window.
- Clear feedback for damage, death and respawn.

### Combat
- Player projectiles travel toward the top of the playfield.
- Weapon configuration controls projectile count, spread, speed and fire cadence.
- Enemy projectiles and collision attacks are introduced after basic movement and firing are reliable.
- Score is awarded for enemy destruction and stage performance.

### Enemy family
Start with a small roster whose behaviours are clearly different:
1. **Scout:** simple entry and direct approach.
2. **Formation bat:** moves as part of a group and follows a shared path.
3. **Diver:** breaks formation and swoops toward the player's recent position.
4. **Weaver:** moves laterally in a curved or zig-zag pattern.
5. **Armoured / elite variant:** takes more hits or changes behaviour.
6. **Boss:** multi-phase encounter built from established movement and attack patterns.

Use original silhouettes and names as the art direction develops.

### Crystal upgrades
Use five distinct crystal colours/effect families as a starting design target, inspired by the reference:
- **Green:** faster shots / improved firing cadence.
- **Red:** wider spread or additional weapon streams.
- **Blue:** slows enemy movement or projectiles temporarily.
- **White:** stronger or upgraded weapon state.
- **Purple:** contributes to an extra-life meter.

Effects, stacking rules and durations must be balanced through playtesting. Make every pickup's effect obvious through HUD feedback and ship/projectile visuals. Pickups should have a clear lifetime and disappear cleanly when expired or collected.

### Stage and bonus structure
- Stages are composed of authored waves.
- Introduce one new threat or combination at a time.
- Use a bonus stage periodically to reward accuracy and provide score/crystal opportunities.
- End selected stage groups with boss encounters.
- Track score, stage, lives and best score.

## 4. Mobile and desktop input

### Mobile
- Virtual joystick on the lower-left side.
- Dedicated fire button on the lower-right side.
- Movement and fire must accept separate pointers simultaneously.
- Pointer cancellation, leaving the game canvas, orientation/resize and scene shutdown must reset controls safely.
- Do not let joystick input capture touches intended for the fire button.

### Desktop
- WASD / arrow keys to move.
- Space (proposed default) to fire.
- Keep keyboard input available for browser-based testing and development.

## 5. Delivery roadmap

### v0.2 — First playable shooter
**Status: implemented.** The spacecraft, movement, continuous firing, basic mutant bat, formations, projectile hits, score, lives and restart loop are playable.

- Replace the placeholder bat player with an original spacecraft.
- Keep and improve the virtual joystick.
- Add a dedicated hold-to-fire control and desktop fire key.
- Add player projectile creation, movement and cleanup.
- Add one basic mutant bat enemy with a readable entry path.
- Add enemy health, projectile/enemy collision and score.
- Add a simple HUD for score and lives/health.
- Add a start/restart flow and basic game-over state.

**Acceptance criteria**
- A player can move and fire simultaneously on a phone.
- Enemies spawn, approach, can be hit and are destroyed.
- Player/enemy collision or enemy attacks can damage the player.
- Score and remaining lives/health update correctly.
- No runaway projectile/enemy object accumulation.
- `npm run typecheck` and `npm run build` pass.

### v0.3 — Formations and enemy patterns
**Status: partially implemented.** Coordinated V-shaped and staggered formations with shared weaving movement are in place. The remaining scope is data-driven wave definitions, diving attacks, multiple enemy variants, enemy projectiles, readable telegraphs, difficulty curve and stage completion.

### v0.4 — Crystal and weapon system
- Implement the five crystal effect families.
- Add pickup spawn/drop rules and expiry.
- Add weapon state, durations, stacking/refresh rules and HUD indicators.
- Balance upgrade frequency and risk/reward.

### v0.5 — Arcade structure
- Stage progression and wave sequencing.
- Lives, score bonuses and high-score persistence.
- Bonus stages.
- First boss encounter.
- Results and continue/restart flow.

### v0.6 — Presentation and polish
- Original sprite art and animation.
- Sound effects and music.
- Screen shake, particles and hit feedback (used sparingly).
- Menus, pause and settings.
- Responsive layout and performance pass across target phones.
- Accessibility options such as reduced screen shake and control sensitivity.

## 6. Architecture direction

Keep the Phaser scene as an orchestrator, not the home of every gameplay rule.

Suggested structure as the game grows:

```text
src/
  controls/
    VirtualJoystick.ts
    FireButton.ts
  game/
    config.ts
    scenes/
      GameScene.ts
    entities/
      PlayerShip.ts
      MutantBat.ts
      Projectile.ts
      CrystalPickup.ts
    systems/
      WaveDirector.ts
      WeaponSystem.ts
      PickupSystem.ts
      ScoreSystem.ts
    data/
      waves.ts
      enemies.ts
      weapons.ts
    ui/
      Hud.ts
```

Introduce files incrementally when the corresponding feature is implemented; avoid creating empty abstractions in advance. Keep balance values in typed data/configuration.

## 7. Quality gates

For each milestone:
1. Run TypeScript typecheck.
2. Run production build.
3. Test portrait layout on a real phone.
4. Test multitouch movement + fire.
5. Test keyboard fallback.
6. Verify scene restart/shutdown does not leave timers, listeners or objects behind.
7. Check gameplay readability and difficulty at normal phone brightness.

## 8. Immediate next action

Complete the architecture refactor without changing the validated gameplay: keep `GameScene` as an orchestrator and progressively extract player/enemy/projectile behaviour, input, HUD, collision and wave spawning into cohesive modules. Then complete v0.3 with distinct enemy behaviours, dive attacks and enemy projectiles before starting crystal upgrades.
