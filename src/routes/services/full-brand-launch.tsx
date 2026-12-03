import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { brandConfig, fullBrandLaunchData } from "../../data/studio-config";
import { StudioLayout } from "../../components/StudioLayout";
import { OptimizedImage } from "../../components/StudioMedia";
import { ManagedVideo } from "../../components/ManagedVideo";

const PAGE_URL = `${brandConfig.studioDomain}/services/full-brand-launch`;
const PAGE_TITLE = "Full Brand Launch Creative Production | Designmela Studio";
const PAGE_DESCRIPTION =
  "Bring your product launch together with product photography, AI UGC videos, product films, social media content and advertising creatives from Designmela Studio.";

export const Route = createFileRoute("/services/full-brand-launch")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      {
        property: "og:image",
        content: `${brandConfig.studioDomain}/assets/studio/one-product-multiple-concepts/01-luxury-travertine.webp`,
      },
      { property: "og:url", content: PAGE_URL },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: FullBrandLaunchPage,
});

function FullBrandLaunchPage() {
  const {
    eyebrow,
    title,
    lead,
    ctaPrimary,
    ctaSecondary,
    indiaGlobalNote,
    heroCampaignBanner,
    stage01,
    stage02,
    stage03,
    stage04,
    stage05,
    stage06,
  } = fullBrandLaunchData;

  const [carouselIdx, setCarouselIdx] = useState(0);
  const swipeStartX = useRef<number | null>(null);
  const slides = stage04.carousel.slides;
  const activeSlide = slides[carouselIdx] ?? slides[0]!;

  const onCarouselPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    swipeStartX.current = e.clientX;
  };

  const onCarouselPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null) return;
    const dx = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(dx) > 40) {
      if (dx < 0) {
        setCarouselIdx((i) => Math.min(slides.length - 1, i + 1));
      } else {
        setCarouselIdx((i) => Math.max(0, i - 1));
      }
    }
  };

  useEffect(() => {
    const scriptId = "fbl-service-jsonld";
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
          "@type": "Service",
          name: "Full Brand Launch Creative Production",
          serviceType:
            "Product Photography, E-Commerce Listings, AI UGC Videos, Product Films & Social Content Production",
          description: PAGE_DESCRIPTION,
          url: PAGE_URL,
          areaServed: [
            "United States",
            "United Kingdom",
            "Canada",
            "Australia",
            "United Arab Emirates",
            "India",
          ],
          provider: {
            "@type": "ProfessionalService",
            name: brandConfig.fullName,
            url: brandConfig.studioDomain,
            email: brandConfig.contactEmail,
            address: {
              "@type": "PostalAddress",
              addressCountry: "IN",
            },
          },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Services",
              item: `${brandConfig.studioDomain}/services`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Full Brand Launch",
              item: PAGE_URL,
            },
          ],
        },
      ],
    });

    return () => {
      document.getElementById(scriptId)?.remove();
    };
  }, []);

  return (
    <StudioLayout>
      {/* HERO SECTION: COORDINATED SINGLE-BRAND CAMPAIGN */}
      <main className="page-hero-band fbl-hero-band">
        <div className="studio-container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span className="is-current">Full Brand Launch</span>
          </nav>

          <div className="fbl-hero-grid">
            <div className="fbl-hero-copy">
              <p className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                {eyebrow}
              </p>
              <h1 className="page-hero-title">{title}</h1>
              <p className="page-hero-lead">{lead}</p>

              <div className="hero-cta-group" style={{ justifyContent: "flex-start" }}>
                <Link
                  to="/contact"
                  search={{ service: "Full Brand Launch" }}
                  className="btn-studio-primary"
                >
                  {ctaPrimary} <span aria-hidden="true">→</span>
                </Link>
                <Link to="/work" className="btn-studio-secondary">
                  {ctaSecondary}
                </Link>
              </div>

              <p className="pl-india-global-note">{indiaGlobalNote}</p>
            </div>

            <div className="fbl-hero-mosaic" aria-label="SOLÈNE cohesive campaign preview">
              <div className="fbl-mosaic-header">
                <span className="fbl-mosaic-kicker">{heroCampaignBanner.brandLabel}</span>
                <span className="fbl-mosaic-note">{heroCampaignBanner.disclosure}</span>
              </div>

              <div className="fbl-mosaic-grid">
                <figure className="fbl-mosaic-lead">
                  <OptimizedImage
                    src={heroCampaignBanner.leadHero.image}
                    alt={heroCampaignBanner.leadHero.alt}
                    sizes="(max-width: 767px) 92vw, 380px"
                    priority
                  />
                  <figcaption>{heroCampaignBanner.leadHero.badge}</figcaption>
                </figure>

                <div className="fbl-mosaic-subgrid">
                  {heroCampaignBanner.tiles.map((tile) => (
                    <figure key={tile.badge} className="fbl-mosaic-tile">
                      <OptimizedImage
                        src={tile.image}
                        alt={tile.alt}
                        sizes="(max-width: 767px) 44vw, 180px"
                        priority
                      />
                      <figcaption>{tile.badge}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* QUICK STAGE INDEX RAIL */}
      <div className="fbl-journey-rail">
        <div className="studio-container fbl-journey-rail-inner">
          <a href="#stage-01">01 Direction</a>
          <a href="#stage-02">02 Photography &amp; Listings</a>
          <a href="#stage-03">03 Video &amp; UGC</a>
          <a href="#stage-04">04 Social &amp; Carousels</a>
          <a href="#stage-05">05 Ad Variations</a>
          <a href="#stage-06">06 Complete Suite</a>
        </div>
      </div>

      {/* STAGE 01 — PRODUCT UNDERSTANDING & CREATIVE DIRECTION */}
      <section id="stage-01" className="fbl-stage-section" aria-labelledby="fbl-s1-heading">
        <div className="studio-container">
          <div className="fbl-stage-head">
            <div>
              <p className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                {stage01.label}
              </p>
              <h2 id="fbl-s1-heading" className="sc-heading">
                {stage01.title}
              </h2>
            </div>
            <div className="fbl-stage-head-right">
              <p className="sc-description">{stage01.description}</p>
              <span className="fbl-concept-tag">{stage01.disclosure}</span>
            </div>
          </div>

          <div className="fbl-s1-grid">
            {[stage01.referenceImage, stage01.moodboardImage, stage01.lightingImage].map((card) => (
              <figure key={card.label} className="fbl-s1-card">
                <div className="fbl-s1-img-wrap">
                  <OptimizedImage
                    src={card.image}
                    alt={card.alt}
                    sizes="(max-width: 767px) 92vw, 400px"
                  />
                </div>
                <figcaption className="fbl-s1-body">
                  <span className="cap-num-label">{card.label}</span>
                  <h3>{card.title}</h3>
                  <p>{card.note}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="fbl-pillars-strip">
            {stage01.pillars.map((p) => (
              <div key={p.label} className="fbl-pillar-cell">
                <span>{p.label}</span>
                <p>{p.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STAGE 02 — PRODUCT PHOTOGRAPHY & E-COMMERCE LISTING IMAGES */}
      <section
        id="stage-02"
        className="fbl-stage-section fbl-stage-section--alt"
        aria-labelledby="fbl-s2-heading"
      >
        <div className="studio-container">
          <div className="fbl-stage-head">
            <div>
              <p className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                {stage02.label}
              </p>
              <h2 id="fbl-s2-heading" className="sc-heading">
                {stage02.title}
              </h2>
            </div>
            <div className="fbl-stage-head-right">
              <p className="sc-description">{stage02.description}</p>
              <Link to="/services/ai-product-photography" className="sc-archive-link">
                AI Product Photography Service →
              </Link>
            </div>
          </div>

          <div className="fbl-s2-grid">
            {stage02.items.map((item) => (
              <figure key={item.title} className="fbl-s2-card">
                <div className="fbl-s2-img-wrap">
                  <OptimizedImage
                    src={item.image}
                    alt={item.alt}
                    sizes="(max-width: 767px) 46vw, 340px"
                  />
                </div>
                <figcaption className="fbl-s2-meta">
                  <span className="fbl-role-tag">{item.role}</span>
                  <h3>{item.title}</h3>
                  <p>{item.usage}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* STAGE 03 — PRODUCT VIDEOS & CREATOR UGC */}
      <section id="stage-03" className="fbl-stage-section" aria-labelledby="fbl-s3-heading">
        <div className="studio-container">
          <div className="fbl-stage-head">
            <div>
              <p className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                {stage03.label}
              </p>
              <h2 id="fbl-s3-heading" className="sc-heading">
                {stage03.title}
              </h2>
            </div>
            <div className="fbl-stage-head-right">
              <p className="sc-description">{stage03.description}</p>
              <Link to={stage03.workflowLink.to} className="sc-archive-link">
                {stage03.workflowLink.label}
              </Link>
            </div>
          </div>

          <div className="fbl-s3-presenter-banner">
            <div className="fbl-s3-presenter-copy">
              <span className="vm-disclosure-badge">{stage03.creatorPresenter.badge}</span>
              <h3>{stage03.creatorPresenter.title}</h3>
              <p>{stage03.creatorPresenter.summary}</p>
              <div className="fbl-s3-presenter-links">
                <Link to={stage03.creatorPresenter.linkTo} className="sc-archive-link">
                  {stage03.creatorPresenter.linkLabel}
                </Link>
                <Link to="/services/tiktok-ai-ugc" className="sc-archive-link">
                  TikTok AI UGC Service →
                </Link>
              </div>
            </div>
            <div className="fbl-s3-presenter-frames">
              {stage03.creatorPresenter.frames.map((fr) => (
                <figure key={fr.label} className="fbl-s3-frame-card">
                  <OptimizedImage
                    src={fr.image}
                    alt={fr.alt}
                    sizes="(max-width: 767px) 44vw, 220px"
                  />
                  <figcaption>{fr.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="fbl-s3-videos-grid">
            {stage03.playableVideos.map((vid) => (
              <article key={vid.id} className="fbl-s3-video-card">
                <div className="fbl-s3-video-player-wrap">
                  <ManagedVideo
                    videoId={vid.id}
                    src={vid.videoSrc}
                    poster={vid.poster}
                    controls
                    muted={false}
                    playsInline
                    preload="metadata"
                    className="fbl-s3-video"
                  />
                </div>
                <div className="fbl-s3-video-meta">
                  <span className="ptv-ugc-reel-tag">{vid.tag}</span>
                  <h3>{vid.format}</h3>
                  <p>{vid.caption}</p>
                  <span className="fbl-vid-prov">{vid.provenance}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STAGE 04 — SOCIAL MEDIA CONTENT (CAROUSEL + FEED CREATIVES) */}
      <section
        id="stage-04"
        className="fbl-stage-section fbl-stage-section--alt"
        aria-labelledby="fbl-s4-heading"
      >
        <div className="studio-container">
          <div className="fbl-stage-head">
            <div>
              <p className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                {stage04.label}
              </p>
              <h2 id="fbl-s4-heading" className="sc-heading">
                {stage04.title}
              </h2>
            </div>
            <div className="fbl-stage-head-right">
              <p className="sc-description">{stage04.description}</p>
              <Link to="/services/carousel-design" className="sc-archive-link">
                Dedicated Carousel Design →
              </Link>
            </div>
          </div>

          <div className="fbl-s4-layout">
            {/* Interactive 6-Slide Carousel Player */}
            <div className="fbl-s4-carousel-box">
              <div className="fbl-s4-carousel-head">
                <span className="cap-num-label">{stage04.carousel.badge}</span>
                <h3>{stage04.carousel.title}</h3>
                <p>{stage04.carousel.summary}</p>
              </div>

              <div
                className="fbl-s4-carousel-stage"
                onPointerDown={onCarouselPointerDown}
                onPointerUp={onCarouselPointerUp}
              >
                <OptimizedImage
                  src={activeSlide.image}
                  alt={activeSlide.alt}
                  sizes="(max-width: 767px) 92vw, 440px"
                />
              </div>

              <div className="fbl-s4-carousel-controls">
                <button
                  type="button"
                  className="lightbox-slide-nav-btn"
                  disabled={carouselIdx === 0}
                  onClick={() => setCarouselIdx((i) => Math.max(0, i - 1))}
                >
                  ← Prev
                </button>
                <span className="lightbox-slide-counter">
                  Slide {activeSlide.num} / 0{slides.length} · {activeSlide.title}
                </span>
                <button
                  type="button"
                  className="lightbox-slide-nav-btn"
                  disabled={carouselIdx >= slides.length - 1}
                  onClick={() => setCarouselIdx((i) => Math.min(slides.length - 1, i + 1))}
                >
                  Next →
                </button>
              </div>
            </div>

            {/* 4 Coordinated Feed Posts */}
            <div className="fbl-s4-posts-grid">
              {stage04.posts.map((post) => (
                <figure key={post.title} className="fbl-s4-post-card">
                  <div className="fbl-s4-post-img">
                    <OptimizedImage
                      src={post.image}
                      alt={post.alt}
                      sizes="(max-width: 767px) 46vw, 280px"
                    />
                  </div>
                  <figcaption>
                    <span className="fbl-role-tag">{post.tag}</span>
                    <h4>{post.title}</h4>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STAGE 05 — ADVERTISING CREATIVE VARIATIONS */}
      <section id="stage-05" className="fbl-stage-section" aria-labelledby="fbl-s5-heading">
        <div className="studio-container">
          <div className="fbl-stage-head">
            <div>
              <p className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                {stage05.label}
              </p>
              <h2 id="fbl-s5-heading" className="sc-heading">
                {stage05.title}
              </h2>
            </div>
            <div className="fbl-stage-head-right">
              <p className="sc-description">{stage05.description}</p>
              <Link to="/services/ai-product-video-ads" className="sc-archive-link">
                AI Product Video Ads Service →
              </Link>
            </div>
          </div>

          <div className="fbl-s5-grid">
            {stage05.variations.map((v) => (
              <figure key={v.direction} className="fbl-s5-card">
                <div className="fbl-s5-img-wrap">
                  <OptimizedImage
                    src={v.image}
                    alt={v.alt}
                    sizes="(max-width: 767px) 46vw, 340px"
                  />
                </div>
                <figcaption>
                  <span className="fbl-role-tag">{v.direction}</span>
                  <p>{v.hookFocus}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* STAGE 06 — THE COMPLETE CREATIVE COLLECTION */}
      <section
        id="stage-06"
        className="fbl-stage-section fbl-stage-section--dark"
        aria-labelledby="fbl-s6-heading"
      >
        <div className="studio-container">
          <div className="fbl-stage-head">
            <div>
              <p className="studio-eyebrow" style={{ color: "#9eb8a0" }}>
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                {stage06.label}
              </p>
              <h2 id="fbl-s6-heading" className="sc-heading" style={{ color: "#f4f1e9" }}>
                {stage06.title}
              </h2>
            </div>
            <div className="fbl-stage-head-right">
              <p className="sc-description" style={{ color: "rgba(244, 241, 233, 0.8)" }}>
                {stage06.description}
              </p>
            </div>
          </div>

          <div className="fbl-s6-grid">
            {stage06.pillars.map((pillar) => (
              <Link key={pillar.index} to={pillar.deptTo} className="fbl-s6-card">
                <div className="fbl-s6-thumb">
                  <OptimizedImage
                    src={pillar.image}
                    alt={pillar.alt}
                    sizes="(max-width: 767px) 44vw, 240px"
                  />
                </div>
                <div className="fbl-s6-body">
                  <span className="fbl-s6-idx">{pillar.index}</span>
                  <h3>{pillar.discipline}</h3>
                  <p>{pillar.deliverables}</p>
                </div>
              </Link>
            ))}
          </div>

          <p className="fbl-boundary-note">{stage06.boundaryNote}</p>
        </div>
      </section>

      {/* FINAL CONVERSION BAND */}
      <section className="page-cta-band">
        <div className="studio-container page-cta-inner">
          <div>
            <p className="studio-eyebrow">
              <span className="studio-eyebrow-dot" aria-hidden="true" />
              COMMISSION ONE COORDINATED LAUNCH
            </p>
            <h2 className="page-cta-heading">Launching a product soon?</h2>
            <p className="ptv-cta-sub">
              Plan your photography, e-commerce visuals, AI UGC videos, social content and campaign
              creatives with one dedicated studio team.
            </p>
          </div>
          <div className="hero-cta-group" style={{ marginBottom: 0 }}>
            <Link to="/services" className="btn-studio-secondary">
              Compare Individual Services
            </Link>
            <Link
              to="/contact"
              search={{ service: "Full Brand Launch" }}
              className="btn-studio-primary"
            >
              {ctaPrimary} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </StudioLayout>
  );
}
