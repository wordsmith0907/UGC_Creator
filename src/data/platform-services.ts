export interface PlatformFormatCard {
  code: string;
  title: string;
  description: string;
}

export interface PlatformProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface PlatformLandingConfig {
  id: string;
  slug:
    | "/services/tiktok-ai-ugc"
    | "/services/instagram-reels-ugc"
    | "/services/ai-product-video-ads"
    | "/services/virtual-influencer-content"
    | "/services/ai-product-photography";
  departmentLabel: "AI Visual Production" | "AI Video Production" | "Social Media & Content";
  departmentTo:
    "/services/visual-production" | "/services/video-production" | "/services/social-content";
  enquiryServiceValue: string;
  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    serviceType: string;
  };
  eyebrow: string;
  h1: string;
  positioningLead: string;
  introBody: string;
  heroMedia: {
    kind: "video" | "image";
    image: string;
    video?: string;
    poster?: string;
    alt: string;
    caption: string;
  };
  formatsHeading: string;
  formats: PlatformFormatCard[];
  deliverables: string[];
  productionSteps: PlatformProcessStep[];
  disclosureTitle: string;
  disclosureCopy: string;
  relatedProjectIds: string[];
  relatedWorkRoute: {
    label: string;
    to:
      | "/work"
      | "/work/consistent-virtual-models"
      | "/work/one-product-multiple-concepts"
      | "/work/from-brief-to-final-film";
    searchCategory?: string;
  };
  ctaHeading: string;
  ctaLabel: string;
}

