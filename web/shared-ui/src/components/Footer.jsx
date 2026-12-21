function Footer({ brand, tagline, businessName, abn, address }) {
  return (
    <footer className="bg-heading text-on-primary">
      <div className="max-w-6xl mx-auto px-4 py-8 grid gap-6 sm:grid-cols-2 text-center sm:text-left">
        <div>
          <p className="text-xl font-bold">{brand}</p>
          <p className="text-sm opacity-80 mt-1">{tagline}</p>
        </div>

        <div className="text-sm opacity-80 space-y-1 sm:text-right">
          <p>{businessName}</p>
          <p>ABN: {abn}</p>
          <p>{address}</p>
        </div>
      </div>

      <p className="text-center text-sm opacity-80 pb-6">
        © 2026 {brand}. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer