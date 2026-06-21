import { motion } from 'framer-motion'
import { GraduationCap, Languages } from 'lucide-react'
import { profile, education, languages } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="section-padding bg-surface-card/50">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-accent">
            About Me
          </p>
          <h2 className="section-title">Who I Am</h2>
        </motion.div>

        <div className="mt-12 grid gap-12 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <p className="text-lg leading-relaxed text-zinc-400">{profile.summary}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="rounded-xl border border-white/5 bg-surface-elevated p-6">
              <div className="mb-4 flex items-center gap-3">
                <GraduationCap className="text-accent" size={22} />
                <h3 className="font-semibold text-white">Education</h3>
              </div>
              <p className="font-medium text-zinc-300">{education.degree}</p>
              <p className="mt-1 text-sm text-zinc-500">{education.institution}</p>
              <p className="mt-1 text-sm text-accent">{education.period}</p>
            </div>

            <div className="rounded-xl border border-white/5 bg-surface-elevated p-6">
              <div className="mb-4 flex items-center gap-3">
                <Languages className="text-accent" size={22} />
                <h3 className="font-semibold text-white">Languages</h3>
              </div>
              <ul className="space-y-3">
                {languages.map((lang) => (
                  <li
                    key={lang.name}
                    className="flex items-center justify-between gap-4 text-sm max-[374px]:flex-col max-[374px]:items-start max-[374px]:gap-1"
                  >
                    <span className="font-medium text-zinc-300">{lang.name}</span>
                    <span className="text-zinc-500 min-[375px]:text-right">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
