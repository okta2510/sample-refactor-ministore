import Button from './Button.jsx'
import {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  getCartTotal,
} from '../store/cartFunction.js'

function Cart({ items, onUpdateQuantity, onRemove, onClear }) {
  if (items.length === 0) {
    return (
      <div
        style={{
          padding: '2rem',
          textAlign: 'center',
          borderTop: '1px solid #eee',
        }}
      >
        <p style={{ color: '#6b7280' }}>Your cart is empty.</p>
      </div>
    )
  }

  const total = getCartTotal(items)

  return (
    <div
      style={{
        padding: '2rem',
        borderTop: '1px solid #eee',
        backgroundColor: '#f9fafb',
      }}
    >
      <div
        style={{
          maxWidth: '800px',
          margin: '0 auto',
        }}
      >
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>
          Shopping Cart
        </h2>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem',
                border: '1px solid #e5e7eb',
                borderRadius: '0.375rem',
                backgroundColor: '#fff',
              }}
            >
              <div>
                <h4 style={{ fontWeight: '500' }}>{item.name}</h4>
                <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                  ${item.price.toFixed(2)} each
                </p>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <Button
                  variant="secondary"
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >
                  -
                </Button>
                <span style={{ minWidth: '2rem', textAlign: 'center', fontWeight: '500' }}>
                  {item.quantity}
                </span>
                <Button
                  variant="secondary"
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => onRemove(item.id)}
                  style={{ marginLeft: '0.5rem', color: '#dc2626' }}
                >
                  Remove
                </Button>
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            marginTop: '1.5rem',
            padding: '1rem',
            borderTop: '2px solid #e5e7eb',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <span style={{ fontSize: '1.125rem', fontWeight: '500' }}>Total: </span>
            <span style={{ fontSize: '1.25rem', fontWeight: '700', color: '#2563eb' }}>
              ${total.toFixed(2)}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Button variant="secondary" onClick={onClear}>
              Clear Cart
            </Button>
            <Button variant="primary" onClick={() => alert('Checkout coming soon!')}>
              Checkout
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
