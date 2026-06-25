import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { CTASection } from "@/components/CTASection";
import { timelineItems } from "@/data/siteData";
import { CheckCircle } from "lucide-react";

export const metadata = {
  title: "About ASTF Trading | Global Industrial Trader",
  description:
    "Learn about ASTF Trading — a globally connected industrial trading company supplying pipes, fittings, manhole covers, gloves, biochar, and more to markets worldwide.",
};

const values = [
  { title: "Quality Assurance", text: "All products sourced from certified manufacturers meeting ISO, ASTM, EN, and NSF international standards." },
  { title: "Market Expertise", text: "Deep knowledge of US, UK, European, MENA, and Southeast Asian regulatory and procurement requirements." },
  { title: "Reliable Logistics", text: "End-to-end trade support including export documentation, customs clearance, and last-mile delivery." },
  { title: "Competitive Pricing", text: "Long-term manufacturer relationships enabling us to offer competitive FOB and CIF pricing to global buyers." },
  { title: "Sustainable Focus", text: "Actively expanding our green product portfolio with Biochar and Woodpellet for ESG-conscious supply chains." },
  { title: "Responsive Service", text: "Dedicated account managers with fast turnaround on RFQs, technical queries, and order updates." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero>
        <p className="font-condensed text-xs font-bold uppercase tracking-[0.22em] text-brand-orange">
          About Us
        </p>
        <h1 className="font-display mt-4 max-w-3xl text-4xl leading-tight text-white md:text-6xl">
          About ASTF Trading
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-white/80">
          A globally connected industrial trading company bridging quality manufacturers with buyers across five continents.
        </p>
      </PageHero>

      {/* Mission */}
      <section className="bg-brand-light py-24">
        <div className="section-shell grid gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div>
              <SectionHeader
                label="Our Mission"
                title="Connecting Global Supply with Global Demand"
              />
              <p className="mt-6 text-sm leading-8 text-brand-text-muted">
                ASTF Trading was founded with a clear mission: to make quality industrial products accessible to buyers across the world, regardless of geography or market complexity. We source, trade, and deliver eight categories of industrial and sustainable products — from Ductile Iron Pipes and Seamless Steel to Biochar and Woodpellets.
              </p>
              <p className="mt-4 text-sm leading-8 text-brand-text-muted">
                Operating across the United States, United Kingdom, Europe, Middle East & North Africa, and Southeast Asia (Thailand, Vietnam, Indonesia, Malaysia), we combine product expertise with global trade knowledge to simplify procurement for our clients.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="grid gap-3 sm:grid-cols-2">
              {values.map((v, idx) => (
                <div
                  key={v.title}
                  className="rounded-xl border border-brand-dark/10 bg-brand-mid p-5 transition hover:border-brand-orange/30"
                >
                  <CheckCircle size={16} className="text-brand-orange mb-2" />
                  <h3 className="font-condensed text-xs font-bold uppercase tracking-[0.08em] text-brand-dark">
                    {v.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-6 text-brand-text-muted">{v.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-brand-mid py-24">
        <div className="section-shell">
          <Reveal>
            <SectionHeader
              label="Our Journey"
              title="ASTF Trading Milestones"
              centered
            />
          </Reveal>
          <div className="mt-14 relative">
            <div className="absolute left-4 top-0 bottom-0 w-[2px] bg-brand-orange/20 lg:left-1/2 lg:-translate-x-1/2" />
            <div className="flex flex-col gap-10">
              {timelineItems.map((item, idx) => (
                <Reveal key={item.year} delay={idx * 0.06}>
                  <div className={`relative flex gap-6 lg:gap-12 ${idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                    <div className="relative pl-10 lg:pl-0 lg:w-1/2 lg:text-right">
                      <div className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-brand-orange bg-brand-mid lg:left-auto lg:right-0 lg:translate-x-1/2 lg:translate-y-0" style={idx % 2 !== 0 ? { left: 0, right: "auto", transform: "translateX(-50%)" } : {}} />
                      <span className="font-display text-3xl text-brand-orange">{item.year}</span>
                      <h3 className={`font-condensed text-sm font-bold uppercase tracking-[0.08em] text-brand-dark mt-1 ${item.major ? "text-base" : ""}`}>
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-6 text-brand-text-muted">{item.description}</p>
                    </div>
                    <div className="hidden lg:block lg:w-1/2" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Partner with ASTF Trading"
        description="Contact us to discuss your product requirements, market needs, and how we can support your procurement goals."
      />
    </>
  );
}
