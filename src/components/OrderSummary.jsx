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

// Renders a snapshot of a placed order. `order` is the frozen summary
// captured at checkout time (see App.checkout), not live cart state.
export default function OrderSummary({ order, onNewOrder }) {
  const { orderId, placedAt, lines, subtotal, tax, shipping, total } = order
  const itemCount = lines.reduce((sum, l) => sum + l.qty, 0)

  return (
    <section className="mx-auto max-w-2xl px-6 py-10">
      <div className="rounded border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-700">
        Order placed — {itemCount} item{itemCount === 1 ? '' : 's'} for{' '}
        <span className="font-mono font-semibold">{money(total)}</span>. This is a
        prototype; nothing was charged.
      </div>

      <div className="mt-6 flex items-baseline justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Order summary</h2>
        <span className="font-mono text-xs text-gray-400">{orderId}</span>
      </div>
      <p className="mt-0.5 text-xs text-gray-400">Placed {placedAt}</p>

      <ul className="mt-4 divide-y divide-gray-200 border-y border-gray-200">
        {lines.map(({ product, qty, lineTotal }) => (
          <li key={product.id} className="flex items-baseline justify-between gap-4 py-3">
            <div>
              <span className="text-sm font-medium text-gray-900">{product.name}</span>
              <span className="ml-2 font-mono text-xs text-gray-400">
                {qty} × {money(product.price)}
              </span>
            </div>
            <span className="font-mono text-sm text-gray-900">{money(lineTotal)}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 space-y-2">
        <TotalsRow label="Subtotal" value={money(subtotal)} />
        <TotalsRow label={`Tax (${Math.round(TAX_RATE * 100)}%)`} value={money(tax)} />
        <TotalsRow label="Shipping" value={shipping === 0 ? 'Free' : money(shipping)} />
        <div className="pt-2">
          <TotalsRow label="Total" value={money(total)} strong />
        </div>
      </div>

      <button
        type="button"
        onClick={onNewOrder}
        className="mt-8 w-full rounded bg-gray-900 py-2.5 text-sm font-semibold text-white hover:bg-gray-700 active:bg-gray-800"
      >
        Start a new order
      </button>
    </section>
  )
}
