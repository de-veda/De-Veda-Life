/*
 * THE HERO SETS (public/hero), per product:
 *   <slug>.jpg          1536×1024, phones
 *   <slug>-laptop.jpg   2172×724, wider screens (the drops have none: they are not in the slideshow)
 */
export const PHOTO = { w: 1536, h: 1024 };
export const LAPTOP = { w: 2172, h: 724 };

export type World = {
  /** How you take it: the product's label in the hero. */
  verb: string;
  /** Shade behind the text, as r, g, b. */
  deep: string;
  /** Colour of the delivery strip while this set is showing. */
  strip: string;
  /** Where the product stands in the photo, px from its left edge. */
  productX: number;
};

export const worlds: Record<string, World> = {
  "seabuckthorn-ashwagandha-juice": {
    verb: "Drink",
    deep: "120, 40, 4",
    strip: "#A84009",
    productX: 1096,
  },
  "shilajit-drops": {
    verb: "Drop",
    deep: "30, 12, 2",
    strip: "#472006",
    productX: 1140,
  },
  "shilajit-gummies": {
    verb: "Chew",
    deep: "40, 19, 4",
    strip: "#6B380C",
    productX: 1104,
  },
  "hair-oil": {
    verb: "Massage",
    deep: "2, 34, 20",
    strip: "#0B4029",
    productX: 1062,
  },
};
