import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

export function ProcessSection({ steps }) {
  return (
    <section className="py-24 bg-brand-mid">
      <div className="section-shell">
        <Reveal>
          <SectionHeader
            label="How We Work"
            title="From Enquiry to Delivery"
            subtitle="A streamlined, fully-supported trading process designed to make procurement simple and reliable."
            centered
          />
        </Reveal>

        <div className="mt-14 grid gap-0 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <Reveal key={step.step} delay={idx * 0.07}>
              <div className="relative flex flex-col gap-4 px-6 py-8 md:px-8">
                {idx < steps.length - 1 && (
                  <span className="absolute right-0 top-12 hidden text-brand-text-muted lg:block">
                    <ArrowRight size={20} />
                  </span>
                )}
                <span className="font-display text-5xl leading-none text-brand-dark/15 select-none">
                  {step.step}
                </span>
                <div>
                  <h3 className="font-condensed text-sm font-bold uppercase tracking-[0.1em] text-brand-dark">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-brand-text-muted">{step.description}</p>
                </div>
                <div className="h-[3px] w-10 rounded-full bg-brand-orange" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
