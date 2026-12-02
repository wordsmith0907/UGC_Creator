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
      type: "image",
      src: "/assets/studio/product-photography/05-noma-cosmetics.webp",
    },
    {
      type: "image",
      src: "/assets/studio/social-posts/post-01-launch.webp",
    },
    {
      type: "image",
      src: "/assets/studio/product-photography/06-vespera-beverage.webp",
    },
    {
      type: "image",
      src: "/assets/studio/carousels/carousel-01/slide-01.webp",
    },
    {
      type: "image",
      src: "/assets/studio/product-photography/04-sculptural-gold-jewellery.webp",
    },
    {
      type: "image",
      src: "/assets/studio/one-product-multiple-concepts/05-conceptual-prism.webp",
    },
    {
      type: "image",
      src: "/assets/studio/product-photography/03-koto-matcha.webp",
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
  eyebrow: "BEHIND THE CREATION",
  heading: "Technology creates possibilities. Creative direction makes the difference.",
  paragraphs: [
    "At Designmela Studio, we combine creative thinking, visual design and AI-powered production to help brands explore new ways of presenting their products.",
    "From product imagery and creator-style videos to social media content, our approach focuses on thoughtful concepts, visual consistency and purposeful execution.",
    "We believe the technology matters, but the creative thinking behind every result matters even more.",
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
  collapsedEyebrow: "PROJECT ENQUIRY",
  collapsedHeading: "Have something in mind?",
  collapsedSubtext:
    "Tell us about your brand, product or creative idea. Let's explore what we can create together.",
  ctaLabel: "START A PROJECT",
  expandedEyebrow: "START A PROJECT",
  expandedHeading: "Let's shape your next visual story.",
  expandedSubtext:
    "Share a few details about your brand, product and creative direction—or connect with us directly on WhatsApp, phone, or email.",
  serviceOptions: [
    "AI Visual Production",
    "AI Video Production",
    "Social Media & Content",
    "Carousel Design",
    "One Product, Multiple Concepts",
    "Something Else",
  ] as const,
};

// =============================================================================
// SIGNATURE EXPERIENCES INDEX & PROCESS / WORKFLOW CONFIGURATION
// =============================================================================
export const signatureExperiencesConfig = [
  {
    id: "exp-opc",
    number: "01",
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
    number: "02",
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
    number: "03",
    title: "From Brief to Final Film",
    summary:
      "A complete short-form vertical ad breakdown from strategic brief and sequential storyboard beats to the finished playable film.",
    to: "/work/from-brief-to-final-film" as const,
    image: "/assets/studio/workflow/elysore-beat-03.webp",
    alt: "Close-up frame lighting the Elysore mandala candle wick in sunlit interior",
    ctaLabel: "Watch Film Case Study",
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
