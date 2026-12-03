import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { brandConfig, productToVideoShowcaseData } from "../../data/studio-config";
import { StudioLayout } from "../../components/StudioLayout";
import { OptimizedImage } from "../../components/StudioMedia";
import { ManagedVideo } from "../../components/ManagedVideo";
import { videoPlaybackController } from "../../lib/video-playback-controller";

const PAGE_URL = `${brandConfig.studioDomain}/work/from-product-image-to-video`;
const PAGE_TITLE = "From Product Image to Storyboard to Video | Designmela Studio";
const PAGE_DESCRIPTION =
  "See how Designmela Studio turns a single product packshot into a frame-by-frame creative storyboard and playable 9:16 launch film or creator-free UGC ad.";

export const Route = createFileRoute("/work/from-product-image-to-video")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      {
        property: "og:image",
        content: `${brandConfig.studioDomain}/assets/studio/product-to-video/02-pastel-storyboard-sheet.webp`,
      },
      { property: "og:url", content: PAGE_URL },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: ProductImageToVideoPage,
});

interface InspectedStoryboard {
  title: string;
  image: string;
  alt: string;
  caption: string;
}

function ProductImageToVideoPage() {
  const { eyebrow, title, subtitle, caseStudies, ugcSection } = productToVideoShowcaseData;
  const [inspectedSheet, setInspectedSheet] = useState<InspectedStoryboard | null>(null);

  useEffect(() => {
    const isOpen = Boolean(inspectedSheet);
    videoPlaybackController.setModalOpen(isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setInspectedSheet(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      videoPlaybackController.setModalOpen(false);
    };
  }, [inspectedSheet]);

  return (
    <StudioLayout>
      <main className="page-hero-band">
        <div className="studio-container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/work">Work</Link>
            <span aria-hidden="true">/</span>
            <span className="is-current">Product Image to Storyboard to Video</span>
          </nav>

          <p className="studio-eyebrow">
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="page-hero-title">{title}</h1>
          <p className="page-hero-lead">{subtitle}</p>

          <div className="ptv-hero-nav">
            <a href="#pastel-launch-teaser" className="ptv-jump-pill">
              Example A · Pastel Launch Teaser ↓
            </a>
            <a href="#scroll-stopping-jewelry-drop" className="ptv-jump-pill">
              Example B · Jewelry Stack Drop ↓
            </a>
            <a href="#ugc-without-creators" className="ptv-jump-pill">
              UGC Workflow &amp; Reels ↓
            </a>
            <Link to="/work/from-brief-to-final-film" className="ptv-jump-pill is-subtle">
              View Narrative Candle Film Case Study →
            </Link>
          </div>
        </div>
      </main>

      {/* THREE-STAGE ARCHITECTURE BAR */}
      <div className="ptv-stages-banner">
        <div className="studio-container ptv-stages-banner-grid">
          <div className="ptv-stage-pillar">
            <span className="ptv-stage-num">01</span>
            <div>
              <strong>Original Product Image</strong>
              <p>Lock silhouette, finish &amp; label geometry</p>
            </div>
          </div>
          <span className="ptv-stage-arrow" aria-hidden="true">
            →
          </span>
          <div className="ptv-stage-pillar">
            <span className="ptv-stage-num">02</span>
            <div>
              <strong>Creative Storyboard</strong>
              <p>Direct lighting, hand interaction &amp; shot rhythm</p>
            </div>
          </div>
          <span className="ptv-stage-arrow" aria-hidden="true">
            →
          </span>
          <div className="ptv-stage-pillar">
            <span className="ptv-stage-num">03</span>
            <div>
              <strong>Finished Video</strong>
              <p>Playable 9:16 social cut with matched motion</p>
            </div>
          </div>
        </div>
      </div>

      {/* EXAMPLES A & B */}
      <section className="ptv-examples-section">
        <div className="studio-container ptv-examples-stack">
          {caseStudies.map((study, idx) => (
            <article
              key={study.id}
              id={study.id}
              className={`ptv-case-card ${idx > 0 ? "ptv-case-card--spaced" : ""}`}
              aria-labelledby={`heading-${study.id}`}
            >
              <header className="ptv-case-header">
                <div>
                  <div className="ptv-case-meta-row">
                    <span className="cap-num-label">{study.code}</span>
                    <span className="cap-sig-badge">{study.categoryTag}</span>
                  </div>
                  <h2 id={`heading-${study.id}`} className="ptv-case-title">
                    {study.title}
                  </h2>
                  <p className="ptv-case-subtitle">{study.subtitle}</p>
                </div>
                <div className="ptv-case-brief-box">
                  <span className="ptv-disclosure-tag">{study.disclosure}</span>
                  <p className="ptv-brief-copy">{study.briefSummary}</p>
                </div>
              </header>

              {/* 3-STAGE FLOW: 01 SOURCE + 03 FINISHED VIDEO BESIDE/ABOVE FULL 02 STORYBOARD */}
              <div className="ptv-three-stage-layout">
                {/* STAGE 01: PRODUCT SOURCE */}
                <div className="ptv-panel ptv-panel--source">
                  <div className="ptv-panel-top">
                    <span className="ptv-panel-step">{study.stage01.label}</span>
                  </div>
                  <h3 className="ptv-panel-title">{study.stage01.heading}</h3>
                  <div className="ptv-source-frame">
                    <OptimizedImage
                      src={study.stage01.image}
                      alt={study.stage01.alt}
                      sizes="(max-width: 767px) 90vw, 340px"
                      priority={idx === 0}
                    />
                  </div>
                  <p className="ptv-panel-caption">{study.stage01.caption}</p>
                </div>

                {/* STAGE 02: CREATIVE STORYBOARD (WIDE CENTERPIECE) */}
                <div className="ptv-panel ptv-panel--storyboard">
                  <div className="ptv-panel-top">
                    <span className="ptv-panel-step">{study.stage02.label}</span>
                    <button
                      type="button"
                      className="ptv-zoom-btn"
                      onClick={() =>
                        setInspectedSheet({
                          title: `${study.title} — Creative Storyboard`,
                          image: study.stage02.sheetImage,
                          alt: study.stage02.sheetAlt,
                          caption: study.stage02.caption,
                        })
                      }
                    >
                      Inspect Full Sheet ⤢
                    </button>
                  </div>
                  <h3 className="ptv-panel-title">{study.stage02.heading}</h3>
                  <button
                    type="button"
                    className="ptv-storyboard-trigger"
                    onClick={() =>
                      setInspectedSheet({
                        title: `${study.title} — Creative Storyboard`,
                        image: study.stage02.sheetImage,
                        alt: study.stage02.sheetAlt,
                        caption: study.stage02.caption,
                      })
                    }
                    aria-label={`Expand high-resolution storyboard for ${study.title}`}
                  >
                    <OptimizedImage
                      src={study.stage02.sheetImage}
                      alt={study.stage02.sheetAlt}
                      sizes="(max-width: 767px) 92vw, 720px"
                      priority={idx === 0}
                    />
                  </button>
                  <p className="ptv-panel-caption">{study.stage02.caption}</p>

                  <p className="ptv-beats-swipe-hint">
                    Swipe across shots 01–{String(study.stage02.beats.length).padStart(2, "0")} →
                  </p>
                  <ol className="ptv-beats-grid">
                    {study.stage02.beats.map((beat) => (
                      <li key={beat.shot} className="ptv-beat-item">
                        <div className="ptv-beat-meta">
                          <span className="ptv-beat-num">SHOT {beat.shot}</span>
                          <span className="ptv-beat-time">{beat.timing}</span>
                        </div>
                        <strong className="ptv-beat-title">{beat.title}</strong>
                        <p className="ptv-beat-dir">{beat.direction}</p>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* STAGE 03: FINISHED VERTICAL VIDEO */}
                <div className="ptv-panel ptv-panel--video">
                  <div className="ptv-panel-top">
                    <span className="ptv-panel-step">{study.stage03.label}</span>
                  </div>
                  <h3 className="ptv-panel-title">{study.stage03.heading}</h3>
                  <div className="ptv-video-frame">
                    <ManagedVideo
                      videoId={`ptv-final-${study.id}`}
                      src={study.stage03.videoSrc}
                      poster={study.stage03.poster}
                      controls
                      muted={false}
                      playsInline
                      preload="metadata"
                      className="ptv-video-player"
                    />
                  </div>
                  <p className="ptv-panel-caption">{study.stage03.caption}</p>
                  <p className="ptv-video-specs">{study.stage03.specs}</p>
                  <Link
                    to="/work/$projectId"
                    params={{ projectId: study.stage03.relatedProjectId }}
                    className="sc-archive-link"
                  >
                    Open Full Case Detail →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* UGC WITHOUT CREATORS WORKFLOW SECTION */}
      <section
        id="ugc-without-creators"
        className="ptv-ugc-section"
        aria-labelledby="ptv-ugc-heading"
      >
        <div className="studio-container">
          <div className="sc-header-row">
            <div className="sc-header-copy">
              <p className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                {ugcSection.eyebrow}
              </p>
              <h2 className="sc-heading" id="ptv-ugc-heading">
                {ugcSection.title}
              </h2>
            </div>
            <p className="sc-description">{ugcSection.description}</p>
          </div>

          <div className="ptv-ugc-steps">
            {ugcSection.steps.map((s) => (
              <div key={s.step} className="ptv-ugc-step-card">
                <span className="ptv-ugc-step-num">{s.step}</span>
                <h3 className="ptv-ugc-step-title">{s.label}</h3>
                <p className="ptv-ugc-step-note">{s.note}</p>
              </div>
            ))}
          </div>

          <div className="ptv-ugc-reels-grid">
            {ugcSection.formats.map((item) => (
              <article key={item.id} className="ptv-ugc-reel-card">
                <div className="ptv-ugc-video-wrap">
                  <ManagedVideo
                    videoId={`ptv-${item.id}`}
                    src={item.videoSrc}
                    poster={item.poster}
                    controls
                    muted={false}
                    playsInline
                    preload="metadata"
                    className="ptv-ugc-video"
                  />
                </div>
                <div className="ptv-ugc-reel-meta">
                  <span className="ptv-ugc-reel-tag">{item.tag}</span>
                  <h3 className="ptv-ugc-reel-title">{item.title}</h3>
                  <p className="ptv-ugc-reel-prov">{item.provenance}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="ptv-virtual-talent-banner">
            <div className="ptv-virtual-talent-media">
              <OptimizedImage
                src={ugcSection.virtualPresenterCard.image}
                alt={ugcSection.virtualPresenterCard.alt}
                sizes="(max-width: 767px) 80vw, 240px"
              />
            </div>
            <div className="ptv-virtual-talent-copy">
              <span className="vm-disclosure-badge">{ugcSection.virtualPresenterCard.badge}</span>
              <h3 className="ptv-virtual-talent-title">{ugcSection.virtualPresenterCard.title}</h3>
              <p className="ptv-virtual-talent-summary">
                {ugcSection.virtualPresenterCard.summary}
              </p>
              <div
                className="hero-cta-group"
                style={{ justifyContent: "flex-start", marginBottom: 0 }}
              >
                <Link to={ugcSection.virtualPresenterCard.to} className="btn-studio-secondary">
                  {ugcSection.virtualPresenterCard.ctaLabel} →
                </Link>
                <Link to="/services/tiktok-ai-ugc" className="sc-archive-link">
                  Explore TikTok AI UGC Service →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="page-cta-band">
        <div className="studio-container page-cta-inner">
          <div>
            <p className="studio-eyebrow">
              <span className="studio-eyebrow-dot" aria-hidden="true" />
              COMMISSION THIS WORKFLOW
            </p>
            <h2 className="page-cta-heading">Create something similar for your brand.</h2>
            <p className="ptv-cta-sub">
              Send your product packshots or launch brief—we handle the creative direction,
              storyboards, and final multi-ratio video delivery.
            </p>
          </div>
          <div className="hero-cta-group" style={{ marginBottom: 0 }}>
            <Link to="/services/ai-product-video-ads" className="btn-studio-secondary">
              Product Video Ad Services
            </Link>
            <Link
              to="/contact"
              search={{ service: "AI Video Production" }}
              className="btn-studio-primary"
            >
              Start a Campaign Brief <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* STORYBOARD FULL-SHEET MODAL */}
      {inspectedSheet && (
        <div
          className="lightbox ptv-sheet-modal"
          onClick={() => setInspectedSheet(null)}
          role="dialog"
          aria-modal="true"
          aria-label={inspectedSheet.title}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setInspectedSheet(null)}
            aria-label="Close storyboard viewer"
          >
            ✕
          </button>
          <div className="ptv-sheet-modal-inner" onClick={(e) => e.stopPropagation()}>
            <div className="ptv-sheet-modal-img-wrap">
              <OptimizedImage
                src={inspectedSheet.image}
                alt={inspectedSheet.alt}
                sizes="94vw"
                priority
              />
            </div>
            <div className="ptv-sheet-modal-bar">
              <div>
                <h2 className="ptv-sheet-modal-title">{inspectedSheet.title}</h2>
                <p className="ptv-sheet-modal-caption">{inspectedSheet.caption}</p>
              </div>
              <button
                type="button"
                className="btn-studio-primary"
                onClick={() => setInspectedSheet(null)}
              >
                Close Sheet
              </button>
            </div>
          </div>
        </div>
      )}
    </StudioLayout>
  );
}
