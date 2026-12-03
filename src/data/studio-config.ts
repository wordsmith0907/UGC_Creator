/**
 * =============================================================================
 * CENTRAL STUDIO CONFIGURATION — Designmela Studio
 * =============================================================================
 * Single source of truth for brand details, verified contact links, Hero ring
 * visuals, "One Product. Multiple Concepts." showcase, Coming Soon, and About.
 * =============================================================================
 */

export const brandConfig = {
  primaryName: "DESIGNMELA",
  secondaryName: "STUDIO",
  fullName: "Designmela Studio",
  parentBrandName: "Designmela",
  parentBrandUrl: "https://designmela.com",
  studioDomain: "https://studio.designmela.com",
  tagline: "Creative possibilities, powered by AI.",
  descriptor: "AI-powered creative production for modern brands.",
  contactEmail: "hello@designmela.com",
  phoneDisplay: "+91 9599320907",
  phoneHref: "tel:+919599320907",
  whatsappHref:
    "https://wa.me/919599320907?text=Hi%20Designmela%20Studio%2C%20I%27d%20like%20to%20discuss%20a%20creative%20project.",
  social: {
    instagramUrl: "https://www.instagram.com/designmela_com/",
    instagramHandle: "@designmela_com",
    isInstagramPlaceholder: false,
  },
  ogImagePlaceholder: "/assets/studio/brand/og-cover.jpg",
  logoDark: "/assets/studio/brand/designmela-studio-logo.webp",
  logoLight: "/assets/studio/brand/designmela-studio-logo-light.webp",
  logoTreatment: "official-transparent-png" as const,
};

export const navigationLinks = [
  { label: "Home", to: "/" as const },
  { label: "Work", to: "/work" as const },
  { label: "Services", to: "/services" as const },
  { label: "Process", to: "/process" as const },
  { label: "About", to: "/about" as const },
] as const;

export interface ServiceNavDepartment {
  id: string;
  label: string;
  to: string;
  links: { label: string; to: string; searchCategory?: string }[];
}

export const flagshipSolutionNav = {
  eyebrow: "COMPLETE CREATIVE SOLUTION",
  label: "Full Brand Launch",
  summary:
    "Product photography, listings, creator-style video, carousels & ad creatives built from one SKU.",
  to: "/services/full-brand-launch" as const,
};

export const serviceNavDepartments: ServiceNavDepartment[] = [
  {
    id: "visual-production",
    label: "Visual Production",
    to: "/services/visual-production",
    links: [
      { label: "AI Product Photography", to: "/services/ai-product-photography" },
      { label: "Consistent Virtual Models", to: "/work/consistent-virtual-models" },
      {
        label: "Concept-Driven Advertising",
        to: "/work",
        searchCategory: "Campaign Concepts",
      },
    ],
  },
  {
    id: "video-production",
    label: "Video Production",
    to: "/services/video-production",
    links: [
      { label: "TikTok AI UGC", to: "/services/tiktok-ai-ugc" },
      { label: "Instagram Reels / UGC", to: "/services/instagram-reels-ugc" },
      { label: "AI Product Video Ads", to: "/services/ai-product-video-ads" },
      { label: "Virtual Influencer Content", to: "/services/virtual-influencer-content" },
    ],
  },
  {
    id: "social-content",
    label: "Social Media & Content",
    to: "/services/social-content",
    links: [
      {
        label: "Social Media Posts",
        to: "/work",
        searchCategory: "Social Content",
      },
      { label: "Carousel Design", to: "/services/carousel-design" },
      { label: "Launch Campaign Content", to: "/services/social-content" },
    ],
  },
];

export type RingPanel =
  { type: "image"; src: string } | { type: "video"; src: string; poster?: string };

export interface HeroShowcaseCard {
  id: string;
  group: 1 | 2;
  kind: "video" | "image" | "rotating-image";
  shape: "portrait-tall" | "portrait" | "square" | "landscape";
  label: string;
  title: string;
  to: string;
  src: string;
  poster?: string;
  webmSrc?: string;
  rotatingImages?: { src: string; alt: string }[];
  alt: string;
}

export const heroShowcaseGroups: { group1: HeroShowcaseCard[]; group2: HeroShowcaseCard[] } = {
  // Group 1 — 4 cards: 3 video cards + 1 static product advertising image card (3:1 video-to-image ratio)
  group1: [
    {
      id: "hero-g1-film",
      group: 1,
      kind: "video",
      shape: "portrait-tall",
      label: "Product Film",
      title: "Elysore Mandala Candle",
      to: "/work/from-brief-to-final-film",
      src: "/assets/studio/hero-loops/hero-elysore-candle.mp4",
      poster: "/assets/studio/video-posters/client-elysore.webp",
      alt: "Elysore artisanal mandala candle commercial film",
    },
    {
      id: "hero-g1-ugc",
      group: 1,
      kind: "video",
      shape: "portrait",
      label: "Creator UGC",
      title: "Skincare Sugar Scrub",
      to: "/work/ugc-01",
      src: "/assets/studio/hero-loops/hero-sugar-scrub.mp4",
      poster: "/assets/studio/video-posters/ugc-01.webp",
      alt: "Creator-style skincare sugar scrub vertical product ad",
    },
    {
      id: "hero-g1-ad",
      group: 1,
      kind: "image",
      shape: "landscape",
      label: "Campaign Concept",
      title: "Solstice Liquid Motion",
      to: "/work/adv-01",
      src: "/assets/studio/product-advertising/01-solstice-liquid-splash.webp",
      alt: "Solstice Botanical Tonic emerald glass bottle suspended in sparkling liquid splash wave",
    },
    {
      id: "hero-g1-editorial-motion",
      group: 1,
      kind: "video",
      shape: "square",
      label: "Editorial Motion",
      title: "Luminous Surface Study",
      to: "/work/pf-01",
      src: "/assets/studio/hero-loops/hero-luminous.mp4",
      webmSrc: "/assets/studio/hero-loops/hero-luminous.webm",
      poster: "/ringview/1-poster.webp",
      alt: "Minimalist iridescent bubble beauty motion study",
    },
  ],
  // Group 2 — 3 cards: 2 video cards + 1 subtle rotating image card (2:1 video-to-image ratio)
  group2: [
    {
      id: "hero-g2-rotating",
      group: 2,
      kind: "rotating-image",
      shape: "portrait",
      label: "Multi-Concept",
      title: "SOLÈNE Directions",
      to: "/work/one-product-multiple-concepts",
      src: "/assets/studio/one-product-multiple-concepts/01-luxury-travertine.webp",
      rotatingImages: [
        {
          src: "/assets/studio/one-product-multiple-concepts/01-luxury-travertine.webp",
          alt: "SOLÈNE Serum in wet travertine luxury setting",
        },
        {
          src: "/assets/studio/product-advertising/02-solene-botanical-scale.webp",
          alt: "SOLÈNE Serum scaled monumentally inside dewy botanical leaves",
        },
        {
          src: "/assets/studio/one-product-multiple-concepts/05-conceptual-prism.webp",
          alt: "SOLÈNE Serum poised on translucent amber resin prism",
        },
      ],
      alt: "SOLÈNE Botanical Serum rotating across luxury, exaggerated scale and conceptual sets",
    },
    {
      id: "hero-g2-gifting",
      group: 2,
      kind: "video",
      shape: "landscape",
      label: "Commercial Reel",
      title: "Dawnsil Giftware",
      to: "/work/cv-01",
      src: "/assets/studio/hero-loops/hero-dawnsil.mp4",
      poster: "/assets/studio/video-posters/client-dawnsil-01.webp",
      alt: "Dawnsil corporate metallic cup gift set vertical commercial",
    },
    {
      id: "hero-g2-sunlight",
      group: 2,
      kind: "video",
      shape: "portrait-tall",
      label: "Beauty Film",
      title: "Golden-Hour Direction",
      to: "/work/pf-02",
      src: "/assets/studio/hero-loops/hero-solar.mp4",
      poster: "/ringview/3-poster.webp",
      alt: "Warm golden-hour editorial portrait film",
    },
  ],
};

export const heroConfig: {
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCta: { label: string; to: "/work" };
  secondaryCta: { label: string; to: "/contact" };
  ringPanels: RingPanel[];
} = {
  eyebrow: "AI-POWERED CREATIVE PRODUCTION STUDIO",
  headline: "Creative possibilities, powered by AI.",
  subheadline:
    "We transform products and ideas into distinctive visuals, engaging videos and creative content for modern brands.",
  primaryCta: {
    label: "Explore Our Work",
    to: "/work",
  },
  secondaryCta: {
    label: "Start a Project",
    to: "/contact",
  },
  ringPanels: [
    {
      type: "image",
      src: "/assets/studio/product-photography/01-orvea-fragrance.webp",
    },
    {
      type: "video",
      src: "/assets/studio/hero-loops/hero-elysore-candle.mp4",
      poster: "/assets/studio/video-posters/client-elysore.webp",
    },
    {
      type: "image",
      src: "/assets/studio/product-advertising/01-solstice-liquid-splash.webp",
    },
    {
      type: "video",
      src: "/assets/studio/hero-loops/hero-sugar-scrub.mp4",
      poster: "/assets/studio/video-posters/ugc-01.webp",
    },
    {
      type: "image",
      src: "/assets/studio/product-photography/04-sculptural-gold-jewellery.webp",
    },
    {
      type: "video",
      src: "/assets/studio/hero-loops/hero-luminous.mp4",
      poster: "/ringview/1-poster.webp",
    },
    {
      type: "image",
      src: "/assets/studio/product-photography/03-koto-matcha.webp",
    },
    {
      type: "video",
      src: "/assets/studio/hero-loops/hero-solar.mp4",
      poster: "/ringview/3-poster.webp",
    },
  ],
};

