import { cloudinaryMedia } from "./cloudinary-media";

/**
 * =============================================================================
 * CENTRAL STUDIO CONFIGURATION — Designmela Studio
 * =============================================================================
 * All brand identifiers, copy, placeholders, social links, and featured media
 * live in one place so approved brand assets can replace placeholders cleanly
 * without touching component layouts.
 *
 * Items marked `isPlaceholder: true` or commented `PLACEHOLDER` should be
 * swapped once final studio assets and brand links are supplied.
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
  // PLACEHOLDER: Replace with your official studio contact email
  contactEmail: "studio@designmela.com",
  // PLACEHOLDER: Replace with your official studio social URLs
  social: {
    instagramUrl: "https://instagram.com",
    instagramHandle: "@designmela.studio",
    isInstagramPlaceholder: true,
  },
  // PLACEHOLDER: Set official OG/social sharing image URL once created
  ogImagePlaceholder: cloudinaryMedia.photos.photo0,
  logoTreatment: "typographic-placeholder" as const,
};

export const navigationLinks = [
  { label: "Home", href: "#home", sectionId: "home" },
  { label: "Our Work", href: "#our-work", sectionId: "our-work" },
  { label: "Services", href: "#services", sectionId: "services" },
  { label: "About", href: "#about", sectionId: "about" },
  { label: "Contact", href: "#contact", sectionId: "contact" },
] as const;

export const heroConfig = {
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
  // PLACEHOLDER: Replace RingView media panels with curated Designmela Studio visuals/videos
  ringPanels: [
    { type: "image" as const, src: cloudinaryMedia.photos.photo0 },
    {
      type: "video" as const,
      src: cloudinaryMedia.previews3s.video1,
      poster: cloudinaryMedia.posters.poster1,
    },
    { type: "image" as const, src: cloudinaryMedia.photos.photo2 },
    {
      type: "video" as const,
      src: cloudinaryMedia.previews3s.video3,
      poster: cloudinaryMedia.posters.poster3,
    },
    { type: "image" as const, src: cloudinaryMedia.photos.photo4 },
    {
      type: "video" as const,
      src: cloudinaryMedia.previews3s.video5,
      poster: cloudinaryMedia.posters.poster5,
    },
    { type: "image" as const, src: cloudinaryMedia.photos.photo6 },
    {
      type: "video" as const,
      src: cloudinaryMedia.previews3s.video7,
      poster: cloudinaryMedia.posters.poster7,
    },
  ],
};

export interface ConceptVariation {
  id: string;
  number: string;
  title: string;
  environment: string;
  directionNote: string;
  image: string;
  alt: string;
  isPlaceholder: boolean;
}

/**
 * SECTION 04 — Signature Feature: "One Product. Multiple Concepts."
 * PLACEHOLDER: Replace `originalProduct` and `concepts` with a real base product
 * packshot and its studio-directed AI campaign variations.
 */
export const oneProductShowcase = {
  eyebrow: "SIGNATURE APPROACH",
  heading: "One Product. Multiple Concepts.",
  description:
    "One product can inspire an entire collection of creative directions. We explore different visual styles, environments and concepts to transform a single product image into multiple distinctive campaign visuals.",
  originalProduct: {
    label: "00 — Original Product Input",
    title: "Neutral Studio Packshot",
    note: "Single product photograph — packaging geometry, label typography and proportions preserved.",
    image:
      "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=1000",
    alt: "Placeholder original studio skincare bottle photographed on a neutral surface",
    isPlaceholder: true,
  },
  concepts: [
    {
      id: "concept-botanical",
      number: "01",
      title: "Botanical Morning Light",
      environment: "Warm travertine plinth · Soft directional window shadows",
      directionNote:
        "Natural morning refraction with understated botanical elements to evoke calm daily rituals.",
      image:
        "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=1000",
      alt: "Concept visual 01 showing botanical product styling in warm ivory lighting (placeholder)",
      isPlaceholder: true,
    },
    {
      id: "concept-architectural",
      number: "02",
      title: "Sculptural Stone Minimalism",
      environment: "Carved mineral surfaces · Quiet monochrome contrast",
      directionNote:
        "Clean architectural geometry designed for hero PDP banners and luxury lookbooks.",
      image:
        "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=1000",
      alt: "Concept visual 02 showing warm stone architectural skincare composition (placeholder)",
      isPlaceholder: true,
    },
    {
      id: "concept-lifestyle",
      number: "03",
      title: "Human Tactile Context",
      environment: "Lived-in vanity setting · Natural skin & soft fabric",
      directionNote:
        "Editorial lifestyle framing built for paid social storytelling and organic discovery.",
      image:
        "https://images.pexels.com/photos/3762466/pexels-photo-3762466.jpeg?auto=compress&cs=tinysrgb&w=1000",
      alt: "Concept visual 03 showing skincare product in lifestyle setting (placeholder)",
      isPlaceholder: true,
    },
    {
      id: "concept-editorial",
      number: "04",
      title: "Warm Dusk Studio",
      environment: "Deep tonal backdrop · Focused rim lighting",
      directionNote:
        "Evening campaign mood accentuating glass reflections, liquid clarity and tactile finish.",
      image:
        "https://images.pexels.com/photos/3373716/pexels-photo-3373716.jpeg?auto=compress&cs=tinysrgb&w=1000",
      alt: "Concept visual 04 showing editorial beauty still life in moody studio light (placeholder)",
      isPlaceholder: true,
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
  // PLACEHOLDER: Neutral studio still-life / production imagery replacing old personal portrait
  visuals: {
    primary: {
      image:
        "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Minimalist studio still-life composition with product vessels and natural botanicals (placeholder)",
      isPlaceholder: true,
    },
    secondary: {
      image:
        "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Curated tonal textures and studio lighting study for product direction (placeholder)",
      isPlaceholder: true,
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
    "Share a few details about your brand, product and creative direction. We review every enquiry personally and respond with clear next steps.",
  serviceOptions: [
    "AI Visual Production",
    "AI Video Production",
    "Social Media & Content",
    "One Product, Multiple Concepts",
    "Something Else",
  ] as const,
};
