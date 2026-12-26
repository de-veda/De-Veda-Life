# Dé Veda

Online shop for Dé Veda: seabuckthorn ashwagandha juice, shilajit drops, shilajit gummies and hair oil.
Next.js 15, React 19, Tailwind 3. No database and no keys needed.

```bash
npm install
npm run dev     # http://localhost:3400
```

## Things to change

| What | Where |
|---|---|
| **Prices (placeholders for now)**, names, descriptions | `lib/products.ts` |
| Free-delivery amount, delivery charge, phone, WhatsApp, email, Instagram | `lib/shop.ts` |
| Questions and answers | `components/Questions.tsx` |
| Colours | `tailwind.config.ts` |

Contact details left empty in `lib/shop.ts` are simply not shown.

## Payments are a demo

The payment sheet (`components/PaySheet.tsx`) looks and behaves like a real one, but no money moves.
Orders, the bag and the last address are saved only in the shopper's own browser, so **the shop does not receive them**.

To take real orders later you need a database for orders, a payment gateway (Razorpay, say) with prices
checked on the server, and an admin page. Until then, keep the "Demo payment" note that shoppers see.

## Pages

- `/` hero, range, juice, shilajit, hair oil, questions
- `/products/<name>` one page per product
- `/checkout` address and payment on one page
- `/order/<id>` and `/orders` for orders placed on this device
# devedalife