export interface ConceptVariation {
  id: string;
  number: string;
  title: string;
  environment: string;
  useCase: string;
  directionNote: string;
  image: string;
  alt: string;
  isPlaceholder: boolean;
}

/**
 * SECTION 04 — Signature Feature: "One Product. Multiple Concepts."
 * Fictional demonstration brand: SOLÈNE Botanical Serum (30ml frosted amber dropper)
 */
export const oneProductShowcase = {
  eyebrow: "SIGNATURE CAPABILITY",
  heading: "One Product. Multiple Concepts.",
  description:
    "One product. Endless creative directions. We transform a single product image into a collection of distinctive visuals designed to give your brand more ways to communicate.",
  ctaLabel: "Explore What's Possible",
  originalProduct: {
    label: "00 — Original Product Input",
    title: "SOLÈNE Botanical Serum · 30 ml",
    note: "Single neutral cyclorama packshot — bottle silhouette, anodized matte collar, cream paper stock and typography kept identical across every environment.",
    image: "/assets/studio/one-product-multiple-concepts/00-original-product.webp",
    alt: "SOLÈNE Botanical Serum 30ml amber dropper bottle photographed on neutral off-white cyclorama background",
    isPlaceholder: false,
  },
  concepts: [
    {
      id: "concept-luxury",
      number: "01",
      title: "Premium Luxury Campaign",
      environment: "Wet Travertine Plinth · Golden-Hour Caustics",
      useCase: "Flagship Hero & Launch Banner",
      directionNote:
        "Sculptural porous limestone washed with shallow water ripples and warm amber refraction to anchor flagship campaign presence.",
      image: "/assets/studio/one-product-multiple-concepts/01-luxury-travertine.webp",
      alt: "SOLÈNE Botanical Serum standing on wet travertine limestone in warm golden sunlight",
      isPlaceholder: false,
    },
    {
      id: "concept-editorial",
      number: "02",
      title: "Minimal Editorial Photography",
      environment: "Sage Slate & Cream Plaster · Venetian Shadows",
      useCase: "E-Commerce Lookbook & PDP",
      directionNote:
        "Architectural blocks paired with diagonal daylight slats and cast eucalyptus silhouettes for calm, structured storytelling.",
      image: "/assets/studio/one-product-multiple-concepts/02-minimal-editorial.webp",
      alt: "SOLÈNE Botanical Serum on minimalist sage slate and cream plaster architectural podiums",
      isPlaceholder: false,
    },
    {
      id: "concept-lifestyle",
      number: "03",
      title: "Lifestyle Vanity Context",
      environment: "Sunlit Oak & Marble Tray · Oatmeal Linen",
      useCase: "Paid Social & Organic Discovery",
      directionNote:
        "Authentic morning bathroom ritual setting connecting texture, natural fabric, and daily skincare application.",
      image: "/assets/studio/one-product-multiple-concepts/03-lifestyle-vanity.webp",
      alt: "SOLÈNE Botanical Serum resting on an oak and marble morning vanity tray beside folded oatmeal linen",
      isPlaceholder: false,
    },
    {
      id: "concept-seasonal",
      number: "04",
      title: "Seasonal Harvest Campaign",
      environment: "Terracotta Stone · Dried Olive & Golden Drops",
      useCase: "Autumn / Festive Collection",
      directionNote:
        "Earthy spiced light and warm botanical branches transitioning the exact same SKU into a seasonal retail edit.",
      image: "/assets/studio/one-product-multiple-concepts/04-autumn-harvest.webp",
      alt: "SOLÈNE Botanical Serum styled on terracotta slab with dried olive branches and amber serum droplets",
      isPlaceholder: false,
    },
    {
      id: "concept-conceptual",
      number: "05",
      title: "Conceptual Resin Composition",
      environment: "Translucent Resin Wedge · Suspended Droplets",
      useCase: "High-Impact Ad Creative",
      directionNote:
        "Deep charcoal atmosphere with suspended liquid spheres showcasing clarity and formula potency without distracting props.",
      image: "/assets/studio/one-product-multiple-concepts/05-conceptual-prism.webp",
      alt: "SOLÈNE Botanical Serum balanced on translucent amber resin prism with suspended liquid droplets",
      isPlaceholder: false,
    },
    {
      id: "concept-botanical",
      number: "06",
      title: "Botanical Advertising Visual",
      environment: "Cream Terrazzo Podium · Dew-Kissed Leaves",
      useCase: "Social Promotion & Retail Posters",
      directionNote:
        "Fresh dappled light and crisp botanical framing highlighting plant-derived origin for retail and social promos.",
      image: "/assets/studio/one-product-multiple-concepts/06-botanical-terrazzo.webp",
      alt: "SOLÈNE Botanical Serum on cream terrazzo podium framed by dew-kissed sage botanical leaves",
      isPlaceholder: false,
    },
  ] satisfies ConceptVariation[],
};

export const comingSoonConfig = {
  eyebrow: "LOOKING AHEAD",
  statusLabel: "COMING SOON",
  heading: "Beyond the Frame.",
  description:
    "We're exploring more ambitious ways to bring products and brand stories to life through advanced AI-powered production.",
  capabilities: [
    {
      id: "future-films",
      index: "FUTURE 01",
      title: "AI Brand Storytelling Films",
      description:
        "Narrative-driven brand films, emotional storytelling and cinematic visual campaigns.",
      status: "In Development",
    },
    {
      id: "future-commercials",
      index: "FUTURE 02",
      title: "Advanced Product Commercials",
      description:
        "Complex product advertisements involving multiple scenes, detailed creative direction and cinematic execution.",
      status: "In Development",
    },
  ],
};

export const aboutConfig = {
  eyebrow: "BEHIND THE CREATION · INDIA-BASED GLOBAL STUDIO",
  heading: "Technology creates possibilities. Creative direction makes the difference.",
  internationalPositioning: "India-based creative production. Working with brands worldwide.",
  paragraphs: [
    "At Designmela Studio, we combine creative thinking, visual design and AI-powered production from our studio base in India to help modern brands across the US, UK, Canada, Australia, UAE and globally present their products distinctively.",
    "From AI product imagery, virtual character systems and creator-style vertical videos to specialised carousel storytelling, our focus remains thoughtful creative direction, visual consistency and purposeful execution—never generic automation.",
    "Whether you are scoping a single launch campaign or recurring creative deliverables, international briefs and custom project quotes are discussed directly during the enquiry process.",
  ],
  ctaLabel: "Explore Our Work",
  ctaHref: "/work",
  principles: [
    {
      index: "01",
      title: "Creative Direction First",
      detail:
        "Every image or reel begins with visual thinking—proportion, light quality, surface palette and commercial intent—before any model runs.",
    },
    {
      index: "02",
      title: "Product Fidelity",
      detail:
        "Proportions, label typography, finishes and colourways stay locked and unmistakable from source packshot through every campaign environment.",
    },
    {
      index: "03",
      title: "Purposeful Execution",
      detail:
        "We build cohesive visual systems across photography, vertical video and social formats so brands look consistent everywhere they show up.",
    },
  ],
  visuals: {
    primary: {
      image: "/assets/studio/product-photography/01-orvea-fragrance.webp",
      alt: "ORVÉA luxury fragrance flacon sculpted in natural sunlight on warm travertine",
      isPlaceholder: false,
    },
    secondary: {
      image: "/assets/studio/one-product-multiple-concepts/02-minimal-editorial.webp",
      alt: "SOLÈNE botanical serum architectural studio direction study",
      isPlaceholder: false,
    },
  },
};

export const contactConfig = {
  collapsedEyebrow: "PROJECT ENQUIRY · GLOBAL REMOTE COLLABORATION",
  collapsedHeading: "Have something in mind?",
  collapsedSubtext:
    "India-based creative production. Working with brands worldwide across visual campaigns, AI UGC video and social storytelling.",
  ctaLabel: "START A PROJECT",
  expandedEyebrow: "START A PROJECT · WORLDWIDE ENQUIRIES",
  expandedHeading: "Let's shape your next visual story.",
  expandedSubtext:
    "India-based creative production, collaborating remotely with brands across the US, UK, Canada, Australia, UAE and beyond. Custom international project quotes are tailored per brief via email or WhatsApp (+91 9599320907).",
  serviceOptions: [
    "Full Brand Launch",
    "TikTok AI UGC Videos",
    "Instagram Reels UGC",
    "AI Product Video Ads",
    "Virtual Influencer Content",
    "AI Product Photography",
    "Carousel Design",
    "One Product, Multiple Concepts",
    "AI Visual Production",
    "AI Video Production",
    "Social Media & Content",
    "Something Else",
  ] as const,
  launchStageOptions: [
    "Pre-launch concept / new SKU",
    "Launching soon (upcoming release)",
    "Already launched — refreshing creative",
  ] as const,
  neededAssetsOptions: [
    "Product Photography",
    "E-Commerce Listing Images",
    "AI UGC Videos",
    "Product Films",
    "Social Posts & Carousels",
    "Advertising Creative Variations",
  ] as const,
  assetQuantityOptions: [
    "Focused launch suite (~10–15 assets)",
    "Complete multi-format launch (~20–35 assets)",
    "Extended seasonal ecosystem (40+ assets)",
    "Custom quantity — let's scope together",
  ] as const,
  existingPhotographyOptions: [
    "Yes — clean product packshots ready",
    "Partial / casual product photos only",
    "Starting from packaging artwork or physical product description",
  ] as const,
  targetPlatformOptions: [
    "TikTok",
    "Instagram Reels & Feed",
    "Paid Social (Meta)",
    "E-Commerce Listings (Amazon / Shopify)",
    "Retail & Campaign Lookbooks",
  ] as const,
  countryOptions: [
    "United States",
    "United Kingdom",
    "Canada",
    "Australia",
    "United Arab Emirates",
    "India",
    "Singapore",
    "Germany / Europe",
    "Other",
  ] as const,
  budgetOptions: [
    "Exploring / Not sure yet",
    "Under $500 (Single Sprint / Test Concept)",
    "$500 – $1,500 (Focused Campaign Pack)",
    "$1,500 – $3,500 (Multi-Format Production)",
    "$3,500+ (Ongoing Creative Ecosystem)",
    "Discuss Custom International Quote",
  ] as const,
  communicationOptions: ["Email", "WhatsApp (+91 9599320907)", "Intro Video Call"] as const,
};

