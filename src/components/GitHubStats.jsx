import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import GitHubCalendar from 'react-github-calendar'
import { Star, GitFork, Users, BookMarked, Github, AlertCircle, ExternalLink } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { GITHUB_USERNAME, hasGitHubUsername } from '../data/config'

const calendarTheme = {
  dark: ['#161925', '#1e3a8a', '#2563eb', '#3b82f6', '#60a5fa'],
  light: ['#eef2f7', '#bfdbfe', '#60a5fa', '#3b82f6', '#1d4ed8'],
}

function StatCard({ icon: Icon, value, label }) {
  return (
    <div className="card-surface flex items-center gap-3 p-4">
      <span className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-surface-2 text-accent-400">
        <Icon size={18} />
      </span>
      <div>
        <div className="font-display text-xl font-bold leading-none text-fg">{value}</div>
        <div className="mt-1 text-xs text-muted">{label}</div>
      </div>
    </div>
  )
}

export default function GitHubStats({ theme = 'dark' }) {
  const [state, setState] = useState({ loading: true, error: null, user: null, repos: [] })

  useEffect(() => {
    if (!hasGitHubUsername) {
      setState({ loading: false, error: 'no-username', user: null, repos: [] })
      return
    }
    let cancelled = false
    async function load() {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`),
        ])
        if (!uRes.ok) throw new Error(uRes.status === 403 ? 'rate-limit' : 'not-found')
        const user = await uRes.json()
        const repos = rRes.ok ? await rRes.json() : []
        if (!cancelled) setState({ loading: false, error: null, user, repos })
      } catch (e) {
        if (!cancelled)
          setState({ loading: false, error: e.message || 'error', user: null, repos: [] })
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  const { loading, error, user, repos } = state
  const totalStars = repos.reduce((s, r) => s + (r.stargazers_count || 0), 0)
  const topRepos = [...repos]
    .filter((r) => !r.fork)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 4)

  return (
    <section id="github" className="relative scroll-mt-24 py-24">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="GitHub"
          title="Live from GitHub"
          description="Public activity pulled straight from the GitHub API."
        />

        {error === 'no-username' ? (
          <div className="card-surface flex items-start gap-3 p-6 text-sm text-muted">
            <AlertCircle size={18} className="mt-0.5 shrink-0 text-accent-400" />
            <div>
              <p className="text-fg">GitHub username not set yet.</p>
              <p className="mt-1">
                Add <code className="font-mono text-accent-300">VITE_GITHUB_USERNAME</code> to your{' '}
                <code className="font-mono text-accent-300">.env</code> file (and to Vercel&apos;s
                environment variables) to light up this section.
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Stats strip */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {loading ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="card-surface h-[76px] animate-pulse p-4" />
                ))
              ) : error ? (
                <div className="col-span-full card-surface flex items-center gap-3 p-5 text-sm text-muted">
                  <AlertCircle size={18} className="text-accent-400" />
                  {error === 'rate-limit'
                    ? 'GitHub API rate limit hit (60 req/hr unauthenticated). Try again shortly, or add a token — see the README.'
                    : `Couldn't load @${GITHUB_USERNAME}. Double-check the username.`}
                </div>
              ) : (
                <>
                  <StatCard icon={BookMarked} value={user.public_repos} label="Public repos" />
                  <StatCard icon={Users} value={user.followers} label="Followers" />
                  <StatCard icon={Star} value={totalStars} label="Total stars" />
                  <StatCard icon={GitFork} value={user.following} label="Following" />
                </>
              )}
            </div>

            {/* Contribution calendar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="card-surface mt-4 overflow-x-auto p-6"
            >
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-400">
                <Github size={14} /> Contributions
              </div>
              <GitHubCalendar
                username={GITHUB_USERNAME}
                colorScheme={theme}
                theme={calendarTheme}
                blockSize={12}
                blockMargin={4}
                fontSize={12}
              />
            </motion.div>

            {/* Top repos */}
            {topRepos.length > 0 && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {topRepos.map((repo, i) => (
                  <motion.a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.06 }}
                    className="group card-surface flex flex-col p-5 transition-colors hover:border-accent-500/40"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display font-semibold text-fg group-hover:text-accent-300">
                        {repo.name}
                      </span>
                      <ExternalLink size={15} className="text-muted group-hover:text-accent-400" />
                    </div>
                    <p className="mt-1.5 line-clamp-2 min-h-[2.5rem] text-sm text-muted">
                      {repo.description || 'No description provided.'}
                    </p>
                    <div className="mt-3 flex items-center gap-4 font-mono text-xs text-muted">
                      {repo.language && (
                        <span className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-accent-500" />
                          {repo.language}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Star size={12} /> {repo.stargazers_count}
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork size={12} /> {repo.forks_count}
                      </span>
                    </div>
                  </motion.a>
                ))}
              </div>
            )}

            {/* Readme-stats image cards (render even if API is rate-limited) */}
            {hasGitHubUsername && (
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div className="card-surface flex items-center justify-center overflow-hidden p-4">
                  <img
                    alt="GitHub stats"
                    loading="lazy"
                    className="w-full max-w-md"
                    src={`https://github-readme-stats.vercel.app/api?username=${GITHUB_USERNAME}&show_icons=true&hide_border=true&bg_color=00000000&title_color=3B82F6&icon_color=22D3EE&text_color=8A90A2&hide_title=true`}
                  />
                </div>
                <div className="card-surface flex items-center justify-center overflow-hidden p-4">
                  <img
                    alt="Top languages"
                    loading="lazy"
                    className="w-full max-w-md"
                    src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${GITHUB_USERNAME}&layout=compact&hide_border=true&bg_color=00000000&title_color=3B82F6&text_color=8A90A2`}
                  />
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
