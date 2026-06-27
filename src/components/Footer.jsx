import Link from "next/link";
import { MapPin, Phone, Mail, Globe, Linkedin } from "lucide-react";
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
            <Link href="/" className="flex items-center gap-2">
              <img
                src="/astf-logo.png"
                alt="ASTF Metal Cast Solution"
                className="h-12 w-auto object-contain rounded-md"
              />
            </Link>
            <p className="mt-4 text-sm leading-7 text-white/85">
              ASTF Metal Cast Solution is a specialist industrial trading and procurement company — sourcing pipes, fittings, valves, TMT bars, castings, manhole covers, woodchar, woodpellets, and more from certified manufacturers for buyers across US, UK, Europe, MENA, and Southeast Asia.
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
                Near Ideal Center, Connaught Place, New Delhi 110001
              </li>
              <li className="flex items-center gap-2.5 text-sm text-white/85">
                <Mail size={14} className="shrink-0 text-brand-orange" />
                <a href="mailto:enquiry@astfmetalcast.com" className="hover:text-brand-orange transition-colors">enquiry@astfmetalcast.com</a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-white/85">
                <Phone size={14} className="shrink-0 text-brand-orange" />
                <a href="tel:+919046140985" className="hover:text-brand-orange transition-colors">+91 90461 40985</a>
              </li>
            </ul>
            <div className="mt-6">
              <p className="font-condensed text-[10px] font-bold uppercase tracking-[0.14em] text-brand-orange mb-3">Follow Us</p>
              <div className="flex items-center gap-3">
                <a
                  href="https://linkedin.com/company/astf-trading"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/8 text-white/70 transition hover:border-brand-orange/50 hover:bg-brand-orange/15 hover:text-brand-orange"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={14} />
                </a>
                <a
                  href="https://wa.me/919046140985"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 items-center gap-1.5 rounded-lg border border-white/15 bg-white/8 px-3 font-condensed text-[10px] font-bold uppercase tracking-[0.1em] text-white/70 transition hover:border-green-500/50 hover:bg-green-500/15 hover:text-green-400"
                  aria-label="WhatsApp"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/8 py-5">
        <div className="section-shell flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/70">© {year} ASTF Metal Cast Solution. All rights reserved.</p>
          <p className="text-xs text-white/70">
            Global Industrial & Sustainable Products Supplier
          </p>
        </div>
      </div>
    </footer>
  );
}
