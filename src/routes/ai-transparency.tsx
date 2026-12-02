import { createFileRoute, Link } from "@tanstack/react-router";
import { brandConfig } from "../data/studio-config";
import { StudioLayout } from "../components/StudioLayout";

const PAGE_URL = `${brandConfig.studioDomain}/ai-transparency`;

export const Route = createFileRoute("/ai-transparency")({
  head: () => ({
    meta: [
      { title: "AI Transparency & Creative Ethics | Designmela Studio" },
      {
        name: "description",
        content:
          "How Designmela Studio labels concept projects, synthetic performers and human-directed AI production workflows transparently.",
      },
      { property: "og:title", content: "AI Transparency | Designmela Studio" },
      { property: "og:url", content: PAGE_URL },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: AiTransparencyPage,
});

function AiTransparencyPage() {
  return (
    <StudioLayout>
      <main className="legal-main">
        <div className="legal-container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="is-current">AI Transparency</span>
          </nav>

          <p className="studio-eyebrow">
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            CREATIVE DISCLOSURE &amp; RESPONSIBLE PRODUCTION
          </p>
          <h1 className="legal-heading">AI Transparency &amp; Creative Standards</h1>
          <p className="legal-meta">
            Designmela Studio pairs human creative direction with modern AI production tools clearly
            and responsibly.
          </p>

          <div className="legal-body">
            <h2>1. Human-Directed AI Production</h2>
            <p>
              Our work is never automated guesswork. Senior art direction, reference selection,
              lighting architecture, prompt engineering, compositing, editing, and visual quality
              inspection guide every still, carousel, and video before release.
            </p>

            <h2>2. Synthetic Performers Are Not Genuine Customers</h2>
            <p>
              Virtual models and AI creators created by Designmela Studio (such as our recurring
              concept character <em>Aanya</em>) are synthetic performers built for studio brand
              demonstrations and permitted creative campaigns. They are never presented as genuine
              customers, real medical endorsements, or authentic unscripted buyers.
            </p>

            <h2>3. Clear Labelling Across Showcase Work</h2>
            <ul>
              <li>
                <strong>Concept Projects:</strong> Original studio demonstrations created for
                fictional brands (such as SOLÈNE Botanicals or KOTO Uji Matcha) are discreetly
                labelled as concept studies across portfolio views.
              </li>
              <li>
                <strong>Client Work:</strong> Client productions (such as Elysore, Haldiva, Dawnsil,
                and Jain Invisible Grill) are displayed strictly when authorised and labeled
                distinctly from internal studio concepts.
              </li>
              <li>
                <strong>Mixed Production Pipelines:</strong> Certain deliverables combine original
                photography, graphic design, video editing, and generative workflows—we do not claim
                every visual asset is 100% synthetic where conventional studio craft is involved.
              </li>
            </ul>

            <h2>4. Likeness &amp; Voice Rights</h2>
            <p>
              We do not generate replicas of real individuals&apos; faces, names, or voices without
              documented legal permission from the individual involved.
            </p>

            <h2>5. Product Accuracy &amp; Client Claims</h2>
            <p>
              Every product campaign undergoes human review to guard packaging shape, color tones,
              and label legibility against obvious distortion. Clients remain responsible for
              supplying accurate technical specifications, regulatory disclosures, and legally
              compliant claims before final publication. See our{" "}
              <Link to="/terms">Terms of Service &amp; Project Terms</Link> and{" "}
              <Link to="/security-and-trust">Security &amp; Trust</Link> pages for full governance
              details.
            </p>
          </div>
        </div>
      </main>
    </StudioLayout>
  );
}
