import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { skillGroups, marqueeSkills } from '../data/content'

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-24">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="The stack I build with"
          description="Grouped by where they sit in the pipeline — from modeling to retrieval to deployment."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: gi * 0.06 }}
              className="card-surface p-5"
            >
              <h3 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-400">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: gi * 0.06 + si * 0.03 }}
                    className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 text-sm text-fg/85 transition-colors hover:border-accent-500/50 hover:text-fg"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Marquee */}
      <div className="relative mt-14 overflow-hidden border-y border-line py-5">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-base to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-base to-transparent" />
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...marqueeSkills, ...marqueeSkills].map((s, i) => (
            <span
              key={i}
              className="font-mono text-sm uppercase tracking-[0.15em] text-muted"
            >
              {s}
              <span className="ml-10 text-accent-500/50">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
