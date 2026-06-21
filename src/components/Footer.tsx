import { profile } from '../data/portfolio'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5 px-6 py-8 md:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-zinc-500">
          © {year} {profile.name}. All rights reserved.
        </p>
        <p className="text-sm text-zinc-600">
          Built with <span className="text-accent">React</span> & Tailwind CSS
        </p>
      </div>
    </footer>
  )
}
