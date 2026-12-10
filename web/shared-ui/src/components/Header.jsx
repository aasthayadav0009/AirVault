import { useState } from 'react'

function Header({ logo, links = [], phone }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-card shadow">
      <div className="max-w-6xl mx-auto h-16 px-4 flex items-center justify-between">
        <a href="/" className="text-2xl font-bold text-primary">
          {logo}
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <a key={link.path} href={link.path} className="text-label hover:text-primary">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${phone}`}
            className="bg-primary hover:bg-primary-hover text-on-primary font-semibold px-4 py-2 rounded-lg"
          >
            📞 <span className="hidden sm:inline">Call Now</span>
          </a>

          <button onClick={() => setOpen(!open)} className="md:hidden text-2xl text-heading">
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="md:hidden border-t border-border px-4 py-3 flex flex-col gap-3">
          {links.map((link) => (
            <a key={link.path} href={link.path} className="text-label hover:text-primary">
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

export default Header