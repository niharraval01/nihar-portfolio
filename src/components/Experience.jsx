import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, GraduationCap } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { timeline } from '../data/content'

function Item({ entry, i }) {
  const isWork = entry.kind === 'work'
  const Icon = isWork ? Briefcase : GraduationCap

  return (
    <motion.li
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, delay: i * 0.05 }}
      className="relative pl-16"
    >
      {/* node */}
      <span className="absolute left-[18px] top-1 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full border border-line bg-surface text-accent-400">
        <Icon size={15} />
      </span>

      <div className="card-surface p-5 transition-colors hover:border-accent-500/40">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-semibold text-fg">{entry.title}</h3>
            <p className="text-sm text-accent-400">
              {entry.org}
              {entry.place ? <span className="text-muted"> · {entry.place}</span> : null}
            </p>
          </div>
          <span className="rounded-md border border-line bg-surface-2 px-2 py-1 font-mono text-xs text-muted">
            {entry.period}
          </span>
        </div>

        {entry.points.length > 0 && (
          <ul className="mt-4 space-y-2">
            {entry.points.map((p, pi) => (
              <li key={pi} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-500" />
                {p}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.li>
  )
}

export default function Experience() {
  const railRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start center', 'end center'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  return (
    <section id="experience" className="relative scroll-mt-24 py-24">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Experience"
          title="Where I've been"
          description="A working timeline of roles and education, most recent first."
        />

        <div ref={railRef} className="relative">
          {/* static rail */}
          <span className="absolute left-[18px] top-2 h-full w-px -translate-x-1/2 bg-line" />
          {/* animated fill */}
          <motion.span
            style={{ scaleY }}
            className="absolute left-[18px] top-2 h-full w-px origin-top -translate-x-1/2 bg-gradient-to-b from-accent-500 to-cyan"
          />

          <ul className="space-y-6">
            {timeline.map((entry, i) => (
              <Item key={`${entry.title}-${i}`} entry={entry} i={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
