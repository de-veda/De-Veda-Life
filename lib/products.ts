/*
 * THE RANGE. Names, sizes and ingredients come from the packs.
 * PRICES ARE PLACEHOLDERS: set the real ones here (₹, whole rupees).
 */

export type Prop = {
  src: string;
  /** Position and width, in % of the hero stage. */
  left: number;
  top: number;
  width: number;
  rotate: number;
  /** Seconds for one float cycle. 0 = lying on the ground beside the product. */
  float: number;
  /** Hidden on phones, to keep the small stage uncluttered. */
  wideOnly?: boolean;
};

export type Product = {
  slug: string;
  name: string;
  /** Short name for tight spaces. */
  short: string;
  size: string;
  price: number;
  image: { src: string; width: number; height: number };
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
  photos: { src: string; alt: string; width: number; height: number }[];
  props: Prop[];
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
    price: 899,
    image: { src: "/products/seabuckthorn-ashwagandha-juice.webp", width: 409, height: 1700 },
    height: 100,
    tint: "#FBE8D3",
    line: "Sharp orange berries with earthy ashwagandha root.",
    about: "Seabuckthorn is a small, sour, bright orange berry. Ashwagandha is a root Ayurveda has used for centuries. This juice puts the two in one bottle.",
    contains: ["Seabuckthorn", "Ashwagandha"],
    use: "Shake the bottle, then pour against the marks on its side. The serving size is on the carton.",
    photos: [
      { src: "/photos/seabuckthorn-splash.jpg", alt: "Seabuckthorn ashwagandha juice bottle with fresh seabuckthorn berries", width: 1200, height: 2125 },
      { src: "/photos/juice-window.jpg", alt: "Seabuckthorn ashwagandha juice bottle beside its gold-lidded carton", width: 1024, height: 1280 },
    ],
    props: [
      { src: "/props/cluster.webp", left: 8, top: 0, width: 34, rotate: 0, float: 0 },
      { src: "/props/berry1.webp", left: 72, top: 24, width: 11, rotate: 18, float: 5.2 },
      { src: "/props/berry1.webp", left: 19, top: 38, width: 7, rotate: -64, float: 6.4, wideOnly: true },
    ],
  },
  {
    slug: "shilajit-drops",
    name: "Shilajit Drops",
    short: "Shilajit drops",
    size: "30 ml",
    price: 999,
    image: { src: "/products/shilajit-drops.webp", width: 397, height: 1132 },
    height: 62,
    tint: "#EADFCB",
    line: "Shilajit in a dropper bottle, for measuring it yourself.",
    about: "Shilajit is a dark resin that seeps from mountain rock. Here it comes as a liquid, with a dropper in the cap.",
    contains: ["Himalayan shilajit"],
    use: "Measure with the dropper in the cap. The serving size is on the carton.",
    photos: [{ src: "/photos/drops-swirl.jpg", alt: "Shilajit drops bottle with a ribbon of dark shilajit", width: 1200, height: 2125 }],
    props: [
      { src: "/props/drop1.webp", left: 14, top: 30, width: 12, rotate: 0, float: 5.6 },
      { src: "/props/drop1.webp", left: 74, top: 44, width: 8, rotate: 40, float: 6.6 },
      { src: "/props/drop1.webp", left: 66, top: 16, width: 4.5, rotate: 90, float: 4.8, wideOnly: true },
    ],
  },
  {
    slug: "shilajit-gummies",
    name: "Shilajit Gummies",
    short: "Shilajit gummies",
    size: "60 gummies",
    price: 899,
    image: { src: "/products/shilajit-gummies.webp", width: 693, height: 757 },
    height: 44,
    tint: "#EADFCB",
    line: "Sixty in the jar. Two a day makes a month.",
    about: "The same Himalayan shilajit in a chewy gummy, with nothing to measure. They come in a black and gold box.",
    contains: ["Himalayan shilajit"],
    use: "Two gummies a day, as the card in the box says.",
    photos: [
      { src: "/photos/gummies-burst.jpg", alt: "Shilajit gummies leaping out of the open jar", width: 1200, height: 2125 },
      { src: "/photos/gummies-box.jpg", alt: "Shilajit gummies jar in its black and gold box", width: 1280, height: 1280 },
    ],
    props: [
      { src: "/props/gummy1.webp", left: 20, top: 28, width: 15, rotate: -6, float: 5.4 },
      { src: "/props/gummy3.webp", left: 62, top: 20, width: 13, rotate: 10, float: 6.2 },
      { src: "/props/gummy2.webp", left: 44, top: 9, width: 10, rotate: 0, float: 4.9, wideOnly: true },
    ],
  },
  {
    slug: "hair-oil",
    name: "Hair Oil",
    short: "Hair oil",
    size: "100 ml",
    price: 699,
    image: { src: "/products/hair-oil.webp", width: 419, height: 1200 },
    height: 66,
    tint: "#DAE8DE",
    line: "Thirty Ayurvedic ingredients in one bottle. No silicones.",
    about: "Bhringraj, amla and brahmi, carried in coconut, sesame and castor oils, with twenty-four more. Every one of them is listed on the card in the box.",
    contains: HAIR_OIL_INGREDIENTS,
    use: "Warm a little between your palms and massage it into the scalp. Leave it in, then wash as usual.",
    note: "For hair and scalp only. Try a drop on your inner arm first if your skin is sensitive.",
    photos: [
      { src: "/photos/hair-oil-swirl.jpg", alt: "Hair oil bottle wrapped in a ribbon of golden oil", width: 1200, height: 2125 },
      { src: "/photos/hair-oil-box.jpg", alt: "Hair oil with its green and gold box and ingredient card", width: 1599, height: 1066 },
    ],
    props: [
      { src: "/props/leaf.webp", left: 68, top: 20, width: 14, rotate: 8, float: 5.8 },
      { src: "/props/leaf.webp", left: 15, top: 50, width: 11, rotate: -96, float: 6.8 },
      { src: "/props/leaf.webp", left: 26, top: 16, width: 6.5, rotate: 60, float: 5, wideOnly: true },
    ],
  },
];

export const bySlug = (slug: string) => products.find((p) => p.slug === slug);
export const isSlug = (slug: string) => products.some((p) => p.slug === slug);
