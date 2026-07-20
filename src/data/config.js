// Resolves the GitHub username used by the live GitHub section.
// Set VITE_GITHUB_USERNAME in your .env (locally) and in Vercel's dashboard.
// Falls back to the placeholder below only if the env var is missing.
export const GITHUB_USERNAME =
  import.meta.env.VITE_GITHUB_USERNAME || 'PASTE_YOUR_GITHUB_USERNAME'

export const hasGitHubUsername =
  GITHUB_USERNAME && GITHUB_USERNAME !== 'PASTE_YOUR_GITHUB_USERNAME'

// Prefixes a public asset path with Vite's base URL so links work whether the
// site is served from the domain root (local/Vercel) or a GitHub Pages subpath
// like /your-repo/. Usage: withBase('/resume.pdf').
export const withBase = (path) =>
  `${import.meta.env.BASE_URL}${String(path).replace(/^\//, '')}`
