function Modal({ isOpen, title, onClose, children }) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-overlay px-4"
      onClick={onClose}
    >
      {/* Andar click karne par modal band na ho */}
      <div
        className="w-full max-w-md bg-card rounded-xl shadow-lg p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-heading">{title}</h2>
          <button onClick={onClose} className="text-2xl text-muted" aria-label="Close">
            ✕
          </button>
        </div>

        {children}
      </div>
    </div>
  )
}

export default Modal