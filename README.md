# Bassel Elbahnasy — Portfolio

Personal portfolio website, live at **https://bassel1000.github.io**

Built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Three.js** (WebGL 3D), styled in a **3D Neo-Pharaonic Telemetry** design language with Obsidian Dark and Warm Sandstone Light themes. Deployed to GitHub Pages via GitHub Actions (see `.github/workflows/deploy.yml`).

## Highlights & Sections

- **3D Interactive Hero** — Real-time Three.js Obsidian & Gold Pyramid monolith with orbiting astrolabe/LiDAR gimbal rings, particle field, cursor parallax, and a 3D tilt-reactive portrait cartouche
- **About** — Background, KSIU profile, and quick telemetry facts
- **Phoenix** — Featured graduation capstone project (autonomous fire-detection & suppression robot) with an interactive **3D LiDAR Arena & Target-Lock Simulator** (`SLAM Scan`, `Target Lock`, `Suppress`), mission demo video, and system architecture
- **Selected Projects** — Filterable showcase (`Machine Learning`, `Hardware`, `Data Engineering`, `Systems`, `Software`) with 3D perspective tilt cards
- **Experience** — Operational career timeline
- **The Credentials Museum (Hall of Records)** — Interactive 3D museum displaying 58 verified certificates (starting with the KSIU Computer Engineering degree pedestal), organized into 6 curated wings with clickable skill filters, live search, and a full-screen gallery lightbox
- **Contact & Links** — Click-to-copy emails, CV download, and profiles (GitHub, Kaggle, Credly, LinkedIn, Upwork)
- **Hieroglyphic Telemetry Rail** — Scroll-synced vertical cartouche navigation rail with active section tracking

## Local development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build   # outputs to dist/
```

## How the photos work

Binary images are stored as base64 text in `assets-src/` so the repository stays text-only. The CI workflow decodes them into `src/assets/` before building. To replace a photo, either:

1. Update the corresponding `.b64` file (base64 of a WebP image), or
2. Commit real image files to `src/assets/` (e.g. `hero.webp`, `about.webp`) and delete the "Decode photo assets" step from the workflow.

## The CV / résumé download

The downloadable CV is served straight from the site root:

- File: **`public/Bassel_Elbahnasy_CV.pdf`** → published as `/Bassel_Elbahnasy_CV.pdf`
- Metadata (link, filename, label, size caption): the `cv` export in `src/data/content.ts`
- Download buttons/links: Hero, top nav (desktop + mobile drawer), and Contact

**To update the CV:** replace `public/Bassel_Elbahnasy_CV.pdf` with the new PDF (keep the same
filename so every existing link keeps working) and update `cv.detail` in `src/data/content.ts`
if the file size changed. Nothing else needs editing.

## Editing content

All text content (projects, experience, certifications, links, emails) lives in **`src/data/content.ts`** — edit that one file and push; the site rebuilds and redeploys automatically on every push to `main`.
