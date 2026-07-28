import Button from './Button.jsx'

function Card({ product, onAddToCart }) {
  return (
    <div
      style={{
        border: '1px solid #e5e7eb',
        borderRadius: '0.5rem',
        padding: '1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        backgroundColor: '#fff',
        transition: 'box-shadow 0.2s',
      }}
    >
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: '100%',
          height: '160px',
          objectFit: 'cover',
          borderRadius: '0.375rem',
          backgroundColor: '#f3f4f6',
        }}
      />
      <div>
        <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.25rem' }}>
          {product.name}
        </h3>
        <p
          style={{
            fontSize: '0.875rem',
            color: '#6b7280',
            marginBottom: '0.5rem',
          }}
        >
          {product.description}
        </p>
        <p style={{ fontSize: '1.125rem', fontWeight: '700', color: '#2563eb' }}>
          ${product.price.toFixed(2)}
        </p>
      </div>
      <Button variant="primary" onClick={() => onAddToCart(product)}>
        Add to Cart
      </Button>
    </div>
  )
}

export default Card
