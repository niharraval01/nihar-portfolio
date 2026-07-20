import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, Send, Loader2, Check, Phone } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { profile, formspreeEndpoint } from '../data/content'
import { GITHUB_USERNAME, hasGitHubUsername } from '../data/config'

const githubUrl = hasGitHubUsername
  ? `https://github.com/${GITHUB_USERNAME}`
  : profile.socials.github

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  async function onSubmit(e) {
    e.preventDefault()
    if (!formspreeEndpoint) {
      // mailto fallback
      const subject = encodeURIComponent(`Portfolio message from ${form.name || 'someone'}`)
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('failed')
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const socials = [
    { icon: Mail, label: 'Email', href: `mailto:${profile.email}`, sub: profile.email },
    { icon: Linkedin, label: 'LinkedIn', href: profile.socials.linkedin, sub: 'Connect' },
    { icon: Github, label: 'GitHub', href: githubUrl, sub: hasGitHubUsername ? `@${GITHUB_USERNAME}` : 'Profile' },
    { icon: Phone, label: 'Phone', href: `tel:${profile.phone.replace(/\s/g, '')}`, sub: profile.phone },
  ]

  const inputBase =
    'w-full rounded-xl border border-line bg-surface-2 px-4 py-3 text-sm text-fg placeholder:text-muted/70 outline-none transition-colors focus:border-accent-500/60'

  return (
    <section id="contact" className="relative scroll-mt-24 py-24">
      <div className="container-x">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Let's build something"
          description="Have a role, a problem, or an idea worth exploring? Send a note."
        />

        <div className="grid gap-6 md:grid-cols-5">
          {/* Form */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="card-surface space-y-4 p-6 md:col-span-3"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs text-muted">
                  Name
                </label>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={set('name')}
                  placeholder="Your name"
                  className={inputBase}
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs text-muted">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={set('email')}
                  placeholder="you@company.com"
                  className={inputBase}
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-xs text-muted">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={set('message')}
                placeholder="What would you like to talk about?"
                className={`${inputBase} resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center gap-2 rounded-xl bg-accent-500 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-accent-600 hover:shadow-glow disabled:opacity-60"
            >
              {status === 'sending' ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Sending…
                </>
              ) : status === 'sent' ? (
                <>
                  <Check size={16} /> Sent
                </>
              ) : (
                <>
                  <Send size={16} /> Send message
                </>
              )}
            </button>

            {status === 'sent' && (
              <p className="text-sm text-cyan">Thanks — I&apos;ll get back to you soon.</p>
            )}
            {status === 'error' && (
              <p className="text-sm text-red-400">
                Something went wrong. Email me directly at {profile.email}.
              </p>
            )}
            {!formspreeEndpoint && (
              <p className="text-xs text-muted">
                This form opens your mail app. To receive messages in your inbox, add a Formspree
                endpoint (see README).
              </p>
            )}
          </motion.form>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="grid content-start gap-3 md:col-span-2"
          >
            {socials.map(({ icon: Icon, label, href, sub }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="group card-surface flex items-center gap-4 p-4 transition-colors hover:border-accent-500/40"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-surface-2 text-accent-400 transition-colors group-hover:text-accent-300">
                  <Icon size={18} />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-fg">{label}</div>
                  <div className="truncate text-xs text-muted">{sub}</div>
                </div>
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
