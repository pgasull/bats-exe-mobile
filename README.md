# BATS.EXE

A mobile-first arcade experiment built with Phaser 3, TypeScript and Vite.

## Current prototype

- Portrait-first responsive canvas.
- Touch virtual joystick with multi-touch input.
- Keyboard arrow-key fallback for desktop.
- Collectible orbs and score counter.
- PWA manifest and service-worker generation.
- GitHub Pages deployment through GitHub Actions.

## Requirements

- Node.js 22 (see `.nvmrc`)
- npm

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

- Touch: drag the virtual joystick in the lower-left area.
- Desktop: use the arrow keys.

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
