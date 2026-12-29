/*
 * THE RANGE. Names, sizes and ingredients come from the packs.
 * The three juices have real prices. THE OTHER PRICES ARE PLACEHOLDERS: set the real ones here (₹, whole rupees).
 */

export type Product = {
  slug: string;
  name: string;
  /** Short name for tight spaces. */
  short: string;
  size: string;
  price: number;
  /** True once the client has confirmed the price. Only then is it sent to Google. */
  priceConfirmed?: true;
  /** The printed MRP, if higher than the price: shown crossed out. Leave it out if there is none. */
  mrp?: number;
  /** For packs: what the same products cost when bought one by one. */
  apart?: number;
  image: { src: string; width: number; height: number };
  /** For packs: a finished picture, shown edge to edge instead of the cut-out. */
  cover?: true;
  /** Height next to the tallest bottle (100), so the range stands at true-ish scale. */
  height: number;
  /** Soft panel colour behind the cut-out product. */
  tint: string;
  line: string;
  about: string;
  contains: string[];
  containsNote?: string;
  use: string;
  note?: string;
  /** What Google shows: a title (up to about 60 letters) and a description (up to about 155). */
  seo: { title: string; description: string };
  photos: { src: string; alt: string; width: number; height: number }[];
};

export const HAIR_OIL_INGREDIENTS = [
  "Bhringraj", "Amla", "Brahmi", "Coconut oil", "Turmeric", "Rosemary", "Hibiscus", "Curry leaves", "Fenugreek", "Neem",
  "Castor oil", "Sesame oil", "Aloe vera", "Onion oil", "Almond oil", "Olive oil", "Jojoba oil", "Argan oil", "Vitamin E", "Tea tree",
  "Lavender", "Peppermint", "Cedarwood", "Sandalwood", "Manjistha", "Jatamansi", "Kapoor kachri", "Shikakai", "Reetha", "Nagarmotha",
];

