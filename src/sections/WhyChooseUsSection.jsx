import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

const reasons = [
  {
    title: "Diversified Product Portfolio",
    text: "Eight distinct product categories spanning industrial metals, sustainable materials, and PPE — a one-stop trading partner.",
    icon: "📦",
    accent: "from-blue-500 to-blue-700",
  },
  {
    title: "Global Market Reach",
    text: "Established trading networks across US, UK, Europe, MENA, and Southeast Asia with local market expertise.",
    icon: "🌍",
    accent: "from-sky-500 to-blue-600",
  },
  {
    title: "Quality-Assured Supply",
    text: "Every product is sourced from certified manufacturers meeting international standards (ISO, ASTM, EN, NSF).",
    icon: "✅",
    accent: "from-blue-600 to-indigo-600",
  },
  {
    title: "Competitive Pricing",
    text: "Leveraging long-term manufacturer relationships to deliver competitive pricing without compromising quality.",
    icon: "💰",
    accent: "from-indigo-500 to-blue-700",
  },
  {
    title: "End-to-End Logistics",
    text: "Full support from order placement through export documentation, customs clearance, and delivery to destination.",
    icon: "🚢",
    accent: "from-blue-500 to-sky-600",
  },
  {
    title: "Sustainable Products",
    text: "Committed to the green economy with eco-forward products like Woodchar and Woodpellet for ESG-conscious buyers.",
    icon: "🌱",
    accent: "from-sky-400 to-blue-600",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="relative overflow-hidden bg-white py-24 lg:py-28">
      {/* Background grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(37,99,235,0.07) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />
      {/* Top blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[400px]"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(37,99,235,0.10) 0%, transparent 70%)",
        }}
      />

      <div className="section-shell relative z-10">
        <Reveal>
          <SectionHeader
            label="Why Choose ASTF Metal Cast Solution"
            title="Why Partner with ASTF Metal Cast Solution"
            centered
          />
        </Reveal>

        <div className="mx-auto mt-12 grid w-full max-w-[68rem] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, idx) => (
            <Reveal key={reason.title} delay={idx * 0.06} className="h-full min-w-0">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-blue-100/70">
                {/* Gradient top stripe */}
                <div className={`h-1 w-full bg-gradient-to-r ${reason.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />

                {/* Icon area */}
                <div className="flex items-center gap-4 px-6 pt-6 pb-4">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${reason.accent} shadow-md`}>
                    <span className="text-2xl" role="img" aria-hidden="true">{reason.icon}</span>
                  </div>
                  <h3 className="font-condensed text-sm font-bold uppercase leading-snug tracking-[0.05em] text-brand-dark">
                    {reason.title}
                  </h3>
                </div>

                {/* Divider */}
                <div className="mx-6 h-px bg-blue-50 group-hover:bg-blue-100 transition-colors duration-300" />

                {/* Text */}
                <div className="flex flex-1 flex-col px-6 pb-6 pt-4">
                  <p className="text-sm leading-relaxed text-brand-text-muted">
                    {reason.text}
                  </p>
                </div>

                {/* Bottom accent bar */}
                <div className={`absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r ${reason.accent} transition-all duration-500 group-hover:w-full`} />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
