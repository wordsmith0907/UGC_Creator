// =============================================================================
// CENTRAL PORTFOLIO & SERVICES DATA — Designmela Studio
// =============================================================================
// Organised into five curated creative collections + Brand Identity, with all
// core images and videos hosted locally under public/assets/studio/ & /ringview/
// =============================================================================

export const PORTFOLIO_CATEGORIES = [
  "All",
  "Product Worlds",
  "Creator Content",
  "Product Films",
  "Campaign Concepts",
  "Social Content",
  "Brand Identity",
] as const;

export type PortfolioCategoryFilter = (typeof PORTFOLIO_CATEGORIES)[number];
export type StudioCategory = Exclude<PortfolioCategoryFilter, "All">;

export const CREATOR_NICHES = [
  "All",
  "Home & Pantry",
  "Beauty & Skincare",
  "Haircare",
  "Fragrance",
  "Jewellery",
  "Fashion",
  "Demonstrations",
] as const;

export type CreatorNiche = (typeof CREATOR_NICHES)[number];

export interface StudioProjectVariation {
  label: string;
  image: string;
  alt: string;
}

export interface StudioVideoVariation {
  label: string;
  video: string;
  poster: string;
  alt: string;
}

export interface StudioCarouselSlide {
  slideNumber: string;
  title: string;
  image: string;
  alt: string;
}

export type ProjectClassification =
  "Client Work" | "Studio Concept (Fictional Brand)" | "User-Owned Creator Portfolio";

export interface StudioProject {
  id: string;
  number: string;
  title: string;
  productIndustry: string;
  category: StudioCategory;
  creatorNiche?: Exclude<CreatorNiche, "All">;
  classification: ProjectClassification;
  adFormat?: "Meta Ad" | "TikTok Ad" | "Brand Reel" | "Product Film";
  contentKind?:
    | "photography"
    | "ugc-video"
    | "product-film"
    | "social-post"
    | "carousel"
    | "opc"
    | "brand-identity";
  mediaFit?: "cover" | "contain";
  featuredInAll?: boolean;
  concept: string;
  creativeObjective?: string;
  creativeDirection?: string;
  executionNotes?: string;
  tags?: string[];
  image: string;
  video?: string;
  poster?: string;
  aspectRatio?: "4/5" | "3/4" | "9/16" | "1/1" | "3/2";
  originalImage?: string;
  variations?: StudioProjectVariation[];
  videoVariations?: StudioVideoVariation[];
  slides?: StudioCarouselSlide[];
  isPlaceholder: boolean;
  source: string;
}

export type WorkProject = StudioProject;

