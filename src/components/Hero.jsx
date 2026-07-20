import { motion } from 'framer-motion'
import { ArrowRight, FileDown, MapPin, Mail } from 'lucide-react'
import AnimatedBackground from './AnimatedBackground'
import { profile } from '../data/content'
import { withBase } from '../data/config'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const roleWords = profile.tagline.split(' ')

  return (
    <section id="home" className="relative flex min-h-[92vh] items-center overflow-hidden pt-28">
      <AnimatedBackground />

      {/* soft top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, rgb(var(--c-accent-500) / 0.16), transparent)',
        }}
      />

      <div className="container-x relative">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1.5 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            <span className="font-mono text-xs tracking-wide text-muted">
              {profile.role} · Open to interesting problems
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={container}
            className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            {roleWords.map((word, i) => (
              <motion.span key={i} variants={item} className="inline-block">
                {word}
                {i < roleWords.length - 1 ? '\u00A0' : ''}
              </motion.span>
            ))}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-accent-500 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-accent-600 hover:shadow-glow"
            >
              View projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={withBase(profile.resumeUrl)}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface/60 px-5 py-3 text-sm font-semibold text-fg backdrop-blur-sm transition-colors hover:border-accent-500/50"
            >
              <FileDown size={16} />
              Download résumé
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-muted transition-colors hover:text-fg"
            >
              <Mail size={16} />
              Contact
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 flex items-center gap-2 font-mono text-xs text-muted"
          >
            <MapPin size={13} />
            {profile.location}
          </motion.div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-line p-1">
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1 rounded-full bg-accent-400"
          />
        </div>
      </motion.div>
    </section>
  )
}
