import { useState } from 'react'
import { money } from '../lib/format.js'

function ProductRow({ product, onAdd }) {
  const [qty, setQty] = useState(1)

  return (
    <div className="flex items-center gap-4 border-b border-gray-200 py-4">
      <div className="flex-1">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-medium text-gray-900">{product.name}</h3>
          <span className="font-mono text-sm text-gray-900">
            {money(product.price)}
          </span>
        </div>
        <p className="mt-0.5 text-sm text-gray-500">{product.description}</p>
        <p className="mt-0.5 font-mono text-xs text-gray-400">{product.sku}</p>
      </div>

      <div className="flex items-center gap-2">
        <label className="sr-only" htmlFor={`qty-${product.id}`}>
          Quantity for {product.name}
        </label>
        <input
          id={`qty-${product.id}`}
          type="number"
          min="1"
          value={qty}
          onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
          className="w-16 rounded border border-gray-300 bg-white px-2 py-1 text-center text-sm text-gray-900 focus:border-gray-900 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => onAdd(product.id, qty)}
          className="rounded bg-gray-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-gray-700 active:bg-gray-800"
        >
          Add
        </button>
      </div>
    </div>
  )
}

export default function ProductList({ products, onAdd }) {
  return (
    <section>
      <h2 className="mb-2 text-lg font-semibold text-gray-900">Products</h2>
      <div>
        {products.map((product) => (
          <ProductRow key={product.id} product={product} onAdd={onAdd} />
        ))}
      </div>
    </section>
  )
}
