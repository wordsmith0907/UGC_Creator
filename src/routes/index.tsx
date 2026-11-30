import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, useCallback, useMemo, type PointerEvent } from "react";
import {
  PORTFOLIO_CATEGORIES,
  VIDEO_SUBCATEGORIES,
  curatedAllProjects,
  studioProjects,
  studioServices,
  type PortfolioCategoryFilter,
  type VideoSubcategory,
  type StudioProject,
} from "../data/projects";
import {
  brandConfig,
  navigationLinks,
  heroConfig,
  comingSoonConfig,
  aboutConfig,
} from "../data/studio-config";
import { EditorialContact } from "../components/EditorialContact";
import { OneProductConcepts } from "../components/OneProductConcepts";
import { ProjectLightbox } from "../components/ProjectLightbox";

// =============================================================================
// RING CAROUSEL CONSTANTS (Hero — Preserved Geometry & Physics)
// =============================================================================
const panelWidth = 360;
const panelGap = 10;
const panelCount = 16;
const radius = (panelCount * (panelWidth + panelGap)) / (2 * Math.PI);
const autoRotateDegreesPerSecond = 12;
const dragSensitivity = 0.25;
const inertiaFrictionPerFrame = 0.94;
const inertiaStopVelocity = 0.05;

// =============================================================================
// ROUTE DEFINITION & SEO METADATA
// =============================================================================
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Designmela Studio | AI Visual Production, Video & Creative Content",
      },
      {
        name: "description",
        content:
          "Designmela Studio creates AI-powered product visuals, engaging videos and distinctive social media content for modern brands.",
      },
      {
        property: "og:title",
        content: "Designmela Studio | AI Visual Production, Video & Creative Content",
      },
      {
        property: "og:description",
        content:
          "Designmela Studio creates AI-powered product visuals, engaging videos and distinctive social media content for modern brands.",
      },
      { property: "og:image", content: brandConfig.ogImagePlaceholder },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

// =============================================================================
// PORTFOLIO CARD COMPONENT (Lazy Video Preview on Hover + Click Lightbox)
// =============================================================================
function PortfolioCard({
  project,
  onOpen,
}: {
  project: StudioProject;
  onOpen: (p: StudioProject) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasRequestedVideo, setHasRequestedVideo] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const previewSource = project.video;

  const handleMouseEnter = () => {
    if (!previewSource) return;
    setHasRequestedVideo(true);
    requestAnimationFrame(() => {
      const vid = videoRef.current;
      if (!vid) return;
      vid.currentTime = 0;
      vid.play().catch(() => {
        setIsPlaying(false);
      });
    });
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setIsPlaying(false);
  };

  const badgeLabel = project.videoVariations?.length
    ? `${project.videoVariations.length} Spots · Brand Reel`
    : project.video
      ? project.adFormat || "UGC Video"
      : project.slides?.length
        ? `${project.slides.length} Slides · Carousel`
        : project.contentKind === "brand-identity"
          ? "Brand Identity"
          : project.contentKind === "social-post"
            ? "Social Post"
            : project.contentKind === "opc"
              ? "6 Concepts"
              : project.variations?.length
                ? `${project.variations.length} Visuals · Series`
                : "Product Shoot";

  return (
    <article className="sc-card" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div
        className={`sc-card-media ${project.mediaFit === "contain" ? "sc-card-media--contain" : ""}`}
        onClick={() => onOpen(project)}
        role="button"
        tabIndex={0}
        aria-label={`View ${project.title} (${project.category})`}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen(project);
          }
        }}
      >
        <img
          src={project.poster || project.image}
          alt={`${project.title} — ${project.productIndustry}`}
          loading="eager"
          decoding="async"
          draggable={false}
          className={`sc-card-poster ${isPlaying ? "is-hidden" : ""}`}
        />

        {previewSource && hasRequestedVideo && (
          <video
            ref={videoRef}
            src={previewSource}
            poster={project.poster || project.image}
            muted
            loop
            playsInline
            preload="metadata"
            onPlaying={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => {
              setIsPlaying(false);
              setHasRequestedVideo(false);
            }}
            className="sc-card-video"
          />
        )}

        {project.video && (
          <div className="sc-card-badges sc-card-badges--video">
            <span className="sc-card-media-type">
              <svg
                width="10"
                height="10"
                viewBox="0 0 12 12"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M2.5 1.8L10 6L2.5 10.2V1.8Z" />
              </svg>
              {badgeLabel}
            </span>
          </div>
        )}
      </div>

      <div className="sc-card-info">
        <div className="sc-card-meta">
          <span className="sc-card-num-tag">{project.number}</span>
          <span className="sc-card-category">{badgeLabel}</span>
          <span className="sc-card-dot" aria-hidden="true">
            ·
          </span>
          <span className="sc-card-industry">{project.productIndustry}</span>
        </div>
        <h3 className="sc-card-title">{project.title}</h3>
        <p className="sc-card-concept">{project.concept}</p>
      </div>
    </article>
  );
}