// =============================================================================
// SIGNATURE EXPERIENCES INDEX & PROCESS / WORKFLOW CONFIGURATION
// =============================================================================
export const signatureExperiencesConfig = [
  {
    id: "exp-virtual",
    number: "01",
    title: "Consistent Virtual Characters",
    summary:
      "One synthetic model keeping identical facial proportions across multi-angle sheets, outfits, product campaigns and creator framing.",
    to: "/work/consistent-virtual-models" as const,
    image: "/assets/studio/virtual-models/03-aanya-skincare-campaign.webp",
    alt: "Virtual model Aanya holding SOLÈNE Botanical Serum bottle in morning vanity light",
    ctaLabel: "Explore Virtual Model Ecosystem",
  },
  {
    id: "exp-opc",
    number: "02",
    title: "One Product, Multiple Concepts",
    summary:
      "How a single studio packshot expands into six cohesive campaign worlds without altering packaging, glass tone or label typography.",
    to: "/work/one-product-multiple-concepts" as const,
    image: "/assets/studio/one-product-multiple-concepts/01-luxury-travertine.webp",
    alt: "SOLÈNE Botanical Serum on sunlit wet travertine limestone",
    ctaLabel: "Explore Concept Variations",
  },
  {
    id: "exp-process",
    number: "03",
    title: "Inside the Creative Process",
    summary:
      "Interactive seven-node production canvas tracing a brief through moodboard, storyboard, scene lighting, motion and final delivery.",
    to: "/process" as const,
    image: "/assets/studio/workflow/process-moodboard.webp",
    alt: "Overhead creative direction moodboard with travertine, slate, amber glass and olive sprig",
    ctaLabel: "Inspect Interactive Canvas",
  },
  {
    id: "exp-film",
    number: "04",
    title: "From Brief to Final Film",
    summary:
      "A complete short-form vertical ad breakdown from strategic brief and sequential storyboard beats to the finished playable film.",
    to: "/work/from-brief-to-final-film" as const,
    image: "/assets/studio/workflow/elysore-beat-03.webp",
    alt: "Close-up frame lighting the Elysore mandala candle wick in sunlit interior",
    ctaLabel: "Watch Film Case Study",
  },
  {
    id: "exp-product-to-video",
    number: "05",
    title: "Product Image to Storyboard to Video",
    summary:
      "How one product reference image is planned across a multi-frame creative storyboard and directed into a finished vertical ad or UGC spot.",
    to: "/work/from-product-image-to-video" as const,
    image: "/assets/studio/product-to-video/02-jewelry-storyboard-sheet.webp",
    alt: "5-panel creative storyboard directing an 18k gold bracelet stack from cuff packshot to wrist try-on",
    ctaLabel: "Explore 3-Stage Showcase",
  },
] as const;

export const processStages = [
  {
    step: "01",
    title: "Discover",
    summary:
      "Understand the product, audience, channels and visual gaps before generating a single frame.",
    detail:
      "We review your product packshots, brand guidelines, packaging typography and commercial goals—translating open briefs into concrete creative requirements.",
    deliverable: "Creative Brief & Product Reference Lock",
  },
  {
    step: "02",
    title: "Direct",
    summary: "Define lighting logic, material palette, camera framing and concept directions.",
    detail:
      "Rather than rolling random prompts, we establish a deliberate visual language: stone textures, shadow angles, talent wardrobe and narrative beat structure.",
    deliverable: "Moodboard, Palette & Shot Architecture",
  },
  {
    step: "03",
    title: "Produce",
    summary:
      "Generate, composite and refine stills, vertical video sequences and multi-slide systems.",
    detail:
      "Iterative AI generation paired with manual art direction keeps product proportions, colour accuracy and textures cohesive across every frame and cut.",
    deliverable: "Refined Key Visuals & Vertical Video Cuts",
  },
  {
    step: "04",
    title: "Deliver",
    summary:
      "Export platform-ready aspect ratios for web, e-commerce listings and social distribution.",
    detail:
      "Assets arrive organised by placement—crisp portrait crops for Meta & Instagram, clean 4:5 carousel decks, and high-resolution master files ready to publish.",
    deliverable: "Production-Ready Campaign Package",
  },
] as const;

export interface WorkflowNode {
  id: string;
  step: string;
  label: string;
  role: string;
  headline: string;
  summary: string;
  decisions: string[];
  mediaType: "image" | "video" | "comparison";
  image: string;
  secondaryImage?: string;
  video?: string;
  caption: string;
}

export const creativeWorkflowNodes: WorkflowNode[] = [
  {
    id: "brief",
    step: "01",
    label: "Product / Brief",
    role: "SOURCE & OBJECTIVE",
    headline: "Start with an un-retouched product packshot and a clear commercial goal.",
    summary:
      "Every studio workflow begins by locking physical product geometry—here, SOLÈNE Botanical Serum (a fictional 30 ml frosted amber glass dropper bottle)—alongside the campaign objective: launch six distinct visual contexts from one SKU.",
    decisions: [
      "Lock bottle silhouette, matte anodized dropper collar and serif cream paper label",
      "Define placement formats: 4:5 paid social, 3:4 editorial lookbook, and vertical reels",
      "Establish visual consistency rules so the bottle never morphs across scenes",
    ],
    mediaType: "image",
    image: "/assets/studio/one-product-multiple-concepts/00-original-product.webp",
    caption:
      "01 Input Reference — Neutral cyclorama source photograph preserving label & geometry.",
  },
  {
    id: "concept",
    step: "02",
    label: "Creative Concept",
    role: "DIRECTION & POSITIONING",
    headline:
      "Translate a flat packshot into defined art directions built around contrast and light.",
    summary:
      "Instead of generic decorative backgrounds, we anchor each concept in a physical material pairing—pairing architectural limestone with shallow water caustics for flagship positioning, and slate plinths for lookbook clarity.",
    decisions: [
      "Contrast translucent amber glass against cool sage slate and porous beige travertine",
      "Script low-angle 3 PM sunlight so caustic reflections run behind the label naturally",
      "Separate flagship launch mood from daily routine and seasonal variations",
    ],
    mediaType: "comparison",
    image: "/assets/studio/one-product-multiple-concepts/01-luxury-travertine.webp",
    secondaryImage: "/assets/studio/one-product-multiple-concepts/02-minimal-editorial.webp",
    caption: "02 Concept Pair — Flagship travertine direction vs. minimal architectural slate.",
  },
  {
    id: "moodboard",
    step: "03",
    label: "Moodboard & References",
    role: "MATERIALITY & LIGHT",
    headline:
      "Curate surface textures, glass density studies and shadow angles before scene generation.",
    summary:
      "We assemble a tangible materiality reference board—pitted limestone, honed slate, raw linen, dried olive foliage and beveled amber glass—testing how warm diagonal window slats interact with each texture.",
    decisions: [
      "Balance matte absorbent linen & travertine against glossy serum caustics",
      "Restrict colour temperatures to Warm Ivory, Charcoal and muted botanical sage",
      "Preserve negative space in top corners for editorial headline lockups",
    ],
    mediaType: "image",
    image: "/assets/studio/workflow/process-moodboard.webp",
    caption:
      "03 Generated Moodboard — Surface swatches, amber glass refraction and directional slats.",
  },
  {
    id: "storyboard",
    step: "04",
    label: "Storyboard",
    role: "SEQUENTIAL FRAMING",
    headline:
      "Sequence environment, hero reveal, tactile texture and human interaction beat by beat.",
    summary:
      "Four coordinated frames map the visual rhythm: establishing sunlit texture, revealing the anchored bottle on wet stone, cutting to a macro dropper bead, and closing with human scale on an oak vanity tray.",
    decisions: [
      "Maintain continuous golden-hour colour grading across wide, macro and hand shots",
      "Keep label readable during hero placement while using depth in close-ups",
      "Design seamless transitions suitable for static carousels or vertical motion",
    ],
    mediaType: "image",
    image: "/assets/studio/workflow/process-storyboard.webp",
    caption:
      "04 Generated 2×2 Storyboard — Sunlit surface, hero reveal, pipette drop and lifestyle reach.",
  },
  {
    id: "production",
    step: "05",
    label: "Scene Production",
    role: "LIGHTING & COMPOSITING",
    headline: "Dial camera focal length, rim diffusion and specular wrap onto the true product.",
    summary:
      "Controlled dual-diffuser studio lighting prevents harsh plastic glare on dark amber glass while carving crisp highlights along the glass shoulders and anodized dropper collar.",
    decisions: [
      "Place soft rim fill slightly behind camera plane to illuminate internal serum amber glow",
      "Match cast shadow softness to the chosen stone surface porosity",
      "Inspect 100% crop clarity on label typography and glass edge seams",
    ],
    mediaType: "image",
    image: "/assets/studio/workflow/process-bts-lighting.webp",
    caption:
      "05 Generated Scene Study — Diffuser placement and rim lighting geometry around amber glass.",
  },
  {
    id: "video-sequence",
    step: "06",
    label: "Video Sequence",
    role: "MOTION & PACING",
    headline: "Extend the visual direction into vertical motion scenes with tactile pacing.",
    summary:
      "Static art direction translates directly into vertical 9:16 video beats: an opening human hold in natural window light flowing smoothly into close-up lid removal and product-in-hand texture shots.",
    decisions: [
      "Open on relatable human contact within the first 0.8 seconds for vertical feeds",
      "Match keyframe exposure and warm indoor shadow density across cuts",
      "Honest breakdown note: live video below illustrates finished studio vertical motion output",
    ],
    mediaType: "video",
    image: "/assets/studio/video-posters/client-elysore.webp",
    video: "/assets/studio/client-videos/elysore-candle.mp4#t=0.1",
    caption:
      "06 Playable Motion Sample — Elysore vertical studio reel (click play to preview motion pacing).",
  },
  {
    id: "final",
    step: "07",
    label: "Final Creative",
    role: "LAUNCH DELIVERABLES",
    headline:
      "Deliver unified campaign photography, social cards and motion formats from one system.",
    summary:
      "The finished production package pairs hero still photography, social launch typography and carousel slides—ensuring every touchpoint across website, PDP and Instagram shares one unmistakable visual standard.",
    decisions: [
      "Export coordinated 3:4 lookbook masters, 4:5 social launch cards and carousel slides",
      "Keep clean margin breathing room for headlines without covering product details",
      "Organise deliverables for immediate brand campaign rollout",
    ],
    mediaType: "comparison",
    image: "/assets/studio/social-posts/post-01-launch.webp",
    secondaryImage: "/assets/studio/carousels/carousel-01/slide-01.webp",
    caption:
      "07 Final Output Suite — Coordinated social launch post & 6-slide editorial deck cover.",
  },
];

