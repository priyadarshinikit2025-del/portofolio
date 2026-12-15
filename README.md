# Priyadarshini K — Personal Portfolio

A responsive, single-page cyberpunk neon portfolio website built for **Priyadarshini K** (B.Tech Information Technology student focusing on AI/ML, Generative AI, and NLP) using plain **HTML, CSS, and vanilla JavaScript** with no build step.

## File Structure

```text
.
├── index.html          # Semantic single-page structure & SEO/Open Graph metadata
├── style.css           # Cyberpunk neon theme, glass panels, glitch & responsive grid
├── script.js           # Projects data array, typing effect, matrix canvas, counters & form
├── assets/
│   └── resume.pdf      # Downloadable resume (replace with your updated PDF anytime)
└── README.md           # Local run & GitHub Pages deployment instructions
```

## Running Locally

Because the site uses plain static files with zero build dependencies, you can run it locally in any of these ways:

1. **Open directly**: Double-click `index.html` or open it in your browser.
2. **Local HTTP server (recommended)**:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000` in your browser.

## Customization Guide

- **Projects (`script.js`)**: All project entries live in the `PROJECTS` array at the top of `script.js`. Set a non-empty `demoUrl` string on any entry to automatically display its **Live Demo** button.
- **Resume (`assets/resume.pdf`)**: Replace `assets/resume.pdf` with your final resume PDF (keep the same filename so the **Download Resume** button works without edits).
- **Contact Form (`index.html`)**: Create a free form at [Formspree](https://formspree.io/) and replace `YOUR_FORMSPREE_FORM_ID` in the `<form id="contact-form" action="https://formspree.io/f/YOUR_FORMSPREE_FORM_ID" ...>` attribute inside `index.html`.

## Deploying to GitHub Pages

1. Push all files (`index.html`, `style.css`, `script.js`, `assets/`, `README.md`) to a GitHub repository (for example, `priyadarshinikit2025-del.github.io` or a project repository).
2. On GitHub, open the repository and go to **Settings** → **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select the **`main`** branch and **`/ (root)`** folder, then click **Save**.
5. GitHub Pages will publish your site automatically at `https://<username>.github.io/<repo-name>/` (or `https://<username>.github.io/` for a user site).
