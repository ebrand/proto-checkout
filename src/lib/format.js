export const TAX_RATE = 0.08

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

export function money(value) {
  return usd.format(value)
}

// Derive line items + totals from the cart map and the product catalog.
// cart is { [productId]: qty }.
export function summarize(cart, products) {
  const byId = Object.fromEntries(products.map((p) => [p.id, p]))

  const lines = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const product = byId[id]
      return { product, qty, lineTotal: product.price * qty }
    })

  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0)
  const tax = subtotal * TAX_RATE
  const shipping = 0
  const total = subtotal + tax + shipping

  return { lines, subtotal, tax, shipping, total }
}