export const filmCaseStudyData = {
  eyebrow: "SIGNATURE EXPERIENCE 03 · SHORT-FORM FILM CASE STUDY",
  title: "From Brief to Final Film",
  subtitle:
    "How strategic creative direction turns a simple product brief into a cohesive vertical film.",
  projectName: "Elysore — Artisanal Mandala Candle Campaign",
  classificationNote:
    "Completed vertical studio production featuring real playable footage alongside a structured creative direction breakdown.",
  videoSrc: "/assets/studio/client-videos/elysore-candle.mp4",
  videoPoster: "/assets/studio/workflow/elysore-beat-01.webp",
  moodboardImage: "/assets/studio/workflow/elysore-moodboard.webp",
  brief: {
    product: "Hand-poured botanical soy wax candle housed in a reusable mandala-patterned tin.",
    audience:
      "Design-conscious home & gifting shoppers discovering products on mobile vertical feeds.",
    objective:
      "Create a 10-second sensory reel that introduces human scale immediately, highlights the detailed tin lid reveal, and resolves on a warm, glowing closing packshot.",
  },
  direction: {
    concept:
      "Un-rushed winter afternoon ritual—warm oak textures colliding with intricate folk colour.",
    lighting: "Low-angle window key light paired with warm practical bokeh background glow.",
    palette: [
      "Cream Knit (#F4F1E9)",
      "Mandala Saffron (#E0A833)",
      "Crimson Accent (#A93338)",
      "Brushed Oak (#9E714B)",
    ],
    continuityRules: [
      "Preserve exact mandala geometric motif across presenter hold, unlidding and burning shots",
      "Keep knit cardigan palette warm cream/burgundy to echo the tin illustration",
      "Maintain consistent late-afternoon tabletop shadow direction across every cut",
    ],
  },
  storyboardBeats: [
    {
      beat: "01 · Opening Hook (0.0s – 2.2s)",
      title: "Human Scale & Tin Hold",
      description:
        "Presenter holds the sealed mandala candle tin in natural window light—giving instant scale and human warmth before a word is spoken.",
      camera: "Medium Portrait · 50mm f/2.0 · Eye-level",
      image: "/assets/studio/workflow/elysore-beat-01.webp",
    },
    {
      beat: "02 · Product Reveal (2.2s – 4.2s)",
      title: "Tactile Lid Lift",
      description:
        "Tight macro frame of two hands lifting the patterned lid to expose smooth cream wax and clean cotton wick centred inside.",
      camera: "Close-Up Detail · 85mm · 35° Tabletop Angle",
      image: "/assets/studio/workflow/elysore-beat-02.webp",
    },
    {
      beat: "03 · Sensory Peak (4.2s – 6.8s)",
      title: "Wooden Match Ignition",
      description:
        "Slow, tactile ignition moment—wooden match touching the wick as golden flame blooms and catches the embossed tin rim.",
      camera: "Tight Macro · Soft Window Backlight",
      image: "/assets/studio/workflow/elysore-beat-03.webp",
    },
    {
      beat: "04 · Closing Product Shot (6.8s – 10.0s)",
      title: "Lit Tabletop Packshot",
      description:
        "Settled hero composition showing the glowing flame centered in frame with lid resting casually beside it and subtle evening bokeh behind.",
      camera: "Static Hero Lock-Off · Shallow DOF",
      image: "/assets/studio/workflow/elysore-beat-04.webp",
    },
  ],
  productionNote:
    "Because external generative video synthesis APIs (such as Veo, Runway or Kling) are not connected in this environment, the player below presents the finished studio-produced Elysore vertical film (.mp4) alongside bespoke storyboard beat analysis rather than fabricating unverified API video clips.",
};

// =============================================================================
// CREATIVE CAPABILITIES — HOMEPAGE SHOWCASE & DEDICATED ECOSYSTEMS
// =============================================================================
export interface CreativeCapabilityItem {
  id: string;
  number: string;
  badge?: "Signature capability";
  title: string;
  supportingCopy: string;
  disclosure: string;
  to: string;
  ctaLabel: string;
  mediaKind:
    "character-suite" | "concept-triptych" | "opc-split" | "carousel-spread" | "video-loop";
  primaryImage: string;
  primaryAlt: string;
  secondaryImages?: { src: string; alt: string; label?: string }[];
  videoSrc?: string;
  videoWebm?: string;
  videoPoster?: string;
}

export const creativeCapabilitiesConfig: CreativeCapabilityItem[] = [
  {
    id: "cap-virtual-characters",
    number: "01",
    badge: "Signature capability",
    title: "Consistent Virtual Characters",
    supportingCopy: "One recognisable character. Multiple scenes, campaigns and content formats.",
    disclosure: "Designmela Studio Concept · Virtual AI-Generated Model (Aanya)",
    to: "/work/consistent-virtual-models",
    ctaLabel: "Explore Character Ecosystem",
    mediaKind: "character-suite",
    primaryImage: "/assets/studio/virtual-models/01-aanya-turnaround.webp",
    primaryAlt:
      "Three-angle turnaround identity sheet of virtual model Aanya across front, profile and three-quarter studio views",
    secondaryImages: [
      {
        src: "/assets/studio/virtual-models/02-aanya-expressions-outfits.webp",
        alt: "Aanya expressing candid laughter in sage blazer vs poised editorial look in charcoal knit",
        label: "Expressions & Outfits",
      },
      {
        src: "/assets/studio/virtual-models/03-aanya-skincare-campaign.webp",
        alt: "Aanya holding SOLÈNE amber dropper serum in warm sunlit vanity photography",
        label: "Beauty Campaign",
      },
      {
        src: "/assets/studio/virtual-models/04-aanya-lifestyle-social.webp",
        alt: "Aanya at sunny stone table beside KOTO ceremonial matcha tin and iced latte",
        label: "Social Lifestyle",
      },
    ],
  },
  {
    id: "cap-concept-advertising",
    number: "02",
    title: "Concept-Driven Advertising",
    supportingCopy: "Unexpected ideas, imaginative visuals and product stories that stand out.",
    disclosure: "Designmela Studio Concept Work · Fictional Campaign Studies",
    to: "/work?category=Campaign%20Concepts",
    ctaLabel: "Explore Campaign Concepts",
    mediaKind: "concept-triptych",
    primaryImage: "/assets/studio/product-advertising/01-solstice-liquid-splash.webp",
    primaryAlt:
      "SOLSTICE Botanical Tonic bottle hovering amidst sculpted water splash and citrus slices",
    secondaryImages: [
      {
        src: "/assets/studio/product-advertising/06-aurel-acoustic-exploded.webp",
        alt: "Exploded aluminum headphones revealing copper coils and acoustic chamber inside limestone arch",
        label: "Exploded Tech",
      },
      {
        src: "/assets/studio/product-advertising/04-orvea-surreal-arch.webp",
        alt: "ORVÉA fragrance flacon suspended with drifting silk before sunlit colonnade water",
        label: "Surreal Scent",
      },
    ],
  },
  {
    id: "cap-one-product",
    number: "03",
    badge: "Signature capability",
    title: "One Product, Multiple Concepts",
    supportingCopy: "One product. Multiple creative directions. One consistent identity.",
    disclosure: "Designmela Studio Concept Work · Single-SKU Fidelity System",
    to: "/work/one-product-multiple-concepts",
    ctaLabel: "Compare 6 Concept Worlds",
    mediaKind: "opc-split",
    primaryImage: "/assets/studio/one-product-multiple-concepts/00-original-product.webp",
    primaryAlt: "Unmodified SOLÈNE 30ml amber serum reference packshot",
    secondaryImages: [
      {
        src: "/assets/studio/one-product-multiple-concepts/01-luxury-travertine.webp",
        alt: "SOLÈNE Serum styled on wet architectural travertine pedestal",
        label: "Luxury",
      },
      {
        src: "/assets/studio/one-product-multiple-concepts/06-botanical-terrazzo.webp",
        alt: "SOLÈNE Serum nestled in dewy cream terrazzo & botanicals",
        label: "Botanical",
      },
      {
        src: "/assets/studio/one-product-multiple-concepts/05-conceptual-prism.webp",
        alt: "SOLÈNE Serum in amber light refraction and suspended droplets",
        label: "Prism",
      },
    ],
  },
  {
    id: "cap-carousel-storytelling",
    number: "04",
    title: "Creative Carousel Storytelling",
    supportingCopy:
      "Ideas and products transformed into engaging visual stories, one slide at a time.",
    disclosure: "Designmela Studio Sample Work · Multi-Slide Editorial Decks",
    to: "/services/carousel-design",
    ctaLabel: "Open Carousel Previewer",
    mediaKind: "carousel-spread",
    primaryImage: "/assets/studio/carousels/carousel-01/slide-01.webp",
    primaryAlt: "Cover slide of Strategy Deck: Why Your Product Needs Better Visual Content",
    secondaryImages: [
      {
        src: "/assets/studio/carousels/carousel-01/slide-04.webp",
        alt: "Fourth narrative frame highlighting tactile lighting and typography hierarchy",
        label: "Slide 04 · Craft",
      },
      {
        src: "/assets/studio/carousels/carousel-02/slide-01.webp",
        alt: "Product storytelling deck cover showcasing five concepts from one serum bottle",
        label: "Deck 02 · Cover",
      },
    ],
  },
  {
    id: "cap-product-films",
    number: "05",
    title: "AI-Powered Product Films",
    supportingCopy: "From striking product showcases to cinematic visual storytelling.",
    disclosure: "Finished Studio Films & Motion Studies · Multi-Scene Spots Coming Soon",
    to: "/work?category=Product%20Films",
    ctaLabel: "Browse Product Films",
    mediaKind: "video-loop",
    primaryImage: "/assets/studio/video-posters/client-elysore.webp",
    primaryAlt: "Elysore Mandala Candle sunlit product commercial film frame",
    videoSrc: "/assets/studio/hero-loops/hero-elysore-candle.mp4",
    videoPoster: "/assets/studio/video-posters/client-elysore.webp",
  },
];

