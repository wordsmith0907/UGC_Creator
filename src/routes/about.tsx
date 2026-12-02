import { createFileRoute, Link } from "@tanstack/react-router";
import { aboutConfig, brandConfig, comingSoonConfig } from "../data/studio-config";
import { StudioLayout } from "../components/StudioLayout";
import { OptimizedImage } from "../components/StudioMedia";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Designmela Studio — India-Based AI Creative Production" },
      {
        name: "description",
        content:
          "India-based creative production studio working with brands worldwide. Learn how Designmela Studio pairs creative direction with AI visuals, video ads and virtual models.",
      },
      { property: "og:title", content: "About | Designmela Studio" },
      { property: "og:url", content: `${brandConfig.studioDomain}/about` },
    ],
    links: [{ rel: "canonical", href: `${brandConfig.studioDomain}/about` }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <StudioLayout>
      <main className="page-hero-band">
        <div className="studio-container">
          <p className="studio-eyebrow">
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            {aboutConfig.eyebrow}
          </p>
          <h1 className="page-hero-title">{aboutConfig.heading}</h1>
          <p className="page-hero-lead">
            {aboutConfig.internationalPositioning} Built on thoughtful visual direction, disciplined
            brand consistency and purposeful AI-assisted creative execution.
          </p>
        </div>
      </main>

      <section className="about-section" aria-labelledby="about-story-h">
        <div className="about-layout">
          <div className="about-images">
            <div className="about-img-primary">
              <OptimizedImage
                src={aboutConfig.visuals.primary.image}
                alt={aboutConfig.visuals.primary.alt}
                sizes="(max-width: 767px) 92vw, 480px"
                priority
              />
            </div>
            <div className="about-img-secondary">
              <OptimizedImage
                src={aboutConfig.visuals.secondary.image}
                alt={aboutConfig.visuals.secondary.alt}
                sizes="(max-width: 767px) 70vw, 320px"
              />
            </div>
          </div>

          <div className="about-text">
            <p className="studio-eyebrow">
              <span className="studio-eyebrow-dot" aria-hidden="true" />
              STUDIO PHILOSOPHY
            </p>
            <h2 className="about-heading-new" id="about-story-h">
              Independent creative direction in the era of AI production.
            </h2>
            <div className="about-body-new">
              {aboutConfig.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <div className="hero-cta-group" style={{ justifyContent: "flex-start" }}>
              <Link to="/work" className="btn-studio-primary">
                Explore Our Work <span aria-hidden="true">→</span>
              </Link>
              <Link to="/process" className="btn-studio-secondary">
                View Studio Process
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="about-principles-band">
        <div className="studio-container">
          <div className="about-principles-grid">
            {aboutConfig.principles.map((p) => (
              <article key={p.index} className="about-principle-card">
                <span className="svc-index">{p.index}</span>
                <h3>{p.title}</h3>
                <p>{p.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-section" aria-labelledby="about-future-h">
        <div className="cs-container">
          <div className="cs-header">
            <div className="cs-status-pill">
              <span className="cs-status-dot" aria-hidden="true" />
              <span>{comingSoonConfig.statusLabel}</span>
            </div>
            <h2 className="cs-heading" id="about-future-h">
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
    </StudioLayout>
  );
}
