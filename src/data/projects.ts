import { cloudinaryMedia } from "./cloudinary-media";

// =============================================================================
// CENTRAL PORTFOLIO & SERVICES DATA — Designmela Studio
// =============================================================================
// 👉 TO REPLACE PLACEHOLDER MEDIA:
//    Update `image`, `video`, `preview3s`, `poster`, `originalImage`,
//    `variations`, `alt`, and set `isPlaceholder: false` on each final item.
//    All layouts automatically adapt from this data configuration.
// =============================================================================

export const PORTFOLIO_CATEGORIES = [
  "All",
  "Visual Production",
  "Video Production",
  "Social Media & Content",
  "One Product, Multiple Concepts",
] as const;

export type PortfolioCategoryFilter = (typeof PORTFOLIO_CATEGORIES)[number];
export type StudioCategory = Exclude<PortfolioCategoryFilter, "All">;

export interface StudioProjectVariation {
  label: string;
  image: string;
  alt: string;
}

export interface StudioProject {
  id: string;
  number: string;
  title: string;
  productIndustry: string;
  category: StudioCategory;
  concept: string;
  image: string;
  video?: string;
  preview3s?: string;
  poster?: string;
  aspectRatio?: "4/5" | "3/4" | "1/1";
  originalImage?: string;
  variations?: StudioProjectVariation[];
  isPlaceholder: boolean;
  source: string;
}

// Legacy alias kept for backwards type compatibility if referenced elsewhere
export type WorkProject = StudioProject;

export const studioProjects: StudioProject[] = [
  {
    id: "proj-01",
    number: "01",
    title: "Botanical Formulation Study",
    productIndustry: "Skincare · Product Campaign",
    category: "Visual Production",
    concept:
      "Warm stone framing and soft morning shadows engineered to elevate hero packaging without visual clutter.",
    image:
      "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=900",
    aspectRatio: "4/5",
    isPlaceholder: true,
    source: "Placeholder Stock / Monstera Production",
  },
  {
    id: "proj-02",
    number: "02",
    title: "Daily Ritual — Creator Showcase",
    productIndustry: "Beauty & Self-Care · Short-Form Video",
    category: "Video Production",
    concept:
      "Creator-style AI UGC product demonstration paced for natural retention and organic social feeds.",
    image: cloudinaryMedia.posters.poster1,
    video: cloudinaryMedia.videos.video1,
    preview3s: cloudinaryMedia.previews3s.video1,
    poster: cloudinaryMedia.posters.poster1,
    aspectRatio: "4/5",
    isPlaceholder: true,
    source: "Placeholder / Cloudinary Ringview Set",
  },
  {
    id: "proj-03",
    number: "03",
    title: "Four Directions from One Vessel",
    productIndustry: "Botanical Serum · Concept Exploration",
    category: "One Product, Multiple Concepts",
    concept:
      "One neutral studio packshot reimagined across daylight, mineral, editorial, and vanity environments.",
    image:
      "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=900",
    aspectRatio: "4/5",
    originalImage:
      "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=800",
    variations: [
      {
        label: "Botanical Light",
        image:
          "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Botanical direction variation (placeholder)",
      },
      {
        label: "Mineral Stone",
        image:
          "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Mineral stone direction variation (placeholder)",
      },
      {
        label: "Lifestyle Context",
        image:
          "https://images.pexels.com/photos/3762466/pexels-photo-3762466.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Lifestyle application direction variation (placeholder)",
      },
    ],
    isPlaceholder: true,
    source: "Placeholder Stock / Concept Demonstration",
  },
  {
    id: "proj-04",
    number: "04",
    title: "Alpine Light — Lifestyle in Motion",
    productIndustry: "Outdoor & Apparel · Short-Form Video",
    category: "Video Production",
    concept:
      "Natural daylight pacing and open-air movement crafted for creator-style reels and brand storytelling.",
    image: cloudinaryMedia.posters.poster5,
    video: cloudinaryMedia.videos.video5,
    preview3s: cloudinaryMedia.previews3s.video5,
    poster: cloudinaryMedia.posters.poster5,
    aspectRatio: "4/5",
    isPlaceholder: true,
    source: "Placeholder / Cloudinary Ringview Set",
  },
  {
    id: "proj-05",
    number: "05",
    title: "Seasonal Launch Grid & Stories",
    productIndustry: "Modern Consumer Brand · Social System",
    category: "Social Media & Content",
    concept:
      "Cohesive carousel layouts, announcement stills, and 9:16 story frames designed for visual consistency.",
    image:
      "https://images.pexels.com/photos/3771120/pexels-photo-3771120.jpeg?auto=compress&cs=tinysrgb&w=900",
    video: cloudinaryMedia.videos.video7,
    preview3s: cloudinaryMedia.previews3s.video7,
    poster: cloudinaryMedia.posters.poster7,
    aspectRatio: "4/5",
    isPlaceholder: true,
    source: "Placeholder / Cloudinary + Pexels",
  },
  {
    id: "proj-06",
    number: "06",
    title: "Tactile Surfaces & Form",
    productIndustry: "Personal Care · E-Commerce Stills",
    category: "Visual Production",
    concept:
      "Clean, editorial e-commerce visuals built to pair minimalist typography with material texture.",
    image:
      "https://images.pexels.com/photos/3762466/pexels-photo-3762466.jpeg?auto=compress&cs=tinysrgb&w=900",
    aspectRatio: "4/5",
    isPlaceholder: true,
    source: "Placeholder Stock / Andrea Piacquadio",
  },
  {
    id: "proj-07",
    number: "07",
    title: "Packaging Mood Matrix",
    productIndustry: "Beauty · Multi-Environment Series",
    category: "One Product, Multiple Concepts",
    concept:
      "Consistent label fidelity preserved across contrasting seasonal colour palettes and lighting setups.",
    image:
      "https://images.pexels.com/photos/3373716/pexels-photo-3373716.jpeg?auto=compress&cs=tinysrgb&w=900",
    aspectRatio: "4/5",
    originalImage:
      "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=800",
    variations: [
      {
        label: "Warm Dusk",
        image:
          "https://images.pexels.com/photos/3373716/pexels-photo-3373716.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Warm dusk variation (placeholder)",
      },
      {
        label: "Editorial Vanity",
        image:
          "https://images.pexels.com/photos/3771120/pexels-photo-3771120.jpeg?auto=compress&cs=tinysrgb&w=600",
        alt: "Editorial vanity variation (placeholder)",
      },
    ],
    isPlaceholder: true,
    source: "Placeholder Stock / Cottonbro Studio",
  },
  {
    id: "proj-08",
    number: "08",
    title: "Editorial Social Series — Campaign Cadence",
    productIndustry: "Beverage & Lifestyle · Monthly Content",
    category: "Social Media & Content",
    concept:
      "A balanced mix of product highlights, texture details, and short motion hooks for brand feeds.",
    image:
      "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=900",
    video: cloudinaryMedia.videos.video3,
    preview3s: cloudinaryMedia.previews3s.video3,
    poster: cloudinaryMedia.posters.poster3,
    aspectRatio: "4/5",
    isPlaceholder: true,
    source: "Placeholder / Cloudinary + Pexels",
  },
];

