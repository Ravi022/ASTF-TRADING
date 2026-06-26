export const heroSlides = [
  {
    tag: "ASTF TRADING — Global Industrial Supplies",
    title: "Premium Industrial Products for Global Markets",
    subtitle:
      "Connecting manufacturers and buyers across US, UK, Europe, MENA and Southeast Asia with quality-assured industrial commodities.",
    cta: "Explore Products",
    ctaTo: "/products",
  },
  {
    tag: "Ductile Iron Pipe & Fittings",
    title: "Ductile Iron Pipes & Fittings for Infrastructure",
    subtitle:
      "High-strength DI pipes and precision fittings for water, wastewater, and municipal infrastructure projects worldwide.",
    cta: "View DI Pipe Products",
    ctaTo: "/products/ductile-iron-pipe",
  },
  {
    tag: "Seamless & Stainless Steel Pipe",
    title: "Seamless & Stainless Steel Pipes",
    subtitle:
      "Industrial-grade seamless and stainless steel pipes for oil & gas, chemical, and process industries globally.",
    cta: "Explore Steel Pipes",
    ctaTo: "/products/seamless-pipe",
  },
  {
    tag: "Manhole Covers & Municipal Castings",
    title: "Engineered Access Solutions for Urban Infrastructure",
    subtitle:
      "High-load manhole covers and municipal castings for road, highway, and utilities infrastructure projects.",
    cta: "View Municipal Castings",
    ctaTo: "/products/manhole-cover",
  },
  {
    tag: "Woodchar · Woodpellet · Sustainable Products",
    title: "Sustainable & Eco Products",
    subtitle:
      "Innovative green products including Woodchar soil enhancer, Woodpellet biomass fuel, and NBR Latex Gloves.",
    cta: "Discover Eco Products",
    ctaTo: "/products/woodchar",
  },
];

export const stats = [
  ["8+", "Product Categories"],
  ["5", "Global Markets"],
  ["US · UK · EU", "Regions Served"],
  ["MENA · SEA", "Additional Markets"],
  ["Quality First", "Our Commitment"],
];

