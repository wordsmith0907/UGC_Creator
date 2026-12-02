import { createFileRoute, Link } from "@tanstack/react-router";
import { brandConfig } from "../data/studio-config";
import { StudioLayout } from "../components/StudioLayout";
import { CreativeCapabilities } from "../components/CreativeCapabilities";

export const Route = createFileRoute("/creative-capabilities")({
  head: () => ({
    meta: [
      { title: "Creative Capabilities | Designmela Studio" },
      {
        name: "description",
        content:
          "Explore Designmela Studio's five signature creative capabilities: Consistent Virtual Characters, Concept-Driven Advertising, One Product Multiple Concepts, Creative Carousel Storytelling and AI-Powered Product Films.",
      },
      { property: "og:title", content: "Creative Capabilities | Designmela Studio" },
      { property: "og:url", content: `${brandConfig.studioDomain}/creative-capabilities` },
    ],
    links: [{ rel: "canonical", href: `${brandConfig.studioDomain}/creative-capabilities` }],
  }),
  component: CreativeCapabilitiesPage,
});

function CreativeCapabilitiesPage() {
  return (
    <StudioLayout>
      <main className="page-hero-band">
        <div className="studio-container">
          <p className="studio-eyebrow">
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            CREATIVE RANGE &amp; POSSIBILITIES
          </p>
          <h1 className="page-hero-title">Creative Capabilities</h1>
          <p className="page-hero-lead">
            Designmela Studio organises our world around a clear distinction: Capabilities show what
            is creatively achievable, Work provides concrete proofs and case studies, and Services
            outline what brands can commission.
          </p>

          <div className="cc-trio-pillars">
            <div className="cc-pillar-box is-current">
              <span className="cc-pillar-k">01 · CAPABILITIES</span>
              <p className="cc-pillar-v">What Designmela Studio can invent and direct visually.</p>
            </div>
            <Link to="/work" className="cc-pillar-box">
              <span className="cc-pillar-k">02 · WORK</span>
              <p className="cc-pillar-v">
                Demonstrated projects, concept campaigns and client films →
              </p>
            </Link>
            <Link to="/services" className="cc-pillar-box">
              <span className="cc-pillar-k">03 · SERVICES</span>
              <p className="cc-pillar-v">Three focused departments ready to commission →</p>
            </Link>
          </div>
        </div>
      </main>

      <CreativeCapabilities showOverviewLink={false} />

      <section className="page-cta-band">
        <div className="studio-container page-cta-inner">
          <div>
            <p className="studio-eyebrow">
              <span className="studio-eyebrow-dot" aria-hidden="true" />
              TURN CAPABILITY INTO PRODUCTION
            </p>
            <h2 className="page-cta-heading">Ready to explore how these apply to your brand?</h2>
          </div>
          <div className="hero-cta-group" style={{ marginBottom: 0 }}>
            <Link to="/services" className="btn-studio-secondary">
              View Services
            </Link>
            <Link to="/contact" className="btn-studio-primary">
              Start a Project <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </StudioLayout>
  );
}
