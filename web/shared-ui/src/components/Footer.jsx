function Footer({ brand, tagline }) {
  return (
    <footer className="bg-heading text-on-primary">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
        <p className="text-xl font-bold">{brand}</p>
        <p className="text-sm opacity-80">{tagline}</p>
        <p className="text-sm opacity-80">© 2026 {brand}. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer