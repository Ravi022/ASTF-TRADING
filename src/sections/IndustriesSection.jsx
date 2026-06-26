import { Droplets, Fuel, Construction, ShieldPlus, Leaf, Package } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

const iconMap = {
  "Water & Wastewater": Droplets,
  "Oil, Gas & Petrochemical": Fuel,
  "Construction & Civil": Construction,
  "Healthcare & PPE": ShieldPlus,
  "Sustainable Agriculture": Leaf,
  "Logistics & Supply Chain": Package,
};

export function IndustriesSection({ industries }) {
  return (
    <section className="py-24 bg-brand-light">
      <div className="section-shell">
        <Reveal>
          <SectionHeader
            label="Markets Served"
            title="Industries We Supply"
            subtitle="From infrastructure pipelines to sustainable agriculture — ASTF TRADING serves diverse industries across global markets."
            centered
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, idx) => {
            const Icon = iconMap[industry.name] || Package;
            return (
              <Reveal key={industry.name} delay={idx * 0.05}>
                <div className="group flex items-start gap-4 rounded-xl border border-brand-dark/10 bg-brand-mid p-6 transition-all duration-300 hover:border-brand-orange/30 hover:shadow-md hover:shadow-brand-orange/5">
                  <span className="mt-0.5 inline-flex shrink-0 rounded-lg border border-brand-orange/20 bg-brand-orange/8 p-2.5 text-brand-orange transition group-hover:bg-brand-orange/15">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-condensed text-sm font-bold uppercase tracking-[0.08em] text-brand-dark">
                      {industry.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-6 text-brand-text-muted">{industry.description}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
