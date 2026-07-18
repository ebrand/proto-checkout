import { useMemo, useState } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import products from './data/products.json'
import initialCart from './data/cart.json'
import { summarize } from './lib/format.js'
import ProductList from './components/ProductList.jsx'
import Cart from './components/Cart.jsx'
import OrderSummary from './components/OrderSummary.jsx'

// Seed the { [id]: qty } map from the fake cart data.
function seedCart() {
  const map = {}
  for (const item of initialCart) {
    map[item.id] = (map[item.id] || 0) + item.qty
  }
  return map
}

export default function App() {
  const navigate = useNavigate()
  const [cart, setCart] = useState(seedCart)
  const [placed, setPlaced] = useState(null)
  const [orderSeq, setOrderSeq] = useState(1)

  const summary = useMemo(() => summarize(cart, products), [cart])

  function addToCart(id, qty) {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + qty }))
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
    if (summary.lines.length === 0) return
    // Freeze the current summary into an immutable order snapshot so the
    // summary page keeps rendering it after the cart is cleared.
    setPlaced({
      ...summary,
      orderId: `ORD-${String(orderSeq).padStart(4, '0')}`,
      placedAt: new Date().toLocaleString(),
    })
    setOrderSeq((n) => n + 1)
    setCart({})
    navigate('/summary')
  }

  function newOrder() {
    setPlaced(null)
    setCart(seedCart())
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="border-b border-gray-200 px-6 py-4">
        <h1 className="text-xl font-bold tracking-tight">Proto Checkout</h1>
        <p className="text-sm text-gray-500">
          Prototype — grayscale, fake data, no real transactions.
        </p>
      </header>

      <Routes>
        <Route
          path="/"
          element={
            <div className="mx-auto grid max-w-6xl grid-cols-1 lg:grid-cols-[1fr_360px]">
              <main className="px-6 py-6">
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
          }
        />
        <Route
          path="/summary"
          element={
            // No order in memory (e.g. a direct hit or reload of /summary) —
            // there's nothing to show, so bounce back to the shop.
            placed ? (
              <OrderSummary order={placed} onNewOrder={newOrder} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
