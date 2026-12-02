import { createFileRoute, Link } from "@tanstack/react-router";
import { brandConfig } from "../../data/studio-config";
import { StudioLayout } from "../../components/StudioLayout";
import { InteractiveProcessCanvas } from "../../components/InteractiveProcessCanvas";

export const Route = createFileRoute("/work/inside-the-creative-process")({
  head: () => ({
    meta: [
      { title: "Inside the Creative Process | Designmela Studio" },
      {
        name: "description",
        content:
          "Interactive seven-node production breakdown demonstrating how Designmela Studio turns a brief into moodboards, storyboards, scenes, motion and final campaign creatives.",
      },
      { property: "og:title", content: "Inside the Creative Process | Designmela Studio" },
      {
        property: "og:url",
        content: `${brandConfig.studioDomain}/work/inside-the-creative-process`,
      },
    ],
    links: [
      { rel: "canonical", href: `${brandConfig.studioDomain}/work/inside-the-creative-process` },
    ],
  }),
  component: InsideCreativeProcessPage,
});

function InsideCreativeProcessPage() {
  return (
    <StudioLayout>
      <main className="page-hero-band">
        <div className="studio-container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/work">Work</Link>
            <span aria-hidden="true">/</span>
            <span className="is-current">Inside the Creative Process</span>
          </nav>

          <p className="studio-eyebrow">
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            SIGNATURE EXPERIENCE 02 · INTERACTIVE WORKFLOW CANVAS
          </p>
          <h1 className="page-hero-title">Inside the Creative Process</h1>
          <p className="page-hero-lead">
            Explore every connected stage from source product brief and materiality moodboard
            through storyboard sequencing, lighting production and final campaign deliverables.
          </p>
        </div>
      </main>

      <InteractiveProcessCanvas />

      <section className="page-cta-band">
        <div className="studio-container page-cta-inner">
          <div>
            <p className="studio-eyebrow">
              <span className="studio-eyebrow-dot" aria-hidden="true" />
              BRING US YOUR BRIEF
            </p>
            <h2 className="page-cta-heading">
              Ready to turn one product brief into a coherent campaign?
            </h2>
          </div>
          <Link to="/contact" className="btn-studio-primary">
            Start a Project <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </StudioLayout>
  );
}
