# Bassel Elbahnasy — Portfolio

Personal portfolio website, live at **https://bassel1000.github.io**

Built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Three.js** (WebGL 3D), styled as an architectural engineering monograph in **Plus Jakarta Sans** and **IBM Plex Mono**. Features cohesive **Nile Basalt Dark** (brushed brass accents) and **Cool Limestone Light** (Egyptian lapis & patinated bronze accents) themes, native CSS scroll-driven progress, and accessible `<dialog>` modals. Deployed to GitHub Pages via GitHub Actions (see `.github/workflows/deploy.yml`).

## Highlights & Sections

- **Interactive 3-Mode Three.js Hero** — Drag-to-orbit stepped basalt-and-brass pyramid monolith lit with `RoomEnvironment` studio IBL, a custom GLSL Fresnel capstone, and an instanced 48-tick brass gimbal. Includes a live **Basalt / CAD / LiDAR** render mode switcher (with an animated GLSL LiDAR scan sweep) and a WCAG-compliant **Pause / Resume motion** toggle.
- **Floating Studio Dock Navbar** — Detached translucent pill navigation bar with a live **Giza local time** readout, pill-track active section indicator, native CSS scroll-driven top progress hairline, quick CV download, Upwork link, and View-Transition theme toggle.
- **About** — Asymmetric editorial dossier with sticky portrait frame, narrative summary, hairline-separated engineering disciplines (*AI/ML & Data*, *Robotics & Embedded*, *Cybersecurity & Digital Hardware*), and quick facts.
- **Phoenix** — Dedicated dark obsidian engineering stage featuring the `PhoenixFlameLogo` and a 2-tab interactive showcase: **Mission demo** video and a redesigned **System architecture** view (switching between the **3-Node ROS 2/MQTT topology** and the **Hardware BOM**), alongside subsystem specs, stack tags, and GitHub source link.
- **Selected Projects** — Category-filterable engineering index (`Machine Learning`, `Hardware`, `Data Engineering`, `Systems`, `Software`) with wide technical diagram cards for flagship builds (*CRYSTALS-Kyber NTT Accelerator* & *Ankhvault*) and an archive of additional open-source repositories.
- **Experience** — Chronological editorial ledger pairing dates and organizations with concise technical impact points.
- **Credentials & 3D Temple Museum** — Walkable 3D Ancient Egyptian temple hall (`EgyptianMuseum3D`) paired with a searchable catalog of 58 verified exhibits across 6 wings, clickable skill filters, and a native `<dialog closedby="any">` inspection lightbox with keyboard navigation.
- **Contact, CVs & Architectural Footer** — Direct email bar with clipboard copy feedback and expandable alternative addresses, 1-click **Flagship CV** download + 6 role-tailored engineering CVs, profile directory, an interactive **Agent Interface** inspector modal, and a structured footer resting over a bespoke textless architectural Giza Plateau elevation graphic.

## Agent-Native Web Interface

In addition to the human UI, the site exposes a first-class, static-compatible **Agent Interface** for browser AI agents, LLMs, and crawlers:

- **WebMCP (`navigator.modelContext`)** — Registers 7 callable browser tools (`get_profile`, `search_projects`, `get_phoenix_robot`, `get_experience_and_skills`, `get_cv`, `get_contact_info`, `navigate_to_section`) automatically on load (`src/agent/webmcp.ts`), with a `window.__BASSEL_AGENT__` fallback.
- **Auto-Generated Static Endpoints** — Emitted at build time by a custom Vite plugin (`src/agent/viteAgentPlugin.ts`) directly from `src/data/content.ts` so machine-readable data never drifts from the human UI:
  - `/llms.txt` — Concise LLM profile
  - `/llms-full.txt` — Complete portfolio knowledge base in Markdown
  - `/api/portfolio.json` — Structured JSON data for programmatic agents
  - `/.well-known/agent-card.json` — A2A-style Agent Card & WebMCP capability manifest
- **Interactive Agent View** — Click **Agent Interface** in the footer to inspect WebMCP status, test-run tools live, copy endpoint URLs, or preview the raw Markdown / JSON payload.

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
