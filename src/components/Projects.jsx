import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Github, ExternalLink, Lock, ArrowUpRight } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { projects } from '../data/content'

function ProjectCard({ project, i }) {
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 })

  function onMove(e) {
    const rect = ref.current.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  function onLeave() {
    mx.set(0)
    my.set(0)
  }

  const hasLinks = project.repo || project.demo

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: i * 0.08 }}
      style={{ perspective: 1000 }}
    >
      <motion.article
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="group card-surface relative flex h-full flex-col p-6 transition-shadow hover:shadow-glow"
      >
        <div className="flex items-start justify-between gap-3">
          <span className="font-mono text-xs uppercase tracking-wider text-accent-400">
            {project.category}
          </span>
          {project.metric && (
            <div className="text-right">
              <div className="font-display text-xl font-bold leading-none text-fg">
                {project.metric.value}
              </div>
              <div className="mt-0.5 text-[11px] leading-tight text-muted">
                {project.metric.label}
              </div>
            </div>
          )}
        </div>

        <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-fg">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>

        <ul className="mt-4 space-y-1.5">
          {project.highlights.map((h, hi) => (
            <li key={hi} className="flex gap-2 text-sm text-muted">
              <ArrowUpRight size={14} className="mt-0.5 shrink-0 text-accent-500" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-line bg-surface-2 px-2 py-0.5 font-mono text-xs text-fg/75"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-3 border-t border-line pt-4">
          {hasLinks ? (
            <>
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
                >
                  <Github size={15} /> Code
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
                >
                  <ExternalLink size={15} /> Live demo
                </a>
              )}
            </>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
              <Lock size={13} />
              {project.proprietary ? `Proprietary · ${project.proprietary}` : 'Private project'}
            </span>
          )}
        </div>
      </motion.article>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24 py-24">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Projects"
          title="Selected work"
          description="Production systems and applied ML. Company projects are proprietary — shown here with their stack and measured impact."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