// -----------------------------------------------------------------------------
// 1. PRODUCT WORLDS (AI Product, Lifestyle, Electronics & Packaging Visuals)
// -----------------------------------------------------------------------------
const productWorldsProjects: StudioProject[] = [
  {
    id: "pp-01",
    number: "P01",
    title: "ORVÉA Extrait de Parfum",
    productIndustry: "Perfume · Architectural Daylight",
    category: "Product Worlds",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "photography",
    featuredInAll: true,
    concept:
      "Smoked-glass flacon with brushed brass sphere cap anchored on veined beige travertine beside a plaster arch.",
    creativeObjective:
      "Establish tactile architectural luxury for a fragrance PDP and flagship hero.",
    creativeDirection: "Warm sunlit caustics, raw stone grain, and deep amber refraction.",
    executionNotes:
      "Sculpted low afternoon directional sunlight passes through the amber fragrance chamber while keeping the matte paper stock label sharp and undistorted.",
    tags: ["Product Photography", "Fragrance", "Travertine", "Daylight"],
    image: "/assets/studio/product-photography/01-orvea-fragrance.webp",
    aspectRatio: "3/4",
    isPlaceholder: false,
    source: "Designmela Studio Concept (Fictional Brand: ORVÉA)",
  },
  {
    id: "pp-07",
    number: "P02",
    title: "Urban Graphic Tee Lookbook",
    productIndustry: "Apparel · 2 Street Flat-Lays",
    category: "Product Worlds",
    classification: "Client Work",
    contentKind: "photography",
    featuredInAll: true,
    concept:
      "Overhead street-concrete flat-lay pairing heavyweight illustrated tees with raw spray cans and crisp sun shadows.",
    creativeObjective:
      "Showcase front-to-back graphic print clarity with authentic street texture.",
    creativeDirection: "High-contrast directional daylight on paint-marked concrete.",
    executionNotes:
      "Grouped two streetwear SKUs ('Cosmic Drifter' espresso brown and 'Find Peace' forest green) in a shared art-directed concrete environment to keep fabric weight and puff-print ink crisp.",
    tags: ["Streetwear Apparel", "Flat-Lay", "Client Work", "2 Looks"],
    image: "/assets/studio/product-photography/07-cosmic-drifter-tee.webp",
    aspectRatio: "4/5",
    variations: [
      {
        label: "01 Cosmic Drifter",
        image: "/assets/studio/product-photography/07-cosmic-drifter-tee.webp",
        alt: "Brown graphic tee reading Cosmic Drifter flat-laid on graffiti concrete with spray cans",
      },
      {
        label: "02 Find Peace",
        image: "/assets/studio/product-photography/08-lost-space-tee.webp",
        alt: "Forest green graphic tee reading Lost In Space Find Peace on spray-painted concrete",
      },
    ],
    isPlaceholder: false,
    source: "Client Apparel Visual Series",
  },
  {
    id: "pp-09",
    number: "P03",
    title: "Acoustic Studio Headphones",
    productIndustry: "Electronics · Industrial Minimal",
    category: "Product Worlds",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "photography",
    featuredInAll: true,
    concept:
      "Brushed champagne-aluminum and charcoal leather headphones perched on a honed porous travertine block.",
    creativeObjective:
      "Elevate industrial hardware photography into calm residential design framing.",
    creativeDirection: "Brushed metal specular wrap contrasted against warm window shadows.",
    executionNotes:
      "Controlled side lighting accentuates anodized earcup grain and stitched lambskin cushioning without harsh chrome blowouts.",
    tags: ["Consumer Electronics", "Industrial Design", "Minimal Studio"],
    image: "/assets/studio/product-photography/11-acoustic-headphones-travertine.webp",
    aspectRatio: "3/4",
    isPlaceholder: false,
    source: "Designmela Studio Concept — Hardware Study",
  },
  {
    id: "pp-08",
    number: "P04",
    title: "Amethyst Crystal Lamp Suite",
    productIndustry: "Packaging & E-Commerce Listing",
    category: "Product Worlds",
    classification: "Client Work",
    contentKind: "photography",
    mediaFit: "contain",
    featuredInAll: true,
    concept:
      "Paired marketplace feature callout spread and sunlit desktop unboxing visual highlighting product & box together.",
    creativeObjective:
      "Clarify materials, power cable, base stability and gift box value at a glance.",
    creativeDirection:
      "Coordinated e-commerce infographic clarity paired with warm lifestyle context.",
    executionNotes:
      "Combines the retail box, five bottom detail crops (amethyst crystals, inline switch, USB lead, anti-slip base, box) and an unboxing scene with User Guide and Thank You insert.",
    tags: ["Packaging Mockup", "E-Commerce Listing", "Infographic", "Client Work"],
    image: "/assets/studio/product-photography/09-amethyst-lamp-infographic.webp",
    aspectRatio: "3/2",
    variations: [
      {
        label: "01 Spec Sheet",
        image: "/assets/studio/product-photography/09-amethyst-lamp-infographic.webp",
        alt: "Amethyst Crystal Lamp marketplace infographic with retail box and five feature callouts",
      },
      {
        label: "02 Unboxing Scene",
        image: "/assets/studio/product-photography/10-amethyst-lamp-lifestyle.webp",
        alt: "Warm wooden tabletop scene featuring Amethyst Crystal Lamp, retail box, User Guide and Thank You card",
      },
    ],
    isPlaceholder: false,
    source: "Client Marketplace & Packaging Commission",
  },
  {
    id: "pp-02",
    number: "P05",
    title: "VERA Mineral Barrier Cream",
    productIndustry: "Skincare · Wet Stone Macro",
    category: "Product Worlds",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "photography",
    featuredInAll: false,
    concept:
      "Frosted sage jar styled on cool wet river stone beside a sculpted cream smear and fine condensation.",
    tags: ["Skincare", "Texture Macro", "Stone"],
    image: "/assets/studio/product-photography/02-vera-skincare.webp",
    aspectRatio: "3/4",
    isPlaceholder: false,
    source: "Designmela Studio Concept (Fictional Brand: VERA)",
  },
  {
    id: "pp-03",
    number: "P06",
    title: "KOTO Ceremonial Uji Matcha",
    productIndustry: "Food & Beverage · Still Life",
    category: "Product Worlds",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "photography",
    featuredInAll: false,
    concept:
      "Matte forest-sage cylindrical tin paired on oiled walnut beside a ceramic chawan bowl and bamboo chasen whisk.",
    tags: ["Food & Beverage", "Editorial Still Life", "Walnut"],
    image: "/assets/studio/product-photography/03-koto-matcha.webp",
    aspectRatio: "3/4",
    isPlaceholder: false,
    source: "Designmela Studio Concept (Fictional Brand: KOTO)",
  },
  {
    id: "pp-04",
    number: "P07",
    title: "18k Sculptural Cuff & Signet",
    productIndustry: "Jewellery · Macro Metal Light",
    category: "Product Worlds",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "photography",
    featuredInAll: false,
    concept:
      "Organic sculpted gold cuff and oval signet ring catching directional light across travertine and raw silk.",
    tags: ["Jewellery", "Macro Lighting", "Luxury"],
    image: "/assets/studio/product-photography/04-sculptural-gold-jewellery.webp",
    aspectRatio: "3/4",
    isPlaceholder: false,
    source: "Designmela Studio Concept — Jewellery Study",
  },
  {
    id: "pp-05",
    number: "P08",
    title: "NOMA Tortoiseshell Lip Duo",
    productIndustry: "Cosmetics · Architectural Flat-Lay",
    category: "Product Worlds",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "photography",
    featuredInAll: false,
    concept:
      "Fluted amber tortoiseshell and champagne lip tubes arranged on travertine beside pigment swatches.",
    tags: ["Cosmetics", "Flat-Lay", "Pigment Texture"],
    image: "/assets/studio/product-photography/05-noma-cosmetics.webp",
    aspectRatio: "3/4",
    isPlaceholder: false,
    source: "Designmela Studio Concept (Fictional Brand: NOMA)",
  },
  {
    id: "pp-06",
    number: "P09",
    title: "VESPERA Blood Orange Aperitif",
    productIndustry: "Beverage · Mediterranean Daylight",
    category: "Product Worlds",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "photography",
    featuredInAll: false,
    concept:
      "Fluted flint aperitif bottle and hand-cut crystal tumbler on honed limestone in late-afternoon caustics.",
    tags: ["Beverage", "Sun Caustics", "Hospitality"],
    image: "/assets/studio/product-photography/06-vespera-beverage.webp",
    aspectRatio: "3/4",
    isPlaceholder: false,
    source: "Designmela Studio Concept (Fictional Brand: VESPERA)",
  },
  {
    id: "vm-01",
    number: "P10",
    title: "Aanya — Consistent Virtual Model Ecosystem",
    productIndustry: "Virtual Character · 5-Scene Identity Lock",
    category: "Product Worlds",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "photography",
    featuredInAll: true,
    concept:
      "One synthetic virtual character directed across a multi-angle turnaround sheet, varied wardrobe expressions, skincare campaign, matcha social photography and vertical UGC framing.",
    creativeObjective:
      "Demonstrate repeatable facial identity, proportions and natural expression control across an entire brand campaign ecosystem.",
    creativeDirection:
      "Locked architectural studio turnaround reference paired seamlessly with SOLÈNE and KOTO prop integration.",
    executionNotes:
      "Every scene explicitly depicts Aanya, an original synthetic virtual character built for Designmela Studio capability proofs—never conflating unrelated AI faces.",
    tags: ["Consistent Virtual Model", "Identity Lock", "Multi-Scene", "AI-Generated Character"],
    image: "/assets/studio/virtual-models/03-aanya-skincare-campaign.webp",
    aspectRatio: "3/4",
    variations: [
      {
        label: "01 Turnaround",
        image: "/assets/studio/virtual-models/01-aanya-turnaround.webp",
        alt: "Front, profile and three-quarter turnaround identity sheet of Aanya",
      },
      {
        label: "02 Wardrobe & Mood",
        image: "/assets/studio/virtual-models/02-aanya-expressions-outfits.webp",
        alt: "Split diptych of Aanya laughing in sage blazer vs serene charcoal knit",
      },
      {
        label: "03 Skincare Campaign",
        image: "/assets/studio/virtual-models/03-aanya-skincare-campaign.webp",
        alt: "Aanya holding frosted amber SOLÈNE serum bottle in warm morning vanity light",
      },
      {
        label: "04 Café Social",
        image: "/assets/studio/virtual-models/04-aanya-lifestyle-social.webp",
        alt: "Aanya at travertine café table with iced matcha and KOTO matcha tin",
      },
      {
        label: "05 Creator Frame",
        image: "/assets/studio/virtual-models/05-aanya-ugc-frame.webp",
        alt: "Vertical 9:16 creator presenter frame of Aanya holding SOLÈNE bottle in sunlit home",
      },
    ],
    isPlaceholder: false,
    source: "Designmela Studio Concept — Virtual AI-Generated Character (Aanya)",
  },
];

