import { useState } from 'react'

function Header({ logo, links = [] }) {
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

        <button onClick={() => setOpen(!open)} className="md:hidden text-2xl text-heading">
          {open ? '✕' : '☰'}
        </button>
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