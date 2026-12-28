"use client";

import { useSyncExternalStore } from "react";
import { persisted } from "./persist";
import { bySlug, isSlug, type Product } from "./products";
import { shop } from "./shop";

type Bag = Record<string, number>;

const clean = (raw: unknown): Bag => {
  const out: Bag = {};
  if (raw && typeof raw === "object")
    for (const [slug, n] of Object.entries(raw)) if (isSlug(slug) && Number.isInteger(n) && (n as number) > 0) out[slug] = Math.min(shop.maxQty, n as number);
  return out;
};

const EMPTY: Bag = {};
const store = persisted<Bag>("deveda-bag-v1", EMPTY, clean);

/** Until orders are live, adding to the bag shows the "Ordering opens soon" pop-up (components/Soon.tsx) instead. */
export const SOON = "deveda:soon";
const soon = (slug = "") => window.dispatchEvent(new CustomEvent(SOON, { detail: slug }));

export const bag = {
  set(slug: string, qty: number) {
    const next = { ...store.get() };
    if (qty <= 0) delete next[slug];
    else next[slug] = Math.min(shop.maxQty, Math.floor(qty));
    store.set(next);
  },
  add(slug: string, n = 1) {
    if (!shop.ordersLive) return soon(slug);
    bag.set(slug, (store.get()[slug] ?? 0) + n);
  },
  clear: () => store.set({}),
};

export type Line = { product: Product; qty: number };
export const totals = (lines: Line[]) => {
  const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
  const delivery = !lines.length || subtotal >= shop.freeDeliveryOver ? 0 : shop.deliveryFee;
  return { count: lines.reduce((s, l) => s + l.qty, 0), subtotal, delivery, total: subtotal + delivery };
};

export function useBag() {
  const saved = useSyncExternalStore(store.subscribe, store.get, store.server);
  const data = shop.ordersLive ? saved : EMPTY; // a bag filled earlier is kept, and comes back when orders open
  const lines: Line[] = Object.entries(data).map(([slug, qty]) => ({ product: bySlug(slug)!, qty }));
  return { lines, qtyOf: (slug: string) => data[slug] ?? 0, ...totals(lines) };
}

/** The bag is a <dialog id="bag"> that lives in the layout. */
const sheet = () => document.getElementById("bag") as HTMLDialogElement | null;
export const openBag = () => {
  if (!shop.ordersLive) return soon();
  const d = sheet();
  if (d && !d.open) d.showModal();
};
export const closeBag = () => sheet()?.close();
