"use client";

import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import { products } from "@/data/siteData";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/global-presence", "Global Presence"],
  ["/contact", "Contact"],
];

const navLinkClass =
  "relative whitespace-nowrap px-2 py-2 font-condensed text-[10px] font-bold uppercase tracking-[0.08em] transition-colors duration-200 xl:px-2.5 xl:text-[11px] xl:tracking-[0.1em] 2xl:px-3 2xl:text-xs";

const mobileLinkClass =
  "rounded-lg px-3 py-2.5 font-condensed text-sm font-bold uppercase tracking-[0.08em] transition";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const pathname = usePathname();

  const isProductsActive = pathname === "/products" || pathname.startsWith("/products/");

  useEffect(() => {
    setOpen(false);
    setMobileProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const renderNavLink = (to, label) => {
    const isActive = pathname === to;
    const isHovered = hoveredLink === to;
    return (
      <Link
        key={to}
        href={to}
        onMouseEnter={() => setHoveredLink(to)}
        onMouseLeave={() => setHoveredLink(null)}
        className={`${navLinkClass} ${
          isActive ? "text-brand-orange" : "text-white/80 hover:text-white"
        }`}
      >
        {label}
        <motion.span
          className="absolute bottom-0 left-0 h-[2px] rounded-full bg-brand-orange"
          animate={{ width: isActive || isHovered ? "100%" : 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
      </Link>
    );
  };

  const renderMobileLink = (to, label) => (
    <Link
      key={to}
      href={to}
      className={`${mobileLinkClass} ${
        pathname === to
          ? "bg-brand-orange/10 text-brand-orange"
          : "text-white/70 hover:bg-white/5 hover:text-white"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-brand-dark/95 backdrop-blur-2xl shadow-2xl"
          : "bg-transparent"
      }`}
      style={scrolled ? { borderBottom: "1px solid rgba(255, 107, 0, 0.2)" } : {}}
    >
      <div className="section-shell flex h-16 items-center gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <img
            src="/astf-logo.png"
            alt="ASTF Metal Cast Solution"
            className="h-12 w-auto object-contain rounded-md"
          />
          <div className="hidden flex-col sm:flex">
            <span className="font-display text-base leading-tight text-white">ASTF Metal Cast Solution</span>
            <span className="font-condensed text-[9px] font-bold uppercase tracking-[0.2em] text-brand-orange">
              Global Industrial Supplier
            </span>
          </div>
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-end gap-0.5 xl:flex xl:gap-1 2xl:gap-2">
          {renderNavLink("/", "Home")}
          {renderNavLink("/about", "About")}

          {/* Products dropdown */}
          <div
            className="relative"
            onMouseEnter={() => { setProductsOpen(true); setHoveredLink("/products"); }}
            onMouseLeave={() => { setProductsOpen(false); setHoveredLink(null); }}
          >
            <Link
              href="/products"
              className={`${navLinkClass} inline-flex items-center gap-1 ${
                isProductsActive ? "text-brand-orange" : "text-white/80 hover:text-white"
              }`}
              aria-haspopup="true"
              aria-expanded={productsOpen}
            >
              Products
              <ChevronDown
                size={14}
                className={`opacity-70 transition-transform ${productsOpen ? "rotate-180" : ""}`}
              />
              <motion.span
                className="absolute bottom-0 left-0 h-[2px] rounded-full bg-brand-orange"
                animate={{ width: isProductsActive || hoveredLink === "/products" ? "100%" : 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </Link>

            <AnimatePresence>
              {productsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-full z-50 min-w-[280px] pt-2"
                >
                  <div className="rounded-xl border border-white/10 bg-brand-dark/98 py-2 shadow-2xl backdrop-blur-xl">
                    {products.map((p) => {
                      const href = `/products/${p.slug}`;
                      const isActive = pathname === href;
                      return (
                        <Link
                          key={p.slug}
                          href={href}
                          className={`block px-4 py-2.5 text-sm transition ${
                            isActive
                              ? "bg-brand-orange/10 text-brand-orange"
                              : "text-white/80 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          {p.name}
                        </Link>
                      );
                    })}
                    <div className="my-1 border-t border-white/10" />
                    <Link
                      href="/products"
                      className="block px-4 py-2.5 font-condensed text-[10px] font-bold uppercase tracking-[0.1em] text-brand-orange hover:bg-white/5"
                    >
                      View all products
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {renderNavLink("/global-presence", "Global Presence")}
          {renderNavLink("/contact", "Contact")}
        </nav>

        <button
          type="button"
          className="ml-auto inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:border-brand-orange/40 xl:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-white/10 bg-brand-dark xl:hidden"
          >
            <div className="section-shell flex flex-col gap-1 py-4">
              {renderMobileLink("/", "Home")}
              {renderMobileLink("/about", "About")}

              <button
                type="button"
                onClick={() => setMobileProductsOpen((v) => !v)}
                className={`flex w-full items-center justify-between ${mobileLinkClass} ${
                  isProductsActive
                    ? "bg-brand-orange/10 text-brand-orange"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
                aria-expanded={mobileProductsOpen}
              >
                <span>Products</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform ${mobileProductsOpen ? "rotate-180" : ""}`}
                />
              </button>

              {mobileProductsOpen && (
                <div className="ml-3 flex flex-col gap-0.5 border-l border-white/10 pl-3">
                  {products.map((p) => {
                    const href = `/products/${p.slug}`;
                    const isActive = pathname === href;
                    return (
                      <Link
                        key={p.slug}
                        href={href}
                        className={`rounded-lg px-3 py-2 text-sm font-condensed transition ${
                          isActive ? "text-brand-orange" : "text-white/70 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        {p.name}
                      </Link>
                    );
                  })}
                  <Link
                    href="/products"
                    className="rounded-lg px-3 py-2 font-condensed text-xs font-bold uppercase tracking-[0.08em] text-brand-orange hover:bg-white/5"
                  >
                    View all products
                  </Link>
                </div>
              )}

              {renderMobileLink("/global-presence", "Global Presence")}
              {renderMobileLink("/contact", "Contact")}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
