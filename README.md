# BATS.EXE

**The mutant bats are back.**

A mobile-first vertical arcade shoot-'em-up inspired by the classic DOS game *Invasion of the Mutant Space Bats of Doom*.

BATS.EXE brings back the spirit of formation-based arcade shooters: enemy waves, recognisable attack patterns, weapon upgrades, mysterious crystals, bonus challenges and escalating stages. It is being built with its own code, visual identity, audio and level designs.

> **Project status:** v0.3 — playable combat prototype. The core movement and shooting loop is playable; the full game is still under development.

## Testing URL

[https://polgasull.github.io/bats-exe-mobile/](https://polgasull.github.io/bats-exe-mobile/)

## About

Take control of a spacecraft and fight off waves of mutant space bats. Survive increasingly challenging formations, learn enemy movement patterns, collect powerful upgrades and work your way through structured stages.

The original DOS game is a creative and gameplay reference only. This project does not use its source code or original assets: all code, artwork, audio and stage content are created for BATS.EXE.

## Game features

### Implemented
- Portrait-first, responsive game canvas.
- Player spacecraft with keyboard and virtual joystick movement.
- Dedicated hold-to-fire control on touch devices; Space-key firing on desktop.
- Procedurally drawn mutant bat enemies.
- Coordinated enemy groups, including V-shaped and line formations.
- Projectile combat, collisions, score and player lives.
- Damage feedback, temporary invulnerability and restart flow.
- Progressive Web App configuration and GitHub Pages deployment workflow.

### Planned
- Distinct enemy types, dive attacks and enemy projectiles.
- Coloured crystal pickups and weapon upgrades.
- Structured waves, stages and difficulty progression.
- Bonus rounds and multi-phase boss encounters.
- Sound effects, music, visual polish and gameplay balancing.

## How to play

**Your objective:** move your spacecraft, keep firing, dodge incoming enemies and survive each wave.

| Device | Controls |
|---|---|
| Mobile / touch | Use the virtual joystick to move. Hold the fire button to shoot. |
| Desktop | Move with **WASD** or the **arrow keys**. Hold **Space** to shoot. |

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

- **Mobile-first:** portrait orientation and touch controls are primary; keyboard controls remain available for desktop.
- **Browser-native:** the game runs in the browser and is distributed as static assets.
- **No game backend:** the current gameplay prototype does not require a server, database or user account.
- **Progressively installable:** PWA configuration supports an installable experience; offline behaviour and device compatibility still need testing.
- **Original implementation:** the classic game informs the gameplay direction, while implementation and creative assets remain original.

## Current version

**v0.3 — Playable combat prototype**

The current milestone includes spacecraft movement, continuous firing, procedural enemies, coordinated formations, projectile collisions, scoring, player lives and restart behaviour.

This is an early prototype, not a feature-complete recreation. Enemy variety, advanced attack patterns, pickups, weapon progression, stages, bonus rounds, bosses, audio and final balancing remain in development.

## Roadmap

1. **Combat foundations** — movement, shooting, formations, collisions and scoring. *(Playable prototype)*
2. **Enemy roster** — distinct enemy behaviours, dive patterns and enemy projectiles.
3. **Weapons and pickups** — coloured crystals, weapon modifiers and extra-life progression.
4. **Stage system** — wave director, stage transitions, difficulty curve and bonus rounds.
5. **Boss encounters** — multi-phase bosses and end-of-stage challenges.
6. **Polish and release** — audio, visual effects, accessibility, balancing, performance and device testing.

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
docs/
  CONTEXT.md         Product and technical context
  STRATEGY.md        Gameplay direction and delivery roadmap
```

## Design principles

- Build original code, graphics, audio and level designs; use the classic game as a gameplay reference only.
- Keep gameplay systems modular and data-driven as the enemy roster and stage logic grow.
- Prioritise responsive mobile controls while retaining desktop keyboard support.
- Prefer a small, maintainable browser-based architecture over unnecessary backend infrastructure.
- Clearly distinguish implemented gameplay from planned features.

## Project documentation

- [Project context](CONTEXT.md)
- [Gameplay strategy and roadmap](STRATEGY.md)

---

BATS.EXE is an independent fan-inspired project. It is not affiliated with or endorsed by the creators or rights holders of the original game.