export interface VirtualCharacterFrame {
  id: string;
  code: string;
  formatTag: string;
  title: string;
  caption: string;
  consistencyDetails: string;
  image: string;
  aspectRatio: "3/2" | "3/4" | "9/16";
  alt: string;
}

export const virtualCharacterEcosystemData = {
  characterName: "Aanya",
  disclosureBadge: "VIRTUAL AI-GENERATED CHARACTER · DESIGNMELA STUDIO CONCEPT",
  eyebrow: "CAPABILITY 01 · CONSISTENT VIRTUAL CHARACTERS",
  title: "One Recognisable Identity Across Every Campaign Format.",
  intro:
    "Most AI imagery breaks down across angles—subtle facial shifts, shifting eye proportions, or altered complexions erode audience trust. We lock core character geometry first across a multi-view studio sheet before directing her seamlessly across wardrobe changes, product photography, creator-style vertical frames, and social storytelling.",
  identitySpecs: [
    {
      label: "ANATOMICAL ANCHOR",
      value:
        "Locked almond brown eyes, arched brows, narrow nose bridge & right-cheek beauty marks",
    },
    {
      label: "BRAND PROP INTEGRATION",
      value:
        "Interacts naturally with locked SOLÈNE Serum & KOTO Matcha SKUs without label distortion",
    },
    {
      label: "ETHICAL DISCLOSURE",
      value:
        "100% synthetic virtual character built for Designmela Studio demonstration—no real person depicted",
    },
  ],
  frames: [
    {
      id: "vm-turnaround",
      code: "01 · IDENTITY SHEET",
      formatTag: "Front · Side Profile · 3/4",
      title: "Multi-Angle Architectural Turnaround",
      caption:
        "Straight-on, 90-degree right profile, and serene three-quarter studio portrait under even daylight—establishing bone structure and proportions prior to scene generation.",
      consistencyDetails: "Locked neutral Warm Stone knit, sleek low bun, right-cheek marks.",
      image: "/assets/studio/virtual-models/01-aanya-turnaround.webp",
      aspectRatio: "3/2" as const,
      alt: "Turnaround studio reference sheet showing virtual model Aanya in front, profile and three-quarter angles",
    },
    {
      id: "vm-diptych",
      code: "02 · EXPRESSIONS & WARDROBE",
      formatTag: "Candid Emotion vs Editorial Poise",
      title: "Varied Expressions, Hair & Styling Range",
      caption:
        "Demonstrates expressive range from a relaxed genuine laugh in loose waves and Muted Sage linen blazer to calm monochrome poise in Deep Charcoal knitwear.",
      consistencyDetails: "Identical eye aperture, brow curve, dental alignment & cheek geometry.",
      image: "/assets/studio/virtual-models/02-aanya-expressions-outfits.webp",
      aspectRatio: "3/2" as const,
      alt: "Split editorial portrait of Aanya laughing in sage linen blazer vs composed pose in charcoal sweater",
    },
    {
      id: "vm-beauty",
      code: "03 · PRODUCT PHOTOGRAPHY",
      formatTag: "Beauty & Skincare Campaign · 3:4",
      title: "SOLÈNE Serum Morning Vanity Key Visual",
      caption:
        "Placed into warm architectural limestone morning light holding the locked SOLÈNE frosted amber serum bottle with natural skin translucency and texture.",
      consistencyDetails: "Combined identity lock (Aanya) + product lock (SOLÈNE 30ml dropper).",
      image: "/assets/studio/virtual-models/03-aanya-skincare-campaign.webp",
      aspectRatio: "3/4" as const,
      alt: "Virtual model Aanya holding SOLÈNE amber dropper serum bottle in warm morning vanity sunlight",
    },
    {
      id: "vm-social",
      code: "04 · SOCIAL MEDIA CAMPAIGN",
      formatTag: "Lifestyle Hospitality Feed · 3:4",
      title: "KOTO Matcha Courtyard Café Story",
      caption:
        "Relaxed weekend knitwear and dappled Mediterranean courtyard light pairing organic beverage storytelling with the brushed sage KOTO ceremonial matcha canister.",
      consistencyDetails:
        "Warm relaxed gaze, oatmeal crewneck styling & consistent KOTO tin craft.",
      image: "/assets/studio/virtual-models/04-aanya-lifestyle-social.webp",
      aspectRatio: "3/4" as const,
      alt: "Virtual model Aanya seated at travertine terrace cafe table beside KOTO matcha tin and iced latte",
    },
    {
      id: "vm-ugc",
      code: "05 · CREATOR UGC FRAMING",
      formatTag: "9:16 Vertical Presenter Frame",
      title: "Conversational Vertical Creator Frame",
      caption:
        "Eye-level handheld sunlit apartment framing designed for hook scripting, lip-sync dialogue, and creator-led social ads (visual presenter frame; live audio generation external to local sandbox).",
      consistencyDetails:
        "Natural indoor window key light, relaxed down hair & accurate bottle scale.",
      image: "/assets/studio/virtual-models/05-aanya-ugc-frame.webp",
      aspectRatio: "9/16" as const,
      alt: "Vertical 9:16 creator presenter frame of Aanya speaking warmly toward camera with SOLÈNE serum bottle",
    },
  ] satisfies VirtualCharacterFrame[],
};

// =============================================================================
// PRODUCT IMAGE -> STORYBOARD -> FINISHED VIDEO CASE STUDIES
// =============================================================================
export interface StoryboardBeatNote {
  shot: string;
  timing: string;
  title: string;
  direction: string;
}

export interface ProductToVideoCaseStudy {
  id: string;
  code: string;
  categoryTag: string;
  title: string;
  subtitle: string;
  disclosure: string;
  briefSummary: string;
  stage01: {
    label: string;
    heading: string;
    caption: string;
    image: string;
    alt: string;
    aspect: string;
  };
  stage02: {
    label: string;
    heading: string;
    caption: string;
    sheetImage: string;
    sheetAlt: string;
    beats: StoryboardBeatNote[];
  };
  stage03: {
    label: string;
    heading: string;
    caption: string;
    videoSrc: string;
    poster: string;
    specs: string;
    relatedProjectId: string;
  };
}