// -----------------------------------------------------------------------------
// 2. CAMPAIGN CONCEPTS (Conceptual Advertising, Visual Metaphors & OPC)
// -----------------------------------------------------------------------------
const campaignConceptsProjects: StudioProject[] = [
  {
    id: "adv-01",
    number: "K01",
    title: "SOLSTICE — Sparkling Liquid Splash",
    productIndustry: "Beverage · Fluid Action Concept",
    category: "Campaign Concepts",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "photography",
    featuredInAll: true,
    concept:
      "Fluted dark-emerald bottle hovering above travertine amidst a frozen liquid wave, blood orange slices and rosemary.",
    creativeObjective:
      "Communicate crisp carbonation and botanical freshness through high-speed splash geometry.",
    creativeDirection: "Sculpted clear splash arc framed in Warm Ivory studio daylight.",
    executionNotes:
      "Balances weightless fluid dynamics with restrained Warm Stone tones—showing bold beverage energy without harsh neon color grading.",
    tags: ["Liquid Splash", "Floating Ingredients", "Beverage Ad", "Conceptual"],
    image: "/assets/studio/product-advertising/01-solstice-liquid-splash.webp",
    aspectRatio: "3/4",
    isPlaceholder: false,
    source: "Designmela Studio Concept (Fictional Brand: SOLSTICE)",
  },
  {
    id: "adv-02",
    number: "K02",
    title: "SOLÈNE — Exaggerated Botanical Scale",
    productIndustry: "Skincare · Monumental World",
    category: "Campaign Concepts",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "photography",
    featuredInAll: true,
    concept:
      "The 30 ml serum bottle staged as a towering architectural object inside a canyon of giant dewy leaves.",
    creativeObjective:
      "Turn a familiar dropper SKU into an unforgettable campaign key visual using impossible scale.",
    creativeDirection: "Supersized sage foliage, crystal water pearls and golden morning haze.",
    executionNotes:
      "Preserves exact SOLÈNE glass, aluminum cap and label proportions while dramatically scaling botanical leaf veins around it.",
    tags: ["Exaggerated Scale", "Surreal Nature", "Product Identity Lock"],
    image: "/assets/studio/product-advertising/02-solene-botanical-scale.webp",
    aspectRatio: "3/4",
    isPlaceholder: false,
    source: "Designmela Studio Concept (Fictional Brand: SOLÈNE Botanicals)",
  },
  {
    id: "adv-03",
    number: "K03",
    title: "VERA — Exploded Ingredients Macro",
    productIndustry: "Skincare · Formula Storytelling",
    category: "Campaign Concepts",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "photography",
    featuredInAll: false,
    concept:
      "Open sage glass balm jar emitting weightless ribbons of whipped shea butter, amber oil pearls and mineral crystals.",
    creativeObjective:
      "Visualize active formulation richness visually without overcrowding headlines.",
    creativeDirection:
      "Directional macro studio light freezing layered oil droplets and whipped cream textures.",
    tags: ["Exploded Composition", "Ingredient Storytelling", "Macro Beauty"],
    image: "/assets/studio/product-advertising/03-vera-exploded-ingredients.webp",
    aspectRatio: "3/4",
    isPlaceholder: false,
    source: "Designmela Studio Concept (Fictional Brand: VERA)",
  },
  {
    id: "adv-04",
    number: "K04",
    title: "ORVÉA — Surreal Limestone Portal",
    productIndustry: "Fragrance · Visual Metaphor",
    category: "Campaign Concepts",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "photography",
    featuredInAll: false,
    concept:
      "Smoked amber flacon suspended above still mirror water beneath a sunlit colonnade arch with drifting silk ribbons.",
    creativeObjective:
      "Translate invisible scent trail and weightlessness into sculptural architectural metaphor.",
    creativeDirection: "Warm silk movement cutting through rigid Romanesque limestone reflections.",
    tags: ["Visual Metaphor", "Surreal Architecture", "Fragrance Campaign"],
    image: "/assets/studio/product-advertising/04-orvea-surreal-arch.webp",
    aspectRatio: "3/4",
    isPlaceholder: false,
    source: "Designmela Studio Concept (Fictional Brand: ORVÉA)",
  },
  {
    id: "adv-05",
    number: "K05",
    title: "KOTO — Floating Matcha Ritual",
    productIndustry: "Food & Beverage · Ingredients in Motion",
    category: "Campaign Concepts",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "photography",
    featuredInAll: false,
    concept:
      "Suspended sage canister encircled by an emerald liquid matcha wave, sifted tea dust and floating chasen whisk.",
    creativeObjective:
      "Showcase ceremonial tea energy and kinetic aroma in one clean vertical composition.",
    creativeDirection: "High-speed freeze-motion arc over dark walnut and Warm Ivory ground.",
    tags: ["Food in Motion", "Floating Ingredients", "High-Speed Ad"],
    image: "/assets/studio/product-advertising/05-koto-floating-matcha.webp",
    aspectRatio: "3/4",
    isPlaceholder: false,
    source: "Designmela Studio Concept (Fictional Brand: KOTO)",
  },
  {
    id: "adv-07",
    number: "K07",
    title: "AUREL — Acoustic Driver Architecture",
    productIndustry: "Consumer Electronics · Exploded Tech",
    category: "Campaign Concepts",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "photography",
    featuredInAll: false,
    concept:
      "Brushed-champagne aluminum wireless headphones suspended in mid-air with the earcup cleanly exploded into acoustic chamber, copper coil ring and damping mesh.",
    creativeObjective:
      "Turn internal audio engineering into serene architectural luxury rather than dark-neon tech clichés.",
    creativeDirection:
      "Directional shadow projection across a rippled limestone arch in Warm Ivory light.",
    tags: ["Consumer Electronics", "Exploded View", "Architectural Tech Ad"],
    image: "/assets/studio/product-advertising/06-aurel-acoustic-exploded.webp",
    aspectRatio: "3/4",
    isPlaceholder: false,
    source: "Designmela Studio Concept (Fictional Brand: AUREL Audio)",
  },
  {
    id: "opc-01",
    number: "K06",
    title: "One Product, Six Campaign Worlds",
    productIndustry: "SOLÈNE · Full Concept Matrix",
    category: "Campaign Concepts",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "opc",
    featuredInAll: false,
    concept:
      "One cyclorama packshot adapted across travertine luxury, slate editorial, vanity lifestyle, autumn harvest, resin prism and botanical sets.",
    creativeObjective:
      "Demonstrate scalable creative range while keeping the core product 100% unchanged.",
    creativeDirection: "Coordinated lighting and surface shifts around a fixed SKU model.",
    tags: ["One Product Multiple Concepts", "Identity Consistency", "6 Variations"],
    image: "/assets/studio/one-product-multiple-concepts/01-luxury-travertine.webp",
    aspectRatio: "3/4",
    originalImage: "/assets/studio/one-product-multiple-concepts/00-original-product.webp",
    variations: [
      {
        label: "01 Luxury",
        image: "/assets/studio/one-product-multiple-concepts/01-luxury-travertine.webp",
        alt: "SOLÈNE Serum in wet travertine luxury setting",
      },
      {
        label: "02 Minimal",
        image: "/assets/studio/one-product-multiple-concepts/02-minimal-editorial.webp",
        alt: "SOLÈNE Serum on minimalist sage slate and plaster",
      },
      {
        label: "03 Lifestyle",
        image: "/assets/studio/one-product-multiple-concepts/03-lifestyle-vanity.webp",
        alt: "SOLÈNE Serum on sunlit bathroom vanity tray",
      },
      {
        label: "04 Autumn",
        image: "/assets/studio/one-product-multiple-concepts/04-autumn-harvest.webp",
        alt: "SOLÈNE Serum in warm autumn terracotta setting",
      },
      {
        label: "05 Concept",
        image: "/assets/studio/one-product-multiple-concepts/05-conceptual-prism.webp",
        alt: "SOLÈNE Serum on amber resin wedge with liquid spheres",
      },
      {
        label: "06 Botanical",
        image: "/assets/studio/one-product-multiple-concepts/06-botanical-terrazzo.webp",
        alt: "SOLÈNE Serum on cream terrazzo surrounded by dew leaves",
      },
    ],
    isPlaceholder: false,
    source: "Designmela Studio Signature Concept Series",
  },
];

