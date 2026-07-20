import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { profile, quickFacts } from '../data/content'
import { withBase } from '../data/config'

function initials(name) {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
}

export default function About() {
  const [imgOk, setImgOk] = useState(true)

  return (
    <section id="about" className="relative scroll-mt-24 py-24">
      <div className="container-x">
        <SectionHeading index="01" eyebrow="About" title="Turning business goals into data strategy" />

        <div className="grid gap-10 md:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3"
          >
            <p className="text-lg leading-relaxed text-muted">{profile.bio}</p>
            <p className="mt-4 leading-relaxed text-muted">
              I lead end-to-end model development — from framing the problem to shipping and
              monitoring — with a focus on retrieval systems, forecasting, and customer, sales, and
              marketing analytics that leadership can act on.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {quickFacts.map((f, i) => (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="card-surface p-4"
                >
                  <div className="font-display text-2xl font-bold text-fg sm:text-3xl">
                    {f.value}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-muted">{f.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Portrait / monogram card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2"
          >
            <div className="card-surface relative overflow-hidden p-2">
              <div className="grid-texture relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-line bg-surface-2">
                {/* Drop a square-ish photo at public/profile.jpg to replace the monogram. */}
                {imgOk ? (
                  <img
                    src={withBase('/profile.jpg')}
                    alt={profile.name}
                    onError={() => setImgOk(false)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 grid place-items-center">
                    <div
                      className="font-display text-7xl font-bold text-fg/90"
                      style={{ textShadow: '0 0 40px rgb(var(--c-accent-500) / 0.4)' }}
                    >
                      {initials(profile.name)}
                    </div>
                  </div>
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base/70 via-transparent to-transparent" />
              </div>
              <div className="flex items-center justify-between px-3 py-3">
                <span className="font-mono text-xs text-muted">{profile.role}</span>
                <span className="font-mono text-xs text-accent-400">/ ML · GenAI</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