// =============================================================================
// SERVICE 02 INTERACTIVE VIDEO TILE (Lazy Hover Preview)
// =============================================================================
function ServiceVideoShowcaseTile({
  video,
  poster,
  alt,
  caption,
}: {
  video?: string | undefined;
  poster?: string | undefined;
  alt: string;
  caption: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activated, setActivated] = useState(false);
  const [playing, setPlaying] = useState(false);

  const startPreview = () => {
    if (!video) return;
    setActivated(true);
    requestAnimationFrame(() => {
      const vid = videoRef.current;
      if (!vid) return;
      vid.currentTime = 0;
      vid.play().catch(() => {
        setPlaying(false);
      });
    });
  };

  const stopPreview = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setPlaying(false);
  };

  return (
    <figure
      className="svc-media-figure svc-media-figure--video"
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
      onClick={() => (playing ? stopPreview() : startPreview())}
    >
      <div className="svc-media-frame svc-media-frame--dark">
        <img
          src={poster}
          alt={alt}
          loading="eager"
          decoding="async"
          draggable={false}
          className={`svc-media-poster ${playing ? "is-hidden" : ""}`}
        />
        {video && activated && (
          <video
            ref={videoRef}
            src={video}
            poster={poster}
            muted
            loop
            playsInline
            preload="metadata"
            onPlaying={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onError={() => {
              setPlaying(false);
              setActivated(false);
            }}
            className="svc-media-video"
          />
        )}
        <span className="svc-video-pill">
          <span className="svc-video-pill-dot" aria-hidden="true" />
          {playing ? "Playing 3s Preview" : "Hover or Tap Preview"}
        </span>
      </div>
      <figcaption className="svc-media-caption svc-media-caption--dark">{caption}</figcaption>
    </figure>
  );
}