export const PLATFORM_SERVICES: Record<string, PlatformLandingConfig> = {
  "tiktok-ai-ugc": {
    id: "tiktok-ai-ugc",
    slug: "/services/tiktok-ai-ugc",
    departmentLabel: "AI Video Production",
    departmentTo: "/services/video-production",
    enquiryServiceValue: "TikTok AI UGC Videos",
    seo: {
      title: "AI UGC Videos for TikTok | Designmela Studio",
      description:
        "TikTok AI UGC video production for international brands. Creator-style vertical product demos, hooks, unboxing concepts and disclosed synthetic presenters crafted in India.",
      ogTitle: "AI UGC Videos for TikTok | Designmela Studio",
      ogDescription:
        "Creator-style vertical product videos built for TikTok discovery—combining hook storytelling, AI-assisted production and transparent performer disclosures.",
      serviceType: "TikTok AI UGC Video Production",
    },
    eyebrow: "AI VIDEO PRODUCTION · TIKTOK FORMAT",
    h1: "AI UGC Videos for TikTok",
    positioningLead:
      "Creator-style product videos designed for TikTok's vertical, content-first environment—produced remotely in India for brands across the US, UK, Canada, Australia and UAE.",
    introBody:
      "TikTok audiences tune out polished broadcast commercials in less than a second. We produce vertical 9:16 creator-led product demos, problem-solution hooks, unboxing reveals and synthetic presenter variations engineered around clear storytelling—never masquerading AI performers as real customer testimonials.",
    heroMedia: {
      kind: "video",
      image: "/assets/studio/video-posters/ugc-02.webp",
      video: "/assets/studio/ugc-videos/haircare-hair-oil.mp4#t=0.1",
      poster: "/assets/studio/video-posters/ugc-02.webp",
      alt: "Vertical 9:16 botanical hair oil creator-style routine filmed in morning bathroom light",
      caption: "9:16 Vertical Creator Routine — Hair Oil Application & Texture Reveal",
    },
    formatsHeading: "TikTok Creative Formats We Produce",
    formats: [
      {
        code: "01 · PRODUCT DEMOS",
        title: "Hands-On Product Demonstrations",
        description:
          "Clear application walkthroughs highlighting texture, absorption, assembly or packaging details in native 9:16 framing.",
      },
      {
        code: "02 · HOOK STORYTELLING",
        title: "Problem / Solution Opening Hooks",
        description:
          "Modular 2–3 second visual and spoken opening lines built to frame an everyday pain point cleanly.",
      },
      {
        code: "03 · DISCOVERY & UNBOXING",
        title: "Product Discovery & Unboxing Concepts",
        description:
          "Tactile box opens, close-up seal breaks and first-look tabletop reveals showcasing giftable packaging craft.",
      },
      {
        code: "04 · SYNTHETIC PERFORMERS",
        title: "Virtual Creator & Disclosed AI Presenters",
        description:
          "Fictional virtual presenters scripted around product benefits, clearly labeled as synthetic creative demonstrations.",
      },
      {
        code: "05 · PRODUCT FOCUS",
        title: "Product-First Benefit Storytelling",
        description:
          "Visual comparison beats showing formulation textures, accessories or usage routines with legible labels.",
      },
      {
        code: "06 · HOOK VARIATIONS",
        title: "Multi-Hook Creative Sets",
        description:
          "Alternate opening scenes paired with shared body demonstrations so international teams have varied hooks to test organically or in paid feeds.",
      },
    ],
    deliverables: [
      "9:16 vertical MP4 deliverables ready for TikTok uploads",
      "Scripted opening hooks focused on visual clarity and pacing",
      "Clean packaging visibility without distorted brand logos",
      "Matched WebP poster stills for preview cards and landing pages",
    ],
    productionSteps: [
      {
        step: "01",
        title: "Brief & Product Reference",
        detail:
          "Share product imagery, positioning notes and target market from anywhere globally.",
      },
      {
        step: "02",
        title: "Hook & Format Outline",
        detail:
          "Select demonstration style—handheld unboxing, routine walkthrough or AI-assisted concept.",
      },
      {
        step: "03",
        title: "Vertical Production & Edit",
        detail:
          "Produce 9:16 sequences with tight visual pacing, natural lighting logic and crisp audio.",
      },
      {
        step: "04",
        title: "Global Delivery",
        detail: "Delivered digitally via organized cloud links with optional hook variations.",
      },
    ],
    disclosureTitle: "Creator vs. Synthetic Transparency",
    disclosureCopy:
      "Designmela Studio produces both human creator portfolio work and AI-assisted / virtual presenter visuals. Where synthetic performers or AI presenters are used for product testimonials or concepts, they are clearly identified as AI-generated creative work—never represented as genuine everyday customers.",
    relatedProjectIds: ["ugc-02", "ugc-04", "ugc-12", "ugc-25", "cv-03", "vm-01"],
    relatedWorkRoute: {
      label: "Browse All Creator Content",
      to: "/work",
      searchCategory: "Creator Content",
    },
    ctaHeading: "Planning a batch of TikTok-ready product videos for your brand?",
    ctaLabel: "Enquire About TikTok AI UGC",
  },

  "instagram-reels-ugc": {
    id: "instagram-reels-ugc",
    slug: "/services/instagram-reels-ugc",
    departmentLabel: "AI Video Production",
    departmentTo: "/services/video-production",
    enquiryServiceValue: "Instagram Reels UGC",
    seo: {
      title: "AI UGC & Reels for Instagram | Designmela Studio",
      description:
        "Instagram Reels production and lifestyle UGC videos for global brands. Tactile skincare, fashion, fragrance and home Reels produced by Designmela Studio.",
      ogTitle: "AI UGC & Reels for Instagram | Designmela Studio",
      ogDescription:
        "Aesthetic 9:16 vertical product Reels combining lifestyle warmth, creator demonstrations and virtual model storytelling.",
      serviceType: "Instagram Reels & AI UGC Production",
    },
    eyebrow: "AI VIDEO PRODUCTION · INSTAGRAM REELS",
    h1: "AI UGC & Reels for Instagram",
    positioningLead:
      "Lifestyle product reels, aesthetic demonstrations and virtual model vignettes tailored for Instagram's visual feed—built in India for international brands.",
    introBody:
      "Instagram rewards visual taste alongside authentic pacing. Our Reels production balances tactile natural light, curated wardrobe/interior styling and crisp product visibility so vertical videos elevate your grid aesthetics while communicating clear product value.",
    heroMedia: {
      kind: "video",
      image: "/assets/studio/video-posters/ugc-07.webp",
      video: "/assets/studio/ugc-videos/fashion-apparel-ugc.mp4#t=0.1",
      poster: "/assets/studio/video-posters/ugc-07.webp",
      alt: "Creator walking through woven neutral linen apparel fit in natural window light",
      caption: "9:16 Instagram Reel — Apparel Texture & Lifestyle Fit Study",
    },
    formatsHeading: "Instagram Reels Formats",
    formats: [
      {
        code: "01 · LIFESTYLE REELS",
        title: "Sunlit Lifestyle Product Videos",
        description:
          "Morning vanity routines, café rituals and sunlit tabletop setups that sit naturally beside organic Reels.",
      },
      {
        code: "02 · CREATOR DEMOS",
        title: "Creator-Style Product Reels",
        description:
          "Conversational vertical walkthroughs highlighting finish, shade accuracy, jewellery sparkle and fabric drape.",
      },
      {
        code: "03 · VIRTUAL TALENT",
        title: "Virtual Influencer Reels & Concepts",
        description:
          "Disclosed synthetic brand characters (such as our Aanya identity system) paired seamlessly with your SKU.",
      },
      {
        code: "04 · LAUNCH TEASERS",
        title: "Short Promotional Launch Edits",
        description:
          "10-second vertical motion beats pairing sensory reveals, unboxing moments and crisp packshot closers.",
      },
    ],
    deliverables: [
      "Full-bleed 9:16 Instagram Reels exports + matched 4:5 cover crops",
      "Coordinated typography-safe margins respecting Reels UI overlays",
      "Clean color palette grading anchored to your brand tone",
    ],
    productionSteps: [
      {
        step: "01",
        title: "Aesthetic Direction Check",
        detail: "Align lighting mood, wardrobe/prop cues and existing Instagram grid identity.",
      },
      {
        step: "02",
        title: "Shot List & Hook Framing",
        detail: "Plan opening sensory frame and clean mid-reel product clarity.",
      },
      {
        step: "03",
        title: "Production & Motion Refinement",
        detail: "Assemble vertical cuts with smooth rhythm, ambient sound or creator voiceover.",
      },
      {
        step: "04",
        title: "Reels + Cover Delivery",
        detail: "Receive ready-to-post videos with sharp matching cover posters.",
      },
    ],
    disclosureTitle: "Production Integrity Note",
    disclosureCopy:
      "Every creator clip shown here distinguishes real user-owned portfolio recordings or commissioned client films from synthetic AI concept illustrations. We focus purely on creative direction and production—not paid social account management.",
    relatedProjectIds: ["ugc-01", "ugc-03", "ugc-07", "ugc-09", "ugc-11", "cv-02"],
    relatedWorkRoute: {
      label: "Explore Creator & Product Reels",
      to: "/work",
      searchCategory: "Creator Content",
    },
    ctaHeading: "Ready for cohesive Instagram Reels that elevate your product grid?",
    ctaLabel: "Enquire About Instagram Reels",
  },

  "ai-product-video-ads": {
    id: "ai-product-video-ads",
    slug: "/services/ai-product-video-ads",
    departmentLabel: "AI Video Production",
    departmentTo: "/services/video-production",
    enquiryServiceValue: "AI Product Video Ads",
    seo: {
      title: "AI Product Video Ads & Commercials | Designmela Studio",
      description:
        "High-craft AI product video ads, food and beauty showcase reels and visual metaphor commercials produced creatively in India for global brands.",
      ogTitle: "AI Product Video Ads | Designmela Studio",
      ogDescription:
        "Sculpted product commercials, conceptual motion studies and short-form video advertisements focused 100% on visual craft.",
      serviceType: "AI Product Video Advertisement Production",
    },
    eyebrow: "AI VIDEO PRODUCTION · PRODUCT COMMERCIALS",
    h1: "AI Product Video Ads & Showcase Films",
    positioningLead:
      "Sculpted product films, conceptual advertising visuals and short-form video ads built around creative production—not ad buying or media management.",
    introBody:
      "We help brands turn physical SKUs into crisp vertical commercials and conceptual product showcases—bridging physical craftsmanship, macro ingredient energy, food & beverage warmth, and clean editorial lighting without agency bloat.",
    heroMedia: {
      kind: "video",
      image: "/assets/studio/video-posters/client-elysore.webp",
      video: "/assets/studio/client-videos/elysore-candle.mp4#t=0.1",
      poster: "/assets/studio/video-posters/client-elysore.webp",
      alt: "Elysore artisanal mandala candle commercial film lit by afternoon window light",
      caption: "10s Sensory Commercial Film — Elysore Mandala Candle (Client Work)",
    },
    formatsHeading: "Product Video Ad Specialties",
    formats: [
      {
        code: "01 · PRODUCT SHOWCASES",
        title: "Studio & Tabletop Showcase Videos",
        description:
          "Clean commercial motion highlighting packaging foil, brushed metal surfaces and real material craft.",
      },
      {
        code: "02 · SENSORY & MACRO",
        title: "Food, Beverage & Beauty Motion",
        description:
          "Warm pouring/ignition reveals, texture close-ups and atmospheric liquid movement tailored to food & skincare.",
      },
      {
        code: "03 · CONCEPT ADVERTISING",
        title: "Visual Metaphor & Key Frame Spots",
        description:
          "Bold creative directions translating abstract fragrance notes or ingredient science into memorable openings.",
      },
      {
        code: "04 · SHORT PROMO CUTS",
        title: "Focused 10–15s Promotional Films",
        description:
          "Tightly paced spots structured for paid placements, PDP video players and launch pages.",
      },
    ],
    deliverables: [
      "Master vertical 9:16 H.264/MP4 exports (+ lightweight WebM hero loops)",
      "Opening frame storyboard breakdowns & visual continuity alignment",
      "Optional silent ambient cuts alongside audio-enabled master spots",
    ],
    productionSteps: [
      {
        step: "01",
        title: "Product & Concept Lock",
        detail:
          "Identify the defining visual hook—material sheen, ignition ritual, or ingredient burst.",
      },
      {
        step: "02",
        title: "Moodboard & Sequential Beats",
        detail: "Map 3 to 4 crisp story beats before generating or shooting frames.",
      },
      {
        step: "03",
        title: "Motion Production",
        detail: "Produce and assemble scenes keeping labels, colors and object proportions stable.",
      },
      {
        step: "04",
        title: "Final Delivery",
        detail: "Provide clean masters for your performance or brand marketing team to deploy.",
      },
    ],
    disclosureTitle: "Creative Production Scope",
    disclosureCopy:
      "Designmela Studio is an independent creative production partner—we conceive and deliver finished video ads and visual assets rather than running ad accounts, media buying, or performance reporting. Advanced multi-scene CGI brand films remain marked Coming Soon while we refine pipeline reliability.",
    relatedProjectIds: ["cv-01", "cv-02", "pf-01", "pf-02", "adv-01", "adv-07"],
    relatedWorkRoute: {
      label: "Watch Case Study: From Brief to Final Film",
      to: "/work/from-brief-to-final-film",
    },
    ctaHeading: "Need distinctive video ads crafted around your flagship product?",
    ctaLabel: "Enquire About Product Video Ads",
  },

  "virtual-influencer-content": {
    id: "virtual-influencer-content",
    slug: "/services/virtual-influencer-content",
    departmentLabel: "AI Video Production",
    departmentTo: "/services/video-production",
    enquiryServiceValue: "Virtual Influencer Content",
    seo: {
      title: "Virtual Influencer Content & Consistent AI Models | Designmela Studio",
      description:
        "Custom fictional virtual characters and consistent AI model photography & presenter visuals for global brands—always clearly disclosed as AI-generated.",
      ogTitle: "Virtual Influencer Content & Consistent AI Models | Designmela Studio",
      ogDescription:
        "One recognisable virtual identity across multi-angle lookbooks, skincare campaigns, café storytelling and creator framing.",
      serviceType: "Virtual Influencer & Consistent AI Model Production",
    },
    eyebrow: "AI VIDEO & VISUAL PRODUCTION · VIRTUAL TALENT",
    h1: "Virtual Influencer Content & Consistent AI Models",
    positioningLead:
      "Create bespoke synthetic brand characters who hold the same recognisable identity across seasonal campaigns, product photography and vertical presenter concepts.",
    introBody:
      "Most synthetic imagery generates a brand-new face every prompt. We solve identity drift by locking an anatomical turnaround sheet first—enabling global brands to build recurring virtual talent without ongoing reshoots or travel overhead.",
    heroMedia: {
      kind: "image",
      image: "/assets/studio/virtual-models/01-aanya-turnaround.webp",
      alt: "Three-angle studio turnaround identity sheet of synthetic model Aanya showing front, right profile and three-quarter portraits",
      caption:
        "Identity Lock Foundation — Synthetic Studio Model Aanya (AI-Generated Fictional Character)",
    },
    formatsHeading: "Virtual Character Capabilities",
    formats: [
      {
        code: "01 · IDENTITY SHEETS",
        title: "Multi-Angle Turnaround Architecture",
        description:
          "Front, 90-degree profile and three-quarter anchors locking exact eye geometry, bone structure and facial marks.",
      },
      {
        code: "02 · RECURRING CAMPAIGNS",
        title: "Outfit, Hair & Expression Control",
        description:
          "Shift effortlessly from candid laughter in tailored blazers to poised minimal knitwear across seasonal drops.",
      },
      {
        code: "03 · SKU INTEGRATION",
        title: "Product-in-Hand Photography",
        description:
          "Direct the same character holding your locked skincare dropper, apparel SKU or beverage tin cleanly.",
      },
      {
        code: "04 · PRESENTER FRAMING",
        title: "Vertical Creator & Social Concepts",
        description:
          "Eye-level 9:16 apartment & lifestyle scenes built for modern creator-style storytelling.",
      },
    ],
    deliverables: [
      "Master character turnaround & proportion guide",
      "Campaign image suites across 4:5, 3:4, and 9:16 placements",
      "Transparent synthetic disclosure guidance ready for brand compliance",
    ],
    productionSteps: [
      {
        step: "01",
        title: "Character Architecture Brief",
        detail: "Define persona aesthetic, wardrobe palette and target market resonance.",
      },
      {
        step: "02",
        title: "Turnaround Identity Lock",
        detail: "Approve the 3-angle reference sheet before casting the character into scenes.",
      },
      {
        step: "03",
        title: "Product & Lifestyle Scenes",
        detail:
          "Combine approved character + product packshot references into cohesive stills or presenter frames.",
      },
      {
        step: "04",
        title: "Ongoing Ecosystem Expansion",
        detail: "Scale seamlessly across new product launches with complete facial continuity.",
      },
    ],
    disclosureTitle: "Mandatory Virtual Character Disclosure",
    disclosureCopy:
      "Every character created under our Virtual Model direction—including studio model Aanya—is 100% synthetic and AI-generated. We clearly disclose virtual performers and never pass off AI characters as real human customers.",
    relatedProjectIds: ["vm-01", "opc-01", "adv-02", "adv-05"],
    relatedWorkRoute: {
      label: "Inspect Full Aanya Character Ecosystem",
      to: "/work/consistent-virtual-models",
    },
    ctaHeading: "Want a custom consistent virtual character designed around your brand?",
    ctaLabel: "Enquire About Virtual Models",
  },

  "ai-product-photography": {
    id: "ai-product-photography",
    slug: "/services/ai-product-photography",
    departmentLabel: "AI Visual Production",
    departmentTo: "/services/visual-production",
    enquiryServiceValue: "AI Product Photography",
    seo: {
      title: "AI Product Photography & Campaign Visuals | Designmela Studio",
      description:
        "Studio-quality AI product photography, e-commerce graphics, luxury editorials and conceptual advertising visuals preserving exact labels and SKU geometry.",
      ogTitle: "AI Product Photography | Designmela Studio",
      ogDescription:
        "One product packshot transformed into cohesive luxury, minimalist, e-commerce and conceptual campaign photography.",
      serviceType: "AI Product Photography & Art Direction",
    },
    eyebrow: "AI VISUAL PRODUCTION · PRODUCT PHOTOGRAPHY",
    h1: "AI Product Photography & Editorial Worlds",
    positioningLead:
      "From crisp marketplace infographics and sunlit stone sets to conceptual advertising key visuals—built with strict respect for product labels and geometry.",
    introBody:
      "International e-commerce and DTC brands rarely fail because of poor lighting options—they fail because distorted bottle typography destroys buyer credibility. Our workflow locks your exact SKU geometry before staging travertine, linen, seasonal or surreal campaign worlds around it.",
    heroMedia: {
      kind: "image",
      image: "/assets/studio/product-advertising/01-solstice-liquid-splash.webp",
      alt: "Emerald fluted SOLSTICE Botanical Tonic bottle floating amidst frozen water splash and blood orange slices on travertine",
      caption: "Conceptual Beverage Advertising — SOLSTICE Botanical Tonic (Studio Concept)",
    },
    formatsHeading: "Visual Photography Disciplines",
    formats: [
      {
        code: "01 · E-COMMERCE SUITES",
        title: "Marketplace & Feature Callout Graphics",
        description:
          "Clean packaging-plus-product spreads highlighting texture zoom-ins, ports, switches and box inclusions.",
      },
      {
        code: "02 · LUXURY EDITORIAL",
        title: "Architectural & Stone Set Photography",
        description:
          "Sunlit travertine, brushed brass and warm shadow caustics crafted for websites and flagship launches.",
      },
      {
        code: "03 · LIFESTYLE CONTEXT",
        title: "Tactile Tabletop & Home Staging",
        description:
          "Natural bathroom vanities, morning kitchen counters and café terraces placing SKUs in lived-in settings.",
      },
      {
        code: "04 · CONCEPTUAL ADS",
        title: "Exaggerated Scale, Exploded & Surreal Art",
        description:
          "Disassembled hardware drivers, levitating botanical ingredients and visual metaphors that command scroll stops.",
      },
      {
        code: "05 · ONE PRODUCT, 6 WORLDS",
        title: "Multi-Concept SKU Scaling",
        description:
          "Adapt one base packshot seamlessly across seasonal harvests, minimalist PDPs and paid ad concepts.",
      },
      {
        code: "06 · APPAREL & HARDWARE",
        title: "Flat-Lays & Industrial Material Craft",
        description:
          "High-contrast street concrete flat-lays alongside serene anodized-metal consumer electronics studies.",
      },
    ],
    deliverables: [
      "Print-crisp WebP, AVIF & high-resolution master deliverables",
      "Strict label typography & colour accuracy verification",
      "Multi-aspect exports tailored for PDP (1:1 / 4:5), social (9:16), and banners",
    ],
    productionSteps: [
      {
        step: "01",
        title: "Packshot Audit",
        detail: "Review your clean base product photos and label files to lock exact proportions.",
      },
      {
        step: "02",
        title: "Material & Lighting Moodboard",
        detail: "Define surface palettes (travertine, oak, slate, linen) and sun angle.",
      },
      {
        step: "03",
        title: "Art-Directed Generation",
        detail: "Generate and composite bespoke environments around the untouched SKU.",
      },
      {
        step: "04",
        title: "Quality Pass & Export",
        detail: "Inspect typography legibility, specular wrap and shadows before global handoff.",
      },
    ],
    disclosureTitle: "Client Work vs. Studio Concept Clarity",
    disclosureCopy:
      "Featured hardware, fragrance and skincare campaigns showcase both real client apparel/e-commerce commissions (Urban Tees, Crystal Lamp Suite) and original Designmela Studio fictional concept brands (SOLÈNE, ORVÉA, VERA, SOLSTICE, AUREL).",
    relatedProjectIds: ["pp-01", "pp-07", "pp-08", "pp-09", "adv-02", "adv-07"],
    relatedWorkRoute: {
      label: "Explore One Product, Six Concept Worlds",
      to: "/work/one-product-multiple-concepts",
    },
    ctaHeading: "Turn one product SKU into an unmistakable visual world.",
    ctaLabel: "Enquire About Product Photography",
  },
};
