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
  ogImagePlaceholder: "/assets/studio/product-photography/01-orvea-fragrance.jpg",
  logoDark: "/assets/studio/brand/designmela-studio-logo.png",
  logoLight: "/assets/studio/brand/designmela-studio-logo-light.png",
  logoTreatment: "official-transparent-png" as const,
};

export const navigationLinks = [
  { label: "Home", href: "#home", sectionId: "home" },
  { label: "Our Work", href: "#our-work", sectionId: "our-work" },
  { label: "Services", href: "#services", sectionId: "services" },
  { label: "About", href: "#about", sectionId: "about" },
  { label: "Contact", href: "#contact", sectionId: "contact" },
] as const;

export type RingPanel =
  { type: "image"; src: string } | { type: "video"; src: string; poster?: string };

export const heroConfig: {
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  ringPanels: RingPanel[];
} = {
  eyebrow: "AI-POWERED CREATIVE PRODUCTION STUDIO",
  headline: "Creative possibilities, powered by AI.",
  subheadline:
    "We transform products and ideas into distinctive visuals, engaging videos and creative content for modern brands.",
  primaryCta: {
    label: "Explore Our Work",
    href: "#our-work",
  },
  secondaryCta: {
    label: "Start a Project",
    href: "#contact",
  },
  ringPanels: [
    {
      type: "image",
      src: "/assets/studio/product-photography/01-orvea-fragrance.jpg",
    },
    {
      type: "image",
      src: "/assets/studio/product-photography/05-noma-cosmetics.jpg",
    },
    {
      type: "image",
      src: "/assets/studio/social-posts/post-01-launch.jpg",
    },
    {
      type: "image",
      src: "/assets/studio/product-photography/06-vespera-beverage.jpg",
    },
    {
      type: "image",
      src: "/assets/studio/carousels/carousel-01/slide-01.jpg",
    },
    {
      type: "image",
      src: "/assets/studio/product-photography/04-sculptural-gold-jewellery.jpg",
    },
    {
      type: "image",
      src: "/assets/studio/one-product-multiple-concepts/05-conceptual-prism.jpg",
    },
    {
      type: "image",
      src: "/assets/studio/product-photography/03-koto-matcha.jpg",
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
    image: "/assets/studio/one-product-multiple-concepts/00-original-product.jpg",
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
      image: "/assets/studio/one-product-multiple-concepts/01-luxury-travertine.jpg",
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
      image: "/assets/studio/one-product-multiple-concepts/02-minimal-editorial.jpg",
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
      image: "/assets/studio/one-product-multiple-concepts/03-lifestyle-vanity.jpg",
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
      image: "/assets/studio/one-product-multiple-concepts/04-autumn-harvest.jpg",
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
      image: "/assets/studio/one-product-multiple-concepts/05-conceptual-prism.jpg",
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
      image: "/assets/studio/one-product-multiple-concepts/06-botanical-terrazzo.jpg",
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
  ctaHref: "#our-work",
  visuals: {
    primary: {
      image: "/assets/studio/product-photography/01-orvea-fragrance.jpg",
      alt: "ORVÉA luxury fragrance flacon sculpted in natural sunlight on warm travertine",
      isPlaceholder: false,
    },
    secondary: {
      image: "/assets/studio/one-product-multiple-concepts/02-minimal-editorial.jpg",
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
    "One Product, Multiple Concepts",
    "Something Else",
  ] as const,
};
