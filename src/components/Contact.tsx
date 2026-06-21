import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-surface-card/50">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Contact
          </p>
          <h2 className="section-title">Let's Work Together</h2>
          <p className="mx-auto mt-4 max-w-xl text-zinc-400">
            Open to full-time roles, freelance projects, and collaborations. Reach out and let's
            build something great.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-12 max-w-2xl"
        >
          <div className="grid gap-4 md:grid-cols-3">
            <a
              href={`mailto:${profile.email}`}
              className="flex min-w-0 w-full flex-col items-center gap-3 rounded-xl border border-white/5 bg-surface-elevated p-6 transition hover:border-accent/30"
            >
              <Mail className="shrink-0 text-accent" size={24} />
              <span className="text-xs text-zinc-500">Email</span>
              <span className="w-full max-w-full break-all text-center text-sm font-medium text-zinc-300">
                {profile.email}
              </span>
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, '')}`}
              className="flex min-w-0 w-full flex-col items-center gap-3 rounded-xl border border-white/5 bg-surface-elevated p-6 transition hover:border-accent/30"
            >
              <Phone className="shrink-0 text-accent" size={24} />
              <span className="text-xs text-zinc-500">Phone</span>
              <span className="text-center text-sm font-medium text-zinc-300">{profile.phone}</span>
            </a>
            <div className="flex min-w-0 w-full flex-col items-center gap-3 rounded-xl border border-white/5 bg-surface-elevated p-6">
              <MapPin className="text-accent" size={24} />
              <span className="text-xs text-zinc-500">Location</span>
              <span className="text-sm font-medium text-zinc-300">{profile.location}</span>
            </div>
          </div>

          <div className="mt-8 text-center">
            <a
              href={`mailto:${profile.email}?subject=Portfolio%20Inquiry`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-surface transition hover:bg-accent-light"
            >
              <Send size={16} />
              Send a Message
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