export const products: Product[] = [
  {
    slug: "seabuckthorn-ashwagandha-juice",
    name: "Seabuckthorn Ashwagandha Juice",
    short: "Ashwagandha juice",
    size: "300 ml",
    price: 999, // the MRP, given by the client
    priceConfirmed: true,
    image: { src: "/products/seabuckthorn-ashwagandha-juice.webp", width: 409, height: 1700 },
    height: 100,
    tint: "#FBE8D3",
    line: "Sharp orange berries with earthy ashwagandha root.",
    about: "Seabuckthorn is a small, sour, bright orange berry. Ashwagandha is a root Ayurveda has used for centuries. This juice puts the two in one bottle.",
    contains: ["Seabuckthorn", "Ashwagandha"],
    use: "Shake the bottle, then pour against the marks on its side. The serving size is on the carton.",
    seo: { title: "Seabuckthorn Ashwagandha Juice, 300 ml | DÉ VEDA", description: "DÉ VEDA Seabuckthorn Ashwagandha Juice: sharp orange seabuckthorn berries with earthy ashwagandha root, in one 300 ml bottle with pouring marks on its side." },
    photos: [
      { src: "/photos/seabuckthorn-splash.jpg", alt: "Seabuckthorn ashwagandha juice bottle with fresh seabuckthorn berries", width: 1200, height: 2125 },
      { src: "/photos/juice-window.jpg", alt: "Seabuckthorn ashwagandha juice bottle beside its gold-lidded carton", width: 1024, height: 1280 },
    ],
  },
  {
    slug: "shilajit-drops",
    name: "Shilajit Drops",
    short: "Shilajit drops",
    size: "30 ml",
    price: 999,
    mrp: 1199, // PLACEHOLDER: use the MRP printed on the pack
    image: { src: "/products/shilajit-drops.webp", width: 397, height: 1132 },
    height: 62,
    tint: "#EADFCB",
    line: "Shilajit in a dropper bottle, for measuring it yourself.",
    about: "Shilajit is a dark resin that seeps from mountain rock. Here it comes as a liquid, with a dropper in the cap.",
    contains: ["Himalayan shilajit"],
    use: "Measure with the dropper in the cap. The serving size is on the carton.",
    seo: { title: "Shilajit Drops: Liquid Himalayan Shilajit, 30 ml | DÉ VEDA", description: "DÉ VEDA Shilajit Drops: Himalayan shilajit as a liquid, in a 30 ml bottle with a dropper in the cap, so you can measure it yourself." },
    photos: [{ src: "/photos/drops-swirl.jpg", alt: "Shilajit drops bottle with a ribbon of dark shilajit", width: 1200, height: 2125 }],
  },
  {
    slug: "shilajit-gummies",
    name: "Shilajit Gummies",
    short: "Shilajit gummies",
    size: "60 gummies",
    price: 899,
    mrp: 1099, // PLACEHOLDER: use the MRP printed on the pack
    image: { src: "/products/shilajit-gummies.webp", width: 693, height: 757 },
    height: 44,
    tint: "#EADFCB",
    line: "Sixty in the jar. Two a day makes a month.",
    about: "The same Himalayan shilajit in a chewy gummy, with nothing to measure. They come in a black and gold box.",
    contains: ["Himalayan shilajit"],
    use: "Two gummies a day, as the card in the box says.",
    seo: { title: "Shilajit Gummies, Jar of 60 | DÉ VEDA", description: "DÉ VEDA Shilajit Gummies: Himalayan shilajit in a chewy gummy, with nothing to measure. Sixty in the jar. Two a day makes a month." },
    photos: [
      { src: "/photos/gummies-burst.jpg", alt: "Shilajit gummies leaping out of the open jar", width: 1200, height: 2125 },
      { src: "/photos/gummies-box.jpg", alt: "Shilajit gummies jar in its black and gold box", width: 1280, height: 1280 },
    ],
  },
  {
    slug: "seabuckthorn-juice",
    name: "Seabuckthorn Juice",
    short: "Seabuckthorn juice",
    size: "300 ml",
    price: 899, // the MRP, given by the client
    priceConfirmed: true,
    image: { src: "/products/seabuckthorn-juice.webp", width: 409, height: 1700 },
    height: 100,
    tint: "#FBE8D3",
    line: "Sharp, bright orange berries on their own.",
    about: "Seabuckthorn is a small, sour, bright orange berry. This is the plain juice, without ashwagandha or honey.",
    contains: ["Seabuckthorn"],
    use: "Shake the bottle, then pour against the marks on its side. The serving size is on the carton.",
    seo: { title: "Seabuckthorn Juice, 300 ml | DÉ VEDA", description: "DÉ VEDA Seabuckthorn Juice: sharp, bright orange berries on their own, without ashwagandha or honey. 300 ml bottle with pouring marks on its side." },
    photos: [],
  },
  {
    slug: "seabuckthorn-honey-juice",
    name: "Seabuckthorn with Honey Juice",
    short: "Seabuckthorn honey juice",
    size: "300 ml",
    price: 939, // the MRP, given by the client
    priceConfirmed: true,
    image: { src: "/products/seabuckthorn-honey-juice.webp", width: 409, height: 1700 },
    height: 100,
    tint: "#FBECC8",
    line: "Sharp orange berries, softened with honey.",
    about: "Seabuckthorn is a small, sour, bright orange berry. Here it is paired with honey, for a rounder taste.",
    contains: ["Seabuckthorn", "Honey"],
    use: "Shake the bottle, then pour against the marks on its side. The serving size is on the carton.",
    note: "Contains honey, so not for babies under one.",
    seo: { title: "Seabuckthorn Juice with Honey, 300 ml | DÉ VEDA", description: "DÉ VEDA Seabuckthorn Juice with Honey: sharp orange seabuckthorn berries softened with honey, for a rounder taste. 300 ml bottle." },
    photos: [],
  },
  {
    slug: "hair-oil",
    name: "Hair Oil",
    short: "Hair oil",
    size: "100 ml",
    price: 699,
    mrp: 849, // PLACEHOLDER: use the MRP printed on the pack
    image: { src: "/products/hair-oil.webp", width: 419, height: 1200 },
    height: 66,
    tint: "#DAE8DE",
    line: "Thirty Ayurvedic ingredients in one bottle. No silicones.",
    about: "Bhringraj, amla and brahmi, carried in coconut, sesame and castor oils, with twenty-four more. Every one of them is listed on the card in the box.",
    contains: HAIR_OIL_INGREDIENTS,
    use: "Warm a little between your palms and massage it into the scalp. Leave it in, then wash as usual.",
    note: "For hair and scalp only. Try a drop on your inner arm first if your skin is sensitive.",
    seo: { title: "Ayurvedic Hair Oil with 30 Ingredients, 100 ml | DÉ VEDA", description: "DÉ VEDA Hair Oil: bhringraj, amla and brahmi in coconut, sesame and castor oils, with twenty-four more Ayurvedic ingredients. No silicones. 100 ml." },
    photos: [
      { src: "/photos/hair-oil-swirl.jpg", alt: "Hair oil bottle wrapped in a ribbon of golden oil", width: 1200, height: 2125 },
      { src: "/photos/hair-oil-box.jpg", alt: "Hair oil with its green and gold box and ingredient card", width: 1599, height: 1066 },
    ],
  },
];

