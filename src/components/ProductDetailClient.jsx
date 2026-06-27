"use client";

import { useMemo, useState, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Accordion } from "@/components/Accordion";
import { CTASection } from "@/components/CTASection";
import { SectionHeader } from "@/components/SectionHeader";
import { Table } from "@/components/Table";
import { Tabs } from "@/components/Tabs";
import { products } from "@/data/siteData";
import { buildProductSchema, getProductSeo } from "@/data/seoData";
import { JsonLd } from "@/components/JsonLd";
import { ShieldCheck, ChevronRight, ChevronLeft, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { getImageSrc, getImageAlt, normalizeGallery } from "@/lib/images";

function buildProductImages(product) {
  const fallbackAlt = product.imageAlt ?? product.name;
  const entries = [
    product.image && { src: getImageSrc(product.image), alt: product.imageAlt ?? fallbackAlt },
    product.overviewImage && { src: getImageSrc(product.overviewImage), alt: product.imageAlt ?? fallbackAlt },
    ...normalizeGallery(product.gallery, fallbackAlt),
  ].filter(Boolean);

  const seen = new Set();
  return entries.filter((item) => {
    if (seen.has(item.src)) return false;
    seen.add(item.src);
    return true;
  });
}

function Lightbox({ images, index, onClose, onPrev, onNext }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-md"
        onClick={onClose}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20"
          aria-label="Close lightbox"
        >
          <X size={20} />
        </button>

        {images.length > 1 && (
          <button
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="absolute left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition hover:bg-brand-orange/30 hover:border-brand-orange/50"
            aria-label="Previous image"
          >
            <ChevronLeft size={22} />
          </button>
        )}

        <motion.img
          key={index}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.3 }}
          src={getImageSrc(images[index])}
          alt={getImageAlt(images[index], `Product image ${index + 1}`)}
          className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        />

        {images.length > 1 && (
          <button
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="absolute right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition hover:bg-brand-orange/30 hover:border-brand-orange/50"
            aria-label="Next image"
          >
            <ChevronRight size={22} />
          </button>
        )}

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-condensed text-xs tracking-wider text-white/80 backdrop-blur-sm">
          {index + 1} / {images.length}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export function ProductDetailClient({ productSlug }) {
  const product = useMemo(
    () => products.find((p) => p.slug === productSlug) || products[0],
    [productSlug]
  );
  const productSeo = getProductSeo(product.slug);

  const hasGallery = product.gallery && product.gallery.length > 0;
  const tabItems = hasGallery
    ? ["Overview", "Specifications", "Applications", "Gallery"]
    : ["Overview", "Specifications", "Applications"];

  const [active, setActive] = useState("Overview");

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const overviewImageSrc = getImageSrc(product.overviewImage ?? product.image);
  const allImages = hasGallery ? buildProductImages(product) : [];

  const openLightbox = useCallback((idx) => {
    setLightboxIndex(idx);
    setLightboxOpen(true);
  }, []);

  const closeLightbox = useCallback(() => setLightboxOpen(false), []);
  const prevImage = useCallback(() => setLightboxIndex((i) => (i - 1 + allImages.length) % allImages.length), [allImages.length]);
  const nextImage = useCallback(() => setLightboxIndex((i) => (i + 1) % allImages.length), [allImages.length]);

  const heroBg = getImageSrc(product.image) || getImageSrc(product.gallery?.[0]);
  const heroAlt = product.imageAlt ?? productSeo.h1;

  return (
    <>
      <JsonLd data={buildProductSchema(product)} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-dark pb-20 pt-28 text-white">
        {heroBg && (
          <div className="absolute inset-0">
            <img
              src={heroBg}
              alt={heroAlt}
              className="h-full w-full object-cover"
              style={{ animation: "kenBurns 16s ease-in-out alternate infinite" }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F1115]/92 via-[#0F1115]/70 to-[#0F1115]/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F1115]/85 via-transparent to-[#0F1115]/30" />
          </div>
        )}
        {!heroBg && (
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(135deg, #0F1115 0%, #1a1f2e 100%)" }}
          />
        )}

        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-orange/5 blur-3xl" />
        <div className="section-shell relative">
          <nav className="mb-6 flex items-center gap-2 font-condensed text-xs uppercase tracking-[0.12em] text-brand-silver/50">
            <Link href="/products" className="hover:text-brand-orange transition">
              Products
            </Link>
            <ChevronRight size={12} />
            <span className="text-brand-silver/70">{product.name}</span>
          </nav>
          <p className="font-condensed text-xs font-bold uppercase tracking-[0.22em] text-brand-orange">
            ASTF Metal Cast Solution
          </p>
          <h1 className="font-display mt-4 text-4xl leading-tight text-white md:text-6xl">{productSeo.h1}</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-brand-text-light/80">{product.overview}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {(product.standards_table || []).slice(0, 3).map(([k]) => (
              <span
                key={k}
                className="inline-flex items-center gap-1.5 rounded border border-brand-orange/30 bg-brand-orange/10 px-3 py-1 font-condensed text-xs uppercase tracking-[0.12em] text-brand-orange"
              >
                <ShieldCheck size={11} /> {k}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Product detail tabs */}
      <section className="bg-brand-light py-20">
        <div className="section-shell">
          <Tabs items={tabItems} active={active} onChange={setActive} />
          <div className="mt-10">
            {active === "Overview" && (
              <Reveal>
                <div>
                  <SectionHeader
                    label="Product Overview"
                    title={productSeo.overviewH2}
                    subtitle={product.overview}
                  />
                  <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.4fr] items-stretch">
                    <div className="rounded-2xl border border-brand-dark/10 bg-brand-mid p-8 flex flex-col">
                      <p className="font-condensed text-xs font-bold uppercase tracking-[0.15em] text-brand-orange mb-4">
                        Key Standards & Certifications
                      </p>
                      <Table rows={product.standards_table || []} />
                    </div>
                    {overviewImageSrc && (
                      <div
                        className="rounded-2xl border border-brand-dark/10 overflow-hidden cursor-pointer group relative h-[380px] bg-brand-mid"
                        onClick={() => openLightbox(0)}
                      >
                        <img
                          src={overviewImageSrc}
                          alt={product.imageAlt ?? product.name}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    )}
                    {!overviewImageSrc && (
                      <div className="rounded-2xl border border-brand-dark/10 bg-brand-mid flex items-center justify-center h-[380px]">
                        <p className="font-condensed text-sm text-brand-text-muted uppercase tracking-[0.1em]">
                          {product.name}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            )}

            {active === "Specifications" && (
              <Reveal>
                <SectionHeader
                  label="Technical Details"
                  title={productSeo.standardsH2 ?? "Technical Specifications"}
                />
                <div className="mt-8 max-w-2xl">
                  <Table
                    rows={product.specifications_table || []}
                    valueColumnLabel="Specification"
                  />
                </div>
              </Reveal>
            )}

            {active === "Applications" && (
              <Reveal>
                <SectionHeader
                  label="Use Cases"
                  title={productSeo.applicationsH2 ?? "Applications"}
                />
                <div className="mt-8 max-w-3xl">
                  <Accordion items={product.applications} />
                </div>
              </Reveal>
            )}

            {active === "Gallery" && hasGallery && (
              <Reveal>
                <SectionHeader label="Product Images" title="Gallery" />
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {allImages.map((item, idx) => (
                    <motion.div
                      key={item.src}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: idx * 0.06 }}
                      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-brand-dark/8 bg-brand-mid shadow-sm transition-shadow duration-300 hover:shadow-xl"
                      onClick={() => openLightbox(idx)}
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        <img
                          src={item.src}
                          alt={item.alt}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-4 pb-3 pt-8 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <p className="font-condensed text-[10px] font-bold uppercase tracking-[0.12em] text-white/90">
                          {product.name} — {idx + 1} of {allImages.length}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      <CTASection
        title={`Request a Quote for ${product.name}`}
        description="Contact ASTF Metal Cast Solution for pricing, specifications, and delivery timelines for your target market."
      />

      {lightboxOpen && (
        <Lightbox
          images={allImages}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </>
  );
}
