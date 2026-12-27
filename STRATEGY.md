# BATS.EXE — Gameplay Strategy & Roadmap

Last updated: 2026-12-26

## 1. Strategic direction

Build a complete, mobile-first vertical arcade shoot-'em-up with original code, visuals, audio, tuning and stage content. The broad inspiration is *Invasion of the Mutant Space Bats of Doom*; do not reuse its source code or protected assets.

### v1.0 product decision

- **Run length:** target 10–15 minutes for a successful run; validate through playtesting.
- **Structure:** five progressively challenging stages followed by one final boss.
- **Content:** authored waves, four weapon-upgrade crystals, independent heart pickups and bonus rounds.
- **Outcomes:** victory after defeating the boss, or Game Over when lives run out.
- **Replay:** show the final score and allow a clean restart; persist a best score.
- **Presentation:** spacecraft-cockpit title screen, one interactive `NEW GAME` control, original 2D warp launch and short stage introductions.

## 2. Design pillars

### Arcade readability
Enemy silhouettes, movement and attacks must be readable during play. Standard enemy shots remain simple vertical projectiles with no pre-shot telegraph.

### Movement is the player's primary defence
The player actively repositions to dodge and line up shots. No default nearest-enemy auto-aim.

### Weapons create changing decisions
Each crystal has a distinct, immediately understandable effect. Active upgrades are visible in the HUD.

### Waves have authored identity
A stage is a sequence of deliberate formations and enemy behaviours, not just a timer or random spawns.

### Mobile controls must feel native
Movement and firing work simultaneously with separate pointers, generous touch areas and safe pointer cancellation/scene cleanup.

## 3. Core gameplay specification

### Playfield and player
- Portrait orientation; spacecraft begins in the lower portion of the screen.
- Eight-direction movement with screen-boundary constraints.
- Continuous fire while the fire control is held.
- Three starting lives and a short post-hit invulnerability window.
- Clear feedback for damage, death and restart.

### Combat
- Player projectiles travel upward.
- Standard enemy projectiles travel vertically downward; no pre-shot cue or player tracking.
- Weapon configuration changes firing cadence, projectile spread, size and speed.
- Score is awarded for enemy destruction. Stage progress is based on completed authored waves/objectives, not elapsed time.
- Guided rockets remain a possible distinct boss attack concept; they are not implemented or committed to a specific cadence.

### Current enemy behaviours
- Mutant bats spawn in V-shaped or staggered formations.
- Formation movement uses a shared weaving curve.
- Diver slots break formation and track toward the player's horizontal position.
- Standard enemies fire straight down after an initial delay, then at regular intervals.

The roster now includes standard formation/diver bats and the Mutant Bat Brute. The Brute slowly pursues the ship, requires 12 hits, is pushed upward briefly by each hit, and splits into four standard bats on defeat. Its first encounter is in Stage 2; authored appearances become more frequent through Stages 3–5. The Brute uses a provisional procedural visual; final sprite design and look-and-feel polish are deferred.

### Crystal upgrades and pickups

Four timed crystal families are implemented:

| Crystal | Current effect |
|---|---|
| Green | Faster firing cadence |
| Red | Three-shot spread |
| Blue | Slows enemy movement |
| White | Larger, faster player projectiles |

- Each upgrade lasts 9 seconds.
- Collecting the same colour refreshes its timer.
- Upgrade timers pause during stage transitions and resume with the exact remaining duration.
- A separate heart pickup grants one extra life immediately; there is no purple crystal or accumulated-life meter.
- Pickups expire after 8 seconds or after crossing the lower playfield margin.
- Drop probability, weighted crystal selection, heart guarantee and cooldown are implemented in a deterministic policy and covered by unit tests. Balance remains open to playtesting, not structural refactoring.

### World design and stage-to-stage continuity

The five stages should feel like one continuous space journey rather than isolated combat screens. This is a design requirement to develop across M3 and M4, not an implementation task for the current technical-health work.

