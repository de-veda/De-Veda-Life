/** The state for an Indian PIN code, from its first digits. "" when unsure. */
const three: Record<string, string> = { "160": "Chandigarh", "403": "Goa", "605": "Puducherry", "737": "Sikkim", "744": "Andaman and Nicobar Islands", "190": "Jammu and Kashmir", "194": "Ladakh", "790": "Arunachal Pradesh", "791": "Arunachal Pradesh", "792": "Arunachal Pradesh", "793": "Meghalaya", "794": "Meghalaya", "795": "Manipur", "796": "Mizoram", "797": "Nagaland", "798": "Nagaland", "799": "Tripura", "248": "Uttarakhand", "249": "Uttarakhand", "263": "Uttarakhand" };
const two: [number, number, string][] = [
  [11, 11, "Delhi"], [12, 13, "Haryana"], [14, 15, "Punjab"], [17, 17, "Himachal Pradesh"], [18, 19, "Jammu and Kashmir"],
  [20, 28, "Uttar Pradesh"], [30, 34, "Rajasthan"], [36, 39, "Gujarat"], [40, 44, "Maharashtra"], [45, 48, "Madhya Pradesh"],
  [49, 49, "Chhattisgarh"], [50, 50, "Telangana"], [51, 53, "Andhra Pradesh"], [56, 59, "Karnataka"], [60, 64, "Tamil Nadu"],
  [67, 69, "Kerala"], [70, 74, "West Bengal"], [75, 77, "Odisha"], [78, 78, "Assam"], [80, 80, "Bihar"], [84, 85, "Bihar"], [82, 83, "Jharkhand"],
];

export function stateFor(pin: string) {
  if (!/^[1-9]\d{5}$/.test(pin)) return "";
  const hit = three[pin.slice(0, 3)];
  if (hit) return hit;
  const n = Number(pin.slice(0, 2));
  return two.find(([a, b]) => n >= a && n <= b)?.[2] ?? "";
}

export const STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry",
  "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
];