// =============================================================================
// SECTION 05 — SERVICES ("What We Create")
// =============================================================================
export interface StudioServiceGroup {
  id: string;
  number: string;
  title: string;
  enquiryValue: "AI Visual Production" | "AI Video Production" | "Social Media & Content";
  description: string;
  note?: string;
  items: string[];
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
    enquiryValue: "AI Visual Production",
    description:
      "Distinctive product and brand imagery developed through thoughtful creative direction and AI-powered production.",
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
    media: {
      image:
        "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=900",
      caption: "Direction & lighting study — Visual Production (Placeholder)",
      alt: "Minimal product photography still life with warm stone lighting (placeholder)",
      isPlaceholder: true,
    },
  },
  {
    id: "svc-video",
    number: "02",
    title: "AI Video Production",
    enquiryValue: "AI Video Production",
    description:
      "Engaging product videos and creator-style content designed to bring products, people and ideas to life.",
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
    media: {
      image: cloudinaryMedia.posters.poster1,
      video: cloudinaryMedia.previews3s.video1,
      poster: cloudinaryMedia.posters.poster1,
      caption: "Short-form AI video preview — 3s loop (Placeholder)",
      alt: "AI short-form product video preview frame (placeholder)",
      isPlaceholder: true,
    },
  },
  {
    id: "svc-social",
    number: "03",
    title: "Social Media & Content",
    enquiryValue: "Social Media & Content",
    description:
      "Thoughtfully designed content that helps brands maintain a distinctive and consistent visual presence.",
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
    media: {
      image:
        "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=900",
      video: cloudinaryMedia.previews3s.video5,
      poster: cloudinaryMedia.posters.poster5,
      caption: "Multi-format social suite — Feed, Carousel & Story (Placeholder)",
      alt: "Social media campaign visuals styled in cohesive editorial palette (placeholder)",
      isPlaceholder: true,
    },
  },
];
