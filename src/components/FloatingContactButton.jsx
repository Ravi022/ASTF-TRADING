"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function FloatingContactButton() {
  const pathname = usePathname();

  if (pathname === "/contact") return null;

  return (
    <Link
      href="/contact"
      className="fixed mb-5 right-6 z-50 inline-flex items-center rounded-full bg-brand-orange px-5 py-3 font-condensed text-[11px] font-bold uppercase tracking-[0.08em] text-white shadow-lg shadow-brand-orange/30 transition hover:bg-brand-orange-dark hover:scale-105"
      style={{ bottom: "50px" }}
      aria-label="Get in touch"
    >
      Get In Touch
    </Link>
  );
}
