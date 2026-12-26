"use client";

import { useSyncExternalStore } from "react";
import type { Line } from "./bag";
import { totals } from "./bag";
import { persisted } from "./persist";

export type Address = { phone: string; name: string; pin: string; house: string; area: string; city: string; state: string };
export type Payment = { method: "upi" | "card" | "cod"; label: string; ref?: string };
export type Order = {
  id: string;
  at: number;
  lines: { slug: string; name: string; size: string; price: number; qty: number }[];
  subtotal: number;
  delivery: number;
  total: number;
  address: Address;
  payment: Payment;
};

const NONE: Order[] = [];
const store = persisted<Order[]>("deveda-orders-v1", NONE, (raw) => (Array.isArray(raw) ? raw.filter((o) => o && typeof o.id === "string" && Array.isArray(o.lines) && o.address && o.payment) : []));

const code = (n: number) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"[b % 32]).join("");
export const paymentRef = () => `DEMO${code(8)}`;

/** Save a finished order in this browser and return it. */
export function placeOrder(lines: Line[], address: Address, payment: Payment): Order {
  const { subtotal, delivery, total } = totals(lines);
  const order: Order = {
    id: `DV${code(6)}`,
    at: Date.now(),
    lines: lines.map(({ product: p, qty }) => ({ slug: p.slug, name: p.name, size: p.size, price: p.price, qty })),
    subtotal,
    delivery,
    total,
    address,
    payment,
  };
  store.set([order, ...store.get()].slice(0, 50));
  return order;
}

export const useOrders = () => useSyncExternalStore(store.subscribe, store.get, store.server);

/** The last address used, so returning shoppers don't type it again. */
const addressStore = persisted<Partial<Address>>("deveda-address-v1", {}, (raw) => {
  const out: Partial<Address> = {};
  if (raw && typeof raw === "object") for (const k of ["phone", "name", "pin", "house", "area", "city", "state"] as const) if (typeof (raw as Address)[k] === "string") out[k] = (raw as Address)[k];
  return out;
});
export const savedAddress = () => addressStore.get();
export const saveAddress = (a: Address) => addressStore.set(a);
