import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useRef, useEffect, type PointerEvent } from "react";
import { socialAndCarouselProjects } from "../../data/projects";
import { brandConfig } from "../../data/studio-config";
import { StudioLayout } from "../../components/StudioLayout";
import { OptimizedImage } from "../../components/StudioMedia";

export const Route = createFileRoute("/services/carousel-design")({
  head: () => ({
    meta: [
      { title: "Carousel Design Services for Social Brands | Designmela Studio" },
      {
        name: "description",
        content:
          "Bespoke multi-slide carousel design services crafted in India for international brands—built around clear opening hooks, custom AI visual art direction, and cohesive slide storytelling.",
      },
      { property: "og:title", content: "Carousel Design Services | Designmela Studio" },
      {
        property: "og:description",
        content:
          "Strategic 5-to-7 slide visual storytelling decks built to hold attention from opening cover hook through closing call to action.",
      },
      { property: "og:url", content: `${brandConfig.studioDomain}/services/carousel-design` },
      { property: "og:image", content: brandConfig.ogImagePlaceholder },
    ],
    links: [{ rel: "canonical", href: `${brandConfig.studioDomain}/services/carousel-design` }],
  }),
  component: CarouselDesignPage,
});

const carouselStyles = [
  {
    code: "01 · EDUCATIONAL & STRATEGY",
    title: "Authority & Perspective Decks",
    desc: "Structured frameworks that unpack a problem across five to seven concise, scannable beats.",
  },
  {
    code: "02 · PRODUCT STORYTELLING",
    title: "Multi-Concept Product Walkthroughs",
    desc: "Slide-by-slide reveal comparing source product craft with editorial, lifestyle and campaign environments.",
  },
  {
    code: "03 · CREATIVE AUDIT & INFOGRAPHIC",
    title: "Visual Teardowns & Comparisons",
    desc: "Before-and-after contrast cards pairing real studio photography with crisp marginalia and closing CTAs.",
  },
] as const;

const carouselProcessSteps = [
  {
    step: "01",
    title: "Hook & Slide Arc",
    text: "Define one arresting opening promise and plan every transition before designing frame two.",
  },
  {
    step: "02",
    title: "Custom Visual Direction",
    text: "Generate bespoke imagery styled specifically to leave clean negative space for slide typography.",
  },
  {
    step: "03",
    title: "Editorial Hierarchy",
    text: "Balance display serif anchors, concise captions and generous margins—never generic templates.",
  },
  {
    step: "04",
    title: "Closing Prompt",
    text: "Resolve every deck with a clear takeaway and next step formatted at native 4:5 portrait clarity.",
  },
] as const;

