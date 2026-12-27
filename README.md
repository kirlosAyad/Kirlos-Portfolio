# Kirlos Ayad Libeb Eskander — Personal Portfolio

Production-ready personal portfolio website for **Kirlos Ayad Libeb Eskander** (AI & Software Engineer), crafted with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide icons.

## Highlights

- **Dark Architectural Identity:** Obsidian & charcoal palette with champagne-gold accents, subtle interactive Canvas neural network background, pointer-tracking card spotlights, and bespoke geometric `KA` monogram artwork.
- **Interactive Developer Terminal:** Live command-line panel in the hero section with clickable quick commands (`whoami`, `skills`, `projects`, `experience`, `education`, `training`, `languages`, `contact`, `help`, `clear`) and keyboard command history.
- **Complete CV-Sourced Sections:** Home, About Me, Expertise, Interactive Technical Skills (filterable across all 5 CV categories without invented ratings), Featured & Additional Projects with live/GitHub links, Professional Experience timeline, Education & Languages, Certifications & Training, and static `mailto:` Contact section.
- **CV Download Ready:** Serves `public/Kirlos_Ayad_CV.pdf` with a clean `Kirlos_Ayad_CV.pdf` download filename across both local and subpath GitHub Pages deployments.
- **SEO & Accessibility:** Semantic landmarks, skip-to-content navigation, Open Graph & Twitter Card metadata, JSON-LD `Person` structured data, keyboard accessibility, and `prefers-reduced-motion` support.

## Tech Stack

- **Framework:** React 19 + TypeScript 5
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion & Icons:** Framer Motion, Lucide React
- **Linting:** ESLint 9 + `typescript-eslint` + `eslint-plugin-react-hooks`

## Project Structure

```text
Kirlos-Portfolio/
├── .github/workflows/deploy.yml   # Automatic GitHub Pages CI/CD workflow
├── public/
│   ├── .nojekyll                  # Prevents GitHub Pages Jekyll filtering
│   ├── favicon.svg                # Custom KA monogram favicon
│   └── Kirlos_Ayad_CV.pdf         # Downloadable CV PDF
├── src/
│   ├── components/                # Modular UI sections & interactive terminal
│   ├── data/portfolio.ts          # Single source of truth for all CV content
│   ├── App.tsx                    # Main single-page composition
│   ├── index.css                  # Design tokens, spotlight & theme utilities
│   └── main.tsx                   # Entry point
├── index.html                     # Fonts, SEO meta tags, Open Graph & JSON-LD
├── vite.config.ts                 # Production chunking & dynamic base path
└── package.json
```

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Run linting and TypeScript checks
npm run lint
npm run typecheck

# 4. Build for production
npm run build

# 5. Preview the production bundle locally
npm run preview
```

## GitHub Pages Deployment Instructions

This repository includes an automated GitHub Actions workflow (`.github/workflows/deploy.yml`) that builds and deploys the site whenever you push to `main`.

> **Dynamic Base Path:** `vite.config.ts` defaults to `base: './'` for universal local and static compatibility, while `.github/workflows/deploy.yml` automatically sets `VITE_BASE_PATH` to:
> - `/` if your repository is named `kirlosAyad.github.io` (User Site)
> - `/<repository-name>/` for any project repository (e.g., `/Kirlos-Portfolio/`)

### First-Time Publishing

1. **Create a new GitHub repository** (for example, `Kirlos-Portfolio` or `kirlosAyad.github.io`) on [github.com/new](https://github.com/new). Leave it empty (do not initialize with a README or `.gitignore`).
2. **Initialize Git locally and push your code** (replace `<REPO_NAME>` with your chosen repository name):
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Initial commit: Kirlos Ayad personal portfolio"
   git remote add origin https://github.com/kirlosAyad/<REPO_NAME>.git
   git push -u origin main
   ```
3. **Enable GitHub Pages via GitHub Actions:**
   - Open your repository on GitHub and go to **Settings → Pages**.
   - Under **Build and deployment → Source**, select **GitHub Actions**.
4. **Verify deployment:**
   - Open the **Actions** tab and wait for **Deploy Portfolio to GitHub Pages** to complete.
   - Your site will be live at:
     - `https://kirlosayad.github.io/<REPO_NAME>/` (project repository), or
     - `https://kirlosayad.github.io/` (if named `kirlosAyad.github.io`).

### Updating the Website or CV

- **Update portfolio content:** Edit `src/data/portfolio.ts`.
- **Update downloadable CV:** Replace `public/Kirlos_Ayad_CV.pdf` (keeping the exact filename `Kirlos_Ayad_CV.pdf`).
- **Publish changes:**
  ```bash
  npm run lint && npm run build
  git add .
  git commit -m "Update portfolio content"
  git push
  ```
  GitHub Actions will automatically rebuild and redeploy the live site.
