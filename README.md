# Bassel Elbahnasy — Portfolio

Personal portfolio website, live at **https://bassel1000.github.io**

Built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Three.js** (WebGL 3D), styled in a refined **Neo-Pharaonic Telemetry** design language with Obsidian Dark and Warm Sandstone Light themes, brushed champagne-gold accents, and a subtle editorial film-grain overlay. Deployed to GitHub Pages via GitHub Actions (see `.github/workflows/deploy.yml`).

## Highlights & Sections

- **Interactive Telemetry Hero** — Real-time Three.js Pharaonic telemetry backdrop with monumental champagne-gold typography, availability status, primary CTAs (`Explore Systems`, `Download CV`, `Hire on Upwork`), social links, and a smooth surface transition into the page
- **Navbar & Hieroglyphic Telemetry Rail** — Transparent-to-frosted top bar with active section tracking and reading progress bar, paired with a scroll-synced vertical cartouche navigation rail on desktop
- **About** — Key metrics strip, warm editorial portrait card, 3 spotlight engineering pillars (*AI/ML & Data*, *Robotics & Embedded*, *Cybersecurity & Silicon*), and quick facts
- **Phoenix** — Clean, uncluttered graduation capstone showcase featuring a tabbed media frame (**Mission Demo** video & **Physical Robot** photo), 4 core highlights, key stack chips, and a direct link to the GitHub repository for full architecture & documentation
- **Selected Projects** — Filterable Bento grid (`Machine Learning`, `Hardware`, `Data Engineering`, `Systems`, `Software`) with wide architectural visual cards for flagship builds (*CRYSTALS-Kyber NTT Accelerator* & *Ankhvault*) and cursor-tracking spotlight cards
- **Experience** — Scroll-linked progressive gold career timeline with domain-specific role icons and spotlight cards
- **The Credentials Museum (Hall of Records)** — Interactive 3D Egyptian Temple museum + searchable catalog displaying 58 verified exhibits across 6 curated wings, with clickable skill filters and a full-screen lightbox
- **Contact & CVs** — Streamlined primary email bar (with expandable alternative addresses), 1-click **Flagship CV** download, expandable **6 role-tailored engineering CVs**, and spotlight profile tiles (GitHub, LinkedIn, Kaggle, Credly, Upwork)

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
2. Commit real image files to `src/assets/` (e.g. `hero.webp`) and delete the "Decode photo assets" step from the workflow.

## The CV / résumé downloads

Downloadable CVs are served directly from `public/cv/` (with a root copy at `public/Bassel_Elbahnasy_CV.pdf` for backward compatibility):

- **Flagship CV (default 1-click download in Nav, Hero & Contact):** `public/cv/Bassel_Elbahnasy_CV_Computer_Engineer.pdf`
- **Role-Tailored CVs (expandable picker in Contact):**
  - `Bassel_Elbahnasy_CV_AI_Engineer.pdf`
  - `Bassel_Elbahnasy_CV_Data_Scientist.pdf`
  - `Bassel_Elbahnasy_CV_Data_Engineer.pdf`
  - `Bassel_Elbahnasy_CV_Data_Analyst.pdf`
  - `Bassel_Elbahnasy_CV_Robotics_Engineer.pdf`
  - `Bassel_Elbahnasy_CV_Cybersecurity_Engineer.pdf`
- **Metadata:** configured via `cv` and `roleCvs` in `src/data/content.ts`

**To update a CV:** replace the corresponding PDF in `public/cv/` (and `public/Bassel_Elbahnasy_CV.pdf` if updating the flagship resume), and update `cv.detail` in `src/data/content.ts` if the file size changes.

## Editing content

All text content (projects, experience, CVs, links, emails) lives in **`src/data/content.ts`** (and museum exhibits in **`src/data/museum.ts`**) — edit and push to `main` to rebuild and redeploy automatically.
