export const SITE_URL = "https://www.astftrading.com";
export const SITE_NAME = "ASTF Trading";
export const OG_IMAGE = "/og-image.jpg";
export const LOGO_URL = "/images/astf-logo.png";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ASTF Trading",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}${LOGO_URL}`,
  description:
    "ASTF Trading is a global industrial trading company supplying Ductile Iron Pipes, DI Fittings, Manhole Covers, Seamless Pipes, Stainless Steel Pipes, NBR Latex Gloves, Biopallets, and Biochar to markets across the US, UK, Europe, MENA, and Southeast Asia.",
  email: "info@astftrading.com",
  areaServed: ["United States", "United Kingdom", "Europe", "MENA", "Southeast Asia"],
};

export const pageSeo = {
  home: {
    path: "/",
    title: "ASTF Trading | Global Industrial Products Supplier",
    description:
      "ASTF Trading supplies Ductile Iron Pipes, DI Fittings, Manhole Covers, Seamless Pipes, Stainless Steel Pipes, NBR Latex Gloves, Biopallets, and Biochar to global markets including US, UK, Europe, MENA, and SEA.",
    h1: "Global Industrial Products Supplier",
    heroImageAlt: "ASTF Trading — global industrial products supplier",
    sectionTitle: "Industrial & Sustainable Products for Global Markets",
    sectionSubtitle:
      "ASTF Trading supplies a diverse range of industrial commodities and sustainable products to buyers across the US, UK, Europe, MENA, and Southeast Asia.",
  },
  about: {
    path: "/about",
    title: "About ASTF Trading | Global Industrial Trader",
    description:
      "Learn about ASTF Trading — a globally connected industrial trading company supplying pipes, fittings, manhole covers, gloves, biochar, and more to markets worldwide.",
    h1: "About ASTF Trading",
    heroImageAlt: "About ASTF Trading — global industrial products supplier",
  },
  products: {
    path: "/products",
    title: "Products | ASTF Trading — Industrial & Sustainable Supplies",
    description:
      "Browse ASTF Trading's full product range: Ductile Iron Pipes, DI Fittings, Manhole Covers, Seamless Pipes, Stainless Steel Pipes, NBR Latex Gloves, Biopallets, and Biochar.",
    h1: "Our Product Portfolio",
    heroImageAlt: "ASTF Trading industrial products — pipes, fittings, gloves, biochar",
    sectionTitle: "Industrial & Sustainable Products",
    sectionSubtitle:
      "A diverse portfolio of quality-assured industrial commodities and eco-friendly products supplied to global markets.",
  },
  globalPresence: {
    path: "/global-presence",
    title: "Global Presence | ASTF Trading",
    description:
      "ASTF Trading operates across US, UK, Europe, MENA, and Southeast Asia — supplying industrial products with reliable logistics and local market expertise.",
    h1: "Our Global Presence",
    heroImageAlt: "ASTF Trading global presence — US, UK, Europe, MENA, Southeast Asia",
  },
  contact: {
    path: "/contact",
    title: "Contact ASTF Trading | Request a Quote",
    description:
      "Contact ASTF Trading to request a quote for Ductile Iron Pipes, DI Fittings, Seamless Pipes, Stainless Steel Pipes, NBR Latex Gloves, Biopallets, Biochar, and more.",
    h1: "Request a Quote",
    heroImageAlt: "Contact ASTF Trading — request a product quote",
    sectionTitle: "Get in Touch with ASTF Trading",
    sectionSubtitle:
      "Submit your product enquiry and our team will respond with pricing, availability, and technical details.",
  },
};