- Give each stage a distinct visual identity through its background, palette, environmental details and atmosphere.
- Add a short 2–3 second transition between regular stages: clear remaining combat effects, show the spacecraft accelerating or entering a brief warp, transition the space environment, then introduce the next stage title and `READY? GO!`.
- Preserve score, lives and active weapon progression across transitions; the transition must not reset run state.
- Keep the sequence concise so it adds atmosphere without interrupting arcade pacing.
- Design a more dramatic, bespoke transition into the final boss encounter as part of M4.
- Treat the exact transition visuals, audio cues and timing as world-design decisions to validate in playtesting.

This is a planned design idea only. Do not implement it until the relevant M3/M4 work is scheduled.

### v1.0 run structure

| Segment | Design intent |
|---|---|
| Stage 1 | Teach core enemy patterns and establish the combat rhythm. |
| Stage 2 | Increase pressure and introduce additional behaviour combinations. |
| Stage 3 | Test positioning and weapon choices with denser, mixed waves. |
| Stage 4 | Raise the challenge with more demanding attack patterns. |
| Stage 5 | Deliver the hardest regular-stage sequence and prepare for the finale. |
| Final boss | Multi-phase encounter that tests movement, firing and upgrade use. |

Bonus rounds should punctuate the run as a change of pace and reward accuracy, score and/or crystal opportunities without breaking the five-stage structure.

## 4. Mobile and desktop input

### Mobile
- Virtual joystick on the lower-left side.
- Dedicated hold-to-fire button on the lower-right side.
- Movement and fire accept separate pointers simultaneously.
- Pointer cancellation, leaving the game canvas, resize/orientation and scene shutdown must reset controls safely.
- Joystick input must not capture touches intended for the fire button.

### Desktop
- WASD / arrow keys to move.
- Space to fire.
- Full gameplay remains testable without a touchscreen.

## 5. v1.0 delivery roadmap

### M1 — Combat foundations and enemy behaviours
**Status: partially implemented; Brute enemy introduced, further roster work and QA remain.**

Implemented foundation:
- Player movement and continuous firing.
- V-shaped/staggered formations and diver movement.
- Player/enemy projectiles, collision, score, lives and damage feedback.
- Temporary invulnerability and Game Over/restart.
- Standard enemy fire travels vertically downward without a telegraph.
- Mutant Bat Brute: pursuit at 94.5 px/s, 12-hit durability, per-hit upward knockback, split into four standard bats on defeat, and a short particle burst.
- Brute encounters are authored from Stage 2 and become more frequent through Stage 5. All authored wave enemy counts have been doubled for the current playtest pass.

Remaining:
- Expand the enemy roster and distinct attack patterns.
- Validate enemy/player/projectile lifecycle and cleanup through repeated full runs.
- Complete combat and mobile-device QA.

### M2 — Crystals and weapon progression
**Status: initial implementation complete; balancing and full-run QA remain.**

Implemented:
- Four timed crystal effects and HUD indicators.
- Independent heart pickup granting one life.
- Deterministic crystal/heart drop policy.
- Pickup movement, expiry and collection rules.
- Upgrade timer pause/resume during stage transitions.

Remaining:
- Playtest all four upgrades and their visibility/effectiveness.
- Tune drop frequency only from observed gameplay feedback.
- Validate pickup and upgrade behaviour through complete runs on touch and desktop.

### M3 — Five-stage campaign and bonus rounds
**Status: five-stage campaign foundation implemented; bonus rounds remain.**

Implemented:
- Five authored stages and wave definitions.
- Campaign lifecycle and wave formation generation.
- Stage introductions: `STAGE X` → `READY?` → `GO!`.
- Persistent stage progress indicator.
- Stage 5 currently transitions to a final-boss placeholder.

