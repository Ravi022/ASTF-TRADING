import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

const reasons = [
  {
    title: "Diversified Product Portfolio",
    text: "Eight distinct product categories spanning industrial metals, sustainable materials, and PPE — a one-stop trading partner.",
    emoji: "📦",
  },
  {
    title: "Global Market Reach",
    text: "Established trading networks across US, UK, Europe, MENA, and Southeast Asia with local market expertise.",
    emoji: "🌍",
  },
  {
    title: "Quality-Assured Supply",
    text: "Every product is sourced from certified manufacturers meeting international standards (ISO, ASTM, EN, NSF).",
    emoji: "✅",
  },
  {
    title: "Competitive Pricing",
    text: "Leveraging long-term manufacturer relationships to deliver competitive pricing without compromising quality.",
    emoji: "💰",
  },
  {
    title: "End-to-End Logistics",
    text: "Full support from order placement through export documentation, customs clearance, and delivery to destination.",
    emoji: "🚢",
  },
  {
    title: "Sustainable Products",
    text: "Committed to the green economy with eco-forward products like Woodchar and Woodpellet for ESG-conscious buyers.",
    emoji: "🌱",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="relative overflow-hidden bg-brand-light py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(210,185,145,0.18) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(160,140,110,0.13) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="section-shell relative z-10">
        <Reveal>
          <SectionHeader
            label="Why Choose ASTF TRADING"
            title="Why Partner with ASTF TRADING"
            centered
          />
        </Reveal>

        <div className="mx-auto mt-12 grid w-full max-w-[68rem] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {reasons.map((reason, idx) => (
            <Reveal key={reason.title} delay={idx * 0.06} className="h-full min-w-0">
              <article className="group relative mx-auto flex h-full w-full max-w-[320px] min-w-0 flex-col overflow-hidden rounded-lg border border-[#E8E4DA] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/50 hover:shadow-md hover:shadow-brand-orange/10 sm:max-w-none">
                <div className="absolute bottom-0 left-0 right-0 z-10 h-[3px] origin-left scale-x-0 bg-brand-orange transition-transform duration-500 group-hover:scale-x-100" />

                <div className="relative m-3 mb-0 flex h-24 items-center justify-center overflow-hidden rounded-md bg-brand-mid ring-1 ring-[#E8E4DA]">
                  <span className="text-5xl" role="img" aria-hidden="true">{reason.emoji}</span>
                </div>

                <div className="flex flex-1 flex-col p-4 pt-3">
                  <div className="mb-2 h-1 w-5 rounded-full bg-brand-orange opacity-70 transition-all duration-300 group-hover:w-8 group-hover:opacity-100" />
                  <h3 className="font-condensed text-xs font-bold uppercase leading-snug tracking-[0.06em] text-[#1A1A18] sm:text-[0.8125rem]">
                    {reason.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-[1.6] text-[#6B6B63]">
                    {reason.text}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
