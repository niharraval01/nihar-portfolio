# Nihar Raval — Portfolio

A modern, animated single-page portfolio for a **Data Scientist / GenAI Engineer**. Dark-first
design with a light/dark toggle, an interactive "retrieval graph" hero, scroll-triggered
animations, a working timeline, tilt-hover project cards, and a **live GitHub** section.

Built with **React (Vite) · Tailwind CSS · Framer Motion · lucide-react**.

---

## Tech stack

| Layer      | Choice                                   |
| ---------- | ---------------------------------------- |
| Framework  | React 18 + Vite                          |
| Styling    | Tailwind CSS (CSS-variable theming)      |
| Animation  | Framer Motion                            |
| Icons      | lucide-react                             |
| GitHub     | GitHub REST API + `react-github-calendar`|
| Hosting    | GitHub Pages (free, via Actions)         |

> Note: React Three Fiber was intentionally skipped. The hero uses a lightweight `<canvas>`
> node-graph instead, so the bundle stays lean and fast — the same "3D/particle" feel without
> the weight.

---

## Screenshots

_Add screenshots here after your first deploy._

```
docs/hero.png
docs/projects.png
```

---

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

```bash
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

---

## Configure the live GitHub section

1. Copy the env template:
   ```bash
   cp .env.example .env
   ```
2. Set your username in `.env`:
   ```
   VITE_GITHUB_USERNAME=your-github-username
   ```
3. Restart `npm run dev`.

For the **deployed** site, set the same value as a repository variable named
`VITE_GITHUB_USERNAME` (covered in the deploy section below) — `.env` is only used locally
and is not committed.

If the username isn't set, the GitHub section shows a friendly "not set yet" note instead of
breaking. The unauthenticated GitHub API allows 60 requests/hour, which is plenty for a portfolio.

---

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

---

## Deploy to GitHub Pages (free)

This repo includes a workflow at `.github/workflows/deploy.yml` that builds the site and
publishes it automatically on every push to `main`. No Vercel, no extra services.

**One-time setup:**

1. Push the project to a GitHub repo (see above).
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. _(Optional, for the live GitHub section)_ Go to
   **Settings → Secrets and variables → Actions → Variables → New repository variable**
   and add:
   - Name: `VITE_GITHUB_USERNAME`
   - Value: `your-github-username`
5. Push a commit to `main` (or open the **Actions** tab and run the workflow manually).

When the workflow finishes, your site is live at:

```
https://<your-username>.github.io/<your-repo>/
```

**How the base path works:** GitHub Pages serves a project site from a `/repo-name/`
subpath, so asset links must include it. The workflow passes your repo name to Vite as
`BASE_PATH` automatically — you don't need to edit anything. Locally, `BASE_PATH` is unset,
so the dev server just uses `/`.

> **Using a `<username>.github.io` user site instead?** That repo is served from the domain
> root, so the `/repo-name/` prefix is wrong. Either hard-code `base: '/'` in
> `vite.config.js`, or change the workflow's `BASE_PATH` to `/`.

### Manual alternative (no CI)

Prefer to deploy by hand instead of using the Actions workflow? Use the `gh-pages` package:

```bash
npm install --save-dev gh-pages
```

Add to `package.json` scripts:

```json
"deploy": "BASE_PATH=/<your-repo>/ npm run build && gh-pages -d dist"
```

Then run `npm run deploy` and set **Settings → Pages → Source** to the `gh-pages` branch.
(On Windows, set `BASE_PATH` with `cross-env` or via the dashboard instead.)

---

## Contact form (optional but recommended)

By default the contact form opens the visitor's mail app via `mailto:`. To receive messages
straight to your inbox:

1. Create a free form at [formspree.io](https://formspree.io) and copy its endpoint.
2. Paste it into `src/data/content.js`:
   ```js
   export const formspreeEndpoint = 'https://formspree.io/f/xxxxxxxx'
   ```

---

## Where to edit content

Almost everything lives in **`src/data/content.js`** — bio, tagline, skills, timeline, projects,
socials. Edit that one file to update the site.

```
src/
├── data/
│   ├── content.js      ← all your text/content
│   └── config.js       ← GitHub username resolution
├── components/         ← section components
├── hooks/              ← theme + active-section hooks
├── App.jsx
├── main.jsx
└── index.css           ← theme tokens (light/dark) + base styles
```

---

## ✅ Your customization checklist

- [ ] Add your GitHub username as a repo variable `VITE_GITHUB_USERNAME` (Settings → Secrets and variables → Actions → Variables), and to `.env` for local dev
- [ ] Replace `public/resume.pdf` if you update your résumé (current one is already included)
- [ ] Add a photo at `public/profile.jpg` (a monogram shows automatically if you skip this)
- [ ] Review `src/data/content.js` — tagline, bio, quick facts, project links
- [ ] Add public repo/demo links to any projects that have them (`repo` / `demo` fields)
- [ ] (Optional) Add a Formspree endpoint for the contact form
- [ ] (Optional) Add your X/Twitter URL in `content.js` → `socials.twitter`
- [ ] (Optional) Add screenshots to `docs/` and update this README

---

Built with React, Tailwind &amp; Framer Motion.
