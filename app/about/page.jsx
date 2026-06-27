import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { CTASection } from "@/components/CTASection";
import { timelineItems } from "@/data/siteData";
import { CheckCircle } from "lucide-react";

export const metadata = {
  title: "About ASTF Metal Cast Solution | Global Industrial Supplier",
  description:
    "Learn about ASTF Metal Cast Solution — a globally connected industrial trading company supplying pipes, fittings, manhole covers, TMT bars, valves, castings, woodchar, and more to markets worldwide.",
};

const values = [
  { title: "Certified Sourcing", text: "Every product we procure comes from certified manufacturers meeting ISO, ASTM, EN, and NSF international standards." },
  { title: "Market Expertise", text: "Deep knowledge of US, UK, European, MENA, and Southeast Asian regulatory and procurement requirements." },
  { title: "End-to-End Trade Support", text: "We handle export documentation, customs clearance, freight coordination, and last-mile logistics for every order." },
  { title: "Competitive Pricing", text: "Long-term relationships with manufacturers across India and Asia allow us to offer competitive FOB and CIF pricing." },
  { title: "Sustainable Procurement", text: "Actively expanding our green product portfolio with Woodchar and Woodpellet for ESG-conscious supply chains." },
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
          About ASTF Metal Cast Solution
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-white/80">
          A globally connected industrial trading and procurement company — sourcing quality products from certified manufacturers and delivering them to buyers across five continents.
        </p>
      </PageHero>

      {/* Mission */}
      <section className="bg-brand-light py-24">
        <div className="section-shell grid gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div>
              <SectionHeader
                label="Who We Are"
                title="Your Industrial Procurement & Trading Partner"
              />
              <p className="mt-6 text-sm leading-8 text-brand-text-muted">
                ASTF Metal Cast Solution is a specialist industrial trading and procurement company. We don't manufacture — we do something equally vital: we identify the right certified manufacturers, negotiate competitive pricing, and manage the entire supply chain to deliver quality industrial products reliably to buyers worldwide.
              </p>
              <p className="mt-4 text-sm leading-8 text-brand-text-muted">
                Our product portfolio spans eight categories — from Ductile Iron Pipes, TMT Bars, and Valves to Stainless Steel Pipes, Manhole Covers, DI Fittings, Woodchar, and Woodpellets. We operate across the United States, United Kingdom, Europe, Middle East & North Africa, and Southeast Asia (Thailand, Vietnam, Indonesia, Malaysia).
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {values.map((v) => (
                  <div
                    key={v.title}
                    className="rounded-xl border border-blue-100 bg-white p-4 transition hover:border-blue-200 hover:shadow-sm"
                  >
                    <CheckCircle size={15} className="text-brand-orange mb-2" />
                    <h3 className="font-condensed text-xs font-bold uppercase tracking-[0.08em] text-brand-dark">
                      {v.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-brand-text-muted">{v.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img
                src="/pages-images/about.png"
                alt="ASTF Metal Cast Solution operations"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-condensed text-xs font-bold uppercase tracking-[0.15em] text-white/80">
                  ASTF Metal Cast Solution
                </p>
                <p className="mt-1 font-display text-xl text-white">
                  Metal Cast Solution
                </p>
              </div>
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
              title="ASTF Metal Cast Solution Milestones"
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
        title="Partner with ASTF Metal Cast Solution"
        description="Contact us to discuss your product requirements, market needs, and how we can support your procurement goals."
      />
    </>
  );
}
