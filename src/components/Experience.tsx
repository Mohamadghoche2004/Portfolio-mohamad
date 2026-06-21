import { motion } from 'framer-motion'
import { Briefcase, MapPin } from 'lucide-react'
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Career
          </p>
          <h2 className="section-title">Work Experience</h2>
        </motion.div>

        <div className="relative mt-16">
          <div className="absolute left-0 top-0 hidden h-full w-px bg-gradient-to-b from-accent/40 via-accent/10 to-transparent md:left-8 md:block" />

          <div className="space-y-12">
            {experience.map((job, index) => (
              <motion.article
                key={`${job.company}-${job.period}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative md:pl-20"
              >
                <div className="absolute left-6 top-6 hidden h-4 w-4 rounded-full border-2 border-accent bg-surface md:block" />

                <div className="rounded-xl border border-white/5 bg-surface-card p-6 transition hover:border-accent/20 md:p-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="mb-2 flex items-center gap-2">
                        <Briefcase size={16} className="text-accent" />
                        <span className="text-sm font-medium text-accent">{job.role}</span>
                      </div>
                      <h3 className="text-xl font-semibold text-white">{job.company}</h3>
                      <div className="mt-1 flex items-center gap-1 text-sm text-zinc-500">
                        <MapPin size={14} />
                        {job.location}
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/10 bg-surface-elevated px-4 py-1.5 text-sm text-zinc-400">
                      {job.period}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {job.highlights.map((item) => (
                      <li
                        key={item.slice(0, 40)}
                        className="flex gap-3 text-sm leading-relaxed text-zinc-400"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
