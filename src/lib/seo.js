import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/data/seoData";

export { SITE_URL, SITE_NAME, OG_IMAGE };

export function buildMetadata({
  title,
  description,
  path = "/",
  image = OG_IMAGE,
}) {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${canonicalPath === "/" ? "/" : canonicalPath}`;

  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: canonicalPath },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      images: [{ url: image, alt: title }],
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
