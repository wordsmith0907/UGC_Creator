import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, useCallback } from "react";
import { homepageFeaturedProjects, studioServices, type StudioProject } from "../data/projects";
import { brandConfig, fullBrandLaunchData, heroConfig, processStages } from "../data/studio-config";
import { StudioLayout } from "../components/StudioLayout";
import { HeroShowcase } from "../components/HeroShowcase";
import { PortfolioCard } from "../components/PortfolioCard";
import { CreativeCapabilities } from "../components/CreativeCapabilities";
import { ProjectLightbox } from "../components/ProjectLightbox";
import { EditorialContact } from "../components/EditorialContact";
import { OptimizedImage } from "../components/StudioMedia";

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
  const [activeProject, setActiveProject] = useState<StudioProject | null>(null);
  const workGridRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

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
      {/* 1. HERO + MULTI-CARD VIDEO/IMAGE SHOWCASE (3:1 & 2:1 GROUPS)      */}
      {/* ================================================================== */}
      <main id="home" className="hero-editorial-wrap">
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

        <HeroShowcase />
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