export const productToVideoShowcaseData = {
  eyebrow: "SIGNATURE WORKFLOW · CONCEPT TO CUT",
  title: "From Product Image to Storyboard to Video",
  subtitle:
    "How Designmela Studio transforms a single product packshot into structured visual direction—mapping lighting cues, hand interactions, camera moves, and pacing across a dedicated storyboard before cutting the final campaign reel.",
  previewStrip: {
    eyebrow: "PRODUCT IMAGE → STORYBOARD → FINAL VIDEO",
    headline: "See how one studio packshot becomes a planned, playable campaign film.",
    sourceThumb: "/assets/studio/product-to-video/01-pastel-product-source.webp",
    sourceAlt: "Frosted IDEO skincare duo packshot on warm stone",
    storyboardThumb: "/assets/studio/product-to-video/02-pastel-storyboard-sheet.webp",
    storyboardAlt: "Six-panel creative storyboard sheet on warm ivory paper",
    videoPosterThumb: "/assets/studio/video-posters/ugc-04.webp",
    videoPosterAlt: "Finished vertical skincare launch ad frame",
  },
  caseStudies: [
    {
      id: "pastel-launch-teaser",
      code: "EXAMPLE A · BEAUTY & SKINCARE",
      categoryTag: "Pastel Launch Teaser",
      title: "Frosted Skincare Duo Launch Ad",
      subtitle:
        "Cool botanical freshness translated from a clean 3:4 studio packshot into a sensory 15-second vertical product commercial.",
      disclosure: "DESIGNMELA STUDIO CONCEPT · LOCKED BOTTLE SILHOUETTE & LABEL",
      briefSummary:
        "Starting from one static tabletop photograph of the frosted IDEO Glow Serum & Essence Mist duo, the storyboard locks ice textures, close-up application rhythm, and a calm daylight ending frame so motion feels cohesive rather than disconnected.",
      stage01: {
        label: "01 · ORIGINAL PRODUCT IMAGE",
        heading: "Clean Studio Reference Packshot",
        caption:
          "Single sunlit travertine tabletop shot establishing bottle geometry, frosted peach-and-mint glass finishes, pump & dropper hardware, and minimalist IDEO label typography.",
        image: "/assets/studio/product-to-video/01-pastel-product-source.webp",
        alt: "Original 3:4 studio packshot of IDEO Glow Serum and Essence Mist frosted glass bottles on travertine",
        aspect: "3 / 4",
      },
      stage02: {
        label: "02 · CREATIVE STORYBOARD",
        heading: "6-Beat Motion & Texture Blueprint",
        caption:
          "Tactile shot sequence mapping chilled ice immersion, macro serum glow, emulsion pump texture, and the final tabletop lock before a single frame of video renders.",
        sheetImage: "/assets/studio/product-to-video/02-pastel-storyboard-sheet.webp",
        sheetAlt:
          "Six-panel creative storyboard planning frosted IDEO skincare launch ad shots from ice bowl reveal to hero tabletop packshot",
        beats: [
          {
            shot: "01",
            timing: "00:00–02:5s",
            title: "Chilled Ice Reveal",
            direction:
              "Close-up of both frosted IDEO bottles nestled inside crystal ice cubes under soft morning rim light.",
          },
          {
            shot: "02",
            timing: "02:5–05:5s",
            title: "Macro Dropper Glow",
            direction:
              "Glass pipette dispensing a clear serum droplet beside dewy natural skin texture.",
          },
          {
            shot: "03",
            timing: "05:5–08:5s",
            title: "Texture Pump Emulsion",
            direction:
              "Clean palm application showcasing lightweight silky cream consistency from the mist bottle.",
          },
          {
            shot: "04",
            timing: "08:5–11:5s",
            title: "Daylight Vanity Moment",
            direction:
              "Warm lifestyle transition as talent applies serum along the cheekbone in soft bedroom light.",
          },
          {
            shot: "05",
            timing: "11:5–13:5s",
            title: "Shadowed Marble Rise",
            direction:
              "Low-angle architectural hero shot with sunlit shadows sweeping across travertine.",
          },
          {
            shot: "06",
            timing: "13:5–15:0s",
            title: "End-Card Packshot Lock",
            direction:
              "Clean two-bottle hero lock matching the original studio proportions for clear CTA recall.",
          },
        ],
      },
      stage03: {
        label: "03 · FINISHED VIDEO",
        heading: "Playable 9:16 Launch Film",
        caption:
          "The completed vertical launch reel holding bottle proportions, label clarity, and airy pastel palette across transitions.",
        videoSrc: "/assets/studio/ugc-videos/skincare-serum-duo.mp4",
        poster: "/assets/studio/video-posters/ugc-04.webp",
        specs: "9:16 Vertical Commercial · MP4 · Click to play with native audio",
        relatedProjectId: "pastel-serum-duo",
      },
    },
    {
      id: "scroll-stopping-jewelry-drop",
      code: "EXAMPLE B · FINE JEWELRY",
      categoryTag: "Scroll-Stopping Jewelry Drop",
      title: "18k Gold & Diamond Bracelet Stack",
      subtitle:
        "Precision metallic reflections and multi-piece clasp accuracy carried from a static velvet-pillow macro into a luxury wrist-stack drop spot.",
      disclosure: "DESIGNMELA STUDIO PRODUCTION · 3-PIECE STACK CONTINUITY",
      briefSummary:
        "Fine jewelry ads fail the moment links warp or diamonds lose fire. This three-stage build locks the exact paperclip chain, oval bar diamond tennis bracelet, and smooth oval gold cuff before animating wrist try-ons and specular highlights.",
      stage01: {
        label: "01 · ORIGINAL PRODUCT IMAGE",
        heading: "Hero Velvet Cushion Packshot",
        caption:
          "Macro 3:4 studio photograph locking the 3-piece yellow gold paperclip bracelet, bezel diamond tennis strand with center oval clasp, and sculpted high-polish bangle.",
        image: "/assets/studio/product-to-video/01-jewelry-product-source.webp",
        alt: "Original 3:4 macro photograph of 3-piece 18k yellow gold and diamond bracelet stack on cream velvet pillow",
        aspect: "3 / 4",
      },
      stage02: {
        label: "02 · CREATIVE STORYBOARD",
        heading: "5-Shot Luxury Specular Sequence",
        caption:
          "Planned macro reveal progression moving from velvet presentation to clasp detail, controlled glint highlights, and worn wrist stack balance.",
        sheetImage: "/assets/studio/product-to-video/02-jewelry-storyboard-sheet.webp",
        sheetAlt:
          "Five-panel creative storyboard sheet showing 18k gold bracelet stack progression from velvet reveal to clasped wrist showcase",
        beats: [
          {
            shot: "01",
            timing: "00:00–03:0s",
            title: "Top-Down Cushion Reveal",
            direction:
              "Overhead daylight reveal as hands lift the cream velvet pillow with all three bracelets aligned.",
          },
          {
            shot: "02",
            timing: "03:0–06:5s",
            title: "Clasp Lock Macro",
            direction:
              "Close-up fastening the oval gold bar clasp of the diamond tennis bracelet beside the smooth cuff.",
          },
          {
            shot: "03",
            timing: "06:5–09:5s",
            title: "Specular Glint Catch",
            direction:
              "Diagonal sunlight grazing bevelled gold links and diamond prongs without warping metal geometry.",
          },
          {
            shot: "04",
            timing: "09:5–12:5s",
            title: "Architectural Wrist Stack",
            direction:
              "Balanced side-profile profile showing all three pieces stacked cleanly against crisp daylight interior.",
          },
          {
            shot: "05",
            timing: "12:5–15:0s",
            title: "Final Hero Bracelet Lock",
            direction:
              "Editorial mid-shot holding natural skin texture and luxury stack presence for the final drop callout.",
          },
        ],
      },
      stage03: {
        label: "03 · FINISHED VIDEO",
        heading: "Playable 9:16 Luxury Drop Spot",
        caption:
          "Finished vertical jewelry drop spot preserving specular gold reflections, clasp geometry, and smooth wrist try-on motion.",
        videoSrc: "/assets/studio/ugc-videos/jewelry-bracelet-stack.mp4",
        poster: "/assets/studio/product-to-video/03-jewelry-video-poster.webp",
        specs: "9:16 Vertical Commercial · MP4 · Click to play with native audio",
        relatedProjectId: "jewelry-bracelet-stack",
      },
    },
  ] satisfies ProductToVideoCaseStudy[],
  ugcSection: {
    eyebrow: "WORKFLOW DIRECTION · CREATOR-FREE SCALING",
    title: "UGC Without Traditional Creator Logistics",
    description:
      "Inspired by modern direct-to-consumer production workflows: convert existing product packshots and approved scripts into platform-native TikTok & Reels variations without waiting weeks for shipping boxes, talent scheduling, or reshoots.",
    steps: [
      {
        step: "01",
        label: "Lock Product Reference",
        note: "Ingest clean front/side packaging assets so silhouette and typography stay faithful.",
      },
      {
        step: "02",
        label: "Direct Persona & Setting",
        note: "Match real brand audiences across vanity morning light, studio bathrooms, or terrace cafés.",
      },
      {
        step: "03",
        label: "Storyboard Hook Pacing",
        note: "Map 3-second scroll-stoppers, texture proofs, and CTA end-cards cleanly before rendering.",
      },
      {
        step: "04",
        label: "Ship Vertical Variations",
        note: "Deliver 9:16 paid-social edits tested across hooks, environments, and product angles.",
      },
    ],
    formats: [
      {
        id: "ugc-haircare",
        tag: "HAIR RITUAL · CLIENT CAMPAIGN",
        title: "Scalp Oil Routine Hook",
        provenance: "Creator Format Demo · 9:16 Vertical",
        videoSrc: "/assets/studio/ugc-videos/haircare-hair-oil.mp4",
        poster: "/assets/studio/product-to-video/ugc-haircare-poster.webp",
      },
      {
        id: "ugc-demo",
        tag: "TEXTURE PROOF · STUDIO CONCEPT",
        title: "Close-Up Serum Demo",
        provenance: "Studio Skincare Spot · 9:16 Vertical",
        videoSrc: "/assets/studio/ugc-videos/product-demo-serum.mp4",
        poster: "/assets/studio/product-to-video/ugc-demo-poster.webp",
      },
      {
        id: "ugc-fragrance",
        tag: "FRAGRANCE MIST · CLIENT WORK",
        title: "Evening Sillage Story",
        provenance: "Fine Fragrance Reel · 9:16 Vertical",
        videoSrc: "/assets/studio/ugc-videos/fragrance-perfume.mp4",
        poster: "/assets/studio/product-to-video/ugc-fragrance-poster.webp",
      },
      {
        id: "ugc-apparel",
        tag: "FIT CHECK · APPAREL REEL",
        title: "Daylight Silhouette Check",
        provenance: "Fashion Social Ad · 9:16 Vertical",
        videoSrc: "/assets/studio/ugc-videos/fashion-apparel-ugc.mp4",
        poster: "/assets/studio/product-to-video/ugc-apparel-poster.webp",
      },
    ],
    virtualPresenterCard: {
      badge: "SYNTHETIC VIRTUAL CREATOR CONCEPT · AANYA",
      title: "Need Consistent Recurring Talent Without Booking Schedules?",
      summary:
        "Pair any product launch with a dedicated brand ambassador like Aanya—maintaining identical facial geometry across static campaigns, storyboards, and conversational creator framing.",
      image: "/assets/studio/virtual-models/05-aanya-ugc-frame.webp",
      alt: "Synthetic virtual creator Aanya presenting SOLÈNE Serum in vertical 9:16 sunlit framing",
      ctaLabel: "Inspect Virtual Character Ecosystem",
      to: "/work/consistent-virtual-models" as const,
    },
  },
};

