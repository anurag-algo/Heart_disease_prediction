import { useState } from 'react'
import { HeartPulse, Menu, X } from 'lucide-react'

const links = [
  ['Home', '#home'],
  ['Prediction', '#prediction'],
  ['About', '#about'],
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <a href="#home" className="flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600">
          <span className="flex size-10 items-center justify-center rounded-xl bg-sky-700 text-white">
            <HeartPulse size={22} aria-hidden="true" />
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">HeartCare <span className="text-sky-700">AI</span></span>
        </a>

        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 md:hidden"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-sm font-semibold text-slate-600 transition hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600">
              {label}
            </a>
          ))}
        </div>

        {open && (
          <div className="absolute left-4 right-4 top-[4.6rem] rounded-2xl border border-slate-200 bg-white p-3 shadow-xl md:hidden">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-sky-50">
                {label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}
