import { ArrowRight, Package } from "lucide-react";
import Link from "next/link";
import { isPngPath, getImageSrc, getImageAlt } from "@/lib/images";

export function ProductCard({ product, compact = false }) {
  const specRows = product.specifications_table ?? [];

  const imageBlock = product.image ? (
    <div
      className={
        compact
          ? "aspect-[4/3] w-full overflow-hidden bg-brand-mid"
          : `mb-5 h-52 w-full overflow-hidden rounded-xl ${isPngPath(product.image) ? "bg-white" : "bg-brand-dark/5"}`
      }
    >
      <img
        src={getImageSrc(product.image)}
        alt={product.imageAlt ?? getImageAlt(product.image, product.name)}
        className={`h-full w-full transition-transform duration-500 ${
          compact
            ? "object-cover group-hover:scale-105"
            : isPngPath(product.image)
              ? "object-contain scale-[1.05] group-hover:scale-[1.12]"
              : "object-cover group-hover:scale-110"
        }`}
      />
    </div>
  ) : (
    <div
      className={
        compact
          ? "flex aspect-[4/3] w-full items-center justify-center bg-brand-light"
          : "mb-5 flex h-36 w-full items-center justify-center rounded-xl border-2 border-dashed border-brand-dark/15 bg-brand-light"
      }
    >
      <div className="text-center">
        <Package size={28} className="mx-auto text-brand-dark/20" />
        <p className="mt-1.5 font-condensed text-[10px] font-bold uppercase tracking-[0.12em] text-brand-text-muted">
          {product.name}
        </p>
      </div>
    </div>
  );

  const textBlock = (
    <div className="flex flex-1 flex-col">
      <h3 className="font-display text-xl text-brand-dark">{product.name}</h3>
      <p className="mt-1 font-condensed text-xs font-semibold uppercase tracking-[0.1em] text-brand-orange">
        {product.tagline}
      </p>
      <p className="mt-3 text-sm leading-7 text-brand-text-muted line-clamp-3">{product.overview}</p>

      {!compact && (
        <div className="mt-auto pt-5">
          <div className="space-y-2 rounded-lg bg-brand-light px-4 py-3">
            {specRows.slice(0, 3).map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-3 text-xs">
                <span className="font-medium text-brand-text-muted">{k}</span>
                <span className="text-right font-semibold text-brand-dark">{v}</span>
              </div>
            ))}
          </div>

          <Link
            href={`/products/${product.slug}`}
            className="mt-6 inline-flex items-center gap-1.5 font-condensed text-xs font-bold uppercase tracking-[0.1em] text-brand-orange transition-all hover:gap-3"
          >
            Full Product Details <ArrowRight size={13} />
          </Link>
        </div>
      )}
    </div>
  );

  if (compact) {
    return (
      <Link
        href={`/products/${product.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-dark/10 bg-brand-mid shadow-sm transition-shadow hover:shadow-xl"
      >
        <div className="absolute bottom-0 left-0 right-0 z-10 h-[3px] bg-brand-orange scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
        {imageBlock}
        <div className="flex flex-1 flex-col p-6">{textBlock}</div>
      </Link>
    );
  }

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-dark/10 bg-brand-mid shadow-sm transition-shadow hover:shadow-xl">
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-brand-orange scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
      <div className="flex flex-1 flex-col p-7">
        {imageBlock}
        {textBlock}
      </div>
    </article>
  );
}
