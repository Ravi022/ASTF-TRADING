"use client";

import { useState } from "react";

export function ContactForm() {
  const [ok, setOk] = useState(false);
  const [errors, setErrors] = useState({});

  const onSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const next = {};
    if (!/^[A-Za-z\s'-]+$/.test(String(data.name || "").trim())) next.name = true;
    if (!/^\S+@\S+\.\S+$/.test(String(data.email || "").trim())) next.email = true;
    if (!/^[\d\s+()-]{7,}$/.test(String(data.phone || "").trim())) next.phone = true;
    if (!String(data.message || "").trim()) next.message = true;
    setErrors(next);
    if (Object.keys(next).length === 0) setOk(true);
  };

  if (ok) {
    return (
      <div className="rounded-xl border border-brand-orange/30 bg-brand-orange/8 p-6 text-brand-dark">
        <p className="font-condensed text-sm font-bold uppercase tracking-[0.08em] text-brand-orange mb-1">
          Message Sent!
        </p>
        Thank you! Your enquiry has been submitted. Our team will be in touch shortly.
      </div>
    );
  }

  const inputCls =
    "w-full rounded-lg border border-brand-dark/15 bg-white px-4 py-3 text-sm text-brand-dark outline-none transition placeholder:text-brand-text-muted focus:border-brand-orange/60 focus:ring-2 focus:ring-brand-orange/15";

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <input className={inputCls} name="name" placeholder="Your Name *" aria-label="Your Name" />
          {errors.name && (
            <p className="mt-1 text-xs text-red-500">Please enter your name (letters only)</p>
          )}
        </div>
        <div>
          <input className={inputCls} name="phone" placeholder="Phone Number *" aria-label="Phone Number" />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-500">Please enter a valid phone number</p>
          )}
        </div>
      </div>
      <div>
        <input className={inputCls} name="email" placeholder="Contact Email *" aria-label="Contact Email" />
        {errors.email && <p className="mt-1 text-xs text-red-500">Please enter a valid email address</p>}
      </div>
      <div>
        <select className={inputCls} name="product" aria-label="Product of Interest">
          <option value="">Product of Interest (Optional)</option>
          <option value="ductile-iron-pipe">Ductile Iron Pipe</option>
          <option value="di-fittings">DI Fittings</option>
          <option value="manhole-cover">Manhole Cover / Municipal Casting</option>
          <option value="seamless-pipe">Seamless Pipe</option>
          <option value="stainless-steel-pipe">Stainless Steel Pipe</option>
          <option value="nbr-latex-gloves">NBR Latex Gloves</option>
          <option value="woodpellet">Woodpellet</option>
          <option value="woodchar">Woodchar</option>
          <option value="other">Other / Multiple Products</option>
        </select>
      </div>
      <div>
        <textarea
          className={inputCls}
          rows={5}
          name="message"
          placeholder="Tell us about your requirements — product, quantity, destination market, timeline..."
          aria-label="Message"
        />
        {errors.message && <p className="mt-1 text-xs text-red-500">Message is required</p>}
      </div>
      <button
        type="submit"
        className="rounded-lg bg-brand-orange px-6 py-3 font-condensed text-sm font-bold uppercase tracking-[0.08em] text-white transition-colors duration-200 hover:bg-brand-orange-dark"
      >
        Send Enquiry
      </button>
    </form>
  );
}
