"use client";

export function Tabs({ items, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 rounded-xl bg-brand-mid p-2">
      {items.map((it) => (
        <button
          key={it}
          onClick={() => onChange(it)}
          className={`rounded-lg px-4 py-2 font-condensed text-sm font-bold uppercase tracking-[0.08em] transition ${
            active === it
              ? "bg-brand-dark text-brand-orange shadow-sm"
              : "text-brand-text-muted hover:text-brand-dark"
          }`}
        >
          {it}
        </button>
      ))}
    </div>
  );
}
