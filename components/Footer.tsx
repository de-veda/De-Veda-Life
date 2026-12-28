import Link from "next/link";
import { products } from "@/lib/products";
import { shop } from "@/lib/shop";

const link = "text-paper/80 transition-colors hover:text-foil";

export default function Footer() {
  const c = shop.contact;
  const contact = [
    c.phone && { label: c.phone, href: `tel:${c.phone.replace(/\s/g, "")}` },
    c.whatsapp && { label: "WhatsApp", href: `https://wa.me/${c.whatsapp.replace(/\D/g, "")}` },
    c.email && { label: c.email, href: `mailto:${c.email}` },
    c.instagram && { label: "Instagram", href: `https://www.instagram.com/${c.instagram.replace("@", "")}` },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer className="on-leaf bg-leaf text-paper">
      <div className="foot wrap pb-5 pt-10 lg:pt-14">
        <div className="flex flex-col items-center text-center">
          <Link href="/" aria-label="DÉ VEDA, home" className="flex flex-col items-center">
            <span aria-hidden className="emblem h-20 w-[5.65rem] text-foil lg:h-24 lg:w-[6.8rem]" />
            <span aria-hidden className="shout mt-3 font-display text-[1.75rem] leading-none tracking-[0.08em] lg:text-[2.125rem]">
              DÉ VEDA
            </span>
          </Link>
          <p className="bold mt-3 font-display text-base text-foil lg:text-lg">{shop.tagline}</p>
        </div>

        <div className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-x-6 gap-y-7 border-t border-paper/15 pt-7 text-[0.9375rem] sm:grid-cols-3 lg:mt-10 lg:pt-9">
          <nav aria-labelledby="f-products">
            <h2 id="f-products" className="bold font-display text-lg">
              Products
            </h2>
            <ul className="mt-3 space-y-2.5">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`} className={link}>
                    {p.short}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/products" className={link}>
                  All products
                </Link>
              </li>
            </ul>
          </nav>
          <nav aria-labelledby="f-help">
            <h2 id="f-help" className="bold font-display text-lg">
              Help
            </h2>
            <ul className="mt-3 space-y-2.5">
              <li>
                <Link href="/story" className={link}>
                  Our story
                </Link>
              </li>
              <li>
                <Link href="/orders" className={link}>
                  Your orders
                </Link>
              </li>
              <li>
                <Link href="/#how-to-use" className={link}>
                  How to use
                </Link>
              </li>
              {contact.map((x) => (
                <li key={x.href}>
                  <a href={x.href} className={link}>
                    {x.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="col-span-2 sm:col-span-1">
            <h2 className="bold font-display text-lg">Good to know</h2>
            <p className="mt-3 text-pretty leading-relaxed text-paper/80">These are wellness products, not medicines. If you are pregnant, nursing or on medication, ask your doctor first.</p>
          </div>
        </div>

        <p className="mt-6 text-center text-[0.8125rem] text-paper/60">© {new Date().getFullYear()} DÉ VEDA</p>
      </div>
    </footer>
  );
}
