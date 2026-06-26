import { HeroSlider } from "@/components/HeroSlider";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { CTASection } from "@/components/CTASection";
import { heroSlides, products, industries, processSteps } from "@/data/siteData";
import { WhyChooseUsSection } from "@/sections/WhyChooseUsSection";
import { IndustriesSection } from "@/sections/IndustriesSection";
import { ProcessSection } from "@/sections/ProcessSection";
import { Globe } from "lucide-react";

export const metadata = {
  title: "ASTF TRADING | Global Industrial Products Supplier",
  description:
    "ASTF TRADING supplies Ductile Iron Pipes, DI Fittings, Manhole Covers, Seamless Pipes, Stainless Steel Pipes, NBR Latex Gloves, Woodpellets, and Woodchar to US, UK, Europe, MENA, and Southeast Asia.",
};

const marketFlags = [
  { name: "United States", code: "🇺🇸" },
  { name: "United Kingdom", code: "🇬🇧" },
  { name: "Europe", code: "🇪🇺" },
  { name: "MENA", code: "🌍" },
  { name: "Thailand", code: "🇹🇭" },
  { name: "Vietnam", code: "🇻🇳" },
  { name: "Indonesia", code: "🇮🇩" },
  { name: "Malaysia", code: "🇲🇾" },
];

export default function HomePage() {
  return (
    <>
      <h1 className="sr-only">ASTF TRADING — Global Industrial Products Supplier</h1>

      {/* 1 · Hero */}
      <HeroSlider slides={heroSlides} />

      {/* 2 · Products */}
      <section className="bg-brand-light py-24 lg:py-28">
        <div className="section-shell">
          <Reveal>
            <SectionHeader
              label="Product Portfolio"
              title="Industrial & Sustainable Products for Global Markets"
              subtitle="ASTF TRADING supplies a diverse range of quality-assured industrial commodities and eco-friendly products to buyers across the US, UK, Europe, MENA, and Southeast Asia."
              centered
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product, idx) => (
              <Reveal key={product.slug} delay={idx * 0.06} className="h-full">
                <ProductCard product={product} compact />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3 · About / Markets */}
      <section className="bg-brand-mid py-24">
        <div className="section-shell grid gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div>
              <div className="h-[3px] w-12 rounded-full bg-brand-orange mb-3" />
              <p className="font-condensed text-xs font-bold uppercase tracking-[0.22em] text-brand-orange">
                About ASTF Trading
              </p>
              <h2 className="font-display mt-4 text-3xl leading-snug text-brand-dark md:text-5xl">
                Your Trusted Global Trading Partner
              </h2>
              <p className="mt-5 text-sm leading-8 text-brand-text-muted">
                ASTF TRADING is a globally connected industrial trading company with a mission to bridge
                quality manufacturers with buyers worldwide. We supply eight distinct product categories —
                from Ductile Iron Pipes and Seamless Steel to Woodchar and Woodpellets — with full logistics
                support from order to delivery.
              </p>
              <p className="mt-4 text-sm leading-8 text-brand-text-muted">
                We operate across the US, UK, Europe, Middle East & North Africa, and Southeast Asia,
                offering competitive pricing, verified quality, and end-to-end trade support.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div>
              <p className="font-condensed text-xs font-bold uppercase tracking-[0.18em] text-brand-orange mb-4 flex items-center gap-2">
                <Globe size={14} /> Markets We Serve
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                {marketFlags.map(({ name, code }) => (
                  <div
                    key={name}
                    className="flex flex-col items-center rounded-xl border border-brand-dark/10 bg-white p-4 text-center transition hover:border-brand-orange/30"
                  >
                    <span className="text-3xl">{code}</span>
                    <p className="mt-2 font-condensed text-[10px] font-bold uppercase leading-4 tracking-[0.08em] text-brand-text-muted">
                      {name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4 · Why Choose Us */}
      <WhyChooseUsSection />

      {/* 5 · Industries */}
      <IndustriesSection industries={industries} />

      {/* 6 · Process */}
      <ProcessSection steps={processSteps} />

      {/* 7 · CTA */}
      <CTASection
        title="Ready to Source Industrial Products Globally?"
        description="Contact ASTF TRADING for competitive pricing, product specifications, and shipping timelines to your market."
      />
    </>
  );
}