/*
 * PACKS. Several products together for less. The price works itself out from the products above, so a new price there
 * changes the pack too. PACK_OFF is the discount in percent.
 */
export const PACK_OFF = 10;

const packed = (slugs: string[]) => {
  const inside = products.filter((p) => slugs.includes(p.slug));
  const apart = inside.reduce((sum, p) => sum + p.price, 0);
  return { apart, price: Math.round((apart * (100 - PACK_OFF)) / 100), size: `${inside.length} products`, contains: inside.map((p) => `${p.name} (${p.size})`) };
};

export const packs: Product[] = [
  {
    slug: "the-rise-pack",
    name: "The Rise Pack",
    short: "Rise Pack",
    ...packed(["seabuckthorn-ashwagandha-juice", "shilajit-gummies", "hair-oil"]),
    image: { src: "/products/the-rise-pack.webp", width: 1258, height: 1470 },
    height: 92,
    tint: "#EBDDC2",
    line: "One to pour, one to chew, one to massage in.",
    about: "Our ashwagandha juice, shilajit gummies and hair oil together, for less than buying them one by one.",
    use: "Shake the juice and pour it against the marks on the bottle. Have two gummies a day. Massage a little oil into the scalp, then wash as usual. The serving sizes are on the cartons.",
    note: "The oil is for hair and scalp only.",
    seo: { title: "The Rise Pack: Juice, Shilajit Gummies & Hair Oil | DÉ VEDA", description: "The Rise Pack by DÉ VEDA: seabuckthorn ashwagandha juice, shilajit gummies and hair oil together, for 10% less than buying them one by one." },
    photos: [],
  },
  {
    slug: "the-whole-tree-pack",
    name: "The Whole Tree Pack",
    short: "Whole Tree Pack",
    ...packed(products.map((p) => p.slug)),
    image: { src: "/photos/all-six.jpg", width: 1536, height: 1024 },
    cover: true,
    height: 60,
    tint: "#E4CFB0",
    line: "All six. Everything we make, in one go.",
    about: "All three seabuckthorn juices, the shilajit drops, the shilajit gummies and the hair oil, for less than buying them one by one.",
    use: "Each product has its serving size on its own carton. Start with the ones you like and keep the rest closed until you need them.",
    note: "The drops and the gummies are both shilajit, so have one or the other on any day, not both. One of the juices contains honey, so it is not for babies under one. The oil is for hair and scalp only.",
    seo: { title: "The Whole Tree Pack: All Six DÉ VEDA Products", description: "All six DÉ VEDA products in one pack: three seabuckthorn juices, shilajit drops, shilajit gummies and hair oil, for 10% less than one by one." },
    photos: [],
  },
];

/** Everything that can go in the bag. */
const all = [...products, ...packs];
export const bySlug = (slug: string) => all.find((p) => p.slug === slug);
export const isSlug = (slug: string) => all.some((p) => p.slug === slug);
