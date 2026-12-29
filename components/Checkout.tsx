"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ChevronDown } from "lucide-react";
import PaySheet from "@/components/PaySheet";
import { bag, openBag, useBag } from "@/lib/bag";
import { shop } from "@/lib/shop";
import { inr, items } from "@/lib/format";
import { useMounted } from "@/lib/mounted";
import { placeOrder, saveAddress, savedAddress, type Address, type Payment } from "@/lib/orders";
import { stateFor, STATES } from "@/lib/pincode";

const BLANK: Address = { phone: "", name: "", pin: "", house: "", area: "", city: "", state: "" };
const ORDER: (keyof Address)[] = ["phone", "name", "pin", "city", "state", "house", "area"];

const tenDigits = (v: string) => {
  const d = v.replace(/\D/g, "");
  return d.length === 12 && d.startsWith("91") ? d.slice(2) : d.length === 11 && d.startsWith("0") ? d.slice(1) : d;
};
const check = (a: Address) => {
  const e: Partial<Record<keyof Address, string>> = {};
  if (!/^[6-9]\d{9}$/.test(tenDigits(a.phone))) e.phone = "Enter a 10-digit mobile number.";
  if (a.name.trim().length < 2) e.name = "Enter the name for the parcel.";
  if (!/^[1-9]\d{5}$/.test(a.pin.trim())) e.pin = "Enter a 6-digit PIN code.";
  if (a.city.trim().length < 2) e.city = "Enter your city or town.";
  if (!a.state) e.state = "Choose your state.";
  if (!a.house.trim()) e.house = "Enter your flat or house number.";
  if (a.area.trim().length < 3) e.area = "Enter your street or area.";
  return e;
};

const METHODS: { id: Payment["method"]; name: string; note: string }[] = [
  { id: "upi", name: "UPI", note: "Google Pay, PhonePe, Paytm or any UPI app" },
  { id: "card", name: "Card", note: "Debit or credit" },
  { id: "cod", name: "Cash on delivery", note: "Pay when your parcel arrives" },
];

