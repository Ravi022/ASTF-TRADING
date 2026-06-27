import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

export function ProcessSection({ steps }) {
  return (
    <section className="py-24 bg-brand-light relative overflow-hidden">
      {/* Subtle blue diagonal stripes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(37,99,235,0.04) 0px, rgba(37,99,235,0.04) 1px, transparent 1px, transparent 60px)",
        }}
      />

      <div className="section-shell relative z-10">
        <Reveal>
          <SectionHeader
            label="How We Work"
            title="From Enquiry to Delivery"
            subtitle="A streamlined, fully-supported trading process designed to make procurement simple and reliable."
            centered
          />
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <Reveal key={step.step} delay={idx * 0.07}>
              <div className="group relative flex flex-col gap-5 rounded-2xl border border-blue-100 bg-white px-6 py-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-blue-100/60 hover:border-blue-200">
                {/* Step number badge */}
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-700 font-display text-sm font-bold text-white shadow-md">
                    {step.step}
                  </span>
                  {idx < steps.length - 1 && (
                    <span className="hidden text-blue-200 lg:block">
                      <ArrowRight size={16} />
                    </span>
                  )}
                </div>

                {/* Content */}
                <div>
                  <h3 className="font-condensed text-sm font-bold uppercase tracking-[0.08em] text-brand-dark">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-brand-text-muted">{step.description}</p>
                </div>

                {/* Bottom accent */}
                <div className="h-[3px] w-8 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 transition-all duration-300 group-hover:w-14" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
