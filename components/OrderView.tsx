"use client";

import Link from "next/link";
import { inr } from "@/lib/format";
import { useMounted } from "@/lib/mounted";
import { useOrders } from "@/lib/orders";
import { isSlug } from "@/lib/products";

export const when = (t: number) => new Date(t).toLocaleString("en-IN", { day: "numeric", month: "long", hour: "numeric", minute: "2-digit" });
const STEPS = ["Order placed", "Packed", "On its way", "Delivered"];

export default function OrderView({ id }: { id: string }) {
  const mounted = useMounted();
  const order = useOrders().find((o) => o.id === id);

  if (!mounted) return <div className="wrap min-h-[70svh]" />;
  if (!order)
    return (
      <div className="wrap flex min-h-[60svh] flex-col items-start justify-center">
        <h1 className="h2">We can&apos;t find that order here</h1>
        <p className="mt-4 max-w-[48ch] text-lg text-stone">Orders are kept on the phone or computer they were placed from. Open this page there, or check your list.</p>
        <Link href="/orders" className="btn btn-leaf mt-8">
          Your orders
        </Link>
      </div>
    );

  const a = order.address;
  const cod = order.payment.method === "cod";
  return (
    <div className="wrap pb-24 pt-8 max-sm:pb-12 max-sm:pt-0 lg:pt-14">
      <div className="glow band">
      <h1 className="h2 max-w-[18ch]">Thank you, {a.name.split(" ")[0]}. Your order is in.</h1>
      <p className="mt-4 text-lg text-stone max-sm:text-white/80">
        Order <span className="font-semibold text-ink max-sm:text-white">{order.id}</span>, placed {when(order.at)}
      </p>
      </div>

      <ol aria-label="Progress" className="mt-10 grid grid-cols-4">
        {STEPS.map((s, n) => (
          <li key={s} aria-current={n === 0 ? "step" : undefined} className="relative pr-3">
            <span aria-hidden className={`block h-1.5 ${n === 0 ? "rounded-l-full max-sm:rounded-none bg-leaf" : "bg-line"} ${n === 3 ? "rounded-r-full max-sm:rounded-none" : ""}`} />
            <span className={`mt-3 block text-sm leading-snug sm:text-base ${n === 0 ? "font-semibold" : "text-stone"}`}>{s}</span>
          </li>
        ))}
      </ol>

      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-20">
        <section aria-label="Items">
          <ul className="divide-y divide-line border-y border-line">
            {order.lines.map((l) => (
              <li key={l.slug} className="flex justify-between gap-6 py-4">
                <span>
                  {isSlug(l.slug) ? (
                    <Link href={`/products/${l.slug}`} className="link font-medium decoration-transparent">
                      {l.name}
                    </Link>
                  ) : (
                    <span className="font-medium">{l.name}</span>
                  )}
                  <span className="block text-sm text-stone">
                    {l.qty} × {l.size}
                  </span>
                </span>
                <span className="tabular-nums">{inr(l.price * l.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-2">
            <div className="flex justify-between text-stone">
              <dt>Delivery</dt>
              <dd className="tabular-nums">{order.delivery ? inr(order.delivery) : "Free"}</dd>
            </div>
            <div className="bold flex justify-between text-lg font-semibold">
              <dt>{cod ? "To pay on delivery" : "Paid"}</dt>
              <dd className="tabular-nums">{inr(order.total)}</dd>
            </div>
          </dl>
        </section>
        <div className="space-y-8 leading-relaxed">
          <section>
            <h2 className="bold font-semibold max-sm:text-lg">Going to</h2>
            <address className="mt-1.5 not-italic text-stone">
              {a.name}
              <br />
              {a.house}, {a.area}
              <br />
              {a.city}, {a.state} {a.pin}
              <br />
              +91 {a.phone}
            </address>
          </section>
          <section>
            <h2 className="bold font-semibold max-sm:text-lg">Payment</h2>
            <p className="mt-1.5 text-stone">{cod ? "Cash on delivery" : order.payment.label}</p>
            {order.payment.ref && <p className="text-stone">Reference {order.payment.ref}</p>}
          </section>
        </div>
      </div>
      <p className="mt-14 max-w-[60ch] text-[0.9375rem] text-stone">This is a demo shop for now, so nothing has been charged and nothing will be shipped.</p>
      <Link href="/#range" className="btn btn-line mt-6">
        Back to our products
      </Link>
    </div>
  );
}