export const products = [
  /************ Ductile Iron Pipe ******************/
  {
    slug: "ductile-iron-pipe",
    name: "Ductile Iron Pipe",
    tagline: "High-strength centrifugal cast DI pipes for water & wastewater",
    overview:
      "Premium ductile iron pipes manufactured using centrifugal casting technology for exceptional strength, corrosion resistance, and hydraulic efficiency. Ideal for potable water, wastewater, and municipal infrastructure projects across global markets.",
    image: "/images/di-pipe/Photo_1_Hero.png",
    overviewImage: "/images/di-pipe/rashmi-di-pipe-hero-image.png",
    imageAlt: "Ductile iron pipes for water transmission and distribution infrastructure",
    gallery: [
      { src: "/images/di-pipe/rashmi-di-pipe-image-1.png", alt: "Centrifugally cast ductile iron pipe for potable water transmission" },
      { src: "/images/di-pipe/rashmi-di-pipe-image-2.png", alt: "High-strength DI pipe with corrosion-resistant lining" },
      { src: "/images/di-pipe/rashmi-di-pipe-image-3.png", alt: "Blue coated ductile iron pipe for municipal infrastructure" },
      { src: "/images/di-pipe/rashmi-di-pipe-image-4.png", alt: "Ductile iron water supply pipe for municipal projects" },
      { src: "/images/di-pipe/rashmi-di-pipe-image-5.png", alt: "DI pipe for underground water distribution networks" },
    ],
    specifications_table: [
      ["Material", "Ductile Iron (GGG-50 / Grade 65-45-12)"],
      ["Diameter Range", "DN 80 – DN 2000"],
      ["Standard Lengths", "5.5 m / 6 m"],
      ["Internal Lining", "Cement Mortar / Polyurethane Coating"],
      ["External Coating", "Zinc + Bitumen / Epoxy"],
    ],
    standards_table: [
      ["Design & Manufacturing", "ISO 2531 / EN 545"],
      ["For Gravity Flow", "ISO 4179 / EN 598"],
      ["US Market", "AWWA C151 / ANSI A21.51"],
      ["NSF Certified", "NSF/ANSI 61"],
    ],
    applications: [
      {
        title: "Potable Water Distribution",
        content: "Safe and reliable transportation of drinking water across municipal distribution networks.",
      },
      {
        title: "Wastewater & Sewage Systems",
        content: "Proven performance in corrosive sewage and wastewater environments.",
      },
      {
        title: "Industrial Pipelines",
        content: "Suitable for industrial fluid transport under high-pressure conditions.",
      },
      {
        title: "Irrigation Networks",
        content: "Reliable bulk water transfer for large-scale agricultural and irrigation schemes.",
      },
    ],
  },

  /************ DI Fittings ******************/
  {
    slug: "di-fittings",
    name: "DI Fittings",
    tagline: "Precision fittings for leak-proof, long-lasting pipeline systems",
    overview:
      "A comprehensive range of ductile iron fittings engineered for superior sealing and long-term reliability. Available in mechanical joint, push-on, and flanged types for all pipeline configurations.",
    image: "/images/di-fittings/hero.png",
    overviewImage: "/images/di-fittings/rashmi-fittings-hero-compact-mechanical-joint-tee.png",
    imageAlt: "Ductile iron fittings for water and wastewater pipeline systems",
    gallery: [
      { src: "/images/di-fittings/hero.png", alt: "Ductile iron fittings range for pipeline systems" },
      { src: "/images/di-fittings/rashmi-fittings-hero-compact-mechanical-joint-tee.png", alt: "DI compact mechanical joint tee fitting" },
      { src: "/images/di-fittings/rashmi-fittings-bend-1-25-deg.png", alt: "DI bend 11.25 degree fitting" },
      { src: "/images/di-fittings/rashmi-fittings-bend-22-5-deg.png", alt: "DI bend 22.5 degree fitting" },
      { src: "/images/di-fittings/rashmi-fittings-bend-45-deg.png", alt: "DI bend 45 degree fitting" },
      { src: "/images/di-fittings/rashmi-fittings-bend-90-deg.png", alt: "DI bend 90 degree fitting" },
      { src: "/images/di-fittings/rashmi-fittings-reducer.png", alt: "DI reducer fitting" },
      { src: "/images/di-fittings/rashmi-fittings-large-end-bell.png", alt: "DI large end bell fitting" },
      { src: "/images/di-fittings/rashmi-fittings-long-sleeve.png", alt: "DI long sleeve fitting" },
    ],
    specifications_table: [
      ["Diameter Range", "DN 80 – DN 1200"],
      ["Types", "Bends, Tees, Reducers, Flanged, Sleeve"],
      ["Internal Lining", "Cement Mortar / Epoxy Coating"],
      ["External Coating", "Epoxy / Zinc + Bitumen"],
      ["Joint Types", "Mechanical Joint / Push-On / Flanged"],
    ],
    standards_table: [
      ["Manufacturing", "ISO 2531 / EN 545"],
      ["US Compact Fittings", "AWWA C153 / A21.53"],
      ["Fusion-Bonded Epoxy", "AWWA C116"],
      ["NSF Certified", "NSF/ANSI 61"],
    ],
    applications: [
      {
        title: "Water Distribution Networks",
        content: "Direction changes, branching, and diameter transitions for municipal water networks.",
      },
      {
        title: "Sewage & Drainage Systems",
        content: "Corrosion-resistant fittings for wastewater and gravity drainage pipelines.",
      },
      {
        title: "Pumping Stations",
        content: "High-pressure fittings for pump headers and manifold connections.",
      },
      {
        title: "Cross-connection Control",
        content: "Reducing and branching fittings for multi-source pipeline systems.",
      },
    ],
  },

  /************ Manhole Cover ******************/
  {
    slug: "manhole-cover",
    name: "Manhole Cover / Municipal Casting",
    tagline: "Heavy-duty access solutions for roads, highways & utilities",
    overview:
      "High-performance manhole covers and municipal castings engineered for urban and industrial infrastructure. Available from light to extra heavy-duty load classes, meeting international standards for safety and durability.",
    image: "/images/di-manhole-covers/hero-image.png",
    overviewImage: "/images/di-manhole-covers/rashmi-solid-casting -iron-circular-cover.png",
    imageAlt: "Heavy-duty manhole covers and municipal castings for urban infrastructure",
    gallery: [
      { src: "/images/di-manhole-covers/rashmi-surface-box-image.png", alt: "Heavy-duty municipal cover for roads and urban infrastructure" },
      { src: "/images/di-manhole-covers/rashmi-casting-iron-grate.png", alt: "Ductile iron drainage grating for stormwater management" },
      { src: "/images/di-manhole-covers/rashmi-casting-iron-grate-2-image.png", alt: "Heavy-duty municipal grating for road and pavement drainage" },
      { src: "/images/di-manhole-covers/rashmi-solid-casting -iron-circular-cover.png", alt: "Solid cast iron circular manhole cover" },
    ],
    specifications_table: [
      ["Material", "Ductile Iron / Grey Cast Iron"],
      ["Load Classes", "A15 to F900 (EN 124)"],
      ["Standards", "EN 124 / ASTM A48 / BS EN 124"],
      ["Shapes", "Circular / Square / Rectangular"],
      ["Types", "Solid Top, Recessed, Anti-Theft, Vented"],
    ],
    standards_table: [
      ["European Standard", "EN 124:2015"],
      ["US Standard (Grey Iron)", "ASTM A48 Class 30B / 35B"],
      ["Surface Skid Resistance", "EN 13101"],
      ["Anti-corrosion Coating", "Bituminous Paint / Epoxy"],
    ],
    applications: [
      {
        title: "Highway & Road Networks",
        content: "F900 and D400 class covers engineered for heavy vehicular and highway traffic loads.",
      },
      {
        title: "Urban & Pedestrian Areas",
        content: "B125 and C250 class covers for footpaths, parking areas, and public roads.",
      },
      {
        title: "Telecom & Utilities",
        content: "Reliable utility access covers for telecoms, electricity, and gas distribution infrastructure.",
      },
      {
        title: "Sewage & Drainage Access",
        content: "Secure, sealed covers for wastewater, stormwater, and drainage access points.",
      },
    ],
  },

  /************ Seamless Pipe ******************/
  {
    slug: "seamless-pipe",
    name: "Seamless Pipe",
    tagline: "High-pressure seamless steel pipes for critical industrial applications",
    overview:
      "Industrial-grade seamless steel pipes manufactured without a weld seam for superior strength and reliability under high pressure. Widely used in oil & gas, petrochemical, power generation, and process industries.",
    image: "/images/seamless-pipe/seamless-1.png",
    overviewImage: "/images/seamless-pipe/seamless-2.png",
    imageAlt: "Seamless steel pipes for oil, gas and industrial applications",
    gallery: [
      { src: "/images/seamless-pipe/seamless-1.png", alt: "Seamless steel pipe for high-pressure oil and gas applications" },
      { src: "/images/seamless-pipe/seamless-2.png", alt: "Industrial seamless steel pipe for petrochemical and process industries" },
    ],
    specifications_table: [
      ["Material", "Carbon Steel / Alloy Steel"],
      ["Outer Diameter", "1/8\" – 24\" (10 mm – 610 mm)"],
      ["Wall Thickness", "SCH 10 – SCH 160 / XXS"],
      ["Length", "Fixed (6 m / 12 m) or Random"],
      ["Surface Treatment", "Black / Oiled / Galvanised / PE Coated"],
    ],
    standards_table: [
      ["US Standard", "ASTM A106 Gr. A/B/C / API 5L"],
      ["European Standard", "EN 10210 / DIN 2448"],
      ["Pressure Vessel", "ASTM A333 / ASTM A335"],
      ["High Temperature", "ASTM A335 P11 / P22 / P91"],
    ],
    applications: [
      {
        title: "Oil & Gas Pipelines",
        content: "High-pressure fluid and gas transmission in upstream, midstream, and downstream sectors.",
      },
      {
        title: "Petrochemical & Refinery",
        content: "High-temperature and corrosion-resistant piping for refineries and chemical plants.",
      },
      {
        title: "Power Generation",
        content: "Boiler tubes, superheater tubes, and steam piping for power plants.",
      },
      {
        title: "Mechanical & Structural",
        content: "Precision mechanical tubing for structural and engineering applications.",
      },
    ],
  },

  /************ Stainless Steel Pipe ******************/
  {
    slug: "stainless-steel-pipe",
    name: "Stainless Steel Pipe",
    tagline: "Corrosion-resistant stainless steel pipes for demanding environments",
    overview:
      "High-grade stainless steel pipes offering exceptional corrosion resistance, hygiene, and longevity. Suitable for food & beverage, pharmaceutical, chemical processing, and marine applications.",
    image: "/images/stainless-steel-pipe/stainless-1.png",
    overviewImage: "/images/stainless-steel-pipe/stainless-2.png",
    imageAlt: "Stainless steel pipes for food, pharma and chemical industries",
    gallery: [
      { src: "/images/stainless-steel-pipe/stainless-1.png", alt: "Stainless steel pipe for food and pharmaceutical applications" },
      { src: "/images/stainless-steel-pipe/stainless-2.png", alt: "Corrosion-resistant stainless steel pipe for chemical processing" },
    ],
    specifications_table: [
      ["Grades", "SS 304, 304L, 316, 316L, 321, 310S, 2205 Duplex"],
      ["Outer Diameter", "6 mm – 2000 mm"],
      ["Wall Thickness", "0.5 mm – 50 mm"],
      ["Types", "Seamless / Welded / ERW"],
      ["Finish", "No.1 / 2B / BA / Brushed / Mirror"],
    ],
    standards_table: [
      ["US Standard", "ASTM A312 / ASTM A213 / ASTM A269"],
      ["European Standard", "EN 10217-7 / EN 10216-5"],
      ["Pressure Rating", "Schedule 10S to Schedule 80S"],
      ["Hygienic Grade", "ASME BPE / BS 4825"],
    ],
    applications: [
      {
        title: "Food & Beverage Industry",
        content: "Hygienic stainless steel piping for food processing, dairy, brewing, and beverage production.",
      },
      {
        title: "Pharmaceutical & Biotech",
        content: "High-purity SS tubing for pharmaceutical manufacturing and biotechnology processes.",
      },
      {
        title: "Chemical Processing",
        content: "Corrosion-resistant piping for aggressive chemical and acid handling applications.",
      },
      {
        title: "Marine & Offshore",
        content: "Salt-water and marine-grade stainless steel piping for offshore and coastal installations.",
      },
    ],
  },

  /************ NBR Latex Gloves ******************/
  {
    slug: "nbr-latex-gloves",
    name: "NBR Latex Gloves",
    tagline: "Industrial-grade NBR gloves for superior protection & comfort",
    overview:
      "High-quality Nitrile Butadiene Rubber (NBR) examination and industrial gloves offering excellent chemical resistance, puncture resistance, and latex-free protection. Ideal for medical, industrial, food service, and laboratory use.",
    image: "/images/nbr-latext-gloves/medical-gloves.png",
    overviewImage: "/images/nbr-latext-gloves/research-gloves.png",
    imageAlt: "NBR latex-free nitrile gloves for medical and industrial protection",
    gallery: [
      { src: "/images/nbr-latext-gloves/medical-gloves.png", alt: "Medical grade NBR nitrile examination gloves" },
      { src: "/images/nbr-latext-gloves/gloves-2.png", alt: "Industrial NBR latex-free nitrile gloves" },
      { src: "/images/nbr-latext-gloves/research-gloves.png", alt: "Laboratory and research grade NBR nitrile gloves" },
    ],
    specifications_table: [
      ["Material", "Nitrile Butadiene Rubber (NBR)"],
      ["Sizes", "XS / S / M / L / XL / XXL"],
      ["Thickness", "0.08 mm – 0.15 mm (examination grade)"],
      ["Finish", "Powder-free / Powdered"],
      ["Certification", "EN 374 / ASTM D6319 / FDA 21 CFR"],
    ],
    standards_table: [
      ["Medical / Examination", "EN 455 / ASTM D6319"],
      ["Chemical Resistance", "EN 374-1/2/3"],
      ["US FDA Compliance", "FDA 21 CFR Part 177"],
      ["CE Marking", "CE Category III (PPE)"],
    ],
    applications: [
      {
        title: "Medical & Healthcare",
        content: "Latex-free examination gloves for clinical, dental, and patient-care settings.",
      },
      {
        title: "Industrial & Manufacturing",
        content: "Chemical and puncture-resistant gloves for factory, automotive, and assembly line workers.",
      },
      {
        title: "Food Service & Processing",
        content: "Food-safe nitrile gloves for food handling, preparation, and processing environments.",
      },
      {
        title: "Laboratory & Research",
        content: "High-dexterity gloves for laboratory, pharmaceutical, and research applications.",
      },
    ],
  },

  /************ Woodpellet ******************/
  {
    slug: "woodpellet",
    name: "Woodpellet",
    tagline: "Premium biomass wood pellets for clean energy and industrial heating",
    overview:
      "Woodpellets are a high-density, low-moisture renewable fuel produced from compressed sawdust and forestry by-products. Woodpellets offer consistent calorific value, low ash content, and a sustainable alternative to coal and fossil fuels for power generation, industrial boilers, and residential heating.",
    image: "/images/woodpellet/hero-image-1.png",
    overviewImage: "/images/woodpellet/images-2.png",
    imageAlt: "Premium wood pellets for renewable energy and industrial heating",
    gallery: [
      { src: "/images/woodpellet/hero-image-1.png", alt: "Premium ENplus certified wood pellets for industrial heating" },
      { src: "/images/woodpellet/images-2.png", alt: "Bulk wood pellet supply for biomass power generation" },
      { src: "/images/woodpellet/images-3.png", alt: "High-density wood pellets for clean energy applications" },
      { src: "/images/sustainability/Biomass_Pellets.jpeg", alt: "Biomass wood pellets for renewable energy and CHP plants" },
    ],
    specifications_table: [
      ["Material", "Compressed Sawdust / Forestry Residue"],
      ["Diameter", "6 mm / 8 mm"],
      ["Moisture Content", "< 10%"],
      ["Calorific Value", "4,700 – 4,900 kcal/kg"],
      ["Ash Content", "< 0.7%"],
    ],
    standards_table: [
      ["ENplus", "A1 / A2 Certified"],
      ["DINplus", "Certified Grade"],
      ["Sustainable Forestry", "FSC / PEFC Sourced"],
      ["Bulk Density", "≥ 600 kg/m³"],
    ],
    applications: [
      {
        title: "Industrial Boilers & CHP",
        content: "Consistent, high-calorific fuel for industrial boilers and combined heat and power plants.",
      },
      {
        title: "Power Generation",
        content: "Renewable biomass fuel for co-firing and dedicated biomass power plants.",
      },
      {
        title: "Residential Heating",
        content: "Clean-burning pellets for pellet stoves and central heating systems.",
      },
      {
        title: "Export & Bulk Supply",
        content: "Bulk and bagged wood pellet supply for global energy and heating markets.",
      },
    ],
  },

  /************ Woodchar ******************/
  {
    slug: "woodchar",
    name: "Woodchar",
    tagline: "Premium woodchar for soil enrichment, carbon sequestration & more",
    overview:
      "High-quality woodchar produced through controlled pyrolysis of agricultural and forestry biomass. Woodchar improves soil fertility, water retention, and microbial activity while locking carbon in the soil for centuries — a powerful tool for sustainable agriculture and carbon markets.",
    image: "/images/woodchar/woodchar-1.jpeg",
    overviewImage: "/images/woodchar/woodchar-2.jpeg",
    imageAlt: "Premium woodchar for soil enrichment and carbon sequestration",
    gallery: [
      { src: "/images/woodchar/woodchar-1.jpeg", alt: "Premium woodchar for soil enrichment and agriculture" },
      { src: "/images/woodchar/woodchar-2.jpeg", alt: "High-carbon woodchar for carbon sequestration markets" },
      { src: "/images/woodchar/woodchar-3.jpeg", alt: "Woodchar soil amendment for improved crop yields" },
      { src: "/images/woodchar/woodchar-4.jpeg", alt: "EBC certified woodchar for sustainable farming" },
      { src: "/images/woodchar/woodchar-5.jpeg", alt: "Woodchar for composting, horticulture and water filtration" },
    ],
    specifications_table: [
      ["Feedstock", "Agricultural waste / Wood chips / Rice husk"],
      ["Carbon Content", "> 70% (EBC / IBI certified grades)"],
      ["pH", "7.5 – 10 (alkaline)"],
      ["Surface Area", "> 200 m²/g (BET)"],
      ["Particle Size", "0–2 mm / 2–6 mm / 6–12 mm (customisable)"],
    ],
    standards_table: [
      ["European Woodchar Certificate", "EBC (Premium / Basic)"],
      ["International Woodchar Initiative", "IBI Standards"],
      ["Carbon Sequestration", "Verified Carbon Standard (VCS)"],
      ["Organic Certification", "OMRI Listed / EU Organic compatible"],
    ],
    applications: [
      {
        title: "Agriculture & Soil Health",
        content: "Improve soil structure, water retention, and nutrient availability for higher crop yields.",
      },
      {
        title: "Carbon Markets & Credits",
        content: "Permanent carbon sequestration solution for voluntary and compliance carbon markets.",
      },
      {
        title: "Composting & Horticulture",
        content: "Woodchar-compost blends for commercial horticulture, nurseries, and urban landscaping.",
      },
      {
        title: "Water Filtration",
        content: "Activated woodchar for water purification, removing heavy metals and organic contaminants.",
      },
    ],
  },
];

