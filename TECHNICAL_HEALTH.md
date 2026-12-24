# BATS.EXE — Technical Health Audit

**Audit date:** 2026-12-24  
**Audited revision:** post-code and documentation hygiene review  
**Scope:** Current TypeScript/Phaser codebase, build workflow, PWA configuration and repository structure. This is a source/configuration review, not a real-device performance benchmark.

## Executive summary

BATS.EXE has a sound lightweight foundation: Phaser 3.90, TypeScript strict mode, Vite, a data-driven campaign definition and static hosting. The current playable build should be preserved while the codebase is made easier to extend.

The main engineering risk is concentration of responsibilities in `GameScene`. A lightweight Vitest suite exercises deterministic campaign, weapon-timer, pickup-drop, pickup-lifecycle and run score/life rules. The suite is an initial safety net, not full gameplay coverage; Phaser scene integration still needs tests; deterministic collision rules now have unit coverage.

## Findings

### 1. Architecture and responsibilities — high priority

- `src/game/scenes/GameScene.ts` is approximately 26 KB and coordinates player input/movement, firing, projectile collision, enemy updates and attacks, pickup drops/collection, upgrade HUD, campaign lifecycle, stage transitions, game-over presentation, resize and touch controls.
- `CampaignDirector` and `WaveDirector` provide useful boundaries: campaign state is data-driven and wave formation generation is separated from scene orchestration.
- `PickupDropPolicy` is a pure deterministic policy with an injected random source, now covered by unit tests.
- `RunState` now owns score and life state outside `GameScene`; the scene delegates score awards, life pickups, damage and run resets to it.
- `CombatResolver` owns pure point-to-point collision checks and reverse-priority target selection; `GameScene` retains Phaser object lifecycle and applies hit side effects.
- `EnemyBehavior` owns deterministic enemy movement curves and regular-shot timing; `GameScene` applies the resulting transforms and retains Phaser sprite, projectile, collision and removal lifecycle.
- `ProjectileBehavior` owns vertical projectile movement and playfield-boundary rules; projectile entities retain Phaser display-object creation/destruction, while `GameScene` retains array iteration and collision side effects.
- `PickupBehavior` owns pickup movement calculations, lifetime/playfield expiry and strict-radius collection checks. Pickup entities retain Phaser presentation and display-object lifecycle; `GameScene` retains collection effects, upgrade/life state changes and HUD updates.
- The unused `FINAL_STAGE_ID` export was removed; the unused width parameter was removed from the enemy-projectile bounds API and its call site.
- `WeaponSystem` owns timed upgrade effects. Deterministic pickup probability, weighted crystal selection and heart-drop policy have been extracted into `PickupDropPolicy`.
- Entities such as `MutantBat`, `PlayerShip` and pickups mainly own Phaser display objects; their movement/lifecycle rules remain in the scene.

**Recommendation:** refactor incrementally around clear responsibilities, not by splitting files mechanically. Keep Phaser rendering/input in scene-facing adapters and move deterministic rules into pure TypeScript modules that can be unit-tested without a browser or Phaser scene.

Suggested target boundaries:
- `systems/combat`: projectile resolution, damage and scoring rules.
- `systems/enemies`: enemy behaviour/update policies and spawn coordination.
- `systems/pickups`: drop policy, weighted crystal selection, pickup lifecycle rules.
- `systems/campaign`: campaign progression (existing director) and stage orchestration.
- `ui` or scene components: HUD and presentation.
- `controls`: input adapters (existing virtual joystick plus keyboard/touch abstraction).

Avoid introducing an elaborate entity-component framework or dependency-injection container for this game's current scale.

### 2. Automated testing — high priority

- Vitest is configured and `npm test` runs the deterministic unit-test suite.
- The current suite contains 43 tests across `CampaignDirector`, `WeaponSystem`, `PickupDropPolicy`, `RunState`, `CombatResolver`, `EnemyBehavior`, `ProjectileBehavior` and `PickupBehavior`.
- Coverage includes campaign lifecycle/progress, upgrade expiry/pause/resume/refresh/reset, crystal weighting and thresholds, heart probability/guarantee/cooldown and policy reset.
- Phaser scene integration remains uncovered; collision thresholds/priority, score/life state, enemy movement curves, shot timing, projectile movement and despawn boundaries are covered by `CombatResolver`, `RunState`, `EnemyBehavior` and `ProjectileBehavior` tests.

**Next recommendation:** extend tests around extracted gameplay rules as those boundaries are introduced. Keep tests independent of Phaser rendering wherever possible.

### 3. Build and dependency reproducibility — high priority