// =============================================================================
// FLAGSHIP FULL BRAND LAUNCH PAGE DATA (/services/full-brand-launch)
// Fictional Demonstration Product: SOLÈNE Botanical Serum · 30 ml
// Synthetic Presenter: Aanya (100% AI-Generated)
// =============================================================================
export const fullBrandLaunchData = {
  eyebrow: "COMPLETE CREATIVE SOLUTION · NO WEB DEV OR AD BUYING BUNDLED",
  title: "One Product. An Entire Creative Launch.",
  lead: "From product photography and creator-style videos to social content and advertising creatives, Designmela Studio brings your product launch together through one coordinated creative production process.",
  ctaPrimary: "Plan Your Brand Launch",
  ctaSecondary: "Explore the Creative Work",
  indiaGlobalNote:
    "India-based creative production. Working with brands worldwide across skincare, wellness, beauty, beverage & lifestyle.",
  heroCampaignBanner: {
    brandLabel: "FICTIONAL DEMONSTRATION CAMPAIGN · SOLÈNE BOTANICAL SERUM (30 ML)",
    disclosure:
      "All visuals below are original Designmela Studio concept assets built from one bottle packshot.",
    leadHero: {
      badge: "HERO PHOTOGRAPHY",
      image: "/assets/studio/one-product-multiple-concepts/01-luxury-travertine.webp",
      alt: "SOLÈNE Botanical Serum hero photograph on wet sunlit travertine plinth",
    },
    tiles: [
      {
        badge: "PRODUCT LISTING",
        image: "/assets/studio/one-product-multiple-concepts/00-original-product.webp",
        alt: "Clean off-white studio packshot listing image of SOLÈNE Botanical Serum 30ml bottle",
      },
      {
        badge: "LIFESTYLE CAMPAIGN",
        image: "/assets/studio/one-product-multiple-concepts/03-lifestyle-vanity.webp",
        alt: "SOLÈNE Serum in morning oak and marble vanity lifestyle context",
      },
      {
        badge: "CREATOR VIDEO FRAME",
        image: "/assets/studio/virtual-models/05-aanya-ugc-frame.webp",
        alt: "Synthetic presenter Aanya framed vertically in 9:16 creator setting holding SOLÈNE Serum",
      },
      {
        badge: "SOCIAL LAUNCH POST",
        image: "/assets/studio/social-posts/post-01-launch.webp",
        alt: "SOLÈNE Quiet Luminosity Instagram launch creative on wet limestone",
      },
      {
        badge: "PROMO CONCEPT AD",
        image: "/assets/studio/product-advertising/02-solene-botanical-scale.webp",
        alt: "SOLÈNE Botanical Serum in exaggerated botanical leaf scale campaign ad visual",
      },
    ],
  },
  homepagePreview: {
    eyebrow: "COMPLETE CREATIVE SOLUTION",
    title: "From One Product to a Complete Creative Launch",
    summary:
      "Need more than disconnected assets? Launch one cohesive brand world across product photography, creator video, social decks, and campaign visuals from one studio.",
    ctaLabel: "Explore Full Brand Launch",
    to: "/services/full-brand-launch" as const,
    frames: [
      {
        label: "Photography",
        image: "/assets/studio/one-product-multiple-concepts/01-luxury-travertine.webp",
        alt: "SOLÈNE hero campaign photography",
      },
      {
        label: "Creator Video",
        image: "/assets/studio/virtual-models/05-aanya-ugc-frame.webp",
        alt: "SOLÈNE synthetic creator presenter framing",
      },
      {
        label: "Social & Carousel",
        image: "/assets/studio/carousels/carousel-02/slide-01.webp",
        alt: "SOLÈNE social campaign carousel cover",
      },
    ],
  },
  stage01: {
    number: "01",
    label: "STAGE 01 · PRODUCT UNDERSTANDING & CREATIVE DIRECTION",
    title: "Lock the Packaging Identity & Art Direction First",
    description:
      "Before generating campaign imagery or motion, we study the physical SKU, label hierarchy, audience context, and tactile materials so every deliverable looks unmistakably like the same product.",
    disclosure:
      "Fictional Launch Subject: SOLÈNE Botanical Serum 30 ml · Frosted Amber Glass & Anodized Collar",
    referenceImage: {
      label: "00 · ORIGINAL SKU INPUT",
      title: "Verified Neutral Packshot",
      image: "/assets/studio/one-product-multiple-concepts/00-original-product.webp",
      alt: "Neutral studio reference image of SOLÈNE 30ml amber serum bottle",
      note: "Exact bottle proportions, pump/dropper collar, serif typography and glass amber translucency locked across every downstream frame.",
    },
    moodboardImage: {
      label: "01 · MOODBOARD & PALETTE",
      title: "Materiality & Surface Direction",
      image: "/assets/studio/workflow/process-moodboard.webp",
      alt: "Flat-lay creative direction moodboard pairing amber glass with wet travertine, sage linen and olive foliage",
      note: "Pairs porous limestone, raw botanicals, linen textures and warm sunlight cues.",
    },
    lightingImage: {
      label: "02 · LIGHTING ARCHITECTURE",
      title: "Directional Light & Caustic Discipline",
      image: "/assets/studio/workflow/process-bts-lighting.webp",
      alt: "Behind-the-scenes studio lighting setup with angled bounce card and scrim for glass bottle photography",
      note: "Mapped rim-light and Venetian shadow ratios keep stills, carousels, and films visually unified.",
    },
    pillars: [
      {
        label: "Audience Lens",
        value: "Design-conscious skincare buyers seeking calm editorial clarity.",
      },
      {
        label: "Color System",
        value: "Warm Ivory, Traveller Limestone, Deep Charcoal & Muted Botanical Green.",
      },
      {
        label: "Concept Paths",
        value: "6 distinct creative settings branched from 1 unchanged SKU.",
      },
    ],
  },
  stage02: {
    number: "02",
    label: "STAGE 02 · PRODUCT PHOTOGRAPHY & LISTING IMAGES",
    title: "One Bottle Across Storefront, Editorial & Lifestyle Environments",
    description:
      "Replace one-off studio shoots with a coordinated still suite covering clean PDP listings, tactile detail frames, morning lifestyle context, and seasonal retail edits.",
    items: [
      {
        role: "CLEAN E-COMMERCE LISTING",
        title: "Neutral Cyclorama Packshot",
        usage: "Primary Amazon / Shopify PDP thumbnail & distributor kit",
        image: "/assets/studio/one-product-multiple-concepts/00-original-product.webp",
        alt: "SOLÈNE Serum clean e-commerce listing image on neutral background",
      },
      {
        role: "FLAGSHIP HERO IMAGE",
        title: "Wet Travertine & Golden Caustics",
        usage: "Press kit hero, launch header & flagship feature banner",
        image: "/assets/studio/one-product-multiple-concepts/01-luxury-travertine.webp",
        alt: "SOLÈNE Serum main hero campaign photograph on sunlit wet limestone",
      },
      {
        role: "MINIMAL DETAIL & FORM",
        title: "Architectural Slate & Venetian Shadows",
        usage: "Secondary listing gallery & clean lookbook spreads",
        image: "/assets/studio/one-product-multiple-concepts/02-minimal-editorial.webp",
        alt: "SOLÈNE Serum minimal editorial studio listing image on sage slate",
      },
      {
        role: "LIFESTYLE PHOTOGRAPHY",
        title: "Morning Oak Vanity Context",
        usage: "Daily ritual storytelling across lookbooks & paid discovery",
        image: "/assets/studio/one-product-multiple-concepts/03-lifestyle-vanity.webp",
        alt: "SOLÈNE Serum lifestyle image on sunlit oak tray with oatmeal linen",
      },
      {
        role: "SEASONAL CAMPAIGN",
        title: "Autumn Harvest & Golden Drops",
        usage: "Festive / cold-weather seasonal collection transition",
        image: "/assets/studio/one-product-multiple-concepts/04-autumn-harvest.webp",
        alt: "SOLÈNE Serum seasonal terracotta campaign image with olive sprig and serum droplets",
      },
      {
        role: "INGREDIENT DETAIL FRAME",
        title: "Dew-Kissed Botanical Terrazzo",
        usage: "Formulation callout cards & retail point-of-sale visuals",
        image: "/assets/studio/one-product-multiple-concepts/06-botanical-terrazzo.webp",
        alt: "SOLÈNE Serum photographed on cream terrazzo surrounded by dewy botanical leaves",
      },
    ],
  },
  stage03: {
    number: "03",
    label: "STAGE 03 · PRODUCT VIDEOS & CREATOR UGC",
    title: "Real Motion Formats Paired With Consistent Virtual Talent",
    description:
      "Extend static packshots into thumb-stopping vertical 9:16 videos across conversational creator hooks, close-up texture demos, and sensory commercial cuts—without shipping products to dozens of creators.",
    creatorPresenter: {
      badge: "SYNTHETIC CREATOR DIRECTION · AANYA (AI-GENERATED) + SOLÈNE",
      title: "Consistent Virtual Talent Across UGC & Campaign Framing",
      summary:
        "Shown right: our virtual talent Aanya holding the exact SOLÈNE 30 ml dropper across both morning vanity campaign photography and vertical 9:16 creator presenter framing (static pipeline frames—playable videos shown below come from real studio production exports).",
      frames: [
        {
          label: "CAMPAIGN TALENT STILL · 3:4",
          image: "/assets/studio/virtual-models/03-aanya-skincare-campaign.webp",
          alt: "Synthetic model Aanya holding SOLÈNE amber dropper serum in warm morning light",
        },
        {
          label: "VERTICAL CREATOR FRAME · 9:16",
          image: "/assets/studio/virtual-models/05-aanya-ugc-frame.webp",
          alt: "Synthetic creator Aanya presenting SOLÈNE serum directly to camera in vertical 9:16 framing",
        },
      ],
      linkTo: "/work/consistent-virtual-models" as const,
      linkLabel: "Explore Virtual Character Ecosystem →",
    },
    playableVideos: [
      {
        id: "fbl-vid-demo",
        tag: "PRODUCT DEMONSTRATION · 9:16",
        format: "ASMR & Texture Serum Spot",
        caption:
          "Playable studio skincare spot demonstrating ice-chilled macro texture, dropper dispensing, and daylight vanity application.",
        provenance: "Finished Studio MP4 · Real Video Asset",
        videoSrc: "/assets/studio/ugc-videos/skincare-serum-duo.mp4",
        poster: "/assets/studio/video-posters/ugc-04.webp",
      },
      {
        id: "fbl-vid-creator",
        tag: "VERTICAL REEL / CREATOR HOOK · 9:16",
        format: "AI UGC & Hook Variation",
        caption:
          "Direct-to-camera product walkthrough pairing close-up label hold with fast vertical social pacing.",
        provenance: "Finished Studio MP4 · Real Video Asset",
        videoSrc: "/assets/studio/ugc-videos/product-demo-serum.mp4",
        poster: "/assets/studio/product-to-video/ugc-demo-poster.webp",
      },
      {
        id: "fbl-vid-film",
        tag: "BRAND ATMOSPHERE FILM · CLIENT SAMPLE",
        format: "Sensory Product Commercial",
        caption:
          "Warm sunlight, shadow movement, and tactile flame pacing commissioned for Elysore (real client film reference).",
        provenance: "Finished Client MP4 · Elysore",
        videoSrc: "/assets/studio/client-videos/elysore-candle.mp4",
        poster: "/assets/studio/video-posters/client-elysore.webp",
      },
    ],
    workflowLink: {
      to: "/work/from-product-image-to-video" as const,
      label: "Inspect Full Image → Storyboard → Video Breakdown →",
    },
  },
  stage04: {
    number: "04",
    label: "STAGE 04 · SOCIAL MEDIA CONTENT",
    title: "Feed Posts, Multi-Slide Carousels & Story-Ready Graphics",
    description:
      "Turn campaign photography into a cohesive library of launch posts, ingredient education graphics, and multi-slide Instagram carousels—delivered ready to publish without outsourcing your account management.",
    carousel: {
      badge: "COMPLETE 6-SLIDE CAROUSEL · SOLÈNE",
      title: "Interactive Carousel Preview — One Product, Five Ways to Stand Out",
      summary:
        "Step through all six 4:5 slides demonstrating how the single SOLÈNE bottle expands into an educational brand launch narrative.",
      slides: [
        {
          num: "01",
          title: "Cover — The Source Packshot Input",
          image: "/assets/studio/carousels/carousel-02/slide-01.webp",
          alt: "SOLÈNE Carousel Slide 01 cover featuring neutral 30ml serum packshot",
        },
        {
          num: "02",
          title: "Direction 01 — Sculptural Stone & Golden Caustics",
          image: "/assets/studio/carousels/carousel-02/slide-02.webp",
          alt: "SOLÈNE Carousel Slide 02 wet travertine luxury direction",
        },
        {
          num: "03",
          title: "Direction 02 — Plaster Blocks & Venetian Shadows",
          image: "/assets/studio/carousels/carousel-02/slide-03.webp",
          alt: "SOLÈNE Carousel Slide 03 architectural minimal studio direction",
        },
        {
          num: "04",
          title: "Direction 03 — Sunlit Morning Vanity Ritual",
          image: "/assets/studio/carousels/carousel-02/slide-04.webp",
          alt: "SOLÈNE Carousel Slide 04 lifestyle vanity context",
        },
        {
          num: "05",
          title: "Directions 04 & 05 — Seasonal & Surreal Resin",
          image: "/assets/studio/carousels/carousel-02/slide-05.webp",
          alt: "SOLÈNE Carousel Slide 05 terracotta harvest and amber resin directions",
        },
        {
          num: "06",
          title: "Overview — Complete Campaign Matrix",
          image: "/assets/studio/carousels/carousel-02/slide-06.webp",
          alt: "SOLÈNE Carousel Slide 06 full campaign comparison grid",
        },
      ],
    },
    posts: [
      {
        tag: "LAUNCH ANNOUNCEMENT",
        title: "Quiet Luminosity — Hero Feed Post",
        image: "/assets/studio/social-posts/post-01-launch.webp",
        alt: "SOLÈNE Quiet Luminosity Instagram launch feed post",
      },
      {
        tag: "FEATURE & INGREDIENT SPLIT",
        title: "Active Matrix Formulation Post",
        image: "/assets/studio/social-posts/post-02-feature.webp",
        alt: "SOLÈNE Active Matrix editorial ingredient split graphic",
      },
      {
        tag: "EDUCATIONAL ROUTINE GRAPHIC",
        title: "AM / PM Layering Guide",
        image: "/assets/studio/social-posts/post-04-educational.webp",
        alt: "SOLÈNE AM PM three-step layering skincare guide post",
      },
      {
        tag: "PACKAGING & BRAND STORY",
        title: "Why We Designed the Vessel",
        image: "/assets/studio/social-posts/post-05-storytelling.webp",
        alt: "SOLÈNE amber UV glass packaging craft story post",
      },
    ],
  },
  stage05: {
    number: "05",
    label: "STAGE 05 · ADVERTISING CREATIVE VARIATIONS",
    title: "Distinct Visual Directions Built From the Same SKU",
    description:
      "Give internal marketing teams or partner buyers six sharp creative directions—ranging from restrained architectural luxury to surreal concept art—while keeping bottle identity unchanged.",
    variations: [
      {
        direction: "LUXURY EDITORIAL",
        hookFocus: "Caustic stone refraction for flagship authority",
        image: "/assets/studio/one-product-multiple-concepts/01-luxury-travertine.webp",
        alt: "SOLÈNE Luxury Editorial direction on wet travertine",
      },
      {
        direction: "BOLD CONCEPTUAL SCALE",
        hookFocus: "Exaggerated botanical veining & macro visual hook",
        image: "/assets/studio/product-advertising/02-solene-botanical-scale.webp",
        alt: "SOLÈNE Exaggerated Botanical Scale advertising key visual",
      },
      {
        direction: "SURREAL RESIN ARCHITECTURE",
        hookFocus: "Suspended serum droplets & high-contrast glow",
        image: "/assets/studio/one-product-multiple-concepts/05-conceptual-prism.webp",
        alt: "SOLÈNE Conceptual Resin Prism composition",
      },
      {
        direction: "SEASONAL AUTUMN EDIT",
        hookFocus: "Warm terracotta palette for seasonal campaigns",
        image: "/assets/studio/social-posts/post-06-seasonal.webp",
        alt: "SOLÈNE Autumn Edit seasonal campaign creative",
      },
      {
        direction: "PAID SOCIAL TYPOGRAPHIC",
        hookFocus: "Bold headline hierarchy engineered for thumb-stop",
        image: "/assets/studio/social-posts/post-07-concept-ad.webp",
        alt: "SOLÈNE Suspended Clarity paid social creative card",
      },
      {
        direction: "CREATOR-LED ENDORSEMENT",
        hookFocus: "Human warmth pairing virtual talent with product",
        image: "/assets/studio/virtual-models/03-aanya-skincare-campaign.webp",
        alt: "SOLÈNE creator-led campaign still featuring synthetic talent Aanya",
      },
    ],
  },
  stage06: {
    number: "06",
    label: "STAGE 06 · THE COMPLETE CREATIVE COLLECTION",
    title: "Everything Shipped as One Unified Launch System",
    description:
      "When product photography, listing imagery, creator video, carousels, and concept ads share one creative spine, every touchpoint reinforces the brand.",
    pillars: [
      {
        index: "01",
        discipline: "Product Listings",
        deliverables: "Neutral e-commerce packshots, detail crops & minimal PDP frames.",
        image: "/assets/studio/one-product-multiple-concepts/00-original-product.webp",
        alt: "SOLÈNE clean e-commerce product listing image",
        deptTo: "/services/ai-product-photography" as const,
      },
      {
        index: "02",
        discipline: "Product Photography",
        deliverables: "Hero travertine, editorial slate & lifestyle environment stills.",
        image: "/assets/studio/one-product-multiple-concepts/02-minimal-editorial.webp",
        alt: "SOLÈNE architectural minimal product photograph",
        deptTo: "/services/visual-production" as const,
      },
      {
        index: "03",
        discipline: "Social Media Posts",
        deliverables: "Launch announcements, ingredient breakdowns & educational cards.",
        image: "/assets/studio/social-posts/post-01-launch.webp",
        alt: "SOLÈNE social media launch post",
        deptTo: "/services/social-content" as const,
      },
      {
        index: "04",
        discipline: "Complete Carousels",
        deliverables: "Story-driven 4:5 multi-slide decks ready for Instagram & LinkedIn.",
        image: "/assets/studio/carousels/carousel-02/slide-06.webp",
        alt: "SOLÈNE multi-slide campaign matrix carousel slide",
        deptTo: "/services/carousel-design" as const,
      },
      {
        index: "05",
        discipline: "Short-Form Video & UGC",
        deliverables: "Vertical 9:16 creator hooks, ASMR demos & virtual talent framing.",
        image: "/assets/studio/virtual-models/05-aanya-ugc-frame.webp",
        alt: "SOLÈNE 9:16 vertical creator video framing",
        deptTo: "/services/tiktok-ai-ugc" as const,
      },
      {
        index: "06",
        discipline: "Advertising Creatives",
        deliverables: "Conceptual scale visuals, resin macro hooks & seasonal campaign variations.",
        image: "/assets/studio/product-advertising/02-solene-botanical-scale.webp",
        alt: "SOLÈNE conceptual advertising key visual",
        deptTo: "/services/ai-product-video-ads" as const,
      },
    ],
    boundaryNote:
      "Scope clarity: Full Brand Launch delivers creative assets and campaign direction across photography, video, UGC, and social formats. It does not include website or e-commerce store development, media buying, ad-account management, or analytics.",
  },
};
