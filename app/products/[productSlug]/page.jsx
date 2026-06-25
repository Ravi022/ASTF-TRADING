import { products } from "@/data/siteData";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { getProductSeo } from "@/data/seoData";

export function generateStaticParams() {
  return products.map((p) => ({ productSlug: p.slug }));
}

export async function generateMetadata({ params }) {
  const seo = getProductSeo(params.productSlug);
  return {
    title: seo.title,
    description: seo.description,
  };
}

export default function ProductDetailPage({ params }) {
  return <ProductDetailClient productSlug={params.productSlug} />;
}