Remaining:
- Bonus rounds and score rewards.
- Define the five-stage world identity and visual/environmental progression.
- Design the short between-stage warp/space transition and validate its pacing.
- Full campaign pacing and difficulty playtesting.
- Score bonuses and best-score persistence.

### M4 — Final boss, victory and results
**Status: pending.**

- Design and implement an original multi-phase final boss.
- Design a distinct, more dramatic transition from Stage 5 into the final boss encounter as part of the world presentation.
- Add readable boss attacks and phase/health feedback.
- Implement boss defeat, victory state and end-of-run results.
- Ensure victory and Game Over both show final score and offer a clean restart.

### M5 — Title screen and launch presentation
**Status: implemented.**

- Original spacecraft-cockpit title screen.
- One interactive `NEW GAME` control; decorative cockpit elements remain non-interactive.
- Original 2D wormhole/warp launch sequence into gameplay.
- Responsive layout and keyboard/touch activation.

Further visual/audio polish belongs to the later polish phase unless QA finds a functional defect.

### M6 — Functional QA and release gate
**Status: pending.**

- Validate a complete 10–15 minute successful run.
- Test mobile portrait layout, real-device multitouch and desktop keyboard controls.
- Verify resize/orientation, restart/shutdown cleanup and performance.
- Validate PWA installation, offline/update behaviour and GitHub Pages deployment.
- Fix defects and confirm the release build.

**v1.0 is complete only when** a player can start a run, complete all five stages and bonus content, defeat the final boss, see a victory result and restart; Game Over must also work cleanly. The 10–15 minute target must be supported by playtesting.

## 6. Version 2 — polish (after v1.0)

Only after the v1.0 gameplay and presentation release gate:
- Further original pixel-art detail, animation and enemy/boss identity.
- Pause/settings and results refinements.
- Refined music and sound design.
- Particles, explosions, transitions and restrained screen shake.
- Fine difficulty, weapon and score balancing.
- Accessibility options such as reduced screen shake, audio controls and control sensitivity.
- Performance and device-compatibility refinements.

## 7. Architecture and engineering principles

Keep Phaser scenes as orchestration/presentation boundaries, not the home of every deterministic gameplay rule.

Current pure or focused gameplay modules include campaign progression, drop policy, run score/lives, collision resolution, enemy behaviour, projectile behaviour, pickup behaviour and weapon timers. `GameScene` still coordinates Phaser input, rendering, object lifecycle, HUD, campaign timing and gameplay side effects; refactor incrementally.

- Keep gameplay systems cohesive and independently testable where practical.
- Prefer deterministic, data-driven enemy patterns and stage definitions.
- Keep balance values in named constants or typed data rather than scattered magic numbers.
- Clean up listeners, timers and scene-owned objects on shutdown/restart.
- Do not introduce an entity-component framework or dependency-injection container for the current scale.
- Do not add object pooling or physics without profiling evidence.
- Do not add external dependencies without a concrete need.
- Make incremental, reviewable commits and run typecheck, unit tests and production build after each technical slice.

## 8. Quality gates

For each gameplay milestone:
1. Run TypeScript typecheck.
2. Run the deterministic unit-test suite.
3. Run the production build.
4. Test portrait layout on a real phone.
5. Test multitouch movement + fire and keyboard fallback.
6. Verify scene restart/shutdown does not leave stale timers, listeners or objects.
7. Test complete campaign progression whenever stage/boss flow changes.
8. Validate the deployed GitHub Pages build.

For technical refactoring slices, follow the agreed sequence strictly: **Implementation → Unit Testing → Build validation → Documentation → Next point**.

## 9. Explicit non-goals

- Do not add Capacitor or native iOS/Android projects during the current technical-health phase.
- Do not rewrite the game engine or introduce heavyweight architecture.
- Do not copy the reference game's sprites, music, sound effects, level data or source code.
- Do not make automatic targeting the default mechanic.
- Do not overbuild menus, meta-progression or monetisation before v1.0 is complete.
