import Link from "next/link";
import Logo from "@/components/Logo";
import { products } from "@/lib/products";
import { shop } from "@/lib/shop";

export default function Footer() {
  const c = shop.contact;
  const contact = [
    c.phone && { label: c.phone, href: `tel:${c.phone.replace(/\s/g, "")}` },
    c.whatsapp && { label: "WhatsApp", href: `https://wa.me/${c.whatsapp.replace(/\D/g, "")}` },
    c.email && { label: c.email, href: `mailto:${c.email}` },
    c.instagram && { label: "Instagram", href: `https://www.instagram.com/${c.instagram.replace("@", "")}` },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer className="border-t border-line">
      <div className="wrap grid gap-10 pb-36 pt-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Logo className="text-leaf" />
          <p className="mt-5 max-w-[42ch] text-[0.9375rem] leading-relaxed text-stone">
            These are Ayurvedic wellness products, not medicines. If you are pregnant, nursing or taking medication, ask your doctor before you start.
          </p>
        </div>
        <nav aria-label="Products">
          <ul className="space-y-2.5 text-[0.9375rem]">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="link decoration-transparent">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Help">
          <ul className="space-y-2.5 text-[0.9375rem]">
            <li>
              <Link href="/orders" className="link decoration-transparent">
                Your orders
              </Link>
            </li>
            <li>
              <Link href="/#questions" className="link decoration-transparent">
                Paying and delivery
              </Link>
            </li>
            {contact.map((x) => (
              <li key={x.href}>
                <a href={x.href} className="link decoration-transparent">
                  {x.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