export default function Checkout() {
  const router = useRouter();
  const mounted = useMounted();
  const { lines, count, subtotal, delivery, total } = useBag();
  const [a, setA] = useState<Address>(BLANK);
  const [errors, setErrors] = useState<ReturnType<typeof check>>({});
  const [method, setMethod] = useState<Payment["method"]>("upi");
  const [paying, setPaying] = useState<"upi" | "card" | null>(null);
  const [leaving, setLeaving] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const pinState = useRef(""); // the state we filled in ourselves, so we can update it with the PIN

  useEffect(() => setA((x) => ({ ...x, ...savedAddress() })), []);
  const closePay = useCallback(() => setPaying(null), []);

  const set = (k: keyof Address, v: string) => {
    const next = { ...a, [k]: v };
    const cleared = { ...errors, [k]: undefined };
    if (k === "pin") {
      const s = stateFor(v.trim());
      if (s && (!a.state || a.state === pinState.current)) {
        next.state = pinState.current = s;
        cleared.state = undefined;
      }
    }
    setA(next);
    setErrors(cleared);
  };

  const finish = (payment: Payment) => {
    const address: Address = { ...a, phone: tenDigits(a.phone), pin: a.pin.trim(), name: a.name.trim(), house: a.house.trim(), area: a.area.trim(), city: a.city.trim() };
    saveAddress(address);
    const order = placeOrder(lines, address, payment);
    // Show "Placing your order" before the bag empties, so "Your bag is empty" never flashes up.
    flushSync(() => setLeaving(true));
    bag.clear();
    router.replace(`/order/${order.id}`);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = check(a);
    setErrors(found);
    const first = ORDER.find((k) => found[k]);
    if (first) return form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    if (method === "cod") finish({ method: "cod", label: "Cash on delivery" });
    else setPaying(method);
  };

  if (!mounted || leaving) return <div className="wrap min-h-[70svh] pt-16 text-lg text-stone">{leaving && <p role="status">Placing your order.</p>}</div>;
  if (!lines.length)
    return (
      <div className="wrap flex min-h-[60svh] flex-col items-start justify-center">
        <h1 className="h2">{shop.ordersLive ? "Your bag is empty" : "Ordering opens soon"}</h1>
        <p className="mt-4 text-lg text-stone">{shop.ordersLive ? "Add something first, then come back here to pay." : "You will be able to order right here very soon. Thank you for being early."}</p>
        <Link href="/#range" className="btn btn-leaf mt-8">
          See our products
        </Link>
      </div>
    );

  const field = (k: keyof Address, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, className = "") => (
    <div className={className}>
      <label htmlFor={`f-${k}`} className="text-[0.9375rem] font-medium">
        {label}
      </label>
      <input
        id={`f-${k}`}
        name={k}
        value={a[k]}
        onChange={(e) => set(k, e.target.value)}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `e-${k}` : undefined}
        className={`mt-1.5 h-[3.25rem] w-full rounded-xl max-sm:rounded-none border bg-white px-4 outline-none transition-colors focus:border-leaf focus:ring-1 focus:ring-leaf ${errors[k] ? "border-alert" : "border-ink/25"}`}
        {...props}
      />
      {errors[k] && (
        <p id={`e-${k}`} className="mt-1.5 text-sm text-alert">
          {errors[k]}
        </p>
      )}
    </div>
  );

  const summary = (
    <>
      <ul className="space-y-4">
        {lines.map(({ product: p, qty }) => (
          <li key={p.slug} className="flex items-center gap-4">
            <span className="flex h-16 w-14 shrink-0 items-end justify-center rounded-xl max-sm:rounded-none pb-1.5" style={{ background: p.tint }}>
              <Image src={p.image.src} alt="" width={p.image.width} height={p.image.height} sizes="56px" className="w-auto max-w-full object-contain" style={{ height: `${Math.max(56, p.height * 0.86)}%` }} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[0.9375rem] font-medium leading-snug">{p.name}</span>
              <span className="block text-sm text-stone">
                {qty} × {p.size}
              </span>
            </span>
            <span className="tabular-nums">{inr(p.price * qty)}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-5 space-y-2 border-t border-ink/10 pt-5 text-[0.9375rem]">
        <div className="flex justify-between">
          <dt className="text-stone">Items</dt>
          <dd className="tabular-nums">{inr(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-stone">Delivery</dt>
          <dd className="tabular-nums">{delivery ? inr(delivery) : "Free"}</dd>
        </div>
        <div className="flex justify-between bold pt-1 text-lg font-semibold">
          <dt>Total</dt>
          <dd className="tabular-nums">{inr(total)}</dd>
        </div>
      </dl>
      <button type="button" onClick={openBag} className="link mt-4 text-[0.9375rem]">
        Change your bag
      </button>
    </>
  );

  return (
    <div className="wrap grid items-start gap-x-16 pb-10 pt-4 max-sm:pt-0 lg:grid-cols-[minmax(0,1fr)_25rem] lg:pb-28 lg:pt-10">
      <form ref={form} noValidate onSubmit={submit} className="min-w-0">
        <div className="glow band">
        <h1 className="h2">Checkout</h1>

        <details className="group mt-6 rounded-2xl max-sm:rounded-none bg-shell px-5 max-sm:bg-white max-sm:text-ink lg:hidden">
          <summary className="flex h-14 cursor-pointer list-none items-center justify-between font-medium [&::-webkit-details-marker]:hidden">
            <span className="flex items-center gap-2">
              {items(count)}
              <ChevronDown size={18} aria-hidden className="transition-transform group-open:rotate-180" />
            </span>
            <span className="bold font-semibold tabular-nums">{inr(total)}</span>
          </summary>
          <div className="pb-5 pt-2">{summary}</div>
        </details>
        </div>

        <fieldset className="mt-10">
          <legend className="shout font-display text-2xl max-sm:[--shout:1.75rem]">Where should it go?</legend>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {field("phone", "Mobile number", { type: "tel", inputMode: "tel", autoComplete: "tel", maxLength: 16 })}
            {field("name", "Full name", { autoComplete: "name", maxLength: 60 })}
            {field("pin", "PIN code", { inputMode: "numeric", autoComplete: "postal-code", maxLength: 6 })}
            {field("city", "City or town", { autoComplete: "address-level2", maxLength: 60 })}
            <div className="sm:col-span-2">
              <label htmlFor="f-state" className="text-[0.9375rem] font-medium">
                State
              </label>
              <div className="relative mt-1.5">
                <select
                  id="f-state"
                  name="state"
                  autoComplete="address-level1"
                  value={a.state}
                  onChange={(e) => set("state", e.target.value)}
                  aria-invalid={!!errors.state}
                  aria-describedby={errors.state ? "e-state" : undefined}
                  className={`h-[3.25rem] w-full appearance-none rounded-xl max-sm:rounded-none border bg-white px-4 pr-11 outline-none transition-colors focus:border-leaf focus:ring-1 focus:ring-leaf ${errors.state ? "border-alert" : "border-ink/25"}`}
                >
                  <option value="">Filled in from your PIN code</option>
                  {STATES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <ChevronDown size={18} aria-hidden className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-stone" />
              </div>
              {errors.state && (
                <p id="e-state" className="mt-1.5 text-sm text-alert">
                  {errors.state}
                </p>
              )}
            </div>
            {field("house", "Flat, house or building", { autoComplete: "address-line1", maxLength: 120 }, "sm:col-span-2")}
            {field("area", "Street, area or landmark", { autoComplete: "address-line2", maxLength: 160 }, "sm:col-span-2")}
          </div>
        </fieldset>

        <fieldset className="mt-12">
          <legend className="shout font-display text-2xl max-sm:[--shout:1.75rem]">How will you pay?</legend>
          <div className="mt-5 overflow-hidden rounded-2xl max-sm:rounded-none border border-ink/20 bg-white">
            {METHODS.map((m, n) => (
              <label key={m.id} className={`flex cursor-pointer items-center gap-4 px-5 py-4 transition-colors has-[:checked]:bg-shell has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-2 has-[:focus-visible]:outline-leaf ${n ? "border-t border-ink/10" : ""}`}>
                <input type="radio" name="method" value={m.id} checked={method === m.id} onChange={() => setMethod(m.id)} className="h-5 w-5 shrink-0 accent-leaf focus-visible:outline-none" />
                <span>
                  <span className="bold block font-semibold">{m.name}</span>
                  <span className="block text-sm text-stone">{m.note}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="sticky bottom-0 z-20 -mx-5 mt-8 bg-paper/95 px-5 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] pt-3 backdrop-blur sm:-mx-10 sm:px-10 lg:static lg:mx-0 lg:px-0 lg:pt-0">
          <button type="submit" className="btn btn-leaf min-h-14 w-full text-base lg:w-auto lg:px-12">
            {method === "cod" ? "Place order" : `Pay ${inr(total)}`}
          </button>
        </div>
      </form>

      <aside aria-label="Your order" className="sticky top-24 hidden rounded-[2rem] bg-shell p-7 lg:block">
        {summary}
      </aside>

      <PaySheet method={paying} total={total} onPaid={finish} onClose={closePay} />
    </div>
  );
}
