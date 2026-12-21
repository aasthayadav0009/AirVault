function CallButton({ phone, label = 'Call Now' }) {
  return (
    <a
      href={`tel:${phone}`}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-primary hover:bg-primary-hover text-on-primary font-semibold px-5 py-3 rounded-full shadow-lg transition active:scale-95"
    >
      <span>📞</span>
      <span>{label}</span>
    </a>
  )
}

export default CallButton