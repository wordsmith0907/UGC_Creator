import { createFileRoute, Link } from "@tanstack/react-router";
import { processStages, oneProductShowcase } from "../data/studio-config";
import { StudioLayout } from "../components/StudioLayout";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Our Creative Process | Designmela Studio" },
      {
        name: "description",
        content:
          "Discover, Direct, Produce, Deliver — how Designmela Studio combines clear creative direction with AI production for brands.",
      },
    ],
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
            HOW WE WORK
          </p>
          <h1 className="page-hero-title">Discover → Direct → Produce → Deliver</h1>
          <p className="page-hero-lead">
            A structured, brand-safe way to turn a physical product photo or simple idea into
            cohesive visual campaigns—built for business owners and marketing teams, not software
            operators.
          </p>
        </div>
      </main>

      <section className="process-stages-section">
        <div className="studio-container">
          <div className="process-stages-list">
            {processStages.map((stage) => (
              <article key={stage.step} className="process-stage-row">
                <div className="process-stage-index-col">
                  <span className="process-stage-step">{stage.step}</span>
                  <h2 className="process-stage-heading">{stage.title}</h2>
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

      <section className="process-visual-proof-section">
        <div className="studio-container">
          <div className="sc-header-row">
            <div className="sc-header-copy">
              <p className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                VISUAL PROOF OF THE METHOD
              </p>
              <h2 className="sc-heading">What Clear Direction Looks Like in Practice</h2>
            </div>
            <Link to="/work/inside-the-creative-process" className="btn-studio-primary">
              Open Interactive Node Canvas →
            </Link>
          </div>

          <div className="process-proof-grid">
            <figure className="process-proof-card">
              <img
                src="/assets/studio/workflow/process-moodboard.jpg"
                alt="Directed studio materiality moodboard with limestone, slate and olive foliage"
                loading="lazy"
                draggable={false}
              />
              <figcaption>
                <strong>Stage 02 · Direct:</strong> Material swatches &amp; shadow direction locked
                before scene synthesis.
              </figcaption>
            </figure>

            <figure className="process-proof-card">
              <img
                src="/assets/studio/workflow/process-storyboard.jpg"
                alt="Four-panel golden hour botanical skincare campaign storyboard"
                loading="lazy"
                draggable={false}
              />
              <figcaption>
                <strong>Stage 03 · Produce:</strong> Coherent 4-frame sequence preserving bottle
                tone and sunlight.
              </figcaption>
            </figure>

            <figure className="process-proof-card">
              <img
                src={oneProductShowcase.concepts[0]?.image}
                alt="Finished SOLÈNE hero campaign photograph on wet travertine"
                loading="lazy"
                draggable={false}
              />
              <figcaption>
                <strong>Stage 04 · Deliver:</strong> Print &amp; digital masters ready across web,
                PDP and social.
              </figcaption>
            </figure>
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
            <h2 className="page-cta-heading">Have one product image or launch brief ready?</h2>
          </div>
          <Link to="/contact" className="btn-studio-primary">
            Start a Project <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </StudioLayout>
  );
}
