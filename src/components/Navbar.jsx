import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X, FileDown } from 'lucide-react'
import { useActiveSection } from '../hooks/useActiveSection'
import { profile } from '../data/content'
import { withBase } from '../data/config'

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
]

const SECTION_IDS = ['home', ...LINKS.map((l) => l.id)]

export default function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-40 mt-3 px-3">
      <div className="mx-auto max-w-6xl">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 transition-all duration-300 sm:px-5 ${
            scrolled
              ? 'border border-line bg-base/70 py-2 shadow-card backdrop-blur-xl'
              : 'border border-transparent bg-transparent py-3'
          }`}
        >
        {/* Brand */}
        <a href="#home" className="group flex items-center gap-2.5" aria-label="Back to top">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-surface">
            <span className="h-2 w-2 rounded-full bg-accent-500 shadow-[0_0_10px] shadow-accent-500 transition-transform group-hover:scale-125" />
          </span>
          <span className="font-display text-sm font-semibold tracking-tight">
            {profile.name}
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="relative px-3 py-2 text-sm text-muted transition-colors hover:text-fg"
            >
              <span className={active === link.id ? 'text-fg' : ''}>{link.label}</span>
              {active === link.id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-3 -bottom-0.5 h-px bg-accent-400"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-muted transition-colors hover:text-fg"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            href={withBase(profile.resumeUrl)}
            download
            className="hidden items-center gap-1.5 rounded-lg border border-accent-500/40 bg-accent-500/10 px-3 py-2 text-sm font-medium text-accent-300 transition-colors hover:bg-accent-500/20 sm:flex"
          >
            <FileDown size={15} />
            Resume
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-fg md:hidden"
          >
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mt-2 overflow-hidden rounded-2xl border border-line bg-base/90 p-2 backdrop-blur-xl md:hidden"
          >
            {LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-4 py-3 text-sm transition-colors hover:bg-surface ${
                  active === link.id ? 'text-fg' : 'text-muted'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={withBase(profile.resumeUrl)}
              download
              onClick={() => setOpen(false)}
              className="mt-1 flex items-center gap-2 rounded-lg bg-accent-500/10 px-4 py-3 text-sm font-medium text-accent-300"
            >
              <FileDown size={15} /> Download résumé
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
      </div>
    </header>
  )
}