// =============================================================================
// MAIN STUDIO PAGE
// =============================================================================
function HomePage() {
  // Navigation & scroll state
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeNavSection, setActiveNavSection] = useState<string>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Ring carousel refs (Hero — preserved geometry & inertia)
  const ringRef = useRef<HTMLDivElement>(null);
  const rotation = useRef(0);
  const velocity = useRef(0);
  const dragging = useRef(false);
  const lastPointer = useRef({ x: 0, time: 0 });

  // Portfolio category filter, sub-filters & lightbox
  const [activeCategory, setActiveCategory] = useState<PortfolioCategoryFilter>("All");
  const [activeVideoSubcategory, setActiveVideoSubcategory] =
    useState<VideoSubcategory>("All Videos");
  const [activeSocialKind, setActiveSocialKind] = useState<"all" | "carousel" | "social-post">(
    "all",
  );
  const [activeProject, setActiveProject] = useState<StudioProject | null>(null);
  const workGridRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  // Contact enquiry prefill state
  const [selectedServiceForContact, setSelectedServiceForContact] = useState<string | undefined>(
    undefined,
  );
  const [contactOpenSignal, setContactOpenSignal] = useState<number>(0);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      return curatedAllProjects;
    }
    if (activeCategory === "Video Production") {
      const videos = studioProjects.filter((p) => p.category === "Video Production");
      if (activeVideoSubcategory === "All Videos") return videos;
      return videos.filter((p) => p.videoSubcategory === activeVideoSubcategory);
    }
    if (activeCategory === "Social Media & Content") {
      const socialItems = studioProjects.filter((p) => p.category === "Social Media & Content");
      if (activeSocialKind === "all") return socialItems;
      return socialItems.filter((p) => p.contentKind === activeSocialKind);
    }
    return studioProjects.filter((p) => p.category === activeCategory);
  }, [activeCategory, activeVideoSubcategory, activeSocialKind]);

  // Smooth navigation + Start a Project triggers
  const navigateToSection = useCallback((sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      window.history.pushState(null, "", `#${sectionId}`);
    }
  }, []);

  const handleStartProject = useCallback((serviceValue?: string) => {
    setMobileMenuOpen(false);
    if (serviceValue) {
      setSelectedServiceForContact(serviceValue);
    }
    setContactOpenSignal((n) => n + 1);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
      window.history.pushState(null, "", "#contact");
    }
  }, []);

  // Scroll listener for subtle sticky header background & active nav tracking
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navigationLinks.map((n) => n.sectionId);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveNavSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Escape closes mobile menu
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileMenuOpen]);

  // Ring carousel animation loop (preserved)
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previous = 0;

    const animate = (now: number) => {
      if (previous === 0) previous = now;
      const dt = Math.min(now - previous, 64);
      previous = now;

      if (!motion.matches) {
        if (!dragging.current) {
          rotation.current += (autoRotateDegreesPerSecond * dt) / 1000;
          if (Math.abs(velocity.current) >= inertiaStopVelocity) {
            const frames = dt / 16;
            const decay = Math.pow(inertiaFrictionPerFrame, frames);
            rotation.current += (velocity.current * (1 - decay)) / (1 - inertiaFrictionPerFrame);
            velocity.current *= decay;
          } else {
            velocity.current = 0;
          }
        }
        if (ringRef.current) {
          ringRef.current.style.transform = `rotateY(${rotation.current}deg)`;
        }
      }

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  // Editorial VIEW cursor on portfolio cards (desktop fine pointer only)
  useEffect(() => {
    const grid = workGridRef.current;
    const cursor = cursorRef.current;
    if (!grid || !cursor) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) return;

    let rafId = 0;
    let isHovering = false;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const render = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;

      if (cursor) {
        cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${
          isHovering ? 1 : 0.4
        })`;
        cursor.style.opacity = isHovering ? "1" : "0";
      }

      rafId = requestAnimationFrame(render);
    };

    const updateHoverState = (x: number, y: number, target?: EventTarget | null) => {
      if (document.body.style.overflow === "hidden") {
        isHovering = false;
        return;
      }
      const el = (target instanceof HTMLElement ? target : null) || document.elementFromPoint(x, y);
      const cardMedia = el?.closest(".sc-card-media");
      if (cardMedia && grid.contains(cardMedia)) {
        if (!isHovering) {
          currentX = x;
          currentY = y;
          isHovering = true;
        }
      } else {
        isHovering = false;
      }
    };

    const onPointerMove = (e: globalThis.PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      updateHoverState(targetX, targetY, e.target);
    };

    const onPointerLeave = () => {
      isHovering = false;
    };

    const onScroll = () => {
      if (targetX >= 0 && targetY >= 0) {
        updateHoverState(targetX, targetY);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [activeCategory]);

  useEffect(() => {
    if (activeProject && cursorRef.current) {
      cursorRef.current.style.opacity = "0";
    }
  }, [activeProject]);

  // Subtle scroll-triggered editorial fade-ins
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" },
    );

    document.querySelectorAll(".reveal-on-scroll").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Ring pointer handlers
  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragging.current = true;
    velocity.current = 0;
    lastPointer.current = { x: event.clientX, time: performance.now() };
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!dragging.current) return;
    const now = performance.now();
    const delta = -(event.clientX - lastPointer.current.x) * dragSensitivity;
    const dt = Math.max(now - lastPointer.current.time, 1);
    rotation.current += delta;
    if (Math.abs(delta) > 0) velocity.current = (delta / dt) * 16;
    if (ringRef.current) {
      ringRef.current.style.transform = `rotateY(${rotation.current}deg)`;
    }
    lastPointer.current = { x: event.clientX, time: now };
  };

  const onPointerEnd = () => {
    if (performance.now() - lastPointer.current.time > 80) {
      velocity.current = 0;
    }
    dragging.current = false;
  };

  // Lightbox controls
  const openLightbox = useCallback((project: StudioProject) => {
    setActiveProject(project);
    document.body.style.overflow = "hidden";
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveProject(null);
    document.body.style.overflow = "";
  }, []);

  // Services references for clean distinct rendering
  const visualService = studioServices[0];
  const videoService = studioServices[1];
  const socialService = studioServices[2];

  return (
    <>
      {/* ================================================================== */}
      {/* SECTION 01 — HEADER & NAVIGATION                                   */}
      {/* ================================================================== */}
      <header className={`site-nav ${isScrolled ? "is-scrolled" : ""}`}>
        <a
          className="site-nav-brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            navigateToSection("home");
          }}
          aria-label="Designmela Studio Home"
        >
          <img
            src={brandConfig.logoDark}
            alt={brandConfig.fullName}
            className="site-nav-logo"
            draggable={false}
          />
        </a>

        <nav className="site-nav-links" aria-label="Primary Navigation">
          {navigationLinks.map((item) => {
            const isActive = activeNavSection === item.sectionId;
            return (
              <a
                key={item.sectionId}
                href={item.href}
                className={isActive ? "is-active" : undefined}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSection(item.sectionId);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="site-nav-actions">
          <a
            href="#contact"
            className="site-nav-cta"
            onClick={(e) => {
              e.preventDefault();
              handleStartProject();
            }}
          >
            Start a Project
          </a>

          <button
            type="button"
            className="site-nav-burger"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span className={`burger-lines ${mobileMenuOpen ? "is-open" : ""}`}>
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${mobileMenuOpen ? "is-open" : ""}`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="mobile-drawer-backdrop" onClick={() => setMobileMenuOpen(false)} />
        <nav className="mobile-drawer-panel" aria-label="Mobile Navigation">
          <div className="mobile-drawer-links">
            {navigationLinks.map((item) => (
              <a
                key={item.sectionId}
                href={item.href}
                className={activeNavSection === item.sectionId ? "is-active" : undefined}
                tabIndex={mobileMenuOpen ? 0 : -1}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSection(item.sectionId);
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mobile-drawer-footer">
            <button
              type="button"
              className="btn-studio-primary btn-full"
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => handleStartProject()}
            >
              Start a Project
            </button>
          </div>
        </nav>
      </div>

      {/* ================================================================== */}
      {/* SECTION 02 — HERO                                                  */}
      {/* ================================================================== */}
      <main id="home" className="hero-experience">
        <div className="hero-copy-block">
          <p className="hero-eyebrow">
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            {heroConfig.eyebrow}
          </p>
          <h1 className="hero-heading">{heroConfig.headline}</h1>
          <p className="hero-subheadline">{heroConfig.subheadline}</p>
          <div className="hero-cta-group">
            <a
              href={heroConfig.primaryCta.href}
              className="btn-studio-primary"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection("our-work");
              }}
            >
              {heroConfig.primaryCta.label}
              <span aria-hidden="true">→</span>
            </a>
            <a
              href={heroConfig.secondaryCta.href}
              className="btn-studio-secondary"
              onClick={(e) => {
                e.preventDefault();
                handleStartProject();
              }}
            >
              {heroConfig.secondaryCta.label}
            </a>
          </div>
        </div>

        {/* Preserved 3D RingView Showcase displaying studio visuals */}
        <div
          className="ringview"
          aria-label="Interactive showcase of Designmela Studio production visuals"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onLostPointerCapture={onPointerEnd}
        >
          <div className="ringview-ring" ref={ringRef}>
            {Array.from({ length: panelCount }, (_, index) => {
              const panel =
                heroConfig.ringPanels[index % heroConfig.ringPanels.length] ??
                heroConfig.ringPanels[0];
              if (!panel) return null;
              return (
                <div
                  className={`ringview-panel ringview-panel-${index % heroConfig.ringPanels.length}`}
                  style={{
                    transform: `rotateY(${index * 22.5}deg) translateZ(-${radius}px)`,
                  }}
                  key={index}
                  aria-hidden="true"
                >
                  {panel.type === "video" ? (
                    <video
                      src={panel.src}
                      poster={panel.poster}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <img src={panel.src} alt="" draggable={false} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <p className="hero-ring-caption">Selected visual studies · Drag ring to explore</p>
      </main>

      {/* ================================================================== */}
      {/* SECTION 03 — SELECTED CREATIONS (PORTFOLIO)                        */}
      {/* ================================================================== */}
      <section className="sc-section" id="our-work" aria-labelledby="sc-heading">
        <div className="sc-container">
          <div className="sc-header-row reveal-on-scroll">
            <div className="sc-header-copy">
              <p className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                PORTFOLIO ARCHIVE
              </p>
              <h2 className="sc-heading" id="sc-heading">
                Selected Creations
              </h2>
            </div>
            <p className="sc-description">
              A collection of visual ideas, product stories and creative executions.
            </p>
          </div>

          {/* Category Filter Bar */}
          <div className="sc-filters" role="tablist" aria-label="Filter creations by discipline">
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`sc-filter-btn ${isActive ? "is-active" : ""}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {isActive && <span className="sc-filter-dot" aria-hidden="true" />}
                  <span>{category}</span>
                </button>
              );
            })}
          </div>

          {/* Secondary Sub-Filters for UGC Video Niches */}
          {activeCategory === "Video Production" && (
            <div className="sc-subfilters" aria-label="Filter UGC videos by industry">
              {VIDEO_SUBCATEGORIES.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  className={`sc-subfilter-btn ${activeVideoSubcategory === sub ? "is-active" : ""}`}
                  onClick={() => setActiveVideoSubcategory(sub)}
                >
                  {sub}
                </button>
              ))}
            </div>
          )}

          {/* Secondary Sub-Filters for Social Posts vs Carousels */}
          {activeCategory === "Social Media & Content" && (
            <div className="sc-subfilters" aria-label="Filter social deliverables">
              <button
                type="button"
                className={`sc-subfilter-btn ${activeSocialKind === "all" ? "is-active" : ""}`}
                onClick={() => setActiveSocialKind("all")}
              >
                All Social (10)
              </button>
              <button
                type="button"
                className={`sc-subfilter-btn ${activeSocialKind === "carousel" ? "is-active" : ""}`}
                onClick={() => setActiveSocialKind("carousel")}
              >
                Multi-Slide Carousels (3)
              </button>
              <button
                type="button"
                className={`sc-subfilter-btn ${activeSocialKind === "social-post" ? "is-active" : ""}`}
                onClick={() => setActiveSocialKind("social-post")}
              >
                Social Media Posts (7)
              </button>
            </div>
          )}

          {/* Editorial Portfolio Grid */}
          <div className="sc-grid" ref={workGridRef}>
            {filteredProjects.map((project) => (
              <PortfolioCard key={project.id} project={project} onOpen={openLightbox} />
            ))}
          </div>

          {activeCategory === "All" && (
            <div className="sc-archive-bar">
              <span>
                Showing curated highlights across Visual, Video, Social &amp; Concept directions.
              </span>
              <div className="sc-archive-actions">
                <button
                  type="button"
                  className="sc-archive-link"
                  onClick={() => setActiveCategory("Video Production")}
                >
                  Browse all{" "}
                  {studioProjects.filter((p) => p.category === "Video Production").length} Videos →
                </button>
                <button
                  type="button"
                  className="sc-archive-link"
                  onClick={() => setActiveCategory("Social Media & Content")}
                >
                  Explore Posts &amp; Carousels →
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================== */}
      {/* SECTION 04 — SIGNATURE FEATURE: ONE PRODUCT. MULTIPLE CONCEPTS.    */}
      {/* ================================================================== */}
      <OneProductConcepts
        onExploreClick={() => handleStartProject("One Product, Multiple Concepts")}
      />

      {/* ================================================================== */}
      {/* SECTION 05 — SERVICES ("WHAT WE CREATE")                           */}
      {/* ================================================================== */}
      <section className="services-section" id="services" aria-labelledby="services-heading">
        <div className="services-container">
          <div className="services-header reveal-on-scroll">
            <p className="studio-eyebrow">
              <span className="studio-eyebrow-dot" aria-hidden="true" />
              STUDIO DISCIPLINES
            </p>
            <h2 className="services-heading" id="services-heading">
              What We Create
            </h2>
            <p className="services-subtext">Three creative disciplines. One studio.</p>
          </div>

          {/* Discipline 01 — Editorial Light Spread (AI Visual Production) */}
          {visualService && (
            <article className="svc-band svc-band--visual reveal-on-scroll">
              <div className="svc-visual-copy">
                <div className="svc-title-row">
                  <span className="svc-index">{visualService.number}</span>
                  <h3 className="svc-title">{visualService.title}</h3>
                </div>
                <p className="svc-desc">{visualService.description}</p>

                <ul className="svc-capabilities-grid">
                  {visualService.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="svc-action-row">
                  <button
                    type="button"
                    className="svc-enquire-link"
                    onClick={() => handleStartProject(visualService.enquiryValue)}
                  >
                    Enquire about AI Visual Production
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>

              <figure className="svc-media-figure svc-media-figure--still">
                <div className="svc-media-frame">
                  <img
                    src={visualService.media.image}
                    alt={visualService.media.alt}
                    loading="lazy"
                    draggable={false}
                  />
                </div>
                <figcaption className="svc-media-caption">{visualService.media.caption}</figcaption>
              </figure>
            </article>
          )}

          {/* Discipline 02 — Deep Charcoal Motion Block (AI Video Production) */}
          {videoService && (
            <article className="svc-band svc-band--video reveal-on-scroll">
              <ServiceVideoShowcaseTile
                video={videoService.media.video}
                poster={videoService.media.poster}
                alt={videoService.media.alt}
                caption={videoService.media.caption}
              />

              <div className="svc-video-copy">
                <div className="svc-title-row svc-title-row--dark">
                  <span className="svc-index svc-index--dark">{videoService.number}</span>
                  <h3 className="svc-title svc-title--dark">{videoService.title}</h3>
                </div>
                <p className="svc-desc svc-desc--dark">{videoService.description}</p>

                <ul className="svc-capabilities-grid svc-capabilities-grid--dark">
                  {videoService.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                {videoService.note && <p className="svc-scope-note">{videoService.note}</p>}

                <div className="svc-action-row">
                  <button
                    type="button"
                    className="svc-enquire-link svc-enquire-link--dark"
                    onClick={() => handleStartProject(videoService.enquiryValue)}
                  >
                    Enquire about AI Video Production
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Discipline 03 — Structured Multi-Format Split (Social Media & Content) */}
          {socialService && (
            <article className="svc-band svc-band--social reveal-on-scroll">
              <div className="svc-social-copy">
                <div className="svc-title-row">
                  <span className="svc-index">{socialService.number}</span>
                  <h3 className="svc-title">{socialService.title}</h3>
                </div>
                <p className="svc-desc">{socialService.description}</p>

                <ul className="svc-capabilities-grid">
                  {socialService.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="svc-action-row">
                  <button
                    type="button"
                    className="svc-enquire-link"
                    onClick={() => handleStartProject(socialService.enquiryValue)}
                  >
                    Enquire about Social Media & Content
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>

              <div className="svc-social-formats-panel">
                <div className="svc-social-tiles">
                  <div className="svc-social-tile svc-social-tile--post">
                    <img
                      src={socialService.media.image}
                      alt={socialService.media.alt}
                      loading="lazy"
                      draggable={false}
                    />
                    <span>Feed Post · 4:5</span>
                  </div>
                  <div className="svc-social-tile svc-social-tile--post">
                    <img
                      src={socialService.media.poster || socialService.media.image}
                      alt="Designmela Studio 6-slide editorial carousel cover"
                      loading="lazy"
                      draggable={false}
                    />
                    <span>Carousel Deck · 4:5</span>
                  </div>
                </div>
                <p className="svc-media-caption">{socialService.media.caption}</p>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* ================================================================== */}
      {/* SECTION 06 — COMING SOON ("BEYOND THE FRAME.")                     */}
      {/* ================================================================== */}
      <section className="cs-section" id="beyond-the-frame" aria-labelledby="cs-heading">
        <div className="cs-container reveal-on-scroll">
          <div className="cs-header">
            <div className="cs-status-pill">
              <span className="cs-status-dot" aria-hidden="true" />
              <span>{comingSoonConfig.statusLabel}</span>
            </div>
            <h2 className="cs-heading" id="cs-heading">
              {comingSoonConfig.heading}
            </h2>
            <p className="cs-description">{comingSoonConfig.description}</p>
          </div>

          <div className="cs-grid">
            {comingSoonConfig.capabilities.map((cap) => (
              <div className="cs-card" key={cap.id}>
                <div className="cs-card-top">
                  <span className="cs-card-index">{cap.index}</span>
                  <span className="cs-card-badge">{cap.status}</span>
                </div>
                <h3 className="cs-card-title">{cap.title}</h3>
                <p className="cs-card-desc">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* SECTION 07 — ABOUT THE STUDIO                                      */}
      {/* ================================================================== */}
      <section className="about-section" id="about" aria-labelledby="about-h">
        <div className="about-layout">
          <div className="about-images">
            <div className="about-img-primary reveal-on-scroll">
              <img
                src={aboutConfig.visuals.primary.image}
                alt={aboutConfig.visuals.primary.alt}
                loading="lazy"
                draggable={false}
              />
            </div>
            <div className="about-img-secondary reveal-on-scroll">
              <img
                src={aboutConfig.visuals.secondary.image}
                alt={aboutConfig.visuals.secondary.alt}
                loading="lazy"
                draggable={false}
              />
            </div>
          </div>

          <div className="about-text">
            <p className="studio-eyebrow reveal-on-scroll">
              <span className="studio-eyebrow-dot" aria-hidden="true" />
              {aboutConfig.eyebrow}
            </p>
            <h2 className="about-heading-new reveal-on-scroll" id="about-h">
              {aboutConfig.heading}
            </h2>
            <div className="about-body-new reveal-on-scroll">
              {aboutConfig.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <a
              href={aboutConfig.ctaHref}
              className="btn-studio-secondary reveal-on-scroll"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection("our-work");
              }}
            >
              {aboutConfig.ctaLabel}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* SECTION 08 — CONTACT / PROJECT ENQUIRY                             */}
      {/* ================================================================== */}
      <EditorialContact
        preselectedService={selectedServiceForContact}
        openSignal={contactOpenSignal}
      />

      {/* ================================================================== */}
      {/* SECTION 09 — FOOTER                                                */}
      {/* ================================================================== */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand-col">
            <a
              href="#home"
              className="footer-brand-link"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection("home");
              }}
              aria-label="Back to top"
            >
              <img
                src={brandConfig.logoLight}
                alt={brandConfig.fullName}
                className="footer-brand-logo"
                draggable={false}
              />
            </a>
            <p className="footer-tagline">{brandConfig.descriptor}</p>
            <p className="footer-bio">{brandConfig.tagline}</p>
          </div>

          <div className="footer-nav-col">
            <p className="footer-col-title">NAVIGATION</p>
            <nav className="footer-nav-links" aria-label="Footer Navigation">
              {navigationLinks.map((item) => (
                <a
                  key={item.sectionId}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSection(item.sectionId);
                  }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-social-col">
            <p className="footer-col-title">CONNECT</p>
            <div className="footer-social-stack">
              <a
                href={brandConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
              >
                <svg
                  className="footer-social-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>{brandConfig.social.instagramHandle}</span>
              </a>

              <a
                href={brandConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
              >
                <svg
                  className="footer-social-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <span>WhatsApp Studio</span>
              </a>

              <a href={brandConfig.phoneHref} className="footer-social-link">
                <svg
                  className="footer-social-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{brandConfig.phoneDisplay}</span>
              </a>

              <a href={`mailto:${brandConfig.contactEmail}`} className="footer-social-link">
                <svg
                  className="footer-social-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>{brandConfig.contactEmail}</span>
              </a>

              <a
                href={brandConfig.parentBrandUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
              >
                <svg
                  className="footer-social-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3.6 9h16.8" />
                  <path d="M3.6 15h16.8" />
                  <path d="M12 3a14 14 0 0 0 0 18" />
                  <path d="M12 3a14 14 0 0 1 0 18" />
                </svg>
                <span>designmela.com</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} {brandConfig.fullName}. All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <Link to="/privacy" className="footer-credit-link">
              Privacy Policy
            </Link>
            <span className="footer-bottom-sep" aria-hidden="true">
              ·
            </span>
            <p className="footer-credit">
              <span className="footer-credit-label">A creative studio by </span>
              <a
                href={brandConfig.parentBrandUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-credit-link"
              >
                {brandConfig.parentBrandName}
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Custom Editorial VIEW Cursor for Portfolio Cards */}
      <div ref={cursorRef} className="sw-custom-cursor" aria-hidden="true">
        <span>VIEW</span>
      </div>

      {/* Project Detail & Media Lightbox */}
      <ProjectLightbox project={activeProject} onClose={closeLightbox} />
    </>
  );
}
