import Link from "next/link";
import { MapPin, Phone, Mail, Globe } from "lucide-react";
import { products } from "@/data/siteData";

const productLinks = products.map((product) => [
  `/products/${product.slug}`,
  product.name,
]);

const companyLinks = [
  ["/about", "About Us"],
  ["/global-presence", "Global Presence"],
  ["/contact", "Contact Us"],
];

const markets = ["United States", "United Kingdom", "Europe", "MENA", "SEA — Thailand, Vietnam, Indonesia, Malaysia"];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brand-dark text-brand-silver">
      <div className="section-shell py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-orange font-display text-sm text-white">
                A
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg leading-none text-white">ASTF TRADING</span>
                <span className="font-condensed text-[9px] font-bold uppercase tracking-[0.2em] text-brand-orange">
                  Global Industrial Supplier
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-7 text-white/85">
              ASTF TRADING is a globally connected industrial trading company supplying pipes, fittings, manhole covers, gloves, woodchar, woodpellets, and more to buyers across US, UK, Europe, MENA, and Southeast Asia.
            </p>
            <div className="mt-4">
              <p className="font-condensed text-[10px] font-bold uppercase tracking-[0.14em] text-brand-orange mb-2">Markets Served</p>
              <ul className="space-y-1">
                {markets.map((m) => (
                  <li key={m} className="flex items-center gap-2 text-xs text-white/70">
                    <Globe size={10} className="text-brand-orange shrink-0" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h4 className="font-condensed text-xs font-bold uppercase tracking-[0.16em] text-white">Products</h4>
            <ul className="mt-5 flex flex-col gap-3">
              {productLinks.map(([to, label]) => (
                <li key={to}>
                  <Link href={to} className="text-sm text-white/85 transition hover:text-brand-orange">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-condensed text-xs font-bold uppercase tracking-[0.16em] text-white">Company</h4>
            <ul className="mt-5 flex flex-col gap-3">
              {companyLinks.map(([to, label]) => (
                <li key={to}>
                  <Link href={to} className="text-sm text-white/85 transition hover:text-brand-orange">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-condensed text-xs font-bold uppercase tracking-[0.16em] text-white">Contact</h4>
            <ul className="mt-5 flex flex-col gap-4">
              <li className="flex items-start gap-2.5 text-sm text-white/85">
                <MapPin size={14} className="mt-0.5 shrink-0 text-brand-orange" />
                New Delhi, India
              </li>
              <li className="flex items-center gap-2.5 text-sm text-white/85">
                <Mail size={14} className="shrink-0 text-brand-orange" />
                info@astftrading.com
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/8 py-5">
        <div className="section-shell flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/70">© {year} ASTF TRADING. All rights reserved.</p>
          <p className="text-xs text-white/70">
            Global Industrial & Sustainable Products Supplier
          </p>
        </div>
      </div>
    </footer>
  );
}