// -----------------------------------------------------------------------------
// 3. PRODUCT FILMS (Commercial Showcases & Cinematic Vertical Studies — Local MP4)
// -----------------------------------------------------------------------------
const productFilmsProjects: StudioProject[] = [
  {
    id: "cv-01",
    number: "F01",
    title: "Dawnsil — Corporate & Festive Gifting",
    productIndustry: "Luxury Giftware · 2 Commercial Spots",
    category: "Product Films",
    classification: "Client Work",
    adFormat: "Product Film",
    contentKind: "product-film",
    featuredInAll: true,
    concept:
      "Paired bilingual commercial spots highlighting metallic cup-and-saucer sets and velvet Diwali brass hampers.",
    creativeObjective:
      "Equip corporate procurement and festive gift campaigns with two narrative hooks.",
    creativeDirection:
      "Warm executive interiors paired with close-up foil packaging and brass textures.",
    executionNotes:
      "Spot 01 anchors on executive gifting with brushed-gold stainless sets; Spot 02 opens with an office dialogue leading into the green-and-gold embossed velvet box reveal.",
    tags: ["Commercial Film", "Corporate Gifting", "Client Work", "2 Spots"],
    image: "/assets/studio/video-posters/client-dawnsil-01.webp",
    poster: "/assets/studio/video-posters/client-dawnsil-01.webp",
    video: "/assets/studio/client-videos/dawnsil-01.mp4#t=0.1",
    aspectRatio: "9/16",
    videoVariations: [
      {
        label: "Spot 01 · Cup Set",
        video: "/assets/studio/client-videos/dawnsil-01.mp4#t=0.1",
        poster: "/assets/studio/video-posters/client-dawnsil-01.webp",
        alt: "Dawnsil gold metallic cup and saucer set on sunlit travertine surface",
      },
      {
        label: "Spot 02 · Festive Box",
        video: "/assets/studio/client-videos/dawnsil-02.mp4#t=0.1",
        poster: "/assets/studio/video-posters/client-dawnsil-02.webp",
        alt: "Dawnsil deep forest-green and gold foil festive gift hamper box",
      },
    ],
    isPlaceholder: false,
    source: "Client Video Production — Dawnsil",
  },
  {
    id: "cv-02",
    number: "F02",
    title: "Elysore — Mandala Candle Film",
    productIndustry: "Home Fragrance · 10s Sensory Film",
    category: "Product Films",
    classification: "Client Work",
    adFormat: "Product Film",
    contentKind: "product-film",
    featuredInAll: true,
    concept:
      "Window-lit lifestyle intro flowing seamlessly into lid removal, match ignition macro, and glowing candle packshot.",
    creativeObjective:
      "Deliver sensory warmth and craftsmanship inside a concise 10-second vertical film.",
    creativeDirection:
      "Soft late-afternoon window rim light echoing the tin's warm saffron and crimson palette.",
    tags: ["Sensory Film", "Macro Ignition", "Home Decor", "Client Work"],
    image: "/assets/studio/video-posters/client-elysore.webp",
    poster: "/assets/studio/video-posters/client-elysore.webp",
    video: "/assets/studio/client-videos/elysore-candle.mp4#t=0.1",
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "Client Video Production — Elysore",
  },
  {
    id: "pf-01",
    number: "F03",
    title: "Luminous Bubble Motion Study",
    productIndustry: "Beauty Motion · Atmospheric Film",
    category: "Product Films",
    classification: "Studio Concept (Fictional Brand)",
    adFormat: "Brand Reel",
    contentKind: "product-film",
    featuredInAll: false,
    concept:
      "Soft iridescent soap-bubble framing designed for skincare launch hero loops and beauty teaser reels.",
    tags: ["Beauty Film", "Atmospheric Loop", "Studio Concept"],
    image: "/ringview/1-poster.webp",
    poster: "/ringview/1-poster.webp",
    video: "/ringview/1.mp4#t=0.1",
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "Designmela Studio Motion Study",
  },
  {
    id: "pf-02",
    number: "F04",
    title: "Golden-Hour Portrait Direction",
    productIndustry: "Beauty & Fashion · Warm Light Film",
    category: "Product Films",
    classification: "Studio Concept (Fictional Brand)",
    adFormat: "Brand Reel",
    contentKind: "product-film",
    featuredInAll: false,
    concept:
      "Intimate wind-swept close-up bathed in amber afternoon light for cosmetic and fragrance mood films.",
    tags: ["Portrait Motion", "Golden Hour", "Editorial"],
    image: "/ringview/3-poster.webp",
    poster: "/ringview/3-poster.webp",
    video: "/ringview/3.mp4#t=0.1",
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "Designmela Studio Motion Study",
  },
  {
    id: "pf-03",
    number: "F05",
    title: "Alpine Meadow Outerwear Film",
    productIndustry: "Outdoor Fashion · Location Motion",
    category: "Product Films",
    classification: "Studio Concept (Fictional Brand)",
    adFormat: "Brand Reel",
    contentKind: "product-film",
    featuredInAll: false,
    concept:
      "Crisp golden grassland lookbook motion study showcasing synthetic outerwear staging without location travel.",
    tags: ["Fashion Lookbook", "Outdoor Motion", "Apparel"],
    image: "/ringview/5-poster.webp",
    poster: "/ringview/5-poster.webp",
    video: "/ringview/5.mp4#t=0.1",
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "Designmela Studio Motion Study",
  },
  {
    id: "pf-04",
    number: "F06",
    title: "Monochrome Editorial Study",
    productIndustry: "Luxury Portrait · High Contrast",
    category: "Product Films",
    classification: "Studio Concept (Fictional Brand)",
    adFormat: "Brand Reel",
    contentKind: "product-film",
    featuredInAll: false,
    concept:
      "Restrained silver-gelatin inspired motion portrait focused on expression and sculptural silhouette lighting.",
    tags: ["Monochrome", "Fashion Editorial", "Studio Lighting"],
    image: "/ringview/7-poster.webp",
    poster: "/ringview/7-poster.webp",
    video: "/ringview/7.mp4#t=0.1",
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "Designmela Studio Motion Study",
  },
];