export const industries = [
  {
    name: "Water & Wastewater",
    description: "Municipal water distribution, sewage systems, and treatment plants",
  },
  {
    name: "Oil, Gas & Petrochemical",
    description: "Upstream, midstream, and downstream pipeline and process piping",
  },
  {
    name: "Construction & Civil",
    description: "Road infrastructure, drainage, manhole covers, and urban utilities",
  },
  {
    name: "Healthcare & PPE",
    description: "Medical examination gloves and PPE for healthcare and industrial use",
  },
  {
    name: "Sustainable Agriculture",
    description: "Woodchar soil enrichment and carbon-neutral farming solutions",
  },
  {
    name: "Energy & Biomass",
    description: "Premium Woodpellet fuel for industrial heating and renewable energy applications",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Enquiry & Requirements",
    description:
      "Share your product requirements, quantities, and destination market. Our team responds with availability and lead times.",
  },
  {
    step: "02",
    title: "Quotation & Specification",
    description:
      "We provide a competitive quote with full product specifications, quality documentation, and compliance certificates.",
  },
  {
    step: "03",
    title: "Order & Production",
    description:
      "On order confirmation, production is scheduled with full quality assurance and inspection support.",
  },
  {
    step: "04",
    title: "Logistics & Delivery",
    description:
      "We manage shipping, export documentation, and customs clearance to your port or warehouse worldwide.",
  },
];

