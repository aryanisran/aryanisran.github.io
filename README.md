# Aryan's Portfolio

My personal portfolio website

**Live Site:** [https://aryanisran.github.io](https://aryanisran.github.io)

## Features

- **Interactive 3D Background:** Full-screen Three.js scene featuring a starfield and a floating wireframe icosahedron with auto-orbit controls, built with `@react-three/fiber` and `@react-three/drei`.
- **Glassmorphic Dark UI:** Sticky top navigation (`Home`, `Experience`, `Projects`) and translucent cards layered over the 3D canvas.
- **Experience & Projects Showcase:** Highlights industry experience and game development projects across Unity, C/C++, GBA homebrew, and VR.
- **Automated Deployment:** Builds and deploys to GitHub Pages via GitHub Actions on every push to `main`.

## Tech Stack

- **Framework:** React 19, Vite 8
- **3D Graphics:** Three.js, `@react-three/fiber`, `@react-three/drei`
- **Styling:** CSS
- **Linting:** Oxlint
- **Hosting & CI/CD:** GitHub Pages & GitHub Actions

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
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint across the codebase |

## Project Structure

```text
├── .github/workflows/
│   └── deploy.yml      # GitHub Actions workflow for GitHub Pages
├── public/             # Static assets (logo, experience logos, favicon)
├── src/
│   ├── App.jsx         # Portfolio data, 3D scene, and page sections
│   ├── index.css       # Global styles and glassmorphic layout
│   └── main.jsx        # React entry point
├── index.html          # HTML template
└── vite.config.js      # Vite configuration
```

## Deployment

Pushing to the `main` branch (or running the workflow manually via `workflow_dispatch`) triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which installs dependencies, runs `npm run build`, uploads `./dist` as a Pages artifact, and deploys it to GitHub Pages.

In the repository's **Settings → Pages → Build and deployment**, ensure **Source** is set to **GitHub Actions**.

## Contact

- **Portfolio:** [https://aryanisran.github.io](https://aryanisran.github.io)
- **GitHub:** [github.com/aryanisran](https://github.com/aryanisran)
- **LinkedIn:** [linkedin.com/in/aryanisran](https://www.linkedin.com/in/aryanisran/)
- **Email:** [aryanisran@gmail.com](mailto:aryanisran@gmail.com)
