"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

const statItems = [
  { value: "8+", label: "Product Categories" },
  { value: "5", label: "Global Markets" },
  { value: "US · UK", label: "Americas & Europe" },
  { value: "MENA", label: "Middle East & Africa" },
  { value: "SEA", label: "Southeast Asia" },
];

export function HeroSlider({ slides }) {
  const [current, setCurrent] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);

  const go = useCallback((idx) => setCurrent(idx), []);
  const prev = useCallback(() => go((current - 1 + slides.length) % slides.length), [current, go, slides.length]);
  const next = useCallback(() => go((current + 1) % slides.length), [current, go, slides.length]);

  useEffect(() => {
    const t = setInterval(next, 6500);
    return () => clearInterval(t);
  }, [next]);

  const onMouseMove = useCallback((e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (rect) setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, []);

  const slide = slides[current];
  const words = slide.title.split(" ");

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-brand-dark"
      onMouseMove={onMouseMove}
    >
      {/* Background image per slide */}
      <AnimatePresence>
        {slide.image && (
          <motion.div
            key={`bg-${current}`}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img
              src={slide.image}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/85 via-brand-dark/60 to-brand-dark/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 via-transparent to-brand-dark/30" />

      {/* Mouse radial glow */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background: `radial-gradient(700px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,107,0,0.06), transparent 60%)`,
        }}
      />

      {/* Accent left bar */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-brand-orange/0 via-brand-orange/60 to-brand-orange/0" />

      {/* Hero content */}
      <div className="section-shell relative z-10 flex min-h-[88vh] flex-col justify-center pb-16 pt-28">
        <div className="max-w-3xl">
          <motion.p
            key={`tag-${current}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="font-condensed text-xs font-bold uppercase tracking-[0.22em] text-brand-orange"
          >
            {slide.tag}
          </motion.p>

          <h2 className="font-display mt-4 text-5xl leading-[1.08] text-white md:text-6xl lg:text-7xl">
            <AnimatePresence mode="wait">
              <motion.span key={`headline-${current}`} className="inline">
                {words.map((word, i) => (
                  <motion.span
                    key={`${current}-${i}`}
                    initial={{ opacity: 0, y: 32 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.08, ease: "easeOut" }}
                    className="inline-block mr-[0.25em]"
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.span>
            </AnimatePresence>
          </h2>

          <motion.p
            key={`sub-${current}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-6 max-w-xl text-base leading-8 text-brand-text-light md:text-lg"
          >
            {slide.subtitle}
          </motion.p>

          <motion.div
            key={`cta-${current}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              to={slide.ctaTo || "/products"}
              className="orange-glow inline-flex items-center gap-2 rounded-lg bg-brand-orange px-7 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.1em] text-white hover:bg-brand-orange-dark transition-colors"
            >
              {slide.cta || "Explore Products"} <ChevronRight size={15} />
            </MagneticButton>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-7 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.1em] text-white backdrop-blur-sm transition hover:border-white/50 hover:bg-white/15"
            >
              Request a Quote
            </Link>
          </motion.div>
        </div>

        {/* Slide dots */}
        <div className="absolute bottom-8 left-4 flex items-center gap-2 sm:left-6 lg:left-12">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-brand-orange" : "w-3 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        {/* Slide arrows */}
        <div className="absolute bottom-8 right-4 flex items-center gap-2 sm:right-6 lg:right-12">
          <button
            onClick={prev}
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition hover:border-brand-orange/60 hover:bg-brand-orange/20"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={next}
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition hover:border-brand-orange/60 hover:bg-brand-orange/20"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Stats bar */}
      <div className="relative z-10 bg-brand-light border-t-4 border-brand-orange">
        <div className="section-shell">
          <div className="grid divide-x divide-brand-dark/10 sm:grid-cols-3 lg:grid-cols-5">
            {statItems.map((s, idx) => (
              <motion.div
                key={s.value}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="flex flex-col items-center justify-center px-6 py-6 text-center sm:items-start sm:text-left"
              >
                <p className="font-display text-2xl text-brand-orange">{s.value}</p>
                <p className="mt-1 font-condensed text-[9px] font-bold uppercase tracking-[0.14em] text-brand-text-muted">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