- `package-lock.json` is committed (lockfile version 3).
- GitHub Actions uses `npm ci` with the npm cache, so CI installs the exact dependency tree recorded in the lockfile.
- The workflow runs typecheck, unit tests and production build as separate named gates before deployment.

**Status:** dependency installation is reproducible in CI. Run `51531472324` passed `npm ci`, typecheck, all 43 unit tests, production build, artifact upload and GitHub Pages deployment. Keep the lockfile in sync with `package.json` when dependencies change.

### 4. Performance and resource lifecycle — medium priority; requires profiling

- Gameplay uses manual array iteration and distance checks rather than Phaser Arcade Physics. With current small formations this is likely reasonable; measure before replacing it.
- Projectile-to-enemy collision still performs a reverse scan of enemies for each projectile via `CombatResolver`; its cost grows with projectile and enemy counts, so monitor it as enemy density increases.
- Scenes create many short-lived display objects and tweens (pickups, stage overlays, projectiles). Phaser scene shutdown cleans scene-owned objects, but restart/background-resume paths need explicit device validation.
- `LaunchScene` updates 105 star objects every frame. This is bounded and likely acceptable, but should be included in profiling on lower-end phones.
- No object pooling is currently present. Do not add pooling until profiling demonstrates allocation/GC pressure; premature pooling would increase lifecycle complexity.

**Recommendation:** establish a simple frame-time and memory baseline on representative iPhone and Android devices before optimising algorithms. Check repeated restarts, stage transitions, long sessions and app background/foreground.

### 5. Asset and loading optimisation — medium priority

- `public/assets/cockpit-panorama.png` is 2,350,632 bytes (about 2.35 MB).
- It is the obvious first asset candidate for conversion to a visually equivalent WebP/AVIF variant, with a fallback strategy only if needed.
- Audio is currently generated procedurally by Web Audio, so there are no large music/sound files to optimise yet.

**Recommendation:** compare image quality and decoded dimensions, then optimise the panorama without changing its visual composition. Verify load time and memory on mobile.

### 6. PWA and application lifecycle — medium priority

- Vite PWA plugin and a standalone portrait manifest are configured.
- The app is currently hosted under the GitHub Pages subpath `/bats-exe-mobile/`; manifest `start_url` and `scope` use that subpath.
- Offline launch, update flow, installation UX and service-worker cache behaviour have not yet been validated on physical devices.
- The game has no explicit app background/foreground handling or pause/resume policy.
- Audio uses a shared static `AudioContext`; resume is attempted on interaction, but background/foreground behaviour should be tested on iOS Safari and Android Chrome.

**Recommendation:** validate PWA behaviour on real devices and define how the game pauses/resumes when the browser/app is backgrounded. Keep native packaging out of scope for now, as agreed.

### 7. Code and documentation hygiene — medium priority

- README's current feature/roadmap sections still mention five crystal families and purple crystal progression, which no longer match the implemented four timed upgrades plus independent heart pickup.
- The repository structure section is incomplete and does not list the current entities, systems and authored stage data.
- The README status/roadmap should distinguish implemented, partially implemented and pending features.

**Recommendation:** update documentation after each implementation slice and remove stale decisions only when the replacement behaviour is confirmed.

## Recommended execution sequence

Follow the agreed delivery loop for each slice:

1. **Implementation** — make one bounded change with minimal gameplay surface.
2. **Unit testing** — add or update tests for the behaviour changed.
3. **Build validation** — typecheck, tests and production build must pass.
4. **Documentation** — update README/CONTEXT/STRATEGY and this audit as appropriate.
5. **Next point** — only then start the next slice.

Suggested technical work order:
1. Continue refactoring `GameScene` incrementally into focused systems, keeping behaviour unchanged and tests green; next prioritise pickup lifecycle and collection boundaries.
2. Audit and remove dead code, stale comments, unused dependencies and obsolete documentation.
3. Optimise the cockpit panorama and measure runtime performance.
5. Validate scene/app lifecycle, PWA install/offline/update and real-device behaviour.
6. Reassess native packaging only if/when an App Store or Google Play release becomes an active goal.

## Explicit non-goals for this phase

- Do not add Capacitor or native iOS/Android projects now.
- Do not rewrite the game engine or introduce a heavyweight architecture framework.
- Do not add object pooling or physics solely as a theoretical optimisation.
- Do not change gameplay balance during structural refactors unless a regression is found and separately approved.

## Audit limitations

This review is based on repository source/configuration and GitHub Actions workflow files. It does not include local Lighthouse runs, browser profiling, device frame-time measurements, memory snapshots, App Store review or offline testing on physical devices. Those remain validation tasks, not assumed results.
