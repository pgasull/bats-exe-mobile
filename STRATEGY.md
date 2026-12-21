# BATS.EXE — Gameplay Strategy & Roadmap

Last updated: 2026-12-21

## 1. Strategic direction

Build a complete, mobile-first vertical arcade shoot-'em-up inspired by *Invasion of the Mutant Space Bats of Doom*.

The priority is to deliver a coherent arcade run: spacecraft movement, continuous shooting, formations, swooping enemies, crystal-based upgrades, score pressure, bonus challenges, authored stage progression and a final boss. BATS.EXE uses original code, art, audio, tuning and level design.

### v1.0 product decision

The target v1.0 experience is:

- **Run length:** approximately 10–15 minutes for a complete successful run.
- **Structure:** five progressively challenging stages followed by one final boss encounter.
- **Stage content:** authored waves that introduce and combine enemy behaviours; bonus-round content is integrated into the overall run.
- **Run outcome:** a clear victory ending after the final boss, or a Game Over when the player loses all lives.
- **Replay loop:** show the run result and score, then allow the player to start a new run.

The 10–15 minute target is a design goal to validate through playtesting, not a promise that every first attempt will take exactly that long.

The v1.0 experience also includes a distinctive presentation layer: a spacecraft-cockpit title screen with one interactive New Game control, an original wormhole launch sequence into gameplay, and short `STAGE X` → `READY?` → `GO!` transitions before each stage.

## 2. Design pillars

### Arcade readability
Every enemy should communicate its threat through silhouette, colour, movement and readable attack patterns. Avoid unnecessary pre-shot animation or visual clutter that distracts during play.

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
- Lives and a short post-hit invulnerability window.
- Clear feedback for damage, death and respawn.

### Combat
- Player projectiles travel toward the top of the playfield.
- Weapon configuration controls projectile count, spread, speed and fire cadence.
- Standard enemy projectiles travel vertically downward with no pre-shot visual cue or player tracking. Special guided rockets are reserved for selected bosses as a distinct future attack, initially considered at roughly 10-second intervals; their visual effect and tuning remain to be designed.
- Keep a visible level-progress bar on screen throughout each stage. Progress is based on completed authored waves/objectives, not elapsed time.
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
Use five distinct crystal colours/effect families as a starting design target:
- **Green:** faster shots / improved firing cadence.
- **Red:** wider spread or additional weapon streams.
- **Blue:** slows enemy movement or projectiles temporarily.
- **White:** stronger or upgraded weapon state.
- **Purple:** contributes to an extra-life meter.

Effects, stacking rules and durations must be balanced through playtesting. Make every pickup's effect obvious through HUD feedback and ship/projectile visuals. Pickups should have a clear lifetime and disappear cleanly when expired or collected.

### v1.0 run structure

The complete run contains five stages and a final boss. The exact wave counts, stage themes and bonus-round placement are implementation and playtesting decisions; preserve the overall 10–15 minute target.

| Segment | Design intent |
|---|---|
| Stage 1 | Teach the core enemy patterns and establish the combat rhythm. |
| Stage 2 | Increase pressure and introduce additional enemy behaviour combinations. |
| Stage 3 | Test positioning and weapon choices with denser, mixed waves. |
| Stage 4 | Raise the challenge with elite variants and more demanding attack patterns. |
| Stage 5 | Deliver the hardest regular-stage sequence and prepare the player for the finale. |
| Final boss | Multi-phase encounter that tests movement, firing and use of upgrades; successful defeat completes the run. |

Bonus rounds should punctuate the run as a change of pace and reward accuracy, score and/or crystal opportunities without breaking the five-stage structure.

Track at minimum the current stage, score and remaining lives. A completed run should present its outcome and final score. Persisting a best score is part of the v1.0 scope.

## 4. Mobile and desktop input

### Mobile
- Virtual joystick on the lower-left side.
- Dedicated fire button on the lower-right side.
- Movement and fire must accept separate pointers simultaneously.
- Pointer cancellation, leaving the game canvas, orientation/resize and scene shutdown must reset controls safely.
- Do not let joystick input capture touches intended for the fire button.

### Desktop
- WASD / arrow keys to move.
- Space to fire.
- Keep keyboard input available for browser-based testing and development.

## 5. v1.0 delivery roadmap

