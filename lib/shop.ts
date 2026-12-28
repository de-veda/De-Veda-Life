/*
 * SHOP SETTINGS. Change these for the real store.
 * Anything left empty ("") is simply not shown on the site.
 */
export const shop = {
  name: "DÉ VEDA",
  tagline: "Rooted in Veda. Rising in you.",
  description: "The official DÉ VEDA (De Veda Life) store: Ayurvedic seabuckthorn juices, Himalayan shilajit drops and gummies, and a hair oil of thirty ingredients.",

  /** Orders at or above this amount are delivered free (₹). */
  freeDeliveryOver: 699,
  /** Delivery charge below that amount (₹). */
  deliveryFee: 60,
  /** Most of one product in a single order. */
  maxQty: 10,

  /**
   * Turn on once orders and payments really reach the shop. While it is off, every + and Buy now button opens the
   * "Ordering opens soon" pop-up. Turning it on opens the bag and checkout, tells Google the products are in stock,
   * and fills the Merchant Center feed at /merchant-feed.xml.
   */
  ordersLive: false,

  /** The codes from Google Search Console and Bing Webmaster Tools, if you verify with a meta tag. */
  verify: { google: "", bing: "" },

  contact: { phone: "", whatsapp: "", email: "", instagram: "" },
};

/*
 * Payments are a demo: the payment sheet looks and behaves like the real thing,
 * but no money moves and orders are only saved in the shopper's own browser.
 * Keep the small "Demo payment" note until a real gateway is connected.
 */
export const DEMO_NOTE = "Demo payment. No money is taken.";
