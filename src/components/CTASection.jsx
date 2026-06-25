import { ArrowRight } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { Reveal } from "./Reveal";

export function CTASection({
  title,
  description,
  cta = "Request a Quote",
  to = "/contact",
}) {
  return (
    <section className="relative overflow-hidden bg-brand-orange py-12 text-white">
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-white/10" />
      <div className="pointer-events-none absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-white/10" />
      <div className="pointer-events-none absolute right-1/3 top-0 h-48 w-48 rounded-full bg-white/5" />

      <div className="section-shell relative z-10">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="font-condensed text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                Ready to Get Started?
              </p>
              <h3 className="font-display mt-3 text-3xl text-white md:text-4xl">{title}</h3>
              <p className="mt-4 text-base leading-7 text-white/85">{description}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <MagneticButton
                to={to}
                className="inline-flex items-center gap-2 rounded-lg border-2 border-white bg-white px-7 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.1em] text-brand-orange transition hover:bg-white/90"
              >
                {cta} <ArrowRight size={16} />
              </MagneticButton>
              <MagneticButton
                to="/products"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-white/60 px-7 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.1em] text-white transition hover:border-white hover:bg-white/10"
              >
                View Products
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
