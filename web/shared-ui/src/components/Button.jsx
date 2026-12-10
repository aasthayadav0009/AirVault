function Button({ label, onClick, type = 'button' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="bg-primary hover:bg-primary-hover text-on-primary font-semibold px-6 py-2 rounded-lg transition active:scale-95"
    >
      {label}
    </button>
  )
}

export default Button