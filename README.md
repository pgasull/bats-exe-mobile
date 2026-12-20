# BATS.EXE

A mobile-first vertical arcade shooter inspired by the classic DOS game *Invasion of the Mutant Space Bats of Doom*.

BATS.EXE aims to recreate the feel and core gameplay ideas of a classic formation-based shooter—enemy waves, distinctive attack patterns, weapon upgrades, crystals, bonus challenges and escalating stages—while building its own identity, code, art, audio and level designs.

## Project status

**Current status — v0.3 playable combat prototype:**
- Phaser 3, TypeScript and Vite.
- Portrait-first responsive game canvas.
- Player spacecraft with keyboard and virtual joystick movement.
- Hold-to-fire touch control and Space-key firing.
- Procedurally drawn mutant bat enemies.
- Coordinated enemy groups, including V-shaped and line formations, with shared weaving movement.
- Projectile combat, score, hull/lives, damage feedback and restart flow.
- PWA setup and GitHub Pages deployment workflow.

The game is playable as an early combat prototype, but it is not feature-complete. Enemy variety and attacks, crystal pickups, weapon upgrades, stage progression, bonus rounds, bosses, audio, balancing and polish are still on the roadmap.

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

## Controls

- **Touch:** use the virtual joystick to move and hold the on-screen fire button to shoot. Movement and firing support simultaneous touch input.
- **Desktop:** use the arrow keys or WASD to move; hold Space to fire.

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

## Roadmap

1. **Combat foundations:** player movement, shooting, enemy formations, collisions and scoring. *(In progress)*
2. **Enemy roster:** distinct enemy types, movement patterns and enemy projectiles.
3. **Weapons and pickups:** coloured crystals, weapon modifiers and extra-life progression.
4. **Stage system:** wave director, stage transitions, difficulty curve and bonus rounds.
5. **Boss encounters:** multi-phase bosses and end-of-stage challenges.
6. **Polish and release:** audio, visual effects, accessibility, balancing, performance and device testing.

## Project principles

- Build original code, graphics, audio and level designs; use the classic game as a gameplay reference only.
- Keep gameplay systems modular and data-driven as the enemy roster and stage logic grow.
- Prioritise responsive mobile controls while retaining desktop keyboard support.

## Product and delivery documents

- [Project context](CONTEXT.md)
- [Gameplay strategy and roadmap](STRATEGY.md)
