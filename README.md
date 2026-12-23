# BATS.EXE

**The mutant bats are back.**

A mobile-first vertical arcade shoot-'em-up inspired by the classic DOS game *Invasion of the Mutant Space Bats of Doom*.

BATS.EXE brings back the spirit of formation-based arcade shooters: enemy waves, recognisable attack patterns, weapon upgrades, mysterious crystals, bonus challenges and escalating stages. It is being built with its own code, visual identity, audio and level designs.

> **Project status:** playable combat prototype; v1.0 campaign is in development.

## v1.0 target

- **10–15 minutes** for a complete successful run.
- **Five stages + one final boss**, with increasing difficulty.
- Four crystal/weapon upgrade types and bonus-round moments.
- Victory and Game Over results, final score, best-score persistence and clean restart.

The duration is a playtesting target. Exact wave counts, stage themes and bonus-round placement remain to be designed.
- Spacecraft-cockpit title screen with one interactive `NEW GAME` control and an original 2D wormhole/warp launch animation.
- Animated `STAGE X` → `READY?` → `GO!` introductions before each stage.

## Testing URL

[https://pgasull.github.io/bats-exe-mobile/](https://pgasull.github.io/bats-exe-mobile/)

## About

Take control of a spacecraft and fight off waves of mutant space bats. Survive increasingly challenging formations, learn enemy movement patterns, collect powerful upgrades and work your way through the five-stage campaign toward the final boss.

The original DOS game is a creative and gameplay reference only. This project does not use its source code or original assets: all code, artwork, audio and stage content are created for BATS.EXE.

## Game features

### Implemented in the prototype
- Portrait-first, responsive game canvas.
- Initial retro title screen with animated starfield and New Game transition (to be evolved into the v1.0 cockpit presentation).
- Player spacecraft with keyboard and virtual joystick movement.
- Dedicated hold-to-fire control on touch devices; Space-key firing on desktop.
- Procedurally drawn mutant bat enemies.
- Coordinated enemy groups, including V-shaped and line formations, plus diver behaviour.
- Projectile combat, collisions, score and player lives.
- Straight-down enemy projectile fire; enemies do not telegraph shots or aim at the player.
- Damage feedback, temporary invulnerability and restart flow.
- Procedural audio feedback/music.
- Progressive Web App configuration and GitHub Pages deployment workflow.

### Planned for v1.0
- Expand the enemy roster and attack patterns; standard enemy fire travels vertically downward without a pre-shot visual cue.
- Four timed crystal upgrades (green, red, blue and white), plus an independent heart pickup that grants one extra life.
- Authored waves and five-stage campaign with bonus rounds, a persistent level-progress bar and `STAGE / READY? / GO!` introductions.
- Final multi-phase boss.
- Victory/results flow, best-score persistence and complete restart loop.
- Cockpit-style title screen and original wormhole/warp launch animation.
- Full-run functional QA, mobile device and PWA/offline validation.

## How to play

**Your objective:** move your spacecraft, keep firing, dodge incoming enemies and survive each wave.

| Device | Controls |
|---|---|
| Mobile / touch | Use the virtual joystick to move. Hold the fire button to shoot. |
| Desktop | Move with **WASD** or the **arrow keys**. Hold **Space** to shoot. Touch controls are hidden. |

Movement and firing support simultaneous touch input, so you can steer and shoot at the same time.

## Technology stack

BATS.EXE is built as a browser-native game: no backend or account is required for the gameplay prototype. The stack is deliberately lightweight and supports fast iteration, mobile delivery and static hosting.

| Technology | Role | Why it was chosen |
|---|---|---|
| **Phaser 3.90** | 2D game engine | Provides the game loop, rendering, scenes, input handling and arcade-oriented game primitives without building an engine from scratch. |
| **TypeScript 5.9** | Application language | Static typing makes gameplay systems safer to evolve as enemies, weapons and stage logic become more complex. |
| **Vite 7** | Development server and bundler | Fast startup and hot-module replacement make the gameplay iteration loop quick; production builds are optimised for the browser. |
| **vite-plugin-pwa** | PWA tooling | Generates the web app manifest and service worker integration, laying the groundwork for an installable, app-like mobile experience and offline support. |
| **Node.js 22** | Development runtime | Provides a consistent runtime for local development and automated builds. |
| **GitHub Actions** | CI and deployment automation | Runs the repository's deployment workflow on pushes to `main`, keeping publishing repeatable. |
| **GitHub Pages** | Static hosting | Hosts the built game without operating a server or maintaining game-backend infrastructure. |

### Technical approach

- **Responsive input:** virtual joystick and FIRE button appear on touch-capable devices; desktop uses WASD/arrow keys and Space.
- **Browser-native:** the game runs in the browser and is distributed as static assets.
- **No game backend:** the current gameplay prototype does not require a server, database or user account.
- **Progressively installable:** PWA configuration supports an installable experience; offline behaviour and device compatibility still need testing.
- **Original implementation:** the classic game informs the gameplay direction, while implementation and creative assets remain original.

## v1.0 roadmap

1. **M1 — Combat foundations and enemy behaviours.**
2. **M2 — Crystals and weapon progression.**
3. **M3 — Five-stage campaign and bonus rounds.**
4. **M4 — Final boss, victory and results.**
5. **M5 — Title screen and launch cinematic:** cockpit-style start screen, one interactive `NEW GAME` control and original 2D wormhole/warp sequence.
6. **M6 — Functional QA and release gate:** validate a complete 10–15 minute run, campaign/stage transitions, launch presentation, mobile/desktop controls, PWA behaviour, build and deployment.

Version 2 begins only after v1.0 gameplay and presentation are complete. Its focus will be further visual/audio polish, richer animation/effects, accessibility and fine balancing.

## Getting started

### Requirements

- Node.js 22 recommended.
- npm.

### Install and run locally

```bash
git clone https://github.com/pgasull/bats-exe-mobile.git
cd bats-exe-mobile
npm install
npm run dev
```

Vite will print the local development URL in the terminal.

### Quality checks

```bash
npm run typecheck
npm run build
npm run preview
```

## Deployment

The repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml` to build and publish the `dist` directory when changes are pushed to `main`.

To enable deployment, configure **Settings → Pages → Build and deployment → Source → GitHub Actions** in the repository.

The Vite configuration uses the `/bats-exe-mobile/` base path for GitHub Pages hosting.

## Project structure

```text
src/
  controls/          Reusable touch controls
  game/
    scenes/          Phaser scenes
    config.ts        Game configuration
  main.ts            Application entry point
  style.css          Full-screen mobile layout
public/
  icons/             PWA icons
```

## Design principles

- Build original code, graphics, audio and level designs; use the classic game as a gameplay reference only.
- Keep gameplay systems modular and data-driven as the enemy roster and stage logic grow.
- Prioritise responsive mobile controls while retaining desktop keyboard support.
- Prefer a small, maintainable browser-based architecture over unnecessary backend infrastructure.
- Clearly distinguish implemented prototype features from planned v1.0 scope.

## Project documentation

- [Technical health audit and engineering plan](TECHNICAL_HEALTH.md)

- [Project context](CONTEXT.md)
- [Gameplay strategy and roadmap](STRATEGY.md)

---

BATS.EXE is an independent fan-inspired project. It is not affiliated with or endorsed by the creators or rights holders of the original game.


## Power-up and drop tuning — 2026-12-21
- Retain four timed crystal upgrades (green, red, blue, white), each lasting 9 seconds and refreshed by collecting the same colour again.
- Show four compact icon-and-outline bars in the footer; each bar drains in real time. Remove colour-name labels.
- Remove purple crystals and the accumulated-life meter.
- Add a separate, rare heart pickup that grants one extra life immediately.
- Reduce crystal drop chance from 18% to 10% per enemy kill and enforce a minimum 2-second interval between crystal drops.
- Heart drop is independent: 1% chance per enemy kill with a 12-second minimum interval. Crystal and heart pickups expire after 8 seconds.