// -----------------------------------------------------------------------------
// 4. CREATOR CONTENT (AI UGC, Spoken Reels & Product Demonstrations — Local MP4)
// -----------------------------------------------------------------------------
const creatorContentProjects: StudioProject[] = [
  {
    id: "cv-03",
    number: "U01",
    title: "Haldiva India — Pantry Narrative Reel",
    productIndustry: "Home & Pantry · 30s Dialogue UGC",
    category: "Creator Content",
    creatorNiche: "Home & Pantry",
    classification: "Client Work",
    adFormat: "Brand Reel",
    contentKind: "ugc-video",
    featuredInAll: true,
    concept:
      "Conversational kitchen counter reel keeping Haldiva Black Mustard Oil and Masala Tea packaging legible.",
    creativeObjective: "Build relatable household context while anchoring direct label recall.",
    tags: ["Client Work", "FMCG Dialogue", "Packaging Visibility"],
    image: "/assets/studio/video-posters/client-haldiva.webp",
    poster: "/assets/studio/video-posters/client-haldiva.webp",
    video: "/assets/studio/client-videos/haldiva-pantry.mp4#t=0.1",
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "Client Video Production — Haldiva India",
  },
  {
    id: "ugc-01",
    number: "U02",
    title: "French Pear Sugar Scrub",
    productIndustry: "Beauty & Skincare · Meta Ad",
    category: "Creator Content",
    creatorNiche: "Beauty & Skincare",
    classification: "User-Owned Creator Portfolio",
    adFormat: "Meta Ad",
    contentKind: "ugc-video",
    featuredInAll: true,
    concept: "Tactile jar reveal and spoken creator review tailored for social feed discovery.",
    tags: ["Skincare UGC", "Product Reveal", "Meta Ad"],
    image: "/assets/studio/video-posters/ugc-01.webp",
    poster: "/assets/studio/video-posters/ugc-01.webp",
    video: "/assets/studio/ugc-videos/skincare-sugar-scrub.mp4#t=0.1",
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "User-Owned Creator Portfolio (Local Download)",
  },
  {
    id: "ugc-02",
    number: "U03",
    title: "Botanical Hair Oil Routine",
    productIndustry: "Haircare · TikTok Ad",
    category: "Creator Content",
    creatorNiche: "Haircare",
    classification: "User-Owned Creator Portfolio",
    adFormat: "TikTok Ad",
    contentKind: "ugc-video",
    featuredInAll: false,
    concept:
      "Creator morning bathroom routine showcasing dropper dispensing and hair texture sheen.",
    tags: ["Haircare", "Morning Routine", "TikTok Ad"],
    image: "/assets/studio/video-posters/ugc-02.webp",
    poster: "/assets/studio/video-posters/ugc-02.webp",
    video: "/assets/studio/ugc-videos/haircare-hair-oil.mp4#t=0.1",
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "User-Owned Creator Portfolio (Local Download)",
  },
  {
    id: "ugc-03",
    number: "U04",
    title: "Halo Studs Close-Up",
    productIndustry: "Jewellery · Meta Ad",
    category: "Creator Content",
    creatorNiche: "Jewellery",
    classification: "User-Owned Creator Portfolio",
    adFormat: "Meta Ad",
    contentKind: "ugc-video",
    featuredInAll: false,
    concept:
      "Mirror-lit earring styling demonstration capturing light refraction at conversational distance.",
    tags: ["Jewellery", "Try-On", "Creator Review"],
    image: "/assets/studio/video-posters/ugc-03.webp",
    poster: "/assets/studio/video-posters/ugc-03.webp",
    video: "/assets/studio/ugc-videos/jewelry-halo-studs.mp4#t=0.1",
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "User-Owned Creator Portfolio (Local Download)",
  },
  {
    id: "ugc-04",
    number: "U05",
    title: "Dropper Serum Duo",
    productIndustry: "Beauty & Skincare · TikTok Ad",
    category: "Creator Content",
    creatorNiche: "Beauty & Skincare",
    classification: "User-Owned Creator Portfolio",
    adFormat: "TikTok Ad",
    contentKind: "ugc-video",
    featuredInAll: false,
    concept:
      "Two-step active serum application pairing close-up pipette texture with spoken benefits.",
    image: "/assets/studio/video-posters/ugc-04.webp",
    poster: "/assets/studio/video-posters/ugc-04.webp",
    video: "/assets/studio/ugc-videos/skincare-serum-duo.mp4#t=0.1",
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "User-Owned Creator Portfolio (Local Download)",
  },
  {
    id: "ugc-05",
    number: "U06",
    title: "Reformulating Serum Demo",
    productIndustry: "Demonstrations · Meta Ad",
    category: "Creator Content",
    creatorNiche: "Demonstrations",
    classification: "User-Owned Creator Portfolio",
    adFormat: "Meta Ad",
    contentKind: "ugc-video",
    featuredInAll: false,
    concept:
      "Direct-to-camera product demonstration walking through application steps and texture absorption.",
    image: "/assets/studio/video-posters/ugc-05.webp",
    poster: "/assets/studio/video-posters/ugc-05.webp",
    video: "/assets/studio/ugc-videos/product-demo-serum.mp4#t=0.1",
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "User-Owned Creator Portfolio (Local Download)",
  },
  {
    id: "ugc-07",
    number: "U07",
    title: "Neutral Linen Apparel Ad",
    productIndustry: "Fashion · Meta Ad",
    category: "Creator Content",
    creatorNiche: "Fashion",
    classification: "User-Owned Creator Portfolio",
    adFormat: "Meta Ad",
    contentKind: "ugc-video",
    featuredInAll: false,
    concept:
      "Casual bedroom creator walkthrough highlighting woven fabric drape and everyday styling.",
    image: "/assets/studio/video-posters/ugc-07.webp",
    poster: "/assets/studio/video-posters/ugc-07.webp",
    video: "/assets/studio/ugc-videos/fashion-apparel-ugc.mp4#t=0.1",
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "User-Owned Creator Portfolio (Local Download)",
  },
  {
    id: "ugc-09",
    number: "U08",
    title: "Flawless Foundation Shade Check",
    productIndustry: "Beauty & Skincare · Meta Ad",
    category: "Creator Content",
    creatorNiche: "Beauty & Skincare",
    classification: "User-Owned Creator Portfolio",
    adFormat: "Meta Ad",
    contentKind: "ugc-video",
    featuredInAll: false,
    concept: "Clean bottle closeup and natural-light finish demonstration for complexion products.",
    image: "/assets/studio/video-posters/ugc-09.webp",
    poster: "/assets/studio/video-posters/ugc-09.webp",
    video: "/assets/studio/ugc-videos/beauty-foundation.mp4#t=0.1",
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "User-Owned Creator Portfolio (Local Download)",
  },
  {
    id: "ugc-11",
    number: "U09",
    title: "Gold Bracelet Stack Styling",
    productIndustry: "Jewellery · Meta Ad",
    category: "Creator Content",
    creatorNiche: "Jewellery",
    classification: "User-Owned Creator Portfolio",
    adFormat: "Meta Ad",
    contentKind: "ugc-video",
    featuredInAll: false,
    concept: "Wrist movement close-up demonstrating fine chain layering and clasp detailing.",
    image: "/assets/studio/video-posters/ugc-11.webp",
    poster: "/assets/studio/video-posters/ugc-11.webp",
    video: "/assets/studio/ugc-videos/jewelry-bracelet-stack.mp4#t=0.1",
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "User-Owned Creator Portfolio (Local Download)",
  },
  {
    id: "ugc-12",
    number: "U10",
    title: "Perfume Atomizer Showcase",
    productIndustry: "Fragrance · TikTok Ad",
    category: "Creator Content",
    creatorNiche: "Fragrance",
    classification: "User-Owned Creator Portfolio",
    adFormat: "TikTok Ad",
    contentKind: "ugc-video",
    featuredInAll: false,
    concept: "Close-up mist spray and scent note explanation shot in warm indoor daylight.",
    image: "/assets/studio/video-posters/ugc-12.webp",
    poster: "/assets/studio/video-posters/ugc-12.webp",
    video: "/assets/studio/ugc-videos/fragrance-perfume.mp4#t=0.1",
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "User-Owned Creator Portfolio (Local Download)",
  },
  {
    id: "ugc-15",
    number: "U11",
    title: "Boutique Collection Walkthrough",
    productIndustry: "Fashion · Meta Ad",
    category: "Creator Content",
    creatorNiche: "Fashion",
    classification: "User-Owned Creator Portfolio",
    adFormat: "Meta Ad",
    contentKind: "ugc-video",
    featuredInAll: false,
    concept: "Editorial fitting preview presenting seasonal silhouettes in natural boutique light.",
    image: "/assets/studio/video-posters/ugc-15.webp",
    poster: "/assets/studio/video-posters/ugc-15.webp",
    video: "/assets/studio/ugc-videos/fashion-boutique.mp4#t=0.1",
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "User-Owned Creator Portfolio (Local Download)",
  },
  {
    id: "ugc-25",
    number: "U12",
    title: "Under-Eye Concealer Application",
    productIndustry: "Demonstrations · TikTok Ad",
    category: "Creator Content",
    creatorNiche: "Demonstrations",
    classification: "User-Owned Creator Portfolio",
    adFormat: "TikTok Ad",
    contentKind: "ugc-video",
    featuredInAll: false,
    concept:
      "Focused before-and-after application demonstration highlighting blend speed and natural finish.",
    image: "/assets/studio/video-posters/ugc-25.webp",
    poster: "/assets/studio/video-posters/ugc-25.webp",
    video: "/assets/studio/ugc-videos/demo-concealer.mp4#t=0.1",
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "User-Owned Creator Portfolio (Local Download)",
  },
  {
    id: "ugc-30",
    number: "U13",
    title: "Signature Scent Impression",
    productIndustry: "Fragrance · Meta Ad",
    category: "Creator Content",
    creatorNiche: "Fragrance",
    classification: "User-Owned Creator Portfolio",
    adFormat: "Meta Ad",
    contentKind: "ugc-video",
    featuredInAll: false,
    concept:
      "Personal wear-test fragrance commentary pairing neck application with scent longevity notes.",
    image: "/assets/studio/video-posters/ugc-30.webp",
    poster: "/assets/studio/video-posters/ugc-30.webp",
    video: "/assets/studio/ugc-videos/fragrance-review.mp4#t=0.1",
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "User-Owned Creator Portfolio (Local Download)",
  },
];

