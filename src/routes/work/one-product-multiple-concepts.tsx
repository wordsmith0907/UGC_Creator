import { createFileRoute, Link } from "@tanstack/react-router";
import { brandConfig, oneProductShowcase } from "../../data/studio-config";
import { StudioLayout } from "../../components/StudioLayout";
import { OneProductConcepts } from "../../components/OneProductConcepts";
import { OptimizedImage } from "../../components/StudioMedia";
import { useState } from "react";

export const Route = createFileRoute("/work/one-product-multiple-concepts")({
  head: () => ({
    meta: [
      { title: "One Product, Multiple Concepts | Designmela Studio" },
      {
        name: "description",
        content:
          "Interactive product consistency demonstration showing one SOLÈNE Botanical Serum packshot directed into six distinct luxury, editorial, lifestyle, seasonal and conceptual visuals.",
      },
      { property: "og:title", content: "One Product, Multiple Concepts | Designmela Studio" },
      {
        property: "og:url",
        content: `${brandConfig.studioDomain}/work/one-product-multiple-concepts`,
      },
    ],
    links: [
      { rel: "canonical", href: `${brandConfig.studioDomain}/work/one-product-multiple-concepts` },
    ],
  }),
  component: OneProductExperiencePage,
});

function OneProductExperiencePage() {
  const { originalProduct, concepts } = oneProductShowcase;
  const [selectedId, setSelectedId] = useState(concepts[0]?.id ?? "");

  const navigateContact = () => {
    window.location.href = "/contact?service=One%20Product%2C%20Multiple%20Concepts";
  };

  return (
    <StudioLayout>
      <main className="page-hero-band">
        <div className="studio-container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/work">Work</Link>
            <span aria-hidden="true">/</span>
            <span className="is-current">One Product, Multiple Concepts</span>
          </nav>

          <p className="studio-eyebrow">
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            SIGNATURE EXPERIENCE 01 · FICTIONAL STUDIO CONCEPT (SOLÈNE)
          </p>
          <h1 className="page-hero-title">One Product. Multiple Concepts.</h1>
          <p className="page-hero-lead">
            A single physical bottle holds endless campaign range when creative direction leads.
            Starting from one un-retouched packshot, we expand a product into six distinct
            environments while keeping proportions, surface finish and typography identical.
          </p>
        </div>
      </main>

      {/* Interactive Split Comparison Slider (Reused Signature Stage) */}
      <OneProductConcepts onExploreClick={navigateContact} />

      {/* Identity Consistency Principles */}
      <section className="exp-notes-band" aria-labelledby="identity-lock-heading">
        <div className="studio-container">
          <div className="exp-identity-grid">
            <div className="exp-identity-source">
              <div className="exp-identity-frame">
                <OptimizedImage
                  src={originalProduct.image}
                  alt={originalProduct.alt}
                  sizes="(max-width: 767px) 92vw, 420px"
                  priority
                />
              </div>
              <p className="exp-identity-caption">
                <strong>00 · Source Lock:</strong> Single cyclorama packshot with fixed label
                typography, amber translucency and dropper collar geometry.
              </p>
            </div>

            <div className="exp-identity-copy">
              <p className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                CONSISTENCY DISCIPLINE
              </p>
              <h2 className="sc-heading" id="identity-lock-heading">
                Why Product Fidelity Matters More Than Variety Alone
              </h2>
              <p className="exp-body-p">
                AI tools often reshape labels, soften glass shoulders or subtly alter colour when
                moving between prompts. Buyers immediately lose trust when a product looks different
                in ads than on the product page.
              </p>
              <p className="exp-body-p">
                Every SOLÈNE variation shown below holds the exact bottle silhouette, matte dropper
                cap, cream linen label stock and serif logotype steady—changing only light physics,
                reflection wrap and surrounding set surfaces.
              </p>

              <div className="exp-metrics-row">
                <div className="exp-spec-item">
                  <span className="exp-spec-k">01</span>
                  <span className="exp-spec-v">Identical bottle geometry &amp; label</span>
                </div>
                <div className="exp-spec-item">
                  <span className="exp-spec-k">06</span>
                  <span className="exp-spec-v">Coordinated commercial directions</span>
                </div>
                <div className="exp-spec-item">
                  <span className="exp-spec-k">1 SKU</span>
                  <span className="exp-spec-v">Web, PDP, paid ads &amp; social suite</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 6-Direction Editorial Contact Grid */}
      <section className="sc-section" aria-labelledby="opc-gallery-heading">
        <div className="sc-container">
          <div className="sc-header-row">
            <div className="sc-header-copy">
              <p className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                FULL SIX-CONCEPT MATRIX
              </p>
              <h2 className="sc-heading" id="opc-gallery-heading">
                Every Creative Direction Side by Side
              </h2>
            </div>
            <Link to="/work/inside-the-creative-process" className="sc-archive-link">
              Next: Inside the Creative Process →
            </Link>
          </div>

          <div className="opc-full-matrix">
            {concepts.map((concept) => {
              const active = selectedId === concept.id;
              return (
                <article
                  key={concept.id}
                  className={`opc-matrix-card ${active ? "is-highlighted" : ""}`}
                  onClick={() => setSelectedId(concept.id)}
                >
                  <div className="opc-matrix-media">
                    <OptimizedImage
                      src={concept.image}
                      alt={concept.alt}
                      sizes="(max-width: 767px) 92vw, 400px"
                    />
                    <span className="opc-matrix-badge">{concept.number}</span>
                  </div>
                  <div className="opc-matrix-body">
                    <span className="opc-matrix-usecase">{concept.useCase}</span>
                    <h3 className="opc-matrix-title">{concept.title}</h3>
                    <p className="opc-matrix-env">{concept.environment}</p>
                    <p className="opc-matrix-note">{concept.directionNote}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="page-cta-band">
        <div className="studio-container page-cta-inner">
          <div>
            <p className="studio-eyebrow">
              <span className="studio-eyebrow-dot" aria-hidden="true" />
              BOOK THIS CAPABILITY
            </p>
            <h2 className="page-cta-heading">
              Send us one clean packshot. Leave with a full campaign range.
            </h2>
          </div>
          <Link
            to="/contact"
            search={{ service: "One Product, Multiple Concepts" }}
            className="btn-studio-primary"
          >
            Start a Concept Series <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </StudioLayout>
  );
}
