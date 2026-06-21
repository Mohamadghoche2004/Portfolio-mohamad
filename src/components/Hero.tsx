import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute -right-32 bottom-1/4 h-80 w-80 rounded-full bg-accent/8 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(201,169,98,0.06)_0%,_transparent_60%)]" />
      </div>

      <div className="section-padding relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="order-2 lg:order-1"
        >
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Portfolio
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            {profile.name.split(' ').map((word, i) => (
              <span key={word}>
                {i === 2 ? (
                  <span className="gold-gradient">{word} </span>
                ) : (
                  `${word} `
                )}
              </span>
            ))}
          </h1>
          <p className="mt-4 text-lg text-zinc-400 md:text-xl">{profile.title}</p>

          <div className="mt-6 flex items-center gap-2 text-zinc-500">
            <MapPin size={16} className="text-accent" />
            <span className="text-sm">{profile.location}</span>
          </div>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-zinc-400">
            Building scalable full-stack applications with React, Next.js, and Node.js — from
            real-time WebSocket features to cross-platform mobile apps.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-accent px-7 py-3 text-sm font-semibold text-surface transition hover:bg-accent-light"
            >
              View My Work
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 rounded-full border border-white/10 px-7 py-3 text-sm font-medium text-zinc-300 transition hover:border-accent/40 hover:text-accent"
            >
              <Mail size={16} />
              Get In Touch
            </a>
          </div>

          <div className="mt-10 flex gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-lg border border-white/5 bg-surface-card p-3 text-zinc-400 transition hover:border-accent/30 hover:text-accent"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
            <a
              href="https://github.com/Mohamadghoche2004"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/5 bg-surface-card p-3 text-zinc-400 transition hover:border-accent/30 hover:text-accent"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/mohamad-al-ghoche-12b6a12ab/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/5 bg-surface-card p-3 text-zinc-400 transition hover:border-accent/30 hover:text-accent"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="order-1 flex justify-center lg:order-2"
        >
          <div className="relative">
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-accent/20 via-transparent to-accent/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface-card shadow-2xl">
              <img
                src={profile.image}
                alt={profile.name}
                className="aspect-[3/4] w-72 object-cover object-top sm:w-80 lg:w-96"
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface-card to-transparent" />
            </div>
            <div className="absolute -bottom-4 -right-4 rounded-xl border border-accent/20 bg-surface-elevated px-5 py-3 shadow-xl">
              <p className="text-2xl font-bold text-accent">3+</p>
              <p className="text-xs text-zinc-500">Years Experience</p>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-zinc-600 transition hover:text-accent"
        aria-label="Scroll to about"
      >
        <ArrowDown size={24} className="animate-bounce" />
      </motion.a>
    </section>
  )
}
