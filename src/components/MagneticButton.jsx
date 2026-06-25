"use client";

import Link from "next/link";

export function MagneticButton({ to, children, className = "" }) {
  return (
    <Link href={to} className={className}>
      {children}
    </Link>
  );
}
