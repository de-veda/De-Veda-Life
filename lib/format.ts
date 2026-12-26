export const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
export const items = (n: number) => `${n} ${n === 1 ? "item" : "items"}`;
