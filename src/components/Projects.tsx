import { motion } from 'framer-motion'
import { projects } from '../data/portfolio'

export default function Projects() {
  return (
    <section id="projects" className="section-padding bg-surface-card/50">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Portfolio
          </p>
          <h2 className="section-title">Featured Projects</h2>
          <p className="mt-4 max-w-2xl text-zinc-400">
            A selection of full-stack applications, SaaS platforms, and digital products I've
            built across web and mobile.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group flex flex-col rounded-xl border border-white/5 bg-surface-elevated p-6 transition hover:border-accent/25 hover:shadow-lg hover:shadow-accent/5"
            >
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-white transition group-hover:text-accent">
                  {project.name}
                </h3>
                <p className="text-sm text-zinc-500">{project.subtitle}</p>
              </div>

              <p className="mb-6 flex-1 text-sm leading-relaxed text-zinc-400">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/5 bg-surface px-3 py-1 text-xs text-zinc-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
