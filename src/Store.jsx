import { useState } from 'react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Card from './Card.jsx'
import Cart from './Cart.jsx'
import { loadData } from './loadData.js'
import { addToCart, removeFromCart, updateQuantity, clearCart } from './cartFunction.js'

function Store() {
  const products = loadData()
  const [cart, setCart] = useState([])

  const cartCount = cart.reduce((count, item) => count + item.quantity, 0)

  const handleAddToCart = (product) => {
    setCart((prev) => addToCart(prev, product))
  }

  const handleUpdateQuantity = (productId, quantity) => {
    setCart((prev) => updateQuantity(prev, productId, quantity))
  }

  const handleRemove = (productId) => {
    setCart((prev) => removeFromCart(prev, productId))
  }

  const handleClear = () => {
    setCart(clearCart())
  }

  return (
    <>
      <Header cartCount={cartCount} />
      <main style={{ flex: 1, padding: '2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '0.5rem' }}>
            Mini Store
          </h1>
          <p style={{ color: '#6b7280', marginBottom: '2rem' }}>
            Welcome to our mini store. Browse products below.
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {products.map((product) => (
              <Card key={product.id} product={product} onAddToCart={handleAddToCart} />
            ))}
          </div>
        </div>
      </main>
      <Cart
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemove}
        onClear={handleClear}
      />
      <Footer />
    </>
  )
}

export default Store