export const regionalOffices = [
  {
    region: "India (Head Office)",
    address: "New Delhi, India",
    role: "ASTF TRADING — Headquarters",
    highlight: true,
  },
  {
    region: "United States",
    address: "United States",
    role: "ASTF TRADING USA",
    highlight: false,
  },
  {
    region: "United Kingdom",
    address: "London, United Kingdom",
    role: "ASTF TRADING UK",
    highlight: false,
  },
  {
    region: "Middle East & North Africa",
    address: "Dubai, United Arab Emirates",
    role: "ASTF TRADING MENA",
    highlight: false,
  },
  {
    region: "Southeast Asia",
    address: "Bangkok, Thailand / Jakarta, Indonesia",
    role: "ASTF TRADING SEA",
    highlight: false,
  },
];

export const timelineItems = [
  {
    year: "2010",
    title: "ASTF TRADING Founded",
    description: "Established as a global trading company with a focus on industrial materials and sustainable products.",
    major: true,
  },
  {
    year: "2014",
    title: "Expanded to UK & Europe",
    description: "Opened trading channels across the United Kingdom and European markets.",
    major: false,
  },
  {
    year: "2017",
    title: "MENA Market Entry",
    description: "Established presence in the Middle East and North Africa region through Dubai.",
    major: true,
  },
  {
    year: "2020",
    title: "Sustainable Products Line",
    description: "Launched Woodchar and Woodpellet product lines to serve the growing green economy.",
    major: false,
  },
  {
    year: "2023",
    title: "Southeast Asia Expansion",
    description: "Extended trading network to Thailand, Vietnam, Indonesia, and Malaysia.",
    major: true,
  },
  {
    year: "2024",
    title: "US Market Launch",
    description: "Formally entered the United States market with a full industrial product portfolio.",
    major: false,
  },
];
