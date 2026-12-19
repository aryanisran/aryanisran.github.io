<div align="center">

# Aryan's Portfolio

**Personal game & software developer portfolio built with React, Vite, and a hover-reactive Three.js 3D showcase.**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/3D-Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)
[![Live Site](https://img.shields.io/badge/Live-aryanisran.github.io-2ea44f?style=flat-square)](https://aryanisran.github.io)

</div>

---

## Overview

My personal portfolio website showcasing games, graphics work, and interactive prototypes through visual media previews and a live reactive 3D stage.

- **Live Site:** [https://aryanisran.github.io](https://aryanisran.github.io)

---

## Features

- **GitHub-Driven Bioluminescent Forest Island Ring:** The default idle 3D stage maps the rolling 1-year GitHub contribution calendar onto a floating polar island ring using `THREE.InstancedMesh`—scaling pine tree heights logarithmically, filling quiet stretches with mossy understory, glowing cyan/violet/amber mushroom clusters, connected bioluminescent lagoons with floating lily pads, and GPU-shader drifting fireflies. Sweeping over trees on desktop updates `.stage-hud` with the date and contribution count.
- **Hover & Scroll-Reactive 3D Stage:** Full-screen Three.js scene (`@react-three/fiber` + `@react-three/drei`) that smoothly swaps 3D centerpieces and shifts lighting/particles as you hover cards on desktop or scroll through works on mobile—powered by real `.fbx` models (`rocket.fbx`, `takoyaki.fbx`, `gba-console.fbx`), and custom procedural sculptures.
- **Visual Media Showcase:** Featured spotlight card + responsive 16:9 media grid with hover/scroll-activated video or animated image previews, YouTube thumbnail integration, and bespoke kinetic artwork fallbacks.
- **Project Detail Modal:** Clicking any project opens a modal with embedded YouTube gameplay/trailers or local HD video, key contributions, tech tags, and direct project links.
- **Automated Deployment:** Builds and deploys to GitHub Pages via GitHub Actions on every push to `main`, plus a daily scheduled rebuild to refresh the GitHub contribution snapshot.

---

## Tech Stack

- **Framework:** React 19, Vite 8
- **3D Graphics:** Three.js (`FBXLoader`), `@react-three/fiber`, `@react-three/drei`
- **Styling:** CSS
- **Linting:** Oxlint
- **Hosting & CI/CD:** GitHub Pages & GitHub Actions

---

## Adding Media Clips & FBX Models

All project entries live in [`src/data/portfolio.js`](src/data/portfolio.js).

- **Gameplay Clips / Animated Thumbnails (`public/media/`):**
  Drop `.mp4`, `.webm`, `.webp`, `.gif`, or `.png`/`.jpg` files into `public/media/` and set `media.video`, `media.animatedImage`, or `media.poster` on any project (for example, `video: '/media/beat-em-up.mp4'`). Videos automatically play on hover/scroll-focus and pause when idle.
- **3D FBX Models (`public/models/`):**
  Drop `.fbx` models (and optional diffuse texture maps) into `public/models/` and set `model3d: { type: 'fbx', src: '/models/your-model.fbx', textureMap: '/models/your-texture.png', materialMode: 'lit' }` (`'lit'`, `'hologram'`, or `'wireframe'`). `FbxModel` automatically centers and normalizes model scale.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 22+ and `npm`

### Installation & Local Development

```bash
git clone https://github.com/aryanisran/aryanisran.github.io.git
cd aryanisran.github.io
npm install
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint across the codebase |
| `npm run sync:contributions` | Fetch latest 1-year GitHub contribution calendar into `src/data/githubContributions.json` |

---

## Deployment

Pushing to the `main` branch, running on the daily schedule (`0 2 * * *` UTC), or triggering manually via `workflow_dispatch` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which installs dependencies, runs `npm run sync:contributions` to refresh the contribution snapshot, lints/builds/tests, uploads `./dist` as a Pages artifact, and deploys it to GitHub Pages.

> **Private contribution counts:** Automated CI refreshes use `GITHUB_TOKEN` by default (public contributions) and fall back safely to the checked-in `src/data/githubContributions.json` on errors. To include private repository contribution counts in CI rebuilds, add a read-only token (`read:user`) as repository secret **`GH_CONTRIB_TOKEN`**. Locally, `npm run sync:contributions` automatically falls back to your authenticated `gh` CLI session.

---

## Project Structure

```text
aryanisran.github.io/
├── .github/workflows/
│   └── deploy.yml                  # GitHub Actions workflow for GitHub Pages
├── public/
│   ├── media/                      # Project posters, clips, and animated thumbnails
│   ├── models/                     # Drop-in .fbx 3D models and textures
│   ├── favicon.ico / favicon.svg
│   └── logo.png
├── scripts/
│   └── fetch-contributions.mjs     # Build-time GitHub GraphQL contribution snapshot sync
├── src/
│   ├── components/
│   │   ├── ContributionStage.jsx   # Instanced bioluminescent forest island ring
│   │   ├── FbxModel.jsx            # Auto-normalized FBX loader + texture remapper
│   │   ├── FeaturedProject.jsx     # Top spotlight showcase card
│   │   ├── ProceduralModels.jsx    # VoxelSnake and procedural sculptures
│   │   ├── ProjectCard.jsx         # Media-first grid card
│   │   ├── ProjectMedia.jsx        # 16:9 video / animated image / kinetic backdrop
│   │   ├── ProjectModal.jsx        # Detail modal with YouTube/video embed
│   │   └── Scene3D.jsx             # Hover/scroll-reactive R3F background canvas
│   ├── data/
│   │   ├── githubContributions.json # Checked-in fallback 1-year contribution snapshot
│   │   └── portfolio.js            # Personal info and structured project showcase data
│   ├── hooks/
│   │   └── useMobileScrollFocus.js # Touch-device IntersectionObserver scroll activation
│   ├── lib/
│   │   └── contributionLayout.js   # Polar ring coordinates, log height & terrain partitioning
│   ├── App.jsx                     # Main layout, state orchestration, and HUD
│   ├── index.css                   # Glassmorphic dark UI and kinetic styles
│   └── main.jsx                    # React entry point
├── index.html
├── LICENSE
└── vite.config.js
```

---

## License

This project is licensed under the [MIT License](LICENSE).

---

## Contact

- **Portfolio:** [https://aryanisran.github.io](https://aryanisran.github.io)
- **GitHub:** [github.com/aryanisran](https://github.com/aryanisran)
- **LinkedIn:** [linkedin.com/in/aryanisran](https://www.linkedin.com/in/aryanisran/)
- **Email:** [aryanisran@gmail.com](mailto:aryanisran@gmail.com)
