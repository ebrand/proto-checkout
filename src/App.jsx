import { useMemo, useState } from 'react'
import products from './data/products.json'
import initialCart from './data/cart.json'
import { summarize, money } from './lib/format.js'
import ProductList from './components/ProductList.jsx'
import Cart from './components/Cart.jsx'

// Seed the { [id]: qty } map from the fake cart data.
function seedCart() {
  const map = {}
  for (const item of initialCart) {
    map[item.id] = (map[item.id] || 0) + item.qty
  }
  return map
}

export default function App() {
  const [cart, setCart] = useState(seedCart)
  const [placed, setPlaced] = useState(null)

  const summary = useMemo(() => summarize(cart, products), [cart])

  function addToCart(id, qty) {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + qty }))
    setPlaced(null)
  }

  function setQty(id, qty) {
    setCart((prev) => {
      if (qty <= 0) {
        const next = { ...prev }
        delete next[id]
        return next
      }
      return { ...prev, [id]: qty }
    })
  }

  function removeFromCart(id) {
    setCart((prev) => {
      const next = { ...prev }
      delete next[id]
      return next
    })
  }

  function checkout() {
    setPlaced({ total: summary.total, count: summary.lines.length })
    setCart({})
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="border-b border-gray-200 px-6 py-4">
        <h1 className="text-xl font-bold tracking-tight">Proto Checkout</h1>
        <p className="text-sm text-gray-500">
          Prototype — grayscale, fake data, no real transactions.
        </p>
      </header>

      <div className="mx-auto grid max-w-6xl grid-cols-1 lg:grid-cols-[1fr_360px]">
        <main className="px-6 py-6">
          {placed && (
            <div className="mb-6 rounded border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-700">
              Order placed — {placed.count} item{placed.count === 1 ? '' : 's'} for{' '}
              <span className="font-mono font-semibold">{money(placed.total)}</span>.
              This is a prototype; nothing was charged.
            </div>
          )}
          <ProductList products={products} onAdd={addToCart} />
        </main>

        <div className="lg:sticky lg:top-0 lg:h-screen">
          <Cart
            summary={summary}
            onSetQty={setQty}
            onRemove={removeFromCart}
            onCheckout={checkout}
          />
        </div>
      </div>
    </div>
  )
}
