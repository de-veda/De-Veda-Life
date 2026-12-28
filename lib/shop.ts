/*
 * SHOP SETTINGS. Change these for the real store.
 * Anything left empty ("") is simply not shown on the site.
 */
export const shop = {
  name: "Dé Veda",
  tagline: "Rooted in Veda. Rising in you.",
  description: "Seabuckthorn juice, Himalayan shilajit and a hair oil of thirty Ayurvedic ingredients.",

  /** Orders at or above this amount are delivered free (₹). */
  freeDeliveryOver: 699,
  /** Delivery charge below that amount (₹). */
  deliveryFee: 60,
  /** Most of one product in a single order. */
  maxQty: 10,

  contact: { phone: "", whatsapp: "", email: "", instagram: "" },
};

/*
 * Payments are a demo: the payment sheet looks and behaves like the real thing,
 * but no money moves and orders are only saved in the shopper's own browser.
 * Keep the small "Demo payment" note until a real gateway is connected.
 */
export const DEMO_NOTE = "Demo payment. No money is taken.";