The v1.0 roadmap is organised around a complete playable run. Existing prototype features are the foundation; the following milestones close the remaining gameplay gaps.

### M1 — Combat foundations and enemy behaviours
**Status: in progress.** The basic movement/shooting loop, formations, diver behaviour, score, lives, damage feedback, start screen, restart flow and procedural audio exist. Complete the enemy combat model and verify it is robust.

- Finish the core enemy roster needed by the five-stage campaign.
- Keep standard enemy projectiles simple and vertical, with no telegraph animation or action before firing. Design a distinct guided-rocket boss attack separately for a later boss milestone.
- Establish enemy health, damage and destruction rules consistently.
- Ensure player/enemy/projectile lifecycle and cleanup are reliable.

**Acceptance criteria**
- Each required enemy behaviour is distinguishable and readable.
- Player can move and fire simultaneously on a phone.
- Standard enemy shots travel vertically and can be dodged through positioning; no pre-shot visual action distracts the player.
- Collisions, damage, invulnerability, lives and score behave consistently.
- Repeated restarts do not leave stale timers, listeners or gameplay objects.
- `npm run typecheck` and `npm run build` pass.

### M2 — Crystals and weapon progression
**Status: in progress.** The first implementation increment adds falling crystal drops, collection/expiry, timed weapon effects and the purple extra-life meter. Balance and full QA remain open.

- Implement all five crystal effect families.
- Add pickup spawn/drop rules, collection, expiry and cleanup.
- Add weapon state, durations, stacking/refresh rules and HUD indicators.
- Define how the purple crystal advances the extra-life meter.
- Balance upgrade frequency and risk/reward.

**Acceptance criteria**
- Every crystal has a distinct, understandable gameplay effect.
- Collection and expiry work reliably and cannot leave stale objects.
- Weapon changes are visible and materially affect combat.
- The player can understand active upgrades and extra-life progress from the HUD.

### M3 — Five-stage campaign and bonus rounds
**Status: not started.**

- Implement data-driven, authored wave definitions.
- Build five stages with a deliberate difficulty curve and distinct wave combinations.
- Add stage transitions, clear/completion conditions and progression HUD.
- Show a short, animated `STAGE X` → `READY?` → `GO!` introduction before each stage; pause combat spawning and timers until `GO!` completes.
- Integrate bonus rounds as pacing and reward moments within the run.
- Add score bonuses and best-score persistence.

**Acceptance criteria**
- A run progresses through exactly five stages in order.
- Waves spawn and finish deterministically; a stage cannot advance while required encounters remain active.
- Bonus rounds start and finish cleanly and return to the campaign.
- Score, stage, lives and best score remain correct through transitions and restart.
- A successful run reaches the final boss without manual intervention or soft-locks.

### M4 — Final boss, victory and results
**Status: not started.**

- Design and implement one original multi-phase final boss.
- Add boss health/phase feedback and readable attack patterns.
- Implement boss defeat, victory state and end-of-run results.
- Keep Game Over and restart paths consistent with the victory path.

**Acceptance criteria**
- The final boss is reached after Stage 5.
- Each boss phase has a readable and testable behaviour.
- Defeating the boss ends the run in a clear victory state.
- Victory and Game Over both show the final score and offer a clean new run.
- No scene transition or restart leaves duplicate gameplay state behind.

### M5 — Title screen, launch cinematic and presentation
**Status: not started.**

- Redesign the start screen as an original spacecraft control panel / cockpit interface.
- Keep `NEW GAME` as the only interactive cockpit control; other screens, gauges and indicators are decorative atmosphere.
- Animate the New Game press with tactile feedback, system activation and an original 2D wormhole/warp launch sequence before entering the regular vertical gameplay scene.
- Build the sequence with Phaser tweens, layered graphics, particles, camera movement, CSS where useful and/or licensed or original background imagery. It does not need to be realistic 3D or actual gameplay footage.
- Keep the cinematic short, mobile-friendly, skippable only if a deliberate design decision is made, and ensure it plays only after user interaction so browser audio policies are respected.

**Acceptance criteria**
- The title screen reads clearly as a spacecraft control panel on mobile portrait and desktop.
- `NEW GAME` is the only interactive cockpit element and works with touch and keyboard.
- Pressing it triggers a coherent launch/wormhole animation and transitions reliably into the game.
- The sequence does not block or break audio, input, scene cleanup or repeated new runs.
- All external imagery/audio is original, licensed or otherwise cleared for use.

