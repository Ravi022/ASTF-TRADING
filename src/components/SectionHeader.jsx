"use client";

import { motion } from "framer-motion";

export function SectionHeader({ label, title, subtitle, centered = false, inverted = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.6 }}
      className={centered ? "text-center" : ""}
    >
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "3rem" }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`mb-3 h-[3px] rounded-full bg-brand-orange ${centered ? "mx-auto" : ""}`}
      />

      <p className="font-condensed text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">
        {label}
      </p>

      <h2
        className={`font-display mt-2 text-3xl leading-tight md:text-5xl ${
          inverted ? "text-white" : "text-brand-dark"
        }`}
      >
        {title}
      </h2>

      {subtitle ? (
        <p
          className={`mt-4 max-w-2xl text-sm leading-7 ${centered ? "mx-auto" : ""} ${
            inverted ? "text-brand-text-light" : "text-brand-text-muted"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}
