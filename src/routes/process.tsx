import { createFileRoute, Link } from "@tanstack/react-router";
import { brandConfig, processStages } from "../data/studio-config";
import { StudioLayout } from "../components/StudioLayout";
import { InteractiveProcessCanvas } from "../components/InteractiveProcessCanvas";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Inside the Creative Process | Designmela Studio" },
      {
        name: "description",
        content:
          "Interactive creative process canvas and four-stage methodology (Discover, Direct, Produce, Deliver) showing how Designmela Studio transforms a product brief into campaigns.",
      },
      { property: "og:title", content: "Inside the Creative Process | Designmela Studio" },
      { property: "og:url", content: `${brandConfig.studioDomain}/process` },
    ],
    links: [{ rel: "canonical", href: `${brandConfig.studioDomain}/process` }],
  }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <StudioLayout>
      <main className="page-hero-band">
        <div className="studio-container">
          <p className="studio-eyebrow">
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            INSIDE THE CREATIVE PROCESS
          </p>
          <h1 className="page-hero-title">Discover → Direct → Produce → Deliver</h1>
          <p className="page-hero-lead">
            An interactive studio breakdown tracing how a single brief evolves through concepting,
            materiality moodboards, storyboards, scene lighting, motion and launch deliverables.
          </p>
        </div>
      </main>

      <InteractiveProcessCanvas />

      <section className="process-stages-section">
        <div className="studio-container">
          <p className="studio-eyebrow" style={{ marginBottom: "8px" }}>
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            FOR BRAND FOUNDERS &amp; TEAMS
          </p>
          <h2 className="sc-heading" style={{ marginBottom: "24px" }}>
            Four Clear Client Stages
          </h2>
          <div className="process-stages-list">
            {processStages.map((stage) => (
              <article key={stage.step} className="process-stage-row">
                <div className="process-stage-index-col">
                  <span className="process-stage-step">{stage.step}</span>
                  <h3 className="process-stage-heading">{stage.title}</h3>
                </div>
                <div className="process-stage-body-col">
                  <p className="process-stage-summary">{stage.summary}</p>
                  <p className="process-stage-detail">{stage.detail}</p>
                  <p className="process-stage-deliverable">
                    <strong>Output:</strong> {stage.deliverable}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-cta-band">
        <div className="studio-container page-cta-inner">
          <div>
            <p className="studio-eyebrow">
              <span className="studio-eyebrow-dot" aria-hidden="true" />
              START SIMPLE
            </p>
            <h2 className="page-cta-heading">Have a product packshot or launch brief ready?</h2>
          </div>
          <div className="hero-cta-group" style={{ marginBottom: 0 }}>
            <Link to="/work/from-product-image-to-video" className="btn-studio-secondary">
              Product Image → Storyboard → Video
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