export const productSeo = {
  "ductile-iron-pipe": {
    title: "Ductile Iron Pipe Supplier | ASTF Trading",
    description:
      "ASTF Trading supplies premium ductile iron pipes for water, wastewater, and municipal infrastructure projects across US, UK, Europe, MENA, and Southeast Asia.",
    h1: "Ductile Iron Pipe",
    overviewH2: "Premium DI Pipes for Water & Municipal Infrastructure",
    applicationsH2: "Applications of Ductile Iron Pipes",
    standardsH2: "Standards & Specifications",
    schemaCategory: "Ductile Iron Pipes",
  },
  "di-fittings": {
    title: "DI Fittings Supplier | ASTF Trading",
    description:
      "ASTF Trading supplies ductile iron fittings for water supply, wastewater, and municipal pipeline projects globally.",
    h1: "DI Fittings",
    overviewH2: "Ductile Iron Fittings for Pipeline Systems",
    applicationsH2: "Applications of DI Fittings",
    standardsH2: "Standards & Specifications",
    schemaCategory: "Ductile Iron Fittings",
  },
  "manhole-cover": {
    title: "Manhole Cover & Municipal Casting Supplier | ASTF Trading",
    description:
      "ASTF Trading supplies heavy-duty manhole covers and municipal castings meeting EN 124, ASTM, and BS standards for road, highway, and utility infrastructure.",
    h1: "Manhole Cover / Municipal Casting",
    overviewH2: "Heavy-Duty Manhole Covers & Municipal Castings",
    applicationsH2: "Applications of Municipal Castings",
    standardsH2: "Standards & Load Classes",
    schemaCategory: "Manhole Covers & Municipal Castings",
  },
  "seamless-pipe": {
    title: "Seamless Pipe Supplier | ASTF Trading",
    description:
      "ASTF Trading supplies seamless carbon and alloy steel pipes for oil & gas, petrochemical, and power generation applications globally.",
    h1: "Seamless Pipe",
    overviewH2: "Industrial Seamless Steel Pipes",
    applicationsH2: "Applications of Seamless Pipes",
    standardsH2: "Standards & Grades",
    schemaCategory: "Seamless Steel Pipes",
  },
  "stainless-steel-pipe": {
    title: "Stainless Steel Pipe Supplier | ASTF Trading",
    description:
      "ASTF Trading supplies stainless steel pipes in grades 304, 316, duplex, and more for food, pharma, chemical, and marine industries worldwide.",
    h1: "Stainless Steel Pipe",
    overviewH2: "Corrosion-Resistant Stainless Steel Pipes",
    applicationsH2: "Applications of Stainless Steel Pipes",
    standardsH2: "Grades, Standards & Specifications",
    schemaCategory: "Stainless Steel Pipes",
  },
  "nbr-latex-gloves": {
    title: "NBR Latex Gloves Supplier | ASTF Trading",
    description:
      "ASTF Trading supplies premium NBR nitrile latex-free gloves for medical, industrial, food service, and laboratory use globally.",
    h1: "NBR Latex Gloves",
    overviewH2: "Industrial & Medical Grade NBR Gloves",
    applicationsH2: "Applications of NBR Latex Gloves",
    standardsH2: "Certifications & Standards",
    schemaCategory: "NBR Nitrile Gloves",
  },
  biopallet: {
    title: "Biopallet Supplier | Eco-Friendly Biodegradable Pallets | ASTF Trading",
    description:
      "ASTF Trading supplies Biopallet — biodegradable, ISPM-15 exempt, sustainable pallets for food, pharma, and e-commerce supply chains globally.",
    h1: "Biopallet",
    overviewH2: "Biodegradable & Sustainable Biopallet",
    applicationsH2: "Applications of Biopallets",
    standardsH2: "Standards & Certifications",
    schemaCategory: "Biodegradable Pallets",
  },
  biochar: {
    title: "Biochar Supplier | Premium Biochar for Soil & Carbon Markets | ASTF Trading",
    description:
      "ASTF Trading supplies high-quality EBC and IBI certified biochar for soil enrichment, carbon sequestration, composting, and water filtration globally.",
    h1: "Biochar",
    overviewH2: "Premium Biochar for Agriculture & Carbon Markets",
    applicationsH2: "Applications of Biochar",
    standardsH2: "Certifications & Quality Standards",
    schemaCategory: "Biochar",
  },
};

export function getPageSeo(key) {
  return pageSeo[key];
}

export function getProductSeo(slug) {
  return productSeo[slug] ?? productSeo["ductile-iron-pipe"];
}

export function buildProductSchema(product) {
  const seo = getProductSeo(product.slug);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    description: product.overview,
    category: seo.schemaCategory ?? "Industrial Products",
    manufacturer: {
      "@type": "Organization",
      name: "ASTF Trading",
    },
  };
}

export const sitemapPaths = [
  "",
  "/about",
  "/products",
  "/products/ductile-iron-pipe",
  "/products/di-fittings",
  "/products/manhole-cover",
  "/products/seamless-pipe",
  "/products/stainless-steel-pipe",
  "/products/nbr-latex-gloves",
  "/products/biopallet",
  "/products/biochar",
  "/global-presence",
  "/contact",
];
