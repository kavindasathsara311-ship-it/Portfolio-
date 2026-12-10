<p align="center">
  <img src="assets/logo-mark.png" alt="MKS Logo" width="84" />
</p>

<h1 align="center">Kavinda Sathsara — Personal Portfolio</h1>

<p align="center">
  Personal portfolio website for <strong>Kavinda Sathsara</strong>, BSc (Hons) Information Technology undergraduate at the University of Kelaniya.
</p>

<p align="center">
  <a href="https://kavindasathsara311-ship-it.github.io/Portfolio-/">Live Site (GitHub Pages)</a> &middot;
  <a href="https://github.com/kavindasathsara311-ship-it">GitHub</a> &middot;
  <a href="mailto:kavindasathsara311@gmail.com">Email</a>
</p>

---

## Overview

Built with vanilla **HTML5**, **CSS3**, and **JavaScript** (zero build step or framework overhead), featuring a dark cyan-and-violet glassmorphism design, responsive desktop/mobile navigation, and a cached GitHub projects showcase with live metadata refresh.

## Key Features

- **Responsive Navigation**:
  - **Desktop**: Floating dark capsule navbar with the custom **MKS** emblem, active-section indicator, and direct email pill button.
  - **Mobile (`<= 768px`)**: Top logo + email bar paired with an auto-hiding glowing bottom `+` button that expands icons symmetrically to the left and right on tap.
- **Hero Section**: Multi-sentence looping typewriter effect, primary CTAs (`Hire Me`, `View Projects`), and direct contact/social icon links.
- **Editorial About Me (`about.css`)**: Full-width condensed `ABOUT ME` display typography overlapped by a rounded-top portrait arch with a dark bottom fade, script signature, bio, and focus pills.
- **Skills, Education & Certificates**: Categorized technical skills (`Java (OOP)`, `C++`, `SQL`, `Python`, `HTML5`, `CSS3`, `JavaScript`, `Node.js`, `Express.js`, `React`, `Flutter`, `PostgreSQL`, `MySQL`, `Firebase`, `Git/GitHub`), soft skills, spoken languages, University of Kelaniya degree details, and verified certifications (**Responsive Web Design** — freeCodeCamp, **Pre Security** — TryHackMe).
- **Selected GitHub & Academic Projects (`projects.json`)**:
  - Loads 6 curated public repositories from `projects.json` with optional live GitHub API refresh for star counts and demo URLs, plus an embedded JavaScript fallback.
  - Includes a balanced 2-column bento grid for academic and team projects (**Learning Management System**, **Import/Export Shipment Tracking System**, **Aegis Safe Walk**, **Task Management System**, **Tourism Management & Booking System**).
- **Contact & Footer**: Hover/focus tooltip contact icons (Email, Phone, GitHub, Location), a backend-free `mailto:` message composer, and a rounded editorial footer card with scroll-linked slide-up animation.
- **Accessibility & Performance**: Semantic landmarks, skip link, keyboard focus rings, `prefers-reduced-motion` support, optimized image assets, Open Graph tags, and SEO metadata.

## Project Structure

```text
.
├── index.html          # Main semantic HTML page
├── styles.css          # Core theme, layout, responsive rules, and animations
├── about.css           # Scoped styles for the editorial About Me section
├── script.js           # Typewriter, nav state, GitHub/fallback projects, mailto form, footer animation
├── projects.json       # Cached metadata for 6 featured GitHub repositories
├── assets/             # Optimized portrait and MKS logo images
├── favicon.svg         # Fallback SVG monogram icon
├── netlify.toml        # Netlify static publish & security header configuration
└── .nojekyll           # Disables Jekyll processing on GitHub Pages
```

## Run Locally

Serve the root directory over HTTP (recommended so `projects.json` loads via `fetch`):

```bash
npx --yes serve . -l 4173
```

Then open `http://localhost:4173`.

## Deployment

### GitHub Pages
1. Open **Settings → Pages** in the [`Portfolio-`](https://github.com/kavindasathsara311-ship-it/Portfolio-) repository.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose **`main`** and **`/ (root)`**, then click **Save**.

### Netlify
Import the repository in Netlify (or deploy directly from CLI using `netlify.toml`):

```bash
npx --yes netlify-cli deploy --prod --dir .
```

## Contact

- **Email**: [kavindasathsara311@gmail.com](mailto:kavindasathsara311@gmail.com)
- **Phone**: [+94 71 287 3043](tel:+94712873043)
- **GitHub**: [github.com/kavindasathsara311-ship-it](https://github.com/kavindasathsara311-ship-it)
- **Location**: Palugama, Keppetipola, Sri Lanka