// -----------------------------------------------------------------------------
// 5. SOCIAL CONTENT (3 Complete 6-Slide Carousels + 7 Single-Image Posts)
// -----------------------------------------------------------------------------
export const socialAndCarouselProjects: StudioProject[] = [
  {
    id: "car-01",
    number: "C01",
    title: "Why Your Product Needs Better Visuals",
    productIndustry: "6-Slide Carousel · Strategy Deck",
    category: "Social Content",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "carousel",
    featuredInAll: true,
    concept:
      "Editorial strategy deck unpacking the 0.8-second buyer impression gap, tactile surface craft, and a visual system.",
    creativeObjective:
      "Educate founders on why directed visual systems outperform isolated white-background packshots.",
    tags: ["Carousel Design", "Educational", "6 Slides"],
    image: "/assets/studio/carousels/carousel-01/slide-01.webp",
    aspectRatio: "4/5",
    slides: [
      {
        slideNumber: "01",
        title: "Cover — Why Your Product Needs Better Visual Content",
        image: "/assets/studio/carousels/carousel-01/slide-01.webp",
        alt: "Carousel 01 cover slide introducing visual strategy for modern product brands",
      },
      {
        slideNumber: "02",
        title: "The First 0.8 Seconds — Generic Packshot vs. Directed World",
        image: "/assets/studio/carousels/carousel-01/slide-02.webp",
        alt: "Slide 02 comparing an isolated bottle shot against a directed travertine visual",
      },
      {
        slideNumber: "03",
        title: "The Production Bottleneck & Shift",
        image: "/assets/studio/carousels/carousel-01/slide-03.webp",
        alt: "Slide 03 explaining why traditional shoots limit campaign output",
      },
      {
        slideNumber: "04",
        title: "Sensory Detail — Show Texture Instead of Adjectives",
        image: "/assets/studio/carousels/carousel-01/slide-04.webp",
        alt: "Slide 04 showing macro cream texture and brushed gold reflections",
      },
      {
        slideNumber: "05",
        title: "Three Practical System Upgrades",
        image: "/assets/studio/carousels/carousel-01/slide-05.webp",
        alt: "Slide 05 listing three practical steps to build a coherent visual system",
      },
      {
        slideNumber: "06",
        title: "Closing — Good Creative Earns Attention",
        image: "/assets/studio/carousels/carousel-01/slide-06.webp",
        alt: "Slide 06 closing takeaway card for Designmela Studio",
      },
    ],
    isPlaceholder: false,
    source: "Designmela Studio Carousel Sample",
  },
  {
    id: "car-02",
    number: "C02",
    title: "One Product, Five Ways to Stand Out",
    productIndustry: "6-Slide Carousel · SOLÈNE Matrix",
    category: "Social Content",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "carousel",
    featuredInAll: false,
    concept:
      "Case-study walkthrough showing how one SOLÈNE serum packshot adapts across five editorial and seasonal worlds.",
    tags: ["Carousel Design", "Product Storytelling", "6 Slides"],
    image: "/assets/studio/carousels/carousel-02/slide-01.webp",
    aspectRatio: "4/5",
    slides: [
      {
        slideNumber: "01",
        title: "Cover — The Source Packshot Input",
        image: "/assets/studio/carousels/carousel-02/slide-01.webp",
        alt: "Carousel 02 cover featuring the source SOLÈNE 30ml bottle packshot",
      },
      {
        slideNumber: "02",
        title: "Direction 01 — Sculptural Stone & Golden Caustics",
        image: "/assets/studio/carousels/carousel-02/slide-02.webp",
        alt: "Slide 02 presenting wet travertine luxury direction",
      },
      {
        slideNumber: "03",
        title: "Direction 02 — Plaster Blocks & Venetian Shadows",
        image: "/assets/studio/carousels/carousel-02/slide-03.webp",
        alt: "Slide 03 presenting architectural minimal studio direction",
      },
      {
        slideNumber: "04",
        title: "Direction 03 — Sunlit Morning Vanity Ritual",
        image: "/assets/studio/carousels/carousel-02/slide-04.webp",
        alt: "Slide 04 presenting lifestyle oak and marble vanity context",
      },
      {
        slideNumber: "05",
        title: "Directions 04 & 05 — Seasonal & Surreal Resin",
        image: "/assets/studio/carousels/carousel-02/slide-05.webp",
        alt: "Slide 05 contrasting terracotta harvest and conceptual resin compositions",
      },
      {
        slideNumber: "06",
        title: "Overview — Complete Campaign Matrix",
        image: "/assets/studio/carousels/carousel-02/slide-06.webp",
        alt: "Slide 06 grid comparing source image with all campaign outputs",
      },
    ],
    isPlaceholder: false,
    source: "Designmela Studio Carousel Sample",
  },
  {
    id: "car-03",
    number: "C03",
    title: "5 Mistakes That Make Brands Generic",
    productIndustry: "6-Slide Carousel · Creative Audit",
    category: "Social Content",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "carousel",
    featuredInAll: false,
    concept:
      "Tactile creative audit dissecting flat shadowless light, spatial inconsistency and prop clutter.",
    tags: ["Carousel Design", "Thought Leadership", "6 Slides"],
    image: "/assets/studio/carousels/carousel-03/slide-01.webp",
    aspectRatio: "4/5",
    slides: [
      {
        slideNumber: "01",
        title: "Cover — 5 Visual Content Mistakes",
        image: "/assets/studio/carousels/carousel-03/slide-01.webp",
        alt: "Carousel 03 cover slide on warm stone surface with product previews",
      },
      {
        slideNumber: "02",
        title: "Mistake 01 — Flat Shadowless Studio Light",
        image: "/assets/studio/carousels/carousel-03/slide-02.webp",
        alt: "Slide 02 demonstrating directional shadow contrast using VESPERA bottle",
      },
      {
        slideNumber: "03",
        title: "Mistake 02 — Lack of Spatial Consistency",
        image: "/assets/studio/carousels/carousel-03/slide-03.webp",
        alt: "Slide 03 highlighting disciplined two-material palette pairing",
      },
      {
        slideNumber: "04",
        title: "Mistake 03 — Prop Overload Hiding the Label",
        image: "/assets/studio/carousels/carousel-03/slide-04.webp",
        alt: "Slide 04 showing negative space and tactile pigment discipline",
      },
      {
        slideNumber: "05",
        title: "Mistakes 04 & 05 — Cropping & Stills vs. Motion",
        image: "/assets/studio/carousels/carousel-03/slide-05.webp",
        alt: "Slide 05 comparing native vertical framing and still-plus-motion strategy",
      },
      {
        slideNumber: "06",
        title: "Closing — Restraint Creates Authority",
        image: "/assets/studio/carousels/carousel-03/slide-06.webp",
        alt: "Slide 06 closing summary with Designmela Studio contact details",
      },
    ],
    isPlaceholder: false,
    source: "Designmela Studio Carousel Sample",
  },
  {
    id: "sp-01",
    number: "S01",
    title: "Quiet Luminosity — Launch Post",
    productIndustry: "SOLÈNE · Single Post",
    category: "Social Content",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "social-post",
    featuredInAll: false,
    concept: "High-contrast launch post pairing cream serif lockups with sunlit wet limestone.",
    image: "/assets/studio/social-posts/post-01-launch.webp",
    aspectRatio: "4/5",
    isPlaceholder: false,
    source: "Designmela Studio Social Sample (SOLÈNE Fictional Brand)",
  },
  {
    id: "sp-02",
    number: "S02",
    title: "Active Matrix — Feature Split",
    productIndustry: "SOLÈNE · Single Post",
    category: "Social Content",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "social-post",
    featuredInAll: false,
    concept:
      "Editorial ingredient split breaking down formulation notes beside Venetian shadow studies.",
    image: "/assets/studio/social-posts/post-02-feature.webp",
    aspectRatio: "4/5",
    isPlaceholder: false,
    source: "Designmela Studio Social Sample (SOLÈNE Fictional Brand)",
  },
  {
    id: "sp-03",
    number: "S03",
    title: "Private Edit — Gift Offer Card",
    productIndustry: "SOLÈNE · Promotional Creative",
    category: "Social Content",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "social-post",
    featuredInAll: false,
    concept:
      "Restrained Deep Charcoal promotional frame highlighting a seasonal travel pouch offer.",
    image: "/assets/studio/social-posts/post-03-offer.webp",
    aspectRatio: "4/5",
    isPlaceholder: false,
    source: "Designmela Studio Social Sample (SOLÈNE Fictional Brand)",
  },
  {
    id: "sp-04",
    number: "S04",
    title: "AM / PM Layering Guide",
    productIndustry: "SOLÈNE · Educational Graphic",
    category: "Social Content",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "social-post",
    featuredInAll: false,
    concept: "Three-step visual routine diagram comparing hydration, emulsion and oil lock.",
    image: "/assets/studio/social-posts/post-04-educational.webp",
    aspectRatio: "4/5",
    isPlaceholder: false,
    source: "Designmela Studio Social Sample (SOLÈNE Fictional Brand)",
  },
  {
    id: "sp-05",
    number: "S05",
    title: "Why We Designed the Vessel",
    productIndustry: "SOLÈNE · Brand Storytelling",
    category: "Social Content",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "social-post",
    featuredInAll: false,
    concept: "Packaging craft card spotlighting amber UV glass against sunlit linen.",
    image: "/assets/studio/social-posts/post-05-storytelling.webp",
    aspectRatio: "4/5",
    isPlaceholder: false,
    source: "Designmela Studio Social Sample (SOLÈNE Fictional Brand)",
  },
  {
    id: "sp-06",
    number: "S06",
    title: "Autumn Edit — Barrier Recovery",
    productIndustry: "SOLÈNE · Seasonal Post",
    category: "Social Content",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "social-post",
    featuredInAll: false,
    concept: "Arched umber crop introducing cold-weather lipid barrier care.",
    image: "/assets/studio/social-posts/post-06-seasonal.webp",
    aspectRatio: "4/5",
    isPlaceholder: false,
    source: "Designmela Studio Social Sample (SOLÈNE Fictional Brand)",
  },
  {
    id: "sp-07",
    number: "S07",
    title: "Suspended Clarity — Ad Key Visual",
    productIndustry: "SOLÈNE · Paid Social Poster",
    category: "Social Content",
    classification: "Studio Concept (Fictional Brand)",
    contentKind: "social-post",
    featuredInAll: false,
    concept:
      "Typographic feed poster pairing suspended resin refraction with clean headline hierarchy.",
    image: "/assets/studio/social-posts/post-07-concept-ad.webp",
    aspectRatio: "4/5",
    isPlaceholder: false,
    source: "Designmela Studio Social Sample (SOLÈNE Fictional Brand)",
  },
];

