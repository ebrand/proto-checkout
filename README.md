# Proto Checkout

A quick, grayscale **checkout prototype** built with React, Vite, and Tailwind. It
uses fake product and cart data from JSON files — there are no real transactions.

The point is to demo the flow and layout, not to ship: browse a product list, set a
quantity and add to the cart, adjust or remove items in the sidebar, and see a live
subtotal, 8% tax, free shipping, and total. "Checkout" is a fake call-to-action that
confirms the order and empties the cart.

## Run it

```bash
npm install
npm run dev      # start the dev server (Vite prints the local URL)
npm run build    # production build to dist/
npm run preview  # serve the production build
```

## Where things live

- `src/data/products.json` — the fake product catalog
- `src/data/cart.json` — the seed cart
- `src/lib/format.js` — money formatting and the totals math (`summarize`)
- `src/components/ProductList.jsx` — product rows with qty + add
- `src/components/Cart.jsx` — the sidebar cart and totals
- `src/App.jsx` — cart state and checkout
