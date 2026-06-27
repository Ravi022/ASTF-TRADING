import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { products } from "@/data/siteData";

export const metadata = {
  title: "Products | ASTF Metal Cast Solution — Industrial & Sustainable Supplies",
  description:
    "Browse ASTF Metal Cast Solution's full product range: Ductile Iron Pipes, DI Fittings, Manhole Covers, Stainless Steel Pipes, TMT Bars, Valves, Woodpellets, and Woodchar.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero image="/pages-images/products-hero-bg-image.png" imageAlt="ASTF Metal Cast Solution industrial products portfolio">
        <p className="font-condensed text-xs font-bold uppercase tracking-[0.22em] text-brand-orange">
          Our Products
        </p>
        <h1 className="font-display mt-4 max-w-3xl text-4xl leading-tight text-white md:text-6xl">
          Industrial & Sustainable Products for Global Markets
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-white/80">
          Eight product categories. Five global markets. One reliable trading partner.
        </p>
      </PageHero>

      <section className="bg-brand-light py-20 lg:py-24">
        <div className="section-shell">
          <Reveal>
            <SectionHeader
              label="Our Products"
              title="Complete Product Portfolio"
              subtitle="Quality-assured industrial commodities and eco-friendly products sourced from certified manufacturers and supplied to buyers across the US, UK, Europe, MENA, and Southeast Asia."
              centered
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product, idx) => (
              <Reveal key={product.slug} delay={idx * 0.06} className="h-full">
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
