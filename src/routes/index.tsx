import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, useCallback, type PointerEvent } from "react";
import { homepageFeaturedProjects, studioServices, type StudioProject } from "../data/projects";
import { brandConfig, fullBrandLaunchData, heroConfig, processStages } from "../data/studio-config";
import { StudioLayout } from "../components/StudioLayout";
import { PortfolioCard } from "../components/PortfolioCard";
import { CreativeCapabilities } from "../components/CreativeCapabilities";
import { ProjectLightbox } from "../components/ProjectLightbox";
import { EditorialContact } from "../components/EditorialContact";
import { OptimizedImage } from "../components/StudioMedia";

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
      { property: "og:url", content: `${brandConfig.studioDomain}/` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${brandConfig.studioDomain}/` }],
  }),
  component: HomePage,
});

function HomePage() {
  // Ring carousel refs (Hero — preserved geometry & inertia)
  const ringViewportRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const rotation = useRef(0);
  const velocity = useRef(0);
  const dragging = useRef(false);
  const lastPointer = useRef({ x: 0, time: 0 });

  const [activeProject, setActiveProject] = useState<StudioProject | null>(null);
  const workGridRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  // Pause hero ring background videos when scrolled offscreen, hidden, lightbox open, or reduced-motion
  useEffect(() => {
    const container = ringViewportRef.current;
    if (!container) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = true;

    const syncRingVideos = () => {
      const shouldPlay = inView && !document.hidden && !motionQuery.matches && !activeProject;
      container.querySelectorAll("video").forEach((vid) => {
        if (shouldPlay) {
          if (vid.paused) {
            vid.play().catch(() => {});
          }
        } else if (!vid.paused) {
          vid.pause();
        }
      });
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              inView = entries.some((e) => e.isIntersecting);
              syncRingVideos();
            },
            { threshold: 0.05 },
          )
        : null;

    observer?.observe(container);
    document.addEventListener("visibilitychange", syncRingVideos);
    motionQuery.addEventListener("change", syncRingVideos);
    syncRingVideos();

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", syncRingVideos);
      motionQuery.removeEventListener("change", syncRingVideos);
    };
  }, [activeProject]);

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
    if (performance.now() - lastPointer.current.time > 80) velocity.current = 0;
    dragging.current = false;
  };

  // Emit verified Organization + WebSite JSON-LD schema cleanly
  useEffect(() => {
    const scriptId = "studio-org-jsonld";
    let el = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!el) {
      el = document.createElement("script");
      el.id = scriptId;
      el.type = "application/ld+json";
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          name: brandConfig.fullName,
          url: brandConfig.studioDomain,
          email: brandConfig.contactEmail,
          sameAs: [brandConfig.social.instagramUrl, brandConfig.parentBrandUrl],
          parentOrganization: {
            "@type": "Organization",
            name: brandConfig.parentBrandName,
            url: brandConfig.parentBrandUrl,
          },
          address: {
            "@type": "PostalAddress",
            addressCountry: "IN",
          },
        },
        {
          "@type": "WebSite",
          name: brandConfig.fullName,
          url: brandConfig.studioDomain,
        },
      ],
    });
    return () => {
      document.getElementById(scriptId)?.remove();
    };
  }, []);

  // Subtle custom VIEW cursor over Selected Work cards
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
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${
        isHovering ? 1 : 0.4
      })`;
      cursor.style.opacity = isHovering ? "1" : "0";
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

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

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

  const openLightbox = useCallback((project: StudioProject) => {
    setActiveProject(project);
    document.body.style.overflow = "hidden";
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveProject(null);
    document.body.style.overflow = "";
  }, []);

  return (
    <StudioLayout transparentHeroNav>
      {/* ================================================================== */}
      {/* 1. HERO — PRESERVED 3D RINGVIEW CAROUSEL                           */}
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
            <Link to={heroConfig.primaryCta.to} className="btn-studio-primary">
              {heroConfig.primaryCta.label}
              <span aria-hidden="true">→</span>
            </Link>
            <Link to={heroConfig.secondaryCta.to} className="btn-studio-secondary">
              {heroConfig.secondaryCta.label}
            </Link>
          </div>
        </div>

        {/* Preserved 3D RingView Showcase displaying studio visuals */}
        <div
          ref={ringViewportRef}
          className="ringview"
          aria-label="Interactive showcase of Designmela Studio production visuals"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onLostPointerCapture={onPointerEnd}
        >
          <div className="ringview-stage">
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
        </div>

        <p className="hero-ring-caption">Selected visual studies · Drag ring to explore</p>
      </main>

      {/* ================================================================== */}
      {/* 2. SELECTED WORK — CURATED 4-PROJECT PREVIEW                       */}
      {/* ================================================================== */}
      <section className="sc-section" aria-labelledby="home-work-heading">
        <div className="sc-container">
          <div className="sc-header-row reveal-on-scroll">
            <div className="sc-header-copy">
              <p className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                SELECTED WORK
              </p>
              <h2 className="sc-heading" id="home-work-heading">
                Curated Studio Production
              </h2>
            </div>
            <p className="sc-description">
              A focused selection across conceptual visuals, apparel direction, vertical motion and
              packaging design.
            </p>
          </div>

          <div className="home-selected-grid" ref={workGridRef}>
            {homepageFeaturedProjects.map((project) => (
              <PortfolioCard
                key={project.id}
                project={project}
                onOpen={openLightbox}
                showCaseStudyLink
                compactMeta
              />
            ))}
          </div>

          <div className="sc-archive-bar">
            <span>
              Explore photography, creator reels, product films and social decks in our archive.
            </span>
            <Link to="/work" className="sc-archive-link">
              View All Work →
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 3. CREATIVE CAPABILITIES — ASYMMETRICAL EDITORIAL SHOWCASE          */}
      {/* ================================================================== */}
      <CreativeCapabilities />

      {/* ================================================================== */}
      {/* 4. THREE SERVICE DEPARTMENTS PREVIEW                               */}
      {/* ================================================================== */}
      <section className="home-svc-section" aria-labelledby="home-svc-heading">
        <div className="studio-container">
          <div className="sc-header-row reveal-on-scroll">
            <div className="sc-header-copy">
              <p className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                STUDIO DEPARTMENTS
              </p>
              <h2 className="sc-heading" id="home-svc-heading">
                Three Creative Disciplines
              </h2>
            </div>
            <Link to="/services" className="sc-archive-link">
              All Services Overview →
            </Link>
          </div>

          <div className="home-svc-grid">
            {studioServices.map((svc) => (
              <Link key={svc.id} to={svc.to} className="home-svc-card reveal-on-scroll">
                <span className="svc-index">{svc.number}</span>
                <h3 className="home-svc-title">{svc.title}</h3>
                <p className="home-svc-desc">{svc.description}</p>
                <span className="svc-enquire-link">
                  Explore Department <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>

          <div className="fbl-home-preview">
            <div className="fbl-home-preview-copy">
              <span className="cap-num-label">{fullBrandLaunchData.homepagePreview.eyebrow}</span>
              <h3 className="fbl-home-preview-title">
                {fullBrandLaunchData.homepagePreview.title}
              </h3>
              <p className="fbl-home-preview-desc">{fullBrandLaunchData.homepagePreview.summary}</p>
              <div className="fbl-home-preview-actions">
                <Link to={fullBrandLaunchData.homepagePreview.to} className="btn-studio-primary">
                  {fullBrandLaunchData.homepagePreview.ctaLabel} <span aria-hidden="true">→</span>
                </Link>
                <Link to="/services/carousel-design" className="sc-archive-link">
                  Dedicated Carousel Design →
                </Link>
              </div>
            </div>

            <div className="fbl-home-preview-trio" aria-label="Coordinated SOLÈNE launch preview">
              {fullBrandLaunchData.homepagePreview.frames.map((frame) => (
                <figure key={frame.label} className="fbl-home-preview-frame">
                  <OptimizedImage
                    src={frame.image}
                    alt={frame.alt}
                    sizes="(max-width: 767px) 28vw, 130px"
                  />
                  <figcaption>{frame.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 5. SHORT CREATIVE PROCESS PREVIEW                                  */}
      {/* ================================================================== */}
      <section className="home-process-section" aria-labelledby="home-process-heading">
        <div className="studio-container">
          <div className="sc-header-row sc-header-row--dark reveal-on-scroll">
            <div className="sc-header-copy">
              <p className="studio-eyebrow studio-eyebrow--light">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                CREATIVE WORKFLOW
              </p>
              <h2 className="sc-heading sc-heading--light" id="home-process-heading">
                Inside the Creative Process
              </h2>
            </div>
            <Link to="/process" className="home-process-all-link">
              Explore Interactive Process →
            </Link>
          </div>

          <div className="home-process-steps">
            {processStages.map((stage) => (
              <div key={stage.step} className="home-process-step">
                <span className="home-process-num">{stage.step}</span>
                <h3 className="home-process-title">{stage.title}</h3>
                <p className="home-process-summary">{stage.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 6. CLOSING PROJECT ENQUIRY CTA                                     */}
      {/* ================================================================== */}
      <EditorialContact />

      <div ref={cursorRef} className="sw-custom-cursor" aria-hidden="true">
        <span>VIEW</span>
      </div>

      <ProjectLightbox project={activeProject} onClose={closeLightbox} />
    </StudioLayout>
  );
}
