import { createFileRoute, Link } from "@tanstack/react-router";
import { studioServices } from "../../data/projects";
import {
  brandConfig,
  fullBrandLaunchData,
  signatureExperiencesConfig,
} from "../../data/studio-config";
import { StudioLayout } from "../../components/StudioLayout";
import { OptimizedImage } from "../../components/StudioMedia";
import { ManagedVideo } from "../../components/ManagedVideo";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services | Designmela Studio" },
      {
        name: "description",
        content:
          "Three specialised creative departments alongside Full Brand Launch at Designmela Studio: AI Visual Production, AI Video Production, and Social Media & Content.",
      },
      { property: "og:title", content: "Services | Designmela Studio" },
      { property: "og:url", content: `${brandConfig.studioDomain}/services` },
    ],
    links: [{ rel: "canonical", href: `${brandConfig.studioDomain}/services` }],
  }),
  component: ServicesOverviewPage,
});

function ServicesOverviewPage() {
  return (
    <StudioLayout>
      <main className="page-hero-band">
        <div className="studio-container">
          <p className="studio-eyebrow">
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            STUDIO ARCHITECTURE · COMPLETE SOLUTION OR INDIVIDUAL SERVICES
          </p>
          <h1 className="page-hero-title">What We Create</h1>
          <p className="page-hero-lead">
            Commission one coordinated launch system through Full Brand Launch, or work with our
            three specialised creative departments for individual deliverables.
          </p>

          <div className="svc-flagship-callout">
            <div className="svc-flagship-copy">
              <span className="cap-num-label">{fullBrandLaunchData.homepagePreview.eyebrow}</span>
              <h2 className="svc-flagship-title">Full Brand Launch Creative System</h2>
              <p className="svc-flagship-desc">{fullBrandLaunchData.lead}</p>
              <div
                className="hero-cta-group"
                style={{ justifyContent: "flex-start", marginBottom: 0 }}
              >
                <Link to="/services/full-brand-launch" className="btn-studio-primary">
                  Explore Full Brand Launch <span aria-hidden="true">→</span>
                </Link>
                <Link
                  to="/contact"
                  search={{ service: "Full Brand Launch" }}
                  className="btn-studio-secondary"
                >
                  Plan Your Brand Launch
                </Link>
              </div>
            </div>
            <div className="svc-flagship-trio">
              {fullBrandLaunchData.homepagePreview.frames.map((frame) => (
                <figure key={frame.label} className="svc-flagship-tile">
                  <OptimizedImage src={frame.image} alt={frame.alt} sizes="140px" />
                  <figcaption>{frame.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </main>

      <section className="svc-overview-section">
        <div className="studio-container svc-overview-stack">
          {studioServices.map((svc, idx) => (
            <article
              key={svc.id}
              className={`svc-overview-row ${idx % 2 === 1 ? "is-reversed" : ""}`}
            >
              <div className="svc-overview-copy">
                <span className="svc-index">{svc.number}</span>
                <h2 className="svc-overview-title">{svc.title}</h2>
                <p className="svc-overview-desc">{svc.extendedIntro}</p>

                <ul className="svc-capabilities-grid">
                  {svc.items.slice(0, 6).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="svc-action-row" style={{ gap: "18px" }}>
                  <Link to={svc.to} className="btn-studio-primary">
                    Explore {svc.title} <span aria-hidden="true">→</span>
                  </Link>
                  {svc.id === "svc-social" && (
                    <Link to="/services/carousel-design" className="sc-archive-link">
                      Carousel Design →
                    </Link>
                  )}
                  <Link
                    to="/contact"
                    search={{ service: svc.enquiryValue }}
                    className="sc-archive-link"
                  >
                    Start Project →
                  </Link>
                </div>
              </div>

              <div className="svc-overview-media">
                {svc.media.video ? (
                  <ManagedVideo
                    videoId={`services-overview-${svc.id}`}
                    src={svc.media.video}
                    poster={svc.media.poster || svc.media.image}
                    controls
                    muted={false}
                    playsInline
                    preload="none"
                    className="svc-overview-video"
                  />
                ) : (
                  <OptimizedImage
                    src={svc.media.image}
                    alt={svc.media.alt}
                    sizes="(max-width: 767px) 92vw, 520px"
                  />
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-exp-section" style={{ borderTop: "1px solid var(--studio-stone)" }}>
        <div className="studio-container">
          <div className="sc-header-row">
            <div className="sc-header-copy">
              <p className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                DEEP DIVES
              </p>
              <h2 className="sc-heading">See Our Capabilities in Action</h2>
            </div>
            <Link to="/process" className="sc-archive-link">
              Read How We Work →
            </Link>
          </div>

          <div className="home-exp-grid">
            {signatureExperiencesConfig.map((exp) => (
              <Link key={exp.id} to={exp.to} className="home-exp-card">
                <div className="home-exp-media">
                  <OptimizedImage
                    src={exp.image}
                    alt={exp.alt}
                    sizes="(max-width: 767px) 92vw, 380px"
                  />
                </div>
                <div className="home-exp-body">
                  <span className="home-exp-num">EXPERIENCE {exp.number}</span>
                  <h3 className="home-exp-title">{exp.title}</h3>
                  <p className="home-exp-summary">{exp.summary}</p>
                  <span className="home-exp-link">
                    {exp.ctaLabel} <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </StudioLayout>
  );
}