// -----------------------------------------------------------------------------
// 6. BRAND IDENTITY (Architectural Logo & Monogram Design)
// -----------------------------------------------------------------------------
const brandIdentityProjects: StudioProject[] = [
  {
    id: "bi-01",
    number: "B01",
    title: "Jain Invisible Grill — Brand Mark",
    productIndustry: "Architectural Safety · Logo Design",
    category: "Brand Identity",
    classification: "Client Work",
    contentKind: "brand-identity",
    mediaFit: "contain",
    featuredInAll: true,
    concept:
      "Architectural 'J' window monogram strung with vertical tension lines, translating balcony safety into an open view.",
    creativeObjective:
      "Create an approachable, reassuring emblem for modern architectural safety grills.",
    creativeDirection:
      "High-contrast navy linework with sky accent curve over clean white paper stock.",
    tags: ["Brand Identity", "Logo Design", "Client Work", "Monogram"],
    image: "/assets/studio/brand-identity/01-jain-invisible-grill-logo.webp",
    aspectRatio: "1/1",
    isPlaceholder: false,
    source: "Client Brand Identity Commission — Jain Invisible Grill",
  },
];

export const studioProjects: StudioProject[] = [
  ...productWorldsProjects,
  ...campaignConceptsProjects,
  ...productFilmsProjects,
  ...creatorContentProjects,
  ...socialAndCarouselProjects,
  ...brandIdentityProjects,
];

