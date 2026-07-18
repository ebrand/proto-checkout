import { money, TAX_RATE } from '../lib/format.js'

function TotalsRow({ label, value, strong }) {
  return (
    <div
      className={`flex justify-between ${
        strong ? 'text-base font-semibold text-gray-900' : 'text-sm text-gray-600'
      }`}
    >
      <span>{label}</span>
      <span className="font-mono">{value}</span>
    </div>
  )
}

export default function Cart({ summary, onSetQty, onRemove, onCheckout }) {
  const { lines, subtotal, tax, shipping, total } = summary
  const empty = lines.length === 0

  return (
    <aside className="flex h-full flex-col border-l border-gray-200 bg-gray-50">
      <div className="border-b border-gray-200 px-5 py-4">
        <h2 className="text-lg font-semibold text-gray-900">Cart</h2>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        {empty ? (
          <p className="text-sm text-gray-500">Your cart is empty.</p>
        ) : (
          <ul className="space-y-4">
            {lines.map(({ product, qty, lineTotal }) => (
              <li key={product.id} className="flex gap-3">
                <div className="flex-1">
                  <div className="flex justify-between gap-2">
                    <span className="text-sm font-medium text-gray-900">
                      {product.name}
                    </span>
                    <span className="font-mono text-sm text-gray-900">
                      {money(lineTotal)}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <input
                      type="number"
                      min="0"
                      value={qty}
                      onChange={(e) =>
                        onSetQty(product.id, Math.max(0, Number(e.target.value) || 0))
                      }
                      className="w-14 rounded border border-gray-300 bg-white px-2 py-0.5 text-center text-xs text-gray-900 focus:border-gray-900 focus:outline-none"
                    />
                    <span className="font-mono text-xs text-gray-400">
                      @ {money(product.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      className="ml-auto text-xs text-gray-500 underline hover:text-gray-900"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="space-y-2 border-t border-gray-200 px-5 py-4">
        <TotalsRow label="Subtotal" value={money(subtotal)} />
        <TotalsRow label={`Tax (${Math.round(TAX_RATE * 100)}%)`} value={money(tax)} />
        <TotalsRow
          label="Shipping"
          value={shipping === 0 ? 'Free' : money(shipping)}
        />
        <div className="pt-2">
          <TotalsRow label="Total" value={money(total)} strong />
        </div>
        <button
          type="button"
          disabled={empty}
          onClick={onCheckout}
          className="mt-2 w-full rounded bg-gray-900 py-2.5 text-sm font-semibold text-white hover:bg-gray-700 active:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          Checkout
        </button>
      </div>
    </aside>
  )
}
