import { Plus } from "lucide-react";
import { inr } from "@/lib/format";
import { shop } from "@/lib/shop";

const qa = [
  { q: "How can I pay?", a: "By UPI, by card, or in cash when your order arrives. You choose at checkout." },
  { q: "What does delivery cost?", a: `${inr(shop.deliveryFee)} on smaller orders, and nothing once your bag reaches ${inr(shop.freeDeliveryOver)}.` },
  { q: "Do I need an account?", a: "No. Give us your phone number and address and that is all. Your past orders stay under Your orders on the same phone or computer." },
  { q: "What does the juice taste like?", a: "Sharp and sour from the seabuckthorn, with an earthy edge from the ashwagandha." },
  { q: "Can everyone take these?", a: "They are wellness products, not medicines. If you are pregnant, nursing or taking medication, ask your doctor before you start." },
];

export default function Questions() {
  return (
    <section id="questions" className="wrap grid gap-x-12 gap-y-8 py-20 lg:grid-cols-12 lg:py-28">
      <h2 className="h2 lg:col-span-5">Before you order</h2>
      <div className="border-t border-line lg:col-span-7">
        {qa.map(({ q, a }) => (
          <details key={q} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
              {q}
              <Plus size={20} aria-hidden className="shrink-0 transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <p className="max-w-[60ch] pb-6 leading-relaxed text-stone">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
