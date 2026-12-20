# BATS.EXE

A mobile-first vertical arcade shooter inspired by the classic DOS game *Invasion of the Mutant Space Bats of Doom*.

BATS.EXE aims to recreate the feel and core gameplay ideas of a classic formation-based shooter—enemy waves, distinctive attack patterns, weapon upgrades, crystals, bonus challenges and escalating stages—while building its own identity, code, art, audio and level designs.

## Project status

**Current status — v0.2 first playable combat prototype:**
- Phaser 3, TypeScript and Vite.
- Portrait-first responsive game canvas.
- Player spacecraft with keyboard and virtual joystick movement.
- Hold-to-fire touch control and Space-key firing.
- First mutant bat enemy, projectile hits, score, hull/lives and restart flow.
- PWA setup and GitHub Pages deployment workflow.

The current combat prototype uses procedural placeholder graphics. Enemy formations, crystal upgrades, stage progression and boss encounters remain planned.

## Game direction

- **Genre:** vertical scrolling / fixed-screen arcade shoot-'em-up.
- **Player:** a spacecraft, positioned initially in the lower part of the playfield.
- **Enemies:** mutant space bats arriving in formations and using recognisable movement and dive patterns.
- **Combat:** continuous player-controlled firing; positioning and dodging remain essential.
- **Progression:** structured waves and stages, new enemy behaviours, tougher encounters and bosses.
- **Pickups:** coloured crystals that modify weapons or ship capabilities.
- **Bonus stages:** optional score and accuracy challenges between regular stages.
- **Mobile controls:** virtual joystick for movement plus a dedicated hold-to-fire button. Desktop keyboard support remains available.

The original game is a creative and mechanical reference, not an asset or code source. We will create original visuals, sounds, names where needed, and stage content.

## Technology

- Phaser 3.90
- TypeScript 5.9
- Vite 7
- PWA via vite-plugin-pwa
- Node.js 22 (see `.nvmrc`)

## Development

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run typecheck
npm run build
npm run preview
```

## Deployment

Every push to `main` triggers the GitHub Actions workflow in
`.github/workflows/deploy.yml`.

In repository settings, set **Pages → Build and deployment → Source**
to **GitHub Actions**. The workflow publishes the generated `dist` directory.

## Controls (target)

- Touch: virtual joystick to move; hold the fire button to shoot.
- Desktop: arrow keys or WASD to move; a keyboard key (to be finalised) to fire.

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

## Product and delivery documents

- [Project context](CONTEXT.md)
- [Gameplay strategy and roadmap](STRATEGY.md)
