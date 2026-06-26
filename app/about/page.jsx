import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { CTASection } from "@/components/CTASection";
import { timelineItems } from "@/data/siteData";
import { CheckCircle } from "lucide-react";

export const metadata = {
  title: "About ASTF Trading | Global Industrial Trader",
  description:
    "Learn About ASTF Trading — a globally connected industrial trading company supplying pipes, fittings, manhole covers, gloves, woodchar, and more to markets worldwide.",
};

const values = [
  { title: "Quality Assurance", text: "All products sourced from certified manufacturers meeting ISO, ASTM, EN, and NSF international standards." },
  { title: "Market Expertise", text: "Deep knowledge of US, UK, European, MENA, and Southeast Asian regulatory and procurement requirements." },
  { title: "Reliable Logistics", text: "End-to-end trade support including export documentation, customs clearance, and last-mile delivery." },
  { title: "Competitive Pricing", text: "Long-term manufacturer relationships enabling us to offer competitive FOB and CIF pricing to global buyers." },
  { title: "Sustainable Focus", text: "Actively expanding our green product portfolio with Woodchar and Woodpellet for ESG-conscious supply chains." },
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
                ASTF TRADING was founded with a clear mission: to make quality industrial products accessible to buyers across the world, regardless of geography or market complexity. We source, trade, and deliver eight categories of industrial and sustainable products — from Ductile Iron Pipes and Seamless Steel to Woodchar and Woodpellets.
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
              title="ASTF TRADING Milestones"
              centered
            />
          </Reveal>

          <div className="relative mx-auto mt-14 max-w-5xl">
            <div
              aria-hidden
              className="absolute bottom-6 left-4 top-6 w-0.5 -translate-x-1/2 bg-brand-orange/30 md:left-1/2"
            />

            <ol className="flex flex-col">
              {timelineItems.map((item, idx) => {
                const isLeft = idx % 2 === 0;

                return (
                  <Reveal key={item.year} delay={idx * 0.06}>
                    <li className="relative pb-12 last:pb-0 md:pb-16">
                      <div
                        className={`absolute left-4 top-2 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-brand-orange md:left-1/2 ${
                          item.major
                            ? "bg-brand-orange shadow-[0_0_0_4px] shadow-brand-orange/20"
                            : "bg-brand-mid shadow-[0_0_0_4px] shadow-brand-mid"
                        }`}
                        aria-hidden
                      />

                      <div className="grid md:grid-cols-2 md:items-start md:gap-16">
                        {isLeft ? (
                          <>
                            <div className="pl-10 md:col-start-1 md:pl-0 md:pr-10 md:text-right">
                              <p className="font-display text-3xl leading-none text-brand-orange md:text-4xl">
                                {item.year}
                              </p>
                              <h3 className="mt-2 font-condensed text-sm font-bold uppercase tracking-[0.08em] text-brand-dark">
                                {item.title}
                              </h3>
                              <p className="mt-2 max-w-md text-sm leading-7 text-brand-text-muted md:ml-auto">
                                {item.description}
                              </p>
                            </div>
                            <div className="hidden md:block md:col-start-2" aria-hidden />
                          </>
                        ) : (
                          <>
                            <div className="hidden md:block md:col-start-1" aria-hidden />
                            <div className="pl-10 md:col-start-2 md:pl-10">
                              <p className="font-display text-3xl leading-none text-brand-orange md:text-4xl">
                                {item.year}
                              </p>
                              <h3 className="mt-2 font-condensed text-sm font-bold uppercase tracking-[0.08em] text-brand-dark">
                                {item.title}
                              </h3>
                              <p className="mt-2 max-w-md text-sm leading-7 text-brand-text-muted">
                                {item.description}
                              </p>
                            </div>
                          </>
                        )}
                      </div>
                    </li>
                  </Reveal>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      <CTASection
        title="Partner with ASTF TRADING"
        description="Contact us to discuss your product requirements, market needs, and how we can support your procurement goals."
      />
    </>
  );
}