function CarouselDesignPage() {
  useEffect(() => {
    const scriptId = "studio-service-jsonld";
    let el = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!el) {
      el = document.createElement("script");
      el.id = scriptId;
      el.type = "application/ld+json";
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Carousel Design Services",
      serviceType: "Social Media Carousel Design",
      url: `${brandConfig.studioDomain}/services/carousel-design`,
      provider: {
        "@type": "ProfessionalService",
        name: brandConfig.fullName,
        address: { "@type": "PostalAddress", addressCountry: "IN" },
      },
    });
    return () => document.getElementById(scriptId)?.remove();
  }, []);

  const carouselProjects = socialAndCarouselProjects.filter((p) => p.contentKind === "carousel");
  const [selectedDeckIdx, setSelectedDeckIdx] = useState(0);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  const activeDeck = carouselProjects[selectedDeckIdx] ?? carouselProjects[0]!;
  const slides = activeDeck.slides ?? [];
  const activeSlide = slides[activeSlideIdx] ?? slides[0];

  const swipeStartX = useRef<number | null>(null);

  const selectDeck = (idx: number) => {
    setSelectedDeckIdx(idx);
    setActiveSlideIdx(0);
  };

  const prevSlide = () => setActiveSlideIdx((i) => Math.max(0, i - 1));
  const nextSlide = () => setActiveSlideIdx((i) => Math.min(slides.length - 1, i + 1));

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    swipeStartX.current = e.clientX;
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null) return;
    const dx = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(dx) > 42) {
      if (dx < 0) nextSlide();
      else prevSlide();
    }
  };

  return (
    <StudioLayout>
      <main className="page-hero-band">
        <div className="studio-container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <Link to="/services/social-content">Social Media &amp; Content</Link>
            <span aria-hidden="true">/</span>
            <span className="is-current">Carousel Design</span>
          </nav>

          <p className="studio-eyebrow">
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            SOCIAL MEDIA &amp; CONTENT · SPECIALISED FORMAT
          </p>
          <h1 className="page-hero-title">Carousels engineered to be read to the final slide.</h1>
          <p className="page-hero-lead">
            A good carousel is miniature editorial publishing: an unmistakable cover hook,
            disciplined typographic hierarchy, custom visuals art-directed per frame, and visual
            momentum from slide one through the closing call to action.
          </p>

          <div className="hero-cta-group" style={{ justifyContent: "flex-start" }}>
            <Link
              to="/contact"
              search={{ service: "Carousel Design" }}
              className="btn-studio-primary"
            >
              Commission a Carousel Suite <span aria-hidden="true">→</span>
            </Link>
            <Link
              to="/work"
              search={{ category: "Social Content" }}
              className="btn-studio-secondary"
            >
              All Social Work
            </Link>
          </div>
        </div>
      </main>

      {/* Interactive Featured Carousel Showcase */}
      <section className="cd-showcase-section" aria-labelledby="cd-reader-heading">
        <div className="studio-container">
          <div className="sc-header-row">
            <div className="sc-header-copy">
              <p className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                INTERACTIVE SAMPLE DECKS · STUDIO CONCEPTS
              </p>
              <h2 className="sc-heading" id="cd-reader-heading">
                Swipe or Step Through Complete 6-Slide Carousels
              </h2>
            </div>
            <span className="cd-sample-note">
              All decks below are Designmela Studio sample work.
            </span>
          </div>

          {/* Switch Between Complete Sample Decks */}
          <div className="cd-deck-tabs" role="tablist" aria-label="Select sample carousel project">
            {carouselProjects.map((deck, idx) => (
              <button
                key={deck.id}
                type="button"
                role="tab"
                aria-selected={selectedDeckIdx === idx}
                className={`cd-deck-tab ${selectedDeckIdx === idx ? "is-active" : ""}`}
                onClick={() => selectDeck(idx)}
              >
                <span className="cd-deck-tab-num">{deck.number}</span>
                <span>{deck.title}</span>
              </button>
            ))}
          </div>

          <div className="cd-reader-grid">
            {/* Interactive Swipeable Stage */}
            <div className="cd-stage-col">
              <div
                className="cd-stage-frame"
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                role="region"
                aria-label={`${activeDeck.title} active slide view (swipe left or right)`}
              >
                {activeSlide && (
                  <OptimizedImage
                    src={activeSlide.image}
                    alt={activeSlide.alt}
                    sizes="(max-width: 767px) 92vw, 560px"
                    priority
                    className="cd-stage-img"
                  />
                )}
              </div>

              <div className="cd-controls-bar">
                <button
                  type="button"
                  className="lightbox-slide-nav-btn"
                  disabled={activeSlideIdx === 0}
                  onClick={prevSlide}
                  aria-label="Previous slide"
                >
                  ← Prev
                </button>
                <span className="lightbox-slide-counter">
                  Slide {String(activeSlideIdx + 1).padStart(2, "0")} /{" "}
                  {String(slides.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  className="lightbox-slide-nav-btn"
                  disabled={activeSlideIdx >= slides.length - 1}
                  onClick={nextSlide}
                  aria-label="Next slide"
                >
                  Next →
                </button>
              </div>
            </div>

            {/* Slide Filmstrip & Rationale */}
            <div className="cd-meta-col">
              <div className="cd-deck-meta">
                <span className="lightbox-category-badge">{activeDeck.productIndustry}</span>
                <h3 className="cd-deck-title">{activeDeck.title}</h3>
                <p className="cd-deck-concept">{activeDeck.concept}</p>
              </div>

              {activeSlide && (
                <div className="lightbox-active-slide-info">
                  <span className="lightbox-variations-label">
                    CURRENT FRAME · SLIDE {activeSlide.slideNumber}
                  </span>
                  <p className="lightbox-slide-title-text">{activeSlide.title}</p>
                </div>
              )}

              <div>
                <p className="lightbox-variations-label">NARRATIVE PROGRESSION</p>
                <div className="cd-thumb-grid">
                  {slides.map((s, idx) => (
                    <button
                      key={s.slideNumber}
                      type="button"
                      className={`cd-thumb-btn ${activeSlideIdx === idx ? "is-active" : ""}`}
                      onClick={() => setActiveSlideIdx(idx)}
                      aria-label={`Select slide ${s.slideNumber}`}
                    >
                      <OptimizedImage src={s.image} alt={s.alt} sizes="110px" />
                      <span>{s.slideNumber}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Styles & Design Process */}
      <section className="cd-styles-band">
        <div className="studio-container">
          <p className="studio-eyebrow">
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            FORMATS &amp; DIRECTIONS
          </p>
          <h2 className="sc-heading" style={{ marginBottom: "28px" }}>
            Three Core Carousel Styles
          </h2>
          <div className="home-svc-grid">
            {carouselStyles.map((style) => (
              <div key={style.code} className="home-svc-card">
                <span className="wf-node-step" style={{ color: "var(--studio-green-ink)" }}>
                  {style.code}
                </span>
                <h3 className="home-svc-title">{style.title}</h3>
                <p className="home-svc-desc">{style.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-process-section">
        <div className="studio-container">
          <div className="sc-header-row sc-header-row--dark">
            <div className="sc-header-copy">
              <p className="studio-eyebrow studio-eyebrow--light">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                HOW EACH DECK IS BUILT
              </p>
              <h2 className="sc-heading sc-heading--light">Focused Carousel Design Craft</h2>
            </div>
          </div>

          <div className="home-process-steps">
            {carouselProcessSteps.map((s) => (
              <div key={s.step} className="home-process-step">
                <span className="home-process-num">{s.step}</span>
                <h3 className="home-process-title">{s.title}</h3>
                <p className="home-process-summary">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-cta-band">
        <div className="studio-container page-cta-inner">
          <div>
            <p className="studio-eyebrow">
              <span className="studio-eyebrow-dot" aria-hidden="true" />
              BUILD YOUR SYSTEM
            </p>
            <h2 className="page-cta-heading">
              Want editorial carousel decks tailored to your brand?
            </h2>
          </div>
          <Link
            to="/contact"
            search={{ service: "Carousel Design" }}
            className="btn-studio-primary"
          >
            Start a Carousel Project <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </StudioLayout>
  );
}
