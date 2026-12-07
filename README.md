<div align="center">

# Aryan's Portfolio

**Personal developer portfolio built with React, Vite, and an interactive Three.js 3D background.**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/3D-Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)
[![Live Site](https://img.shields.io/badge/Live-aryanisran.github.io-2ea44f?style=flat-square)](https://aryanisran.github.io)

</div>

---

## Overview

My personal portfolio website showcasing industry experience and game development projects.

- **Live Site:** [https://aryanisran.github.io](https://aryanisran.github.io)

---

## Features

- **Interactive 3D Background:** Full-screen Three.js scene featuring a starfield and a floating wireframe icosahedron with auto-orbit controls, built with `@react-three/fiber` and `@react-three/drei`.
- **Glassmorphic Dark UI:** Sticky top navigation (`Home`, `Experience`, `Projects`) and translucent cards layered over the 3D canvas.
- **Automated Deployment:** Builds and deploys to GitHub Pages via GitHub Actions on every push to `main`.

---

## Tech Stack

- **Framework:** React 19, Vite 8
- **3D Graphics:** Three.js, `@react-three/fiber`, `@react-three/drei`
- **Styling:** CSS
- **Linting:** Oxlint
- **Hosting & CI/CD:** GitHub Pages & GitHub Actions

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

---

## Deployment

Pushing to the `main` branch (or running the workflow manually via `workflow_dispatch`) triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which installs dependencies, runs `npm run build`, uploads `./dist` as a Pages artifact, and deploys it to GitHub Pages.

In the repository's **Settings → Pages → Build and deployment**, ensure **Source** is set to **GitHub Actions**.

---

## Project Structure

```text
aryanisran.github.io/
├── .github/workflows/
│   └── deploy.yml      # GitHub Actions workflow for GitHub Pages
├── public/             # Static assets (logo, experience logos, favicon)
├── src/
│   ├── App.jsx         # Portfolio data, 3D scene, and page sections
│   ├── index.css       # Global styles and glassmorphic layout
│   └── main.jsx        # React entry point
├── index.html          # HTML template
├── LICENSE             # MIT License
└── vite.config.js      # Vite configuration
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
