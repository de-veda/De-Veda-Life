# Dé Veda, version 2

The `DeVeda` shop with a new hero (a full-colour studio set per product, with the ingredient's name
in Hindi running behind it), and a free-delivery strip on top.

```bash
npm install
npm run dev     # http://localhost:3400
```

## Things to change

| What | Where |
|---|---|
| **Prices (placeholders for now)**, names, descriptions | `lib/products.ts` |
| Free-delivery amount (also shown in the top strip), delivery charge, phone, WhatsApp, email, Instagram | `lib/shop.ts` |
| The four labels (Drink, Drop, Chew, Massage), Hindi words, colours | `lib/worlds.ts` |
| How long each product stays in the hero | `HOLD` in `components/Hero.tsx` |

The hero pictures are in `public/hero` (see `lib/worlds.ts`). If one changes, its wide version needs to be made again.

## Payments are a demo

The payment sheet looks and behaves like a real one, but no money moves. Orders, the bag and the last
address are saved only in the shopper's own browser, so **the shop does not receive them**. Keep the
"Demo payment" note until a real gateway and an orders database are connected.
# devedalife
# De-Veda-Life
# De-Veda-Life
