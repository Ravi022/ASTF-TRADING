import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { CTASection } from "@/components/CTASection";
import { MapPin, Globe } from "lucide-react";

export const metadata = {
  title: "Global Presence | ASTF TRADING",
  description:
    "ASTF TRADING operates across US, UK, Europe, MENA, and Southeast Asia — supplying industrial products with reliable logistics and local market expertise.",
};

const markets = [
  {
    region: "🇺🇸 United States",
    description: "Supplying industrial pipes, fittings, manhole covers, and PPE to US contractors, distributors, and utilities.",
    highlight: true,
  },
  {
    region: "🇬🇧 United Kingdom",
    description: "Delivering DI pipes, stainless steel, and sustainable products to UK infrastructure and industrial buyers.",
  },
  {
    region: "🇪🇺 Europe",
    description: "Serving European buyers with EN-certified products across Germany, France, Italy, Spain, and beyond.",
  },
  {
    region: "🌍 MENA",
    description: "Supplying infrastructure materials and industrial products to the Middle East & North Africa region.",
  },
  {
    region: "🇹🇭 Thailand",
    description: "Established supply relationships with Thai distributors and industrial buyers.",
  },
  {
    region: "🇻🇳 Vietnam",
    description: "Growing market presence supplying infrastructure products to Vietnam's booming construction sector.",
  },
  {
    region: "🇮🇩 Indonesia",
    description: "Supporting Indonesian buyers with industrial pipes, fittings, and eco products.",
  },
  {
    region: "🇲🇾 Malaysia",
    description: "Reliable supply of DI pipes, seamless steel, and sustainable products to Malaysian buyers.",
  },
];

const productsByMarket = [
  { market: "US & Canada", products: "DI Pipes (AWWA C151), DI Fittings (AWWA C153), Manhole Covers (ASTM), Seamless Pipe (API 5L), SS Pipe, NBR Gloves, Woodchar, Woodpellet" },
  { market: "UK & Europe", products: "DI Pipes (EN 545/ISO 2531), DI Fittings (EN 545), Manhole Covers (EN 124), SS Pipe (EN 10217), Woodchar (EBC), Woodpellet, NBR Gloves (EN 374/455)" },
  { market: "MENA", products: "DI Pipes, DI Fittings, Seamless Pipe, Manhole Covers, Stainless Steel Pipe, NBR Gloves" },
  { market: "SEA (Thailand, Vietnam, Indonesia, Malaysia)", products: "DI Pipes, DI Fittings, Seamless Pipe, SS Pipe, Manhole Covers, NBR Gloves, Woodchar, Woodpellet" },
];

export default function GlobalPresencePage() {
  return (
    <>
      <PageHero>
        <p className="font-condensed text-xs font-bold uppercase tracking-[0.22em] text-brand-orange">
          Global Presence
        </p>
        <h1 className="font-display mt-4 max-w-3xl text-4xl leading-tight text-white md:text-6xl">
          Our Global Presence
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-white/80">
          ASTF TRADING operates across 5 global markets — connecting manufacturers with buyers through trusted trading networks and end-to-end logistics support.
        </p>
      </PageHero>

      {/* Markets */}
      <section className="bg-brand-light py-24">
        <div className="section-shell">
          <Reveal>
            <SectionHeader
              label="Markets We Serve"
              title="5 Regions, 8+ Countries"
              subtitle="We maintain active trading relationships and logistics networks across the US, UK, Europe, MENA, and Southeast Asia."
              centered
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {markets.map((market, idx) => (
              <Reveal key={market.region} delay={idx * 0.05}>
                <div className={`group rounded-xl border p-6 transition-all duration-300 hover:border-brand-orange/40 hover:shadow-md ${
                  market.highlight ? "border-brand-orange/40 bg-brand-orange/5" : "border-brand-dark/10 bg-brand-mid"
                }`}>
                  <p className="font-display text-2xl">{market.region.split(" ")[0]}</p>
                  <h3 className="mt-2 font-condensed text-sm font-bold uppercase tracking-[0.06em] text-brand-dark">
                    {market.region.split(" ").slice(1).join(" ")}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-brand-text-muted">{market.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Products by market */}
      <section className="bg-brand-mid py-24">
        <div className="section-shell">
          <Reveal>
            <SectionHeader
              label="Market Coverage"
              title="Products Available by Market"
              subtitle="We ensure every product is supplied with the correct certifications and standards for each target market."
            />
          </Reveal>
          <div className="mt-10 space-y-4">
            {productsByMarket.map((m, idx) => (
              <Reveal key={m.market} delay={idx * 0.05}>
                <div className="rounded-xl border border-brand-dark/10 bg-white p-6 transition hover:border-brand-orange/30">
                  <div className="flex items-start gap-3">
                    <Globe size={16} className="mt-0.5 shrink-0 text-brand-orange" />
                    <div>
                      <h3 className="font-condensed text-sm font-bold uppercase tracking-[0.08em] text-brand-dark">
                        {m.market}
                      </h3>
                      <p className="mt-1.5 text-xs leading-6 text-brand-text-muted">{m.products}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Looking to Source Products in Your Market?"
        description="Contact ASTF TRADING for pricing, availability, and local certification support for your target market."
      />
    </>
  );
}
