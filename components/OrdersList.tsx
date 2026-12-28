"use client";

import Link from "next/link";
import { inr } from "@/lib/format";
import { useMounted } from "@/lib/mounted";
import { useOrders } from "@/lib/orders";
import { when } from "@/components/OrderView";

export default function OrdersList() {
  const mounted = useMounted();
  const orders = useOrders();
  return (
    <div className="wrap min-h-[70svh] pb-24 pt-8 max-sm:pb-12 max-sm:pt-0 lg:pt-14">
      <div className="glow band">
        <h1 className="h2">Your orders</h1>
      </div>
      {mounted && !orders.length && (
        <>
          <p className="mt-4 max-w-[46ch] text-lg text-stone">No orders from this phone or computer yet. When you place one, it will show up here.</p>
          <Link href="/#range" className="btn btn-leaf mt-8">
            See our products
          </Link>
        </>
      )}
      {mounted && orders.length > 0 && (
        <ul className="mt-10 max-w-3xl divide-y divide-line border-y border-line">
          {orders.map((o) => (
            <li key={o.id}>
              <Link href={`/order/${o.id}`} className="group flex items-start justify-between gap-6 py-5">
                <span className="min-w-0">
                  <span className="bold block font-semibold group-hover:underline group-hover:underline-offset-4">{o.id}</span>
                  <span className="mt-0.5 block text-stone">{o.lines.map((l) => (l.qty > 1 ? `${l.name} × ${l.qty}` : l.name)).join(", ")}</span>
                  <span className="mt-0.5 block text-sm text-stone">{when(o.at)}</span>
                </span>
                <span className="bold font-semibold tabular-nums">{inr(o.total)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
