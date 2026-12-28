/*
 * CUSTOMER REVIEWS. These three are SAMPLES to show the design, and are labelled so on the site.
 * Replace each with a real customer's own words, name and (with their permission) photo,
 * then delete its `sample: true`. The "Sample reviews" line goes once none are left.
 */
export type Review = { name: string; place: string; product: string; text: string; photo?: string; sample?: true };

export const reviews: Review[] = [
  { name: "Ananya S.", place: "Delhi", product: "Hair Oil", text: "Smells like real herbs, not perfume. A little goes a long way, and it washes out easily. The box is lovely too.", photo: "/reviews/1.jpg", sample: true },
  { name: "Rohit M.", place: "Gurugram", product: "Shilajit Gummies", text: "I could never get used to the taste of plain shilajit. Two gummies after breakfast is something I actually remember to do.", photo: "/reviews/2b.jpg", sample: true },
  { name: "Kavita R.", place: "Jaipur", product: "Ashwagandha Juice", text: "Quite tangy, so I mix it with cold water. I love that the bottle shows exactly how much is left.", photo: "/reviews/3.jpg", sample: true },
];
