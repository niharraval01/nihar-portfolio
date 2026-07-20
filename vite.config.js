import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// On GitHub Pages a project site is served from https://<user>.github.io/<repo>/,
// so assets must be prefixed with the repo name. The deploy workflow sets
// BASE_PATH to "/<repo>/" automatically. Locally it's unset, so base is "/".
// (If you deploy to a <user>.github.io user-site repo, set BASE_PATH="/" — see README.)
const base = process.env.BASE_PATH || '/'

// https://vitejs.dev/config/
export default defineConfig({
  base,
  plugins: [react()],
})
