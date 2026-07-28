function Footer() {
  return (
    <footer
      style={{
        padding: '1rem 2rem',
        borderTop: '1px solid #eee',
        textAlign: 'center',
        fontSize: '0.875rem',
        color: '#666',
      }}
    >
      <p>© {new Date().getFullYear()} Mini Store. All rights reserved.</p>
      <nav style={{ marginTop: '0.5rem' }}>
        <a href="#" style={{ margin: '0 0.5rem', color: '#666' }}>About</a>
        <a href="#" style={{ margin: '0 0.5rem', color: '#666' }}>Contact</a>
        <a href="#" style={{ margin: '0 0.5rem', color: '#666' }}>Privacy</a>
      </nav>
    </footer>
  )
}

export default Footer