export const curatedAllProjects: StudioProject[] = studioProjects.filter((p) => p.featuredInAll);

// Minimal homepage showcase: strictly 4 balanced, multi-discipline standout projects
const HOMEPAGE_FEATURED_IDS = ["adv-01", "pp-07", "cv-01", "pp-08"] as const;
export const homepageFeaturedProjects: StudioProject[] = HOMEPAGE_FEATURED_IDS.map((id) =>
  studioProjects.find((p) => p.id === id),
).filter((p): p is StudioProject => Boolean(p));

export function getProjectById(id: string): StudioProject | undefined {
  return studioProjects.find((p) => p.id === id);
}

// =============================================================================
// SERVICES DATA ("What We Create" + /services/* Routes)
// =============================================================================
export interface StudioServiceGroup {
  id: string;
  number: string;
  title: string;
  to:
    | "/services/visual-production"
    | "/services/video-production"
    | "/services/social-content"
    | "/services/carousel-design";
  enquiryValue:
    "AI Visual Production" | "AI Video Production" | "Social Media & Content" | "Carousel Design";
  description: string;
  extendedIntro: string;
  note?: string;
  items: string[];
  deliverables: string[];
  media: {
    image: string;
    video?: string;
    poster?: string;
    caption: string;
    alt: string;
    isPlaceholder: boolean;
  };
}

export const studioServices: StudioServiceGroup[] = [
  {
    id: "svc-visual",
    number: "01",
    title: "AI Visual Production",
    to: "/services/visual-production",
    enquiryValue: "AI Visual Production",
    description:
      "AI product photography, lifestyle imagery, packaging visuals and conceptual advertising developed with disciplined brand consistency.",
    extendedIntro:
      "We turn a single product reference into coherent studio packshots, e-commerce graphics, packaging vignettes and conceptual advertising metaphors—preserving shape, materials and label legibility across every scene.",
    items: [
      "Consistent AI Model Photography",
      "Virtual Character Imagery",
      "Concept-Driven Product Advertising",
      "One Product, Multiple Concepts",
      "Product & Lifestyle Photography",
    ],
    deliverables: [
      "3:4 & 4:5 print-crisp campaign masters",
      "One Product, Multiple Concepts SKU matrices",
      "E-commerce callout spreads & packaging mockups",
    ],
    media: {
      image: "/assets/studio/product-advertising/01-solstice-liquid-splash.webp",
      caption: "Conceptual Beverage Ad — SOLSTICE Botanical Tonic (Studio Concept)",
      alt: "Emerald glass bottle hovering amidst sparkling citrus liquid splash on travertine",
      isPlaceholder: false,
    },
  },
  {
    id: "svc-video",
    number: "02",
    title: "AI Video Production",
    to: "/services/video-production",
    enquiryValue: "AI Video Production",
    description:
      "Creator-style AI UGC videos, product showcase reels, spokespersons and short-form vertical films designed to hold attention naturally.",
    extendedIntro:
      "Vertical video direction engineered for mobile discovery. From conversational creator hooks and bilingual product dialogues to sensory match-strike macro films, every frame shares cohesive lighting and pacing.",
    note: "Focused on short-form reels, AI UGC and product showcases. Cinematic multi-scene commercials are currently Coming Soon.",
    items: [
      "Virtual Influencer Videos",
      "Consistent AI Presenters",
      "AI UGC Videos",
      "Product Films",
      "Product Demonstrations",
      "Short-Form Promotional Videos",
    ],
    deliverables: [
      "9:16 native vertical H.264/MP4 exports",
      "Multi-hook opening variations per script",
      "Matched poster frames for feed & web players",
    ],
    media: {
      image: "/assets/studio/video-posters/client-elysore.webp",
      video: "/assets/studio/client-videos/elysore-candle.mp4#t=0.1",
      poster: "/assets/studio/video-posters/client-elysore.webp",
      caption: "Sensory Product Film — Elysore Mandala Candle (Client Commission)",
      alt: "Presenter holding patterned candle tin in soft natural window light",
      isPlaceholder: false,
    },
  },
  {
    id: "svc-social",
    number: "03",
    title: "Social Media & Content",
    to: "/services/social-content",
    enquiryValue: "Social Media & Content",
    description:
      "Editorial feed posts, dedicated multi-slide carousel systems, stories and launch creatives built for brand authority.",
    extendedIntro:
      "Consistent brand storytelling across social channels without generic Canva templates. We pair custom AI imagery with clean typographic hierarchy across single feed posts, multi-slide carousels and coordinated campaign launches.",
    items: [
      "Carousel Design",
      "Character-Based Social Campaigns",
      "Product Launch Content",
      "Social Media Posts & Stories",
      "Reels & Campaign Content",
    ],
    deliverables: [
      "4:5 Instagram feed post suites",
      "5–7 slide editorial carousel decks",
      "Coordinated launch & seasonal packs",
    ],
    media: {
      image: "/assets/studio/social-posts/post-01-launch.webp",
      poster: "/assets/studio/carousels/carousel-01/slide-01.webp",
      caption: "Social System — Launch Posts & 6-Slide Brand Carousels",
      alt: "SOLÈNE launch social post and Designmela Studio strategy carousel",
      isPlaceholder: false,
    },
  },
];
