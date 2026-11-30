// =============================================================================
// CENTRAL PORTFOLIO & SERVICES DATA — Designmela Studio
// =============================================================================
// Single configuration file powering Selected Creations filters, Product
// Photography, Intellio UGC Video Portfolio, One Product Multiple Concepts,
// Social Media Posts, Multi-Slide Carousels, and Services previews.
// =============================================================================

export const PORTFOLIO_CATEGORIES = [
  "All",
  "AI Product Photography",
  "AI Video Production / UGC",
  "One Product, Multiple Concepts",
  "Social Media Posts",
  "Carousels",
  "Packaging & Product Design",
  "Brand Identity",
] as const;

export type PortfolioCategoryFilter = (typeof PORTFOLIO_CATEGORIES)[number];
export type StudioCategory = Exclude<PortfolioCategoryFilter, "All">;

export const VIDEO_SUBCATEGORIES = [
  "All Videos",
  "Home, Food & Gifting",
  "Beauty & Skincare",
  "Haircare",
  "Fragrance",
  "Jewellery & Accessories",
  "Fashion & Lifestyle",
  "Product Demonstrations",
] as const;

export type VideoSubcategory = (typeof VIDEO_SUBCATEGORIES)[number];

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

export interface StudioProject {
  id: string;
  number: string;
  title: string;
  productIndustry: string;
  category: StudioCategory;
  videoSubcategory?: Exclude<VideoSubcategory, "All Videos">;
  adFormat?: "Meta Ad" | "TikTok Ad" | "Brand Reel";
  contentKind?: "photography" | "ugc-video" | "social-post" | "carousel" | "opc" | "brand-identity";
  mediaFit?: "cover" | "contain";
  featuredInAll?: boolean;
  concept: string;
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
// 1. AI PRODUCT PHOTOGRAPHY (6 Generated Commercial Samples)
// -----------------------------------------------------------------------------
const productPhotographyProjects: StudioProject[] = [
  {
    id: "pp-01",
    number: "P01",
    title: "ORVÉA Extrait de Parfum",
    productIndustry: "Perfume & Fragrance · AI Product Shoot",
    category: "AI Product Photography",
    contentKind: "photography",
    featuredInAll: true,
    concept:
      "Heavy smoked-glass flacon with brushed champagne-brass sphere cap resting on veined beige travertine beside a sunlit plaster arch.",
    image: "/assets/studio/product-photography/01-orvea-fragrance.jpg",
    aspectRatio: "3/4",
    isPlaceholder: false,
    source: "Designmela Studio AI Product Shoot (Fictional Sample Brand)",
  },
  {
    id: "pp-02",
    number: "P02",
    title: "VERA Mineral Barrier Cream",
    productIndustry: "Skincare & Beauty · Macro Studio",
    category: "AI Product Photography",
    contentKind: "photography",
    featuredInAll: true,
    concept:
      "Frosted sage jar styled on cool wet river stone alongside a sculpted cream texture smear and natural studio condensation.",
    image: "/assets/studio/product-photography/02-vera-skincare.jpg",
    aspectRatio: "3/4",
    isPlaceholder: false,
    source: "Designmela Studio AI Product Shoot (Fictional Sample Brand)",
  },
  {
    id: "pp-03",
    number: "P03",
    title: "KOTO Ceremonial Uji Matcha",
    productIndustry: "Food & Packaged Goods · Still Life",
    category: "AI Product Photography",
    contentKind: "photography",
    featuredInAll: true,
    concept:
      "Matte forest-sage cylindrical tin with brushed brass accents paired on oiled walnut beside a speckled ceramic chawan bowl and chasen whisk.",
    image: "/assets/studio/product-photography/03-koto-matcha.jpg",
    aspectRatio: "3/4",
    isPlaceholder: false,
    source: "Designmela Studio AI Product Shoot (Fictional Sample Brand)",
  },
  {
    id: "pp-04",
    number: "P04",
    title: "18k Sculptural Cuff & Signet",
    productIndustry: "Jewellery & Accessories · Macro Metal",
    category: "AI Product Photography",
    contentKind: "photography",
    featuredInAll: true,
    concept:
      "Warm gold organic cuff and oval signet ring catching directional key light across porous travertine and champagne raw silk.",
    image: "/assets/studio/product-photography/04-sculptural-gold-jewellery.jpg",
    aspectRatio: "3/4",
    isPlaceholder: false,
    source: "Designmela Studio AI Product Shoot (Fictional Sample Brand)",
  },
  {
    id: "pp-05",
    number: "P05",
    title: "NOMA Tortoiseshell Lip Duo",
    productIndustry: "Cosmetics · Architectural Flat-Lay",
    category: "AI Product Photography",
    contentKind: "photography",
    featuredInAll: false,
    concept:
      "Fluted amber tortoiseshell and brushed champagne cosmetics arranged on travertine with tactile terracotta and gloss pigment swatches.",
    image: "/assets/studio/product-photography/05-noma-cosmetics.jpg",
    aspectRatio: "3/4",
    isPlaceholder: false,
    source: "Designmela Studio AI Product Shoot (Fictional Sample Brand)",
  },
  {
    id: "pp-06",
    number: "P06",
    title: "VESPERA Blood Orange Aperitif",
    productIndustry: "Beverage · Mediterranean Daylight",
    category: "AI Product Photography",
    contentKind: "photography",
    featuredInAll: false,
    concept:
      "Fluted flint glass aperitif bottle and hand-cut crystal glass chilled on honed limestone in late-afternoon sun caustics.",
    image: "/assets/studio/product-photography/06-vespera-beverage.jpg",
    aspectRatio: "3/4",
    isPlaceholder: false,
    source: "Designmela Studio AI Product Shoot (Fictional Sample Brand)",
  },
  {
    id: "pp-07",
    number: "P07",
    title: "Urban Graphic Tee Lookbook — Flat-Lay Series",
    productIndustry: "Apparel & Streetwear · 2 Looks",
    category: "AI Product Photography",
    contentKind: "photography",
    featuredInAll: true,
    concept:
      "Overhead street-concrete flat-lay series presenting heavyweight printed tees amidst raw spray cans and crisp directional daylight.",
    executionNotes:
      "Staged on weathered graffiti-painted concrete with natural angled shadows to preserve cotton weave, seam stitching, and full back-print legibility across two colourways ('Cosmic Drifter' espresso brown and 'Find Peace' forest green).",
    tags: ["Streetwear", "Apparel Flat-Lay", "Art Direction", "Lookbook"],
    image: "/assets/studio/product-photography/07-cosmic-drifter-tee.jpg",
    aspectRatio: "4/5",
    variations: [
      {
        label: "01 Cosmic Drifter",
        image: "/assets/studio/product-photography/07-cosmic-drifter-tee.jpg",
        alt: "Brown oversized graphic tee reading Cosmic Drifter flat-laid on graffiti concrete with metallic spray cans",
      },
      {
        label: "02 Find Peace",
        image: "/assets/studio/product-photography/08-lost-space-tee.jpg",
        alt: "Forest green oversized graphic tee reading Lost In Space Find Peace on spray-painted concrete",
      },
    ],
    isPlaceholder: false,
    source: "Designmela Studio Client Portfolio — Streetwear Visual Series",
  },
  {
    id: "pp-08",
    number: "P08",
    title: "Amethyst Crystal Lamp — E-Commerce & Packaging Visuals",
    productIndustry: "Home Decor & Giftware · Packaging & Listing",
    category: "Packaging & Product Design",
    contentKind: "photography",
    mediaFit: "contain",
    featuredInAll: true,
    concept:
      "Dual-format marketplace listing suite combining an annotated component breakdown with a warm unboxing lifestyle vignette.",
    executionNotes:
      "Developed to turn a tactile crystal light object into an immediately legible online product story: the primary specification spread pairs the glowing lamp with its violet retail carton and five close-up detail strips (crystals, inline switch, USB cable, anti-slip base, box), while the lifestyle companion stages the lamp beside its printed User Guide, Thank You card, and natural stone specimen.",
    tags: ["E-Commerce Listing", "Packaging Visualization", "Product Infographic", "Home Decor"],
    image: "/assets/studio/product-photography/09-amethyst-lamp-infographic.jpg",
    aspectRatio: "3/2",
    variations: [
      {
        label: "01 Spec Sheet",
        image: "/assets/studio/product-photography/09-amethyst-lamp-infographic.jpg",
        alt: "Amethyst Crystal Lamp marketplace infographic with retail box and five feature callouts",
      },
      {
        label: "02 Unboxing Scene",
        image: "/assets/studio/product-photography/10-amethyst-lamp-lifestyle.jpg",
        alt: "Warm sunlit wooden tabletop scene featuring Amethyst Crystal Lamp, retail box, User Guide, and Thank You card",
      },
    ],
    isPlaceholder: false,
    source: "Designmela Studio Client Portfolio — Marketplace & Packaging Direction",
  },
];

// -----------------------------------------------------------------------------
// 1B. BRAND IDENTITY & LOGO DESIGN
// -----------------------------------------------------------------------------
const brandIdentityProjects: StudioProject[] = [
  {
    id: "bi-01",
    number: "B01",
    title: "Jain Invisible Grill — Architectural Brand Mark",
    productIndustry: "Architectural Safety · Brand Identity",
    category: "Brand Identity",
    contentKind: "brand-identity",
    mediaFit: "contain",
    featuredInAll: true,
    concept:
      "Monogram and custom typographic lockup translating architectural balcony safety into an open, reassuring visual frame.",
    executionNotes:
      "The emblem shapes the initial 'J' as a perspective window frame strung with fine vertical tension wires—communicating unobstructed views alongside child protection. A soft blue curved bridge under the 'A' anchors the uppercase wordmark with technical precision.",
    tags: ["Brand Identity", "Logo Design", "Architectural Monogram", "Typography"],
    image: "/assets/studio/brand-identity/01-jain-invisible-grill-logo.jpg",
    aspectRatio: "1/1",
    isPlaceholder: false,
    source: "Designmela Studio Brand Identity Project — Jain Invisible Grill",
  },
];

// -----------------------------------------------------------------------------
// 2. ONE PRODUCT, MULTIPLE CONCEPTS (SOLÈNE Botanical Serum)
// -----------------------------------------------------------------------------
const oneProductProjects: StudioProject[] = [
  {
    id: "opc-01",
    number: "M01",
    title: "SOLÈNE — One Bottle, Six Campaign Worlds",
    productIndustry: "Botanical Skincare · Concept Series",
    category: "One Product, Multiple Concepts",
    contentKind: "opc",
    featuredInAll: true,
    concept:
      "A single cyclorama packshot transformed across luxury travertine, minimalist slate, morning vanity, autumn harvest, surreal resin and botanical studio directions with identical packaging.",
    image: "/assets/studio/one-product-multiple-concepts/01-luxury-travertine.jpg",
    aspectRatio: "3/4",
    originalImage: "/assets/studio/one-product-multiple-concepts/00-original-product.jpg",
    variations: [
      {
        label: "01 Luxury",
        image: "/assets/studio/one-product-multiple-concepts/01-luxury-travertine.jpg",
        alt: "SOLÈNE Serum in wet travertine luxury setting",
      },
      {
        label: "02 Minimal",
        image: "/assets/studio/one-product-multiple-concepts/02-minimal-editorial.jpg",
        alt: "SOLÈNE Serum on minimalist sage slate and plaster",
      },
      {
        label: "03 Lifestyle",
        image: "/assets/studio/one-product-multiple-concepts/03-lifestyle-vanity.jpg",
        alt: "SOLÈNE Serum on sunlit bathroom vanity tray",
      },
      {
        label: "04 Autumn",
        image: "/assets/studio/one-product-multiple-concepts/04-autumn-harvest.jpg",
        alt: "SOLÈNE Serum in warm autumn terracotta setting",
      },
      {
        label: "05 Concept",
        image: "/assets/studio/one-product-multiple-concepts/05-conceptual-prism.jpg",
        alt: "SOLÈNE Serum on amber resin wedge with liquid spheres",
      },
      {
        label: "06 Botanical",
        image: "/assets/studio/one-product-multiple-concepts/06-botanical-terrazzo.jpg",
        alt: "SOLÈNE Serum on cream terrazzo surrounded by dew leaves",
      },
    ],
    isPlaceholder: false,
    source: "Designmela Studio Signature Concept Demonstration",
  },
];

// -----------------------------------------------------------------------------
// 3. REAL UGC VIDEO PORTFOLIO (33 Videos from intellio.online/portfolio)
// -----------------------------------------------------------------------------
const rawUgcVideos: Array<{
  num: number;
  title: string;
  file: string;
  format: "Meta Ad" | "TikTok Ad";
  sub: Exclude<VideoSubcategory, "All Videos">;
  featured?: boolean;
}> = [
  {
    num: 1,
    title: "French Pear Sugar Scrub",
    file: "20-skincare-sugar-scrub.mp4",
    format: "Meta Ad",
    sub: "Beauty & Skincare",
    featured: true,
  },
  {
    num: 2,
    title: "Hair Oil Routine",
    file: "21-haircare-hair-oil.mp4",
    format: "TikTok Ad",
    sub: "Haircare",
    featured: true,
  },
  {
    num: 3,
    title: "Halo Studs Showcase",
    file: "01-jewelry-halo-studs.mp4",
    format: "Meta Ad",
    sub: "Jewellery & Accessories",
    featured: true,
  },
  {
    num: 4,
    title: "Dropper Serum Duo",
    file: "02-skincare-serum-duo.mp4",
    format: "TikTok Ad",
    sub: "Beauty & Skincare",
  },
  {
    num: 5,
    title: "Reformulating Serum",
    file: "03-skincare-banana-serum.mp4",
    format: "Meta Ad",
    sub: "Product Demonstrations",
  },
  {
    num: 6,
    title: "Rose Day Cream",
    file: "04-skincare-rose-day-cream.mp4",
    format: "TikTok Ad",
    sub: "Beauty & Skincare",
  },
  {
    num: 7,
    title: "Apparel UGC Ad",
    file: "05-fashion-apparel-ugc.mp4",
    format: "Meta Ad",
    sub: "Fashion & Lifestyle",
    featured: true,
  },
  {
    num: 8,
    title: "Dress Showcase",
    file: "06-fashion-dress.mp4",
    format: "TikTok Ad",
    sub: "Fashion & Lifestyle",
  },
  {
    num: 9,
    title: "Flawless Foundation",
    file: "07-beauty-flawless-foundation.mp4",
    format: "Meta Ad",
    sub: "Beauty & Skincare",
  },
  {
    num: 10,
    title: "Miracle Balm",
    file: "08-beauty-miracle-balm.mp4",
    format: "TikTok Ad",
    sub: "Beauty & Skincare",
  },
  {
    num: 11,
    title: "Everyday Skincare",
    file: "09-skincare-routine-3.mp4",
    format: "Meta Ad",
    sub: "Beauty & Skincare",
  },
  {
    num: 12,
    title: "Energy Lifting Cream",
    file: "10-skincare-lifting-cream.mp4",
    format: "TikTok Ad",
    sub: "Product Demonstrations",
  },
  {
    num: 13,
    title: "Gold Bracelet Stack",
    file: "11-jewelry-bracelet-stack.mp4",
    format: "Meta Ad",
    sub: "Jewellery & Accessories",
  },
  {
    num: 14,
    title: "Perfume Product Ad",
    file: "12-fragrance-perfume-product.mp4",
    format: "TikTok Ad",
    sub: "Fragrance",
    featured: true,
  },
  {
    num: 15,
    title: "Everything Wash",
    file: "13-skincare-everything-wash.mp4",
    format: "Meta Ad",
    sub: "Product Demonstrations",
  },
  {
    num: 16,
    title: "Name Bracelet",
    file: "14-jewelry-name-bracelet.mp4",
    format: "TikTok Ad",
    sub: "Jewellery & Accessories",
  },
  {
    num: 17,
    title: "Boutique Fashion Ad",
    file: "15-fashion-boutique.mp4",
    format: "Meta Ad",
    sub: "Fashion & Lifestyle",
  },
  {
    num: 18,
    title: "Belt Ad",
    file: "16-fashion-belt.mp4",
    format: "TikTok Ad",
    sub: "Fashion & Lifestyle",
  },
  {
    num: 19,
    title: "Wallet Ad",
    file: "17-fashion-wallet.mp4",
    format: "Meta Ad",
    sub: "Fashion & Lifestyle",
  },
  {
    num: 20,
    title: "Moisturizer Routine",
    file: "18-skincare-moisturizer.mp4",
    format: "TikTok Ad",
    sub: "Beauty & Skincare",
  },
  {
    num: 21,
    title: "Serum Routine",
    file: "19-skincare-serum-routine.mp4",
    format: "Meta Ad",
    sub: "Beauty & Skincare",
  },
  {
    num: 22,
    title: "Foundation Routine",
    file: "Woman_applies_foundation_to_face_Cosmatics.mp4",
    format: "Meta Ad",
    sub: "Product Demonstrations",
  },
  {
    num: 23,
    title: "Eye Makeup Look",
    file: "Woman_applying_eye_makeup_Cosmatics.mp4",
    format: "TikTok Ad",
    sub: "Product Demonstrations",
  },
  {
    num: 24,
    title: "Lip Product",
    file: "Woman_applying_lip_product_smiling_Cosmatics.mp4",
    format: "Meta Ad",
    sub: "Beauty & Skincare",
  },
  {
    num: 25,
    title: "Concealer Application",
    file: "Dabs_concealer_under_eyes_Cosmatics.mp4",
    format: "TikTok Ad",
    sub: "Product Demonstrations",
  },
  {
    num: 26,
    title: "On-The-Go Mascara",
    file: "Woman_applies_mascara_driving_Cosmatics.mp4",
    format: "Meta Ad",
    sub: "Product Demonstrations",
  },
  {
    num: 27,
    title: "Skincare Routine",
    file: "Skincare-Routine-1.mp4",
    format: "Meta Ad",
    sub: "Beauty & Skincare",
  },
  {
    num: 28,
    title: "Glow Routine",
    file: "Skincare-Routine-2.mp4",
    format: "TikTok Ad",
    sub: "Product Demonstrations",
  },
  {
    num: 29,
    title: "Signature Scent",
    file: "Sprays_bottle_into_air_Perfume___Fragnance.mp4",
    format: "TikTok Ad",
    sub: "Fragrance",
  },
  {
    num: 30,
    title: "Fragrance Review",
    file: "Woman_applying_perfume_and_speaking_Perfume___Fragnance.mp4",
    format: "Meta Ad",
    sub: "Fragrance",
  },
  {
    num: 31,
    title: "Perfume Talk-Through",
    file: "Woman_sprays_perfume_smiles_talks_Perfume___Fragnance.mp4",
    format: "TikTok Ad",
    sub: "Fragrance",
  },
  {
    num: 32,
    title: "Scent Story",
    file: "Perfume-Talk-1.mp4",
    format: "Meta Ad",
    sub: "Fragrance",
  },
  {
    num: 33,
    title: "Fragrance Feature",
    file: "Perfume-Talk-2.mp4",
    format: "TikTok Ad",
    sub: "Fragrance",
  },
];

const clientVideoProjects: StudioProject[] = [
  {
    id: "cv-01",
    number: "V01",
    title: "Dawnsil — Corporate & Festive Gifting Campaign",
    productIndustry: "Home, Food & Gifting · 2 Brand Reels",
    category: "AI Video Production / UGC",
    videoSubcategory: "Home, Food & Gifting",
    adFormat: "Brand Reel",
    contentKind: "ugc-video",
    featuredInAll: true,
    concept:
      "Two conversational Hindi AI presenter reels framing luxury metallic giftware and forest-green velvet hampers for corporate and festive buyers.",
    executionNotes:
      "Produced as a paired campaign testing two buying triggers for Dawnsil: Spot 01 addresses executive client gifting with brushed-gold stainless cup-and-saucer sets styled on warm travertine; Spot 02 shifts to an office conversation around Diwali procurement, opening the gold-embossed dark-green hamper box to reveal brass katori bowls.",
    tags: ["AI Video Production", "Corporate Gifting", "Hindi Presenter", "9:16 Vertical"],
    image: "/assets/studio/video-posters/client-dawnsil-01.jpg",
    poster: "/assets/studio/video-posters/client-dawnsil-01.jpg",
    video: "/assets/studio/client-videos/dawnsil-01.mp4#t=0.1",
    aspectRatio: "9/16",
    videoVariations: [
      {
        label: "Spot 01 · Cup Set",
        video: "/assets/studio/client-videos/dawnsil-01.mp4#t=0.1",
        poster: "/assets/studio/video-posters/client-dawnsil-01.jpg",
        alt: "Dawnsil gold metallic cup and saucer set on sunlit travertine surface",
      },
      {
        label: "Spot 02 · Festive Box",
        video: "/assets/studio/client-videos/dawnsil-02.mp4#t=0.1",
        poster: "/assets/studio/video-posters/client-dawnsil-02.jpg",
        alt: "Dawnsil deep forest-green and gold foil festive gift hamper box",
      },
    ],
    isPlaceholder: false,
    source: "Designmela Studio Client Video Production — Dawnsil",
  },
  {
    id: "cv-02",
    number: "V02",
    title: "Elysore — Artisanal Mandala Candle Film",
    productIndustry: "Home, Food & Gifting · Brand Reel",
    category: "AI Video Production / UGC",
    videoSubcategory: "Home, Food & Gifting",
    adFormat: "Brand Reel",
    contentKind: "ugc-video",
    featuredInAll: true,
    concept:
      "Warm window-lit lifestyle reel moving from an intimate presenter introduction to a sensory match-lighting macro close-up.",
    executionNotes:
      "Designed around tactile warmth and surface detail: soft sunlit interior tones frame the geometric yellow-and-crimson mandala tin in motion before cutting to an unhurried close-up of the wick catching flame.",
    tags: ["Lifestyle Reel", "Home Fragrance", "Macro Product Shot", "Sensory Storytelling"],
    image: "/assets/studio/video-posters/client-elysore.jpg",
    poster: "/assets/studio/video-posters/client-elysore.jpg",
    video: "/assets/studio/client-videos/elysore-candle.mp4#t=0.1",
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "Designmela Studio Client Video Production — Elysore",
  },
  {
    id: "cv-03",
    number: "V03",
    title: "Haldiva India — Kitchen Pantry Narrative Reel",
    productIndustry: "Home, Food & Gifting · Brand Reel",
    category: "AI Video Production / UGC",
    videoSubcategory: "Home, Food & Gifting",
    adFormat: "Brand Reel",
    contentKind: "ugc-video",
    featuredInAll: true,
    concept:
      "Relatable domestic kitchen dialogue placing Haldiva India's Black Mustard Oil bottles and Masala Tea jar at the centre of the countertop.",
    executionNotes:
      "Long-form 30-second vertical narrative built for household discovery: conversational pacing keeps attention natural while keeping front-of-pack typography ('HALDIVA INDIA — Black Mustard Oil' and cloth-tied 'Authentic Masala Tea') sharp and legible throughout.",
    tags: ["FMCG & Pantry", "Dialogue UGC", "Packaging Clarity", "9:16 Vertical"],
    image: "/assets/studio/video-posters/client-haldiva.jpg",
    poster: "/assets/studio/video-posters/client-haldiva.jpg",
    video: "/assets/studio/client-videos/haldiva-pantry.mp4#t=0.1",
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "Designmela Studio Client Video Production — Haldiva India",
  },
];

export const ugcVideoProjects: StudioProject[] = rawUgcVideos.map((v) => {
  const padded = String(v.num).padStart(2, "0");
  const displayNumber = `V${String(v.num + clientVideoProjects.length).padStart(2, "0")}`;
  const poster = `/assets/studio/video-posters/ugc-${padded}.jpg`;
  return {
    id: `ugc-${padded}`,
    number: displayNumber,
    title: v.title,
    productIndustry: `${v.sub} · ${v.format}`,
    category: "AI Video Production / UGC",
    videoSubcategory: v.sub,
    adFormat: v.format,
    contentKind: "ugc-video",
    featuredInAll: Boolean(v.featured),
    concept: `Creator-style ${v.format.toLowerCase()} video tailored for vertical social discovery and product demonstration.`,
    image: poster,
    poster,
    video: `https://www.intellio.online/videos/${v.file}#t=0.1`,
    aspectRatio: "9/16",
    isPlaceholder: false,
    source: "Portfolio Video Archive (intellio.online/portfolio)",
  };
});

// -----------------------------------------------------------------------------
// 4. SOCIAL MEDIA & CONTENT — 3 COMPLETE CAROUSEL PROJECTS + 7 SOCIAL POSTS
// -----------------------------------------------------------------------------
export const socialAndCarouselProjects: StudioProject[] = [
  // Carousel 01
  {
    id: "car-01",
    number: "C01",
    title: "Why Your Product Needs Better Visual Content",
    productIndustry: "6-Slide Carousel · Educational Series",
    contentKind: "carousel",
    category: "Carousels",
    featuredInAll: true,
    concept:
      "Six-slide editorial strategy deck unpacking the 0.8-second buyer impression gap, surface craft, and a practical visual upgrade system.",
    image: "/assets/studio/carousels/carousel-01/slide-01.jpg",
    aspectRatio: "4/5",
    slides: [
      {
        slideNumber: "01",
        title: "Cover — Why Your Product Needs Better Visual Content",
        image: "/assets/studio/carousels/carousel-01/slide-01.jpg",
        alt: "Carousel 01 cover slide introducing visual strategy for modern product brands",
      },
      {
        slideNumber: "02",
        title: "The First 0.8 Seconds — Generic Packshot vs. Directed World",
        image: "/assets/studio/carousels/carousel-01/slide-02.jpg",
        alt: "Slide 02 comparing an isolated bottle shot against a directed travertine visual",
      },
      {
        slideNumber: "03",
        title: "The Production Bottleneck & Shift",
        image: "/assets/studio/carousels/carousel-01/slide-03.jpg",
        alt: "Slide 03 explaining why traditional shoots limit campaign output",
      },
      {
        slideNumber: "04",
        title: "Sensory Detail — Show Texture Instead of Adjectives",
        image: "/assets/studio/carousels/carousel-01/slide-04.jpg",
        alt: "Slide 04 showing macro cream texture and brushed gold reflections",
      },
      {
        slideNumber: "05",
        title: "Three Practical System Upgrades",
        image: "/assets/studio/carousels/carousel-01/slide-05.jpg",
        alt: "Slide 05 listing three practical steps to build a coherent visual system",
      },
      {
        slideNumber: "06",
        title: "Closing — Good Creative Earns Attention",
        image: "/assets/studio/carousels/carousel-01/slide-06.jpg",
        alt: "Slide 06 closing takeaway card for Designmela Studio",
      },
    ],
    isPlaceholder: false,
    source: "Designmela Studio Social System Sample",
  },
  // Carousel 02
  {
    id: "car-02",
    number: "C02",
    title: "One Product, Five Ways to Make It Stand Out",
    productIndustry: "6-Slide Carousel · SOLÈNE Case Study",
    contentKind: "carousel",
    category: "Carousels",
    featuredInAll: true,
    concept:
      "Complete case-study walkthrough illustrating how a single SOLÈNE bottle transitions across luxury stone, minimal plaster, vanity, autumn, and conceptual worlds.",
    image: "/assets/studio/carousels/carousel-02/slide-01.jpg",
    aspectRatio: "4/5",
    slides: [
      {
        slideNumber: "01",
        title: "Cover — The Source Packshot Input",
        image: "/assets/studio/carousels/carousel-02/slide-01.jpg",
        alt: "Carousel 02 cover featuring the source SOLÈNE 30ml bottle packshot",
      },
      {
        slideNumber: "02",
        title: "Direction 01 — Sculptural Stone & Golden Caustics",
        image: "/assets/studio/carousels/carousel-02/slide-02.jpg",
        alt: "Slide 02 presenting wet travertine luxury direction",
      },
      {
        slideNumber: "03",
        title: "Direction 02 — Plaster Blocks & Venetian Shadows",
        image: "/assets/studio/carousels/carousel-02/slide-03.jpg",
        alt: "Slide 03 presenting architectural minimal studio direction",
      },
      {
        slideNumber: "04",
        title: "Direction 03 — Sunlit Morning Vanity Ritual",
        image: "/assets/studio/carousels/carousel-02/slide-04.jpg",
        alt: "Slide 04 presenting lifestyle oak and marble vanity context",
      },
      {
        slideNumber: "05",
        title: "Directions 04 & 05 — Seasonal & Surreal Resin",
        image: "/assets/studio/carousels/carousel-02/slide-05.jpg",
        alt: "Slide 05 contrasting terracotta harvest and conceptual resin compositions",
      },
      {
        slideNumber: "06",
        title: "Overview — Complete Campaign Matrix",
        image: "/assets/studio/carousels/carousel-02/slide-06.jpg",
        alt: "Slide 06 grid comparing source image with all campaign outputs",
      },
    ],
    isPlaceholder: false,
    source: "Designmela Studio Social System Sample",
  },
  // Carousel 03
  {
    id: "car-03",
    number: "C03",
    title: "5 Visual Content Mistakes That Make Brands Look Generic",
    productIndustry: "6-Slide Carousel · Marketing Audit",
    contentKind: "carousel",
    category: "Carousels",
    featuredInAll: true,
    concept:
      "Tactile editorial audit breaking down flat lighting, inconsistent spatial worlds, cluttered props, and static-only feeds with actionable fixes.",
    image: "/assets/studio/carousels/carousel-03/slide-01.jpg",
    aspectRatio: "4/5",
    slides: [
      {
        slideNumber: "01",
        title: "Cover — 5 Visual Content Mistakes",
        image: "/assets/studio/carousels/carousel-03/slide-01.jpg",
        alt: "Carousel 03 cover slide on warm stone surface with product previews",
      },
      {
        slideNumber: "02",
        title: "Mistake 01 — Flat Shadowless Studio Light",
        image: "/assets/studio/carousels/carousel-03/slide-02.jpg",
        alt: "Slide 02 demonstrating directional shadow contrast using VESPERA bottle",
      },
      {
        slideNumber: "03",
        title: "Mistake 02 — Lack of Spatial Consistency",
        image: "/assets/studio/carousels/carousel-03/slide-03.jpg",
        alt: "Slide 03 highlighting disciplined two-material palette pairing",
      },
      {
        slideNumber: "04",
        title: "Mistake 03 — Prop Overload Hiding the Label",
        image: "/assets/studio/carousels/carousel-03/slide-04.jpg",
        alt: "Slide 04 showing negative space and tactile pigment discipline",
      },
      {
        slideNumber: "05",
        title: "Mistakes 04 & 05 — Cropping & Stills vs. Motion",
        image: "/assets/studio/carousels/carousel-03/slide-05.jpg",
        alt: "Slide 05 comparing native vertical framing and still-plus-motion strategy",
      },
      {
        slideNumber: "06",
        title: "Closing — Restraint Creates Authority",
        image: "/assets/studio/carousels/carousel-03/slide-06.jpg",
        alt: "Slide 06 closing summary with Designmela Studio contact details",
      },
    ],
    isPlaceholder: false,
    source: "Designmela Studio Social System Sample",
  },
  // 7 Individual Social Posts (Fictional Brand: SOLÈNE Botanicals)
  {
    id: "sp-01",
    number: "S01",
    title: "Quiet Luminosity — Launch Announcement",
    productIndustry: "SOLÈNE Botanicals · Launch Post",
    contentKind: "social-post",
    category: "Social Media Posts",
    featuredInAll: true,
    concept:
      "High-contrast editorial launch post pairing metallic cream typography with wet limestone hero photography.",
    image: "/assets/studio/social-posts/post-01-launch.jpg",
    aspectRatio: "4/5",
    isPlaceholder: false,
    source: "Designmela Studio Social Creative (SOLÈNE Fictional Brand)",
  },
  {
    id: "sp-02",
    number: "S02",
    title: "Three Drops, Zero Filler — Active Matrix",
    productIndustry: "SOLÈNE Botanicals · Feature Spec",
    contentKind: "social-post",
    category: "Social Media Posts",
    featuredInAll: false,
    concept:
      "Swiss editorial split layout breaking down Olive Squalane, Sea Buckthorn, and Bisabolol alongside architectural shadow photography.",
    image: "/assets/studio/social-posts/post-02-feature.jpg",
    aspectRatio: "4/5",
    isPlaceholder: false,
    source: "Designmela Studio Social Creative (SOLÈNE Fictional Brand)",
  },
  {
    id: "sp-03",
    number: "S03",
    title: "Private Edit — Complimentary Travel Pouch",
    productIndustry: "SOLÈNE Botanicals · Promotional Offer",
    contentKind: "social-post",
    category: "Social Media Posts",
    featuredInAll: false,
    concept:
      "Restrained Deep Charcoal offer card integrating studio gift-with-purchase code without aggressive retail badges.",
    image: "/assets/studio/social-posts/post-03-offer.jpg",
    aspectRatio: "4/5",
    isPlaceholder: false,
    source: "Designmela Studio Social Creative (SOLÈNE Fictional Brand)",
  },
  {
    id: "sp-04",
    number: "S04",
    title: "AM / PM Layering — Educational Guide",
    productIndustry: "SOLÈNE Botanicals · Routine Education",
    contentKind: "social-post",
    category: "Social Media Posts",
    featuredInAll: false,
    concept:
      "Three-step visual skincare routine comparing water hydration, barrier emulsion, and botanical oil lock.",
    image: "/assets/studio/social-posts/post-04-educational.jpg",
    aspectRatio: "4/5",
    isPlaceholder: false,
    source: "Designmela Studio Social Creative (SOLÈNE Fictional Brand)",
  },
  {
    id: "sp-05",
    number: "S05",
    title: "Studio Journal — Why We Designed the Vessel",
    productIndustry: "SOLÈNE Botanicals · Brand Storytelling",
    contentKind: "social-post",
    category: "Social Media Posts",
    featuredInAll: true,
    concept:
      "Packaging craft story highlighting frosted amber UV protection set against sunlight and linen textures.",
    image: "/assets/studio/social-posts/post-05-storytelling.jpg",
    aspectRatio: "4/5",
    isPlaceholder: false,
    source: "Designmela Studio Social Creative (SOLÈNE Fictional Brand)",
  },
  {
    id: "sp-06",
    number: "S06",
    title: "Autumn Edit — Barrier Recovery",
    productIndustry: "SOLÈNE Botanicals · Seasonal Campaign",
    contentKind: "social-post",
    category: "Social Media Posts",
    featuredInAll: false,
    concept:
      "Arched gallery crop set in deep autumn umber tones introducing seasonal lipid skincare.",
    image: "/assets/studio/social-posts/post-06-seasonal.jpg",
    aspectRatio: "4/5",
    isPlaceholder: false,
    source: "Designmela Studio Social Creative (SOLÈNE Fictional Brand)",
  },
  {
    id: "sp-07",
    number: "S07",
    title: "Suspended Clarity — Advertising Key Visual",
    productIndustry: "SOLÈNE Botanicals · Paid Ad Visual",
    contentKind: "social-post",
    category: "Social Media Posts",
    featuredInAll: false,
    concept:
      "Clean typographic ad poster spotlighting translucent resin refraction and concentrated radiance messaging.",
    image: "/assets/studio/social-posts/post-07-concept-ad.jpg",
    aspectRatio: "4/5",
    isPlaceholder: false,
    source: "Designmela Studio Social Creative (SOLÈNE Fictional Brand)",
  },
];

export const studioProjects: StudioProject[] = [
  ...productPhotographyProjects,
  ...brandIdentityProjects,
  ...oneProductProjects,
  ...clientVideoProjects,
  ...ugcVideoProjects,
  ...socialAndCarouselProjects,
];

// Curated subset for the default "All" tab
export const curatedAllProjects: StudioProject[] = studioProjects.filter((p) => p.featuredInAll);

// Minimal homepage showcase: strictly 4 flagship projects representing diverse disciplines
const HOMEPAGE_FEATURED_IDS = ["pp-01", "pp-07", "cv-01", "pp-08"] as const;
export const homepageFeaturedProjects: StudioProject[] = HOMEPAGE_FEATURED_IDS.map((id) =>
  studioProjects.find((p) => p.id === id),
).filter((p): p is StudioProject => Boolean(p));

export function getProjectById(id: string): StudioProject | undefined {
  return studioProjects.find((p) => p.id === id);
}

// =============================================================================
// SECTION 05 — SERVICES ("What We Create")
// =============================================================================
export interface StudioServiceGroup {
  id: string;
  number: string;
  title: string;
  to: "/services/visual-production" | "/services/video-production" | "/services/social-content";
  enquiryValue: "AI Visual Production" | "AI Video Production" | "Social Media & Content";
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
      "Distinctive product and brand imagery developed through thoughtful creative direction and AI-powered production.",
    extendedIntro:
      "We take a single product reference and art-direct cohesive photography across studio packshots, tactile surface flat-lays, campaign visuals and packaging presentations—preserving packaging labels, shape and textures across every shot.",
    items: [
      "AI Product Photography",
      "AI Lifestyle Photography",
      "AI Model Photography",
      "AI Virtual Influencer Imagery",
      "AI E-commerce Product Images",
      "AI Campaign Visuals",
      "AI Conceptual Product Imagery",
      "Product & Packaging Mockups",
      "Seasonal Campaign Visuals",
    ],
    deliverables: [
      "4:5 / 3:4 high-resolution master visuals",
      "Multi-concept lookbook matrices per SKU",
      "Marketplace infographics & packaging suites",
    ],
    media: {
      image: "/assets/studio/product-photography/01-orvea-fragrance.jpg",
      caption: "AI Product Shoot — ORVÉA Extrait de Parfum (Sample Brand)",
      alt: "ORVÉA smoked glass perfume bottle on sunlit warm travertine beside an architectural arch",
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
      "Engaging product videos and creator-style content designed to bring products, people and ideas to life.",
    extendedIntro:
      "Built for mobile vertical viewing where the first second earns attention. We combine scripted presenter hooks, tactile product macro cuts and regional-language storytelling into clean short-form reels and creator-style ads.",
    note: "Focused on short-form product showcases, creator-style AI UGC and social reels. Cinematic multi-scene brand films are currently in development.",
    items: [
      "AI UGC Videos",
      "AI Product Showcase Videos",
      "AI Promotional Videos",
      "AI Virtual Influencer Videos",
      "AI Spokesperson Videos",
      "AI Product Demonstrations",
      "AI ASMR Videos",
      "Short-form Reels & Videos",
    ],
    deliverables: [
      "9:16 vertical MP4 exports (10s–30s)",
      "Multi-hook A/B variation cuts",
      "Frame-accurate custom video posters",
    ],
    media: {
      image: "/assets/studio/video-posters/client-elysore.jpg",
      video: "/assets/studio/client-videos/elysore-candle.mp4#t=0.1",
      poster: "/assets/studio/video-posters/client-elysore.jpg",
      caption: "Vertical Brand Reel — Elysore Artisanal Mandala Candle (10s)",
      alt: "Presenter holding patterned candle tin in soft natural afternoon light",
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
      "Thoughtfully designed content that helps brands maintain a distinctive and consistent visual presence.",
    extendedIntro:
      "Structured multi-slide carousels, typographic feed posts and seasonal edits designed as unified systems rather than disconnected one-off graphics—so every post reinforces brand authority.",
    items: [
      "Social Media Post Design",
      "Carousel Design",
      "Instagram Story Design",
      "Social Media Reels",
      "Monthly Content Packages",
      "Product Launch Content",
      "Brand Campaign Content",
      "Festival & Seasonal Content",
    ],
    deliverables: [
      "4:5 Instagram feed post suites",
      "6-slide educational & story carousels",
      "Coordinated launch & seasonal packs",
    ],
    media: {
      image: "/assets/studio/social-posts/post-01-launch.jpg",
      poster: "/assets/studio/carousels/carousel-01/slide-01.jpg",
      caption: "Social Suite — Editorial Launch Posts & 6-Slide Brand Carousels",
      alt: "SOLÈNE Botanicals launch social post and Designmela Studio strategy carousel",
      isPlaceholder: false,
    },
  },
];
