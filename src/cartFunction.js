function addToCart(cart, product) {
  const existing = cart.find((item) => item.id === product.id)
  if (existing) {
    return cart.map((item) =>
      item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
    )
  }
  return [...cart, { ...product, quantity: 1 }]
}

function removeFromCart(cart, productId) {
  return cart.filter((item) => item.id !== productId)
}

function updateQuantity(cart, productId, quantity) {
  if (quantity <= 0) {
    return removeFromCart(cart, productId)
  }
  return cart.map((item) =>
    item.id === productId ? { ...item, quantity } : item
  )
}

function clearCart() {
  return []
}

function getCartTotal(cart) {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0)
}

export {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  getCartTotal,
}
