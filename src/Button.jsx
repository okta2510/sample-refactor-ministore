function Button({ variant = 'primary', onClick, children, disabled = false }) {
  const baseStyles = {
    padding: '0.5rem 1rem',
    border: 'none',
    borderRadius: '0.375rem',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontWeight: '500',
    opacity: disabled ? 0.6 : 1,
    transition: 'opacity 0.2s',
  }

  const variants = {
    primary: {
      backgroundColor: '#2563eb',
      color: '#ffffff',
    },
    secondary: {
      backgroundColor: '#e5e7eb',
      color: '#374151',
    },
  }

  return (
    <button
      style={{ ...baseStyles, ...variants[variant] }}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}

export default Button