### M6 — v1.0 functional QA and release gate
**Status: not started.**

- Validate a complete 10–15 minute successful run and tune pacing.
- Test mobile portrait layout, real-device multitouch and desktop keyboard controls.
- Verify resize/orientation handling, pause/resume behaviour where applicable, scene cleanup and performance.
- Validate PWA installation/offline behaviour and production GitHub Pages deployment.
- Fix functional defects and confirm the release build.

**Acceptance criteria**
- A complete successful run can be played from New Game through all five stages, bonus content and final boss victory.
- A failed run reaches Game Over and can be restarted cleanly.
- No progression blockers, soft-locks, input deadlocks or unbounded object accumulation.
- Typecheck, production build and deployment pass.
- The 10–15 minute target is supported by playtesting.

## 6. Version 2 — polish (after v1.0)

Once the v1.0 gameplay and presentation acceptance criteria are met, v2 can focus on:
- Original pixel-art sprites, richer animation and enemy/boss identity.
- Pause/settings presentation and further menu/results refinements.
- Music, sound design and responsive audio feedback.
- Particles, explosions, screen transitions and restrained screen shake.
- Difficulty, weapon and score balancing based on playtesting.
- Accessibility options such as reduced screen shake, audio controls and control sensitivity.
- Performance and device-compatibility refinements beyond the v1.0 release gate.

## 7. Architecture direction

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
      StartScene.ts
      GameScene.ts
    entities/
      PlayerShip.ts
      MutantBat.ts
      Projectile.ts
      CrystalPickup.ts
      Boss.ts
    systems/
      WaveDirector.ts
      WeaponSystem.ts
      PickupSystem.ts
      ScoreSystem.ts
      CampaignDirector.ts
    data/
      waves.ts
      stages.ts
      enemies.ts
      weapons.ts
    ui/
      Hud.ts
      Results.ts
```

Introduce files incrementally when the corresponding feature is implemented; avoid creating empty abstractions in advance. Keep balance values in typed data/configuration.

## 8. Quality gates

For each milestone:
1. Run TypeScript typecheck.
2. Run production build.
3. Test portrait layout on a real phone.
4. Test multitouch movement + fire.
5. Test keyboard fallback.
6. Verify scene restart/shutdown does not leave timers, listeners or objects behind.
7. Check gameplay readability and difficulty at normal phone brightness.
8. Test the complete campaign path whenever stage or boss progression changes.

## 9. Immediate next action

Continue M2 by playtesting crystal drop frequency and upgrade durations, then refine HUD feedback and verify all five effects on desktop and touch devices. M1 combat foundations still require its remaining enemy roster and full acceptance validation. Follow with the authored five-stage campaign and `STAGE / READY? / GO!` introductions (M3), final boss and endings (M4), the cockpit start screen and wormhole launch sequence (M5), and full-run functional QA (M6). Keep additional v2 polish out of scope until the v1.0 release gate passes.


## UI feedback decisions — 2026-12-21
- Crystal pickups now expire after 8 seconds rather than 10, based on playtest feedback.
- Move run status into a fixed bottom HUD footer with a grey indie-style panel and borders: lives on the left, current level centred, and active ship power-ups plus purple life-charge progress on the right. Keep the top area focused on game identity and score.


## Mobile UI refinement — 2026-12-21
- Reduce mobile footer height while preserving the single-bar three-column HUD; desktop retains the larger footer.
- Expand ship movement range downwards to remove the unnecessary invisible bottom margin.
- Reserve prominent BATS.EXE branding for the cockpit start screen; use a small in-game label and remove the sector subtitle.


## Power-up and drop tuning — 2026-12-21
- Retain four timed crystal upgrades (green, red, blue, white), each lasting 9 seconds and refreshed by collecting the same colour again.
- Show four compact icon-and-outline bars in the footer; each bar drains in real time. Remove colour-name labels.
- Remove purple crystals and the accumulated-life meter.
- Add a separate, rare heart pickup that grants one extra life immediately.
- Reduce crystal drop chance from 18% to 10% per enemy kill and enforce a minimum 2-second interval between crystal drops.
- Heart drop is independent: 1% chance per enemy kill with a 12-second minimum interval. Crystal and heart pickups expire after 8 seconds.
