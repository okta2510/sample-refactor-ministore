function Header({ cartCount = 0 }) {
  return (
    <header
      style={{
        padding: '1rem 2rem',
        borderBottom: '1px solid #eee',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        backgroundColor: '#fff',
        zIndex: 10,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ fontSize: '1.5rem' }}>🛍️</span>
        <h1 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Mini Store</h1>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.5rem 1rem',
          border: '1px solid #e5e7eb',
          borderRadius: '0.375rem',
          backgroundColor: '#f9fafb',
        }}
      >
        <span style={{ fontSize: '1.25rem' }}>🛒</span>
        <span style={{ fontWeight: '500' }}>Cart</span>
        <span
          style={{
            backgroundColor: '#2563eb',
            color: '#fff',
            borderRadius: '50%',
            width: '1.25rem',
            height: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.75rem',
            fontWeight: '600',
          }}
        >
          {cartCount}
        </span>
      </div>
    </header>
  )
}

export default Header
