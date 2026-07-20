import { Mail, Linkedin, Github, ArrowUp } from 'lucide-react'
import { profile } from '../data/content'
import { GITHUB_USERNAME, hasGitHubUsername } from '../data/config'

export default function Footer() {
  const year = new Date().getFullYear()
  const githubUrl = hasGitHubUsername
    ? `https://github.com/${GITHUB_USERNAME}`
    : profile.socials.github

  return (
    <footer className="border-t border-line py-10">
      <div className="container-x flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <div className="font-display font-semibold text-fg">{profile.name}</div>
          <p className="mt-1 text-xs text-muted">
            © {year} · Built with React, Tailwind &amp; Framer Motion
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-muted transition-colors hover:text-fg"
          >
            <Mail size={16} />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-muted transition-colors hover:text-fg"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-muted transition-colors hover:text-fg"
          >
            <Github size={16} />
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="ml-1 grid h-9 w-9 place-items-center rounded-lg border border-accent-500/40 bg-accent-500/10 text-accent-300 transition-colors hover:bg-accent-500/20"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
