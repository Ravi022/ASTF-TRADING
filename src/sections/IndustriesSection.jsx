import { Droplets, Fuel, Construction, Leaf, Package, Flame } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

const iconMap = {
  "Water & Wastewater": Droplets,
  "Oil, Gas & Petrochemical": Fuel,
  "Construction & Civil": Construction,
  "Construction & Infrastructure": Construction,
  "Sustainable Agriculture": Leaf,
  "Logistics & Supply Chain": Package,
  "Energy & Biomass": Flame,
};

const iconColors = [
  "from-blue-500 to-sky-400",
  "from-blue-600 to-blue-800",
  "from-indigo-500 to-blue-600",
  "from-sky-500 to-blue-500",
  "from-blue-400 to-indigo-500",
  "from-blue-500 to-blue-700",
];

export function IndustriesSection({ industries }) {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(37,99,235,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="section-shell relative z-10">
        <Reveal>
          <SectionHeader
            label="Markets Served"
            title="Industries We Supply"
            subtitle="From infrastructure pipelines to sustainable agriculture — ASTF Metal Cast Solution serves diverse industries across global markets."
            centered
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, idx) => {
            const Icon = iconMap[industry.name] || Package;
            const gradient = iconColors[idx % iconColors.length];
            return (
              <Reveal key={industry.name} delay={idx * 0.05}>
                <div className="group flex items-start gap-5 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100/60">
                  <span className={`mt-0.5 inline-flex shrink-0 rounded-xl bg-gradient-to-br ${gradient} p-3 text-white shadow-md transition-transform duration-300 group-hover:scale-110`}>
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-condensed text-sm font-bold uppercase tracking-[0.08em] text-brand-dark">
                      {industry.name}
                    </h3>
                    <div className="mt-1.5 h-px w-8 bg-gradient-to-r from-blue-400 to-transparent transition-all duration-300 group-hover:w-16" />
                    <p className="mt-2 text-xs leading-6 text-brand-text-muted">{industry.description}</p>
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
