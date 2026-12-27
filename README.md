<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/banner-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./.github/assets/banner-light.svg" />
  <img alt="BASSEL PORTFOLIO — Neo-Pharaonic Cyber-Cartouche" src="./.github/assets/banner-dark.svg" width="100%" />
</picture>

<br />

[![React](https://img.shields.io/badge/React-TypeScript-0d1017?style=for-the-badge&labelColor=d4a843&logoColor=0d1017&logo=react)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-3D%20WebGL-0d1017?style=for-the-badge&labelColor=d4a843&logoColor=0d1017&logo=threedotjs)](https://threejs.org/)
[![Tailwind](https://img.shields.io/badge/Tailwind-Dual%20Theme-0d1017?style=for-the-badge&labelColor=d4a843&logoColor=0d1017&logo=tailwindcss)](https://tailwindcss.com/)
[![Live](https://img.shields.io/badge/Live-bassel1000.github.io-0d1017?style=for-the-badge&labelColor=d4a843&logoColor=0d1017&logo=google-chrome)](https://bassel1000.github.io/)

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/plaque-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./.github/assets/plaque-light.svg" />
  <img alt="Dual-theme Neo-Pharaonic interactive portfolio featuring 3D Three.js scenes, Phoenix LiDAR visualization, and full engineering archive." src="./.github/assets/plaque-dark.svg" width="100%" />
</picture>

<p>
  <a href="#overview"><b>I · Overview</b></a> ·
  <a href="#highlights-sections"><b>II · Highlights</b></a> ·
  <a href="#agent-native-web-interfa"><b>III · Agent-Native</b></a> ·
  <a href="#local-development"><b>IV · Local development</b></a> ·
  <a href="#how-the-photos-work"><b>V · How</b></a> ·
  <a href="#the-cv-rsum-downloads"><b>VI · The</b></a> ·
  <a href="#editing-content"><b>VII · Editing content</b></a>
</p>

</div>

<br />

<a id="overview"></a>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/sec-overview-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./.github/assets/sec-overview-light.svg" />
  <img alt="I · Overview" src="./.github/assets/sec-overview-dark.svg" width="100%" />
</picture>

Personal portfolio website, live at **https://bassel1000.github.io**

Built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Three.js** (WebGL 3D), styled as an architectural engineering monograph in **Plus Jakarta Sans** and **IBM Plex Mono**. Features cohesive **Nile Basalt Dark** (brushed brass accents) and **Cool Limestone Light** (Egyptian lapis & patinated bronze accents) themes, native CSS scroll-driven progress, and accessible `<dialog>` modals. Deployed to GitHub Pages via GitHub Actions (see `.github/workflows/deploy.yml`).

<br />

<a id="highlights-sections"></a>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/sec-highlights-sections-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./.github/assets/sec-highlights-sections-light.svg" />
  <img alt="II · Highlights & Sections" src="./.github/assets/sec-highlights-sections-dark.svg" width="100%" />
</picture>

- **Interactive 3-Mode Three.js Hero** — Drag-to-orbit stepped basalt-and-brass pyramid monolith lit with `RoomEnvironment` studio IBL, a custom GLSL Fresnel capstone, and an instanced 48-tick brass gimbal. Includes a live **Basalt / CAD / LiDAR** render mode switcher (with an animated GLSL LiDAR scan sweep) and a WCAG-compliant **Pause / Resume motion** toggle.
- **Floating Studio Dock Navbar** — Detached translucent pill navigation bar with a live **Giza local time** readout, pill-track active section indicator, native CSS scroll-driven top progress hairline, quick CV download, Upwork link, and View-Transition theme toggle.
- **About** — Asymmetric editorial dossier with sticky portrait frame, narrative summary, hairline-separated engineering disciplines (*AI/ML & Data*, *Robotics & Embedded*, *Cybersecurity & Digital Hardware*), and quick facts.
- **Phoenix** — Dedicated dark obsidian engineering stage featuring the `PhoenixFlameLogo` and a 2-tab interactive showcase: **Mission demo** video and a redesigned **System architecture** view (switching between the **3-Node ROS 2/MQTT topology** and the **Hardware BOM**), alongside subsystem specs, stack tags, and GitHub source link.
- **Selected Projects** — Category-filterable engineering index (`Machine Learning`, `Hardware`, `Data Engineering`, `Systems`, `Software`) with wide technical diagram cards for flagship builds (*CRYSTALS-Kyber NTT Accelerator* & *Ankhvault*) and an archive of additional open-source repositories.
- **Experience** — Chronological editorial ledger pairing dates and organizations with concise technical impact points.
- **Credentials & 3D Temple Museum** — Walkable 3D Ancient Egyptian temple hall (`EgyptianMuseum3D`) paired with a searchable catalog of 58 verified exhibits across 6 wings, clickable skill filters, and a native `<dialog closedby="any">` inspection lightbox with keyboard navigation.
- **Contact, CVs & Architectural Footer** — Direct email bar with clipboard copy feedback and expandable alternative addresses, 1-click **Flagship CV** download + 6 role-tailored engineering CVs, profile directory, an interactive **Agent Interface** inspector modal, and a structured footer resting over a bespoke textless architectural Giza Plateau elevation graphic.

<br />

<a id="agent-native-web-interfa"></a>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/sec-agent-native-web-interfa-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./.github/assets/sec-agent-native-web-interfa-light.svg" />
  <img alt="III · Agent-Native Web Interface" src="./.github/assets/sec-agent-native-web-interfa-dark.svg" width="100%" />
</picture>

In addition to the human UI, the site exposes a first-class, static-compatible **Agent Interface** for browser AI agents, LLMs, and crawlers:

- **WebMCP (`navigator.modelContext`)** — Registers 7 callable browser tools (`get_profile`, `search_projects`, `get_phoenix_robot`, `get_experience_and_skills`, `get_cv`, `get_contact_info`, `navigate_to_section`) automatically on load (`src/agent/webmcp.ts`), with a `window.__BASSEL_AGENT__` fallback.
- **Auto-Generated Static Endpoints** — Emitted at build time by a custom Vite plugin (`src/agent/viteAgentPlugin.ts`) directly from `src/data/content.ts` so machine-readable data never drifts from the human UI:
  - `/llms.txt` — Concise LLM profile
  - `/llms-full.txt` — Complete portfolio knowledge base in Markdown
  - `/api/portfolio.json` — Structured JSON data for programmatic agents
  - `/.well-known/agent-card.json` — A2A-style Agent Card & WebMCP capability manifest
- **Interactive Agent View** — Click **Agent Interface** in the footer to inspect WebMCP status, test-run tools live, copy endpoint URLs, or preview the raw Markdown / JSON payload.

<br />

<a id="local-development"></a>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/sec-local-development-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./.github/assets/sec-local-development-light.svg" />
  <img alt="IV · Local development" src="./.github/assets/sec-local-development-dark.svg" width="100%" />
</picture>

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build   # outputs to dist/
```

<br />

<a id="how-the-photos-work"></a>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/sec-how-the-photos-work-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./.github/assets/sec-how-the-photos-work-light.svg" />
  <img alt="V · How the photos work" src="./.github/assets/sec-how-the-photos-work-dark.svg" width="100%" />
</picture>

Binary images are stored as base64 text in `assets-src/` so the repository stays text-only. The CI workflow decodes them into `src/assets/` before building. To replace a photo, either:

1. Update the corresponding `.b64` file (base64 of a WebP image), or
2. Commit real image files to `src/assets/` (e.g. `hero.webp`) and delete the "Decode photo assets" step from the workflow.

<br />

<a id="the-cv-rsum-downloads"></a>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/sec-the-cv-rsum-downloads-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./.github/assets/sec-the-cv-rsum-downloads-light.svg" />
  <img alt="VI · The CV / rsum downloads" src="./.github/assets/sec-the-cv-rsum-downloads-dark.svg" width="100%" />
</picture>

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

<br />

<a id="editing-content"></a>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/sec-editing-content-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./.github/assets/sec-editing-content-light.svg" />
  <img alt="VII · Editing content" src="./.github/assets/sec-editing-content-dark.svg" width="100%" />
</picture>

All text content (projects, experience, CVs, links, emails) lives in **`src/data/content.ts`** (and museum exhibits in **`src/data/museum.ts`**) — edit and push to `main` to rebuild and redeploy automatically.

<br />

<div align="center">

<a href="https://bassel1000.github.io/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/footer-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./.github/assets/footer-light.svg" />
    <img alt="Crafted in Egypt · bassel1000.github.io" src="./.github/assets/footer-dark.svg" width="100%" />
  </picture>
</a>

</div>
