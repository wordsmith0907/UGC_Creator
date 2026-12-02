import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { brandConfig, virtualCharacterEcosystemData } from "../../data/studio-config";
import { StudioLayout } from "../../components/StudioLayout";
import { OptimizedImage } from "../../components/StudioMedia";

export const Route = createFileRoute("/work/consistent-virtual-models")({
  head: () => ({
    meta: [
      { title: "Consistent Virtual Characters | Designmela Studio" },
      {
        name: "description",
        content:
          "How Designmela Studio locks a synthetic virtual model identity across multi-angle turnarounds, wardrobe expressions, skincare campaigns, social lifestyle imagery and creator frames.",
      },
      { property: "og:title", content: "Consistent Virtual Characters | Designmela Studio" },
      {
        property: "og:url",
        content: `${brandConfig.studioDomain}/work/consistent-virtual-models`,
      },
    ],
    links: [
      { rel: "canonical", href: `${brandConfig.studioDomain}/work/consistent-virtual-models` },
    ],
  }),
  component: ConsistentVirtualModelsPage,
});

function ConsistentVirtualModelsPage() {
  const { characterName, disclosureBadge, eyebrow, title, intro, identitySpecs, frames } =
    virtualCharacterEcosystemData;
  const [selectedFrameId, setSelectedFrameId] = useState(frames[0]!.id);
  const activeFrame = frames.find((f) => f.id === selectedFrameId) ?? frames[0]!;

  return (
    <StudioLayout>
      <main className="page-hero-band">
        <div className="studio-container">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/work">Work</Link>
            <span aria-hidden="true">/</span>
            <Link to="/work" search={{ category: "Product Worlds" }}>
              Product Worlds
            </Link>
            <span aria-hidden="true">/</span>
            <span className="is-current">Consistent Virtual Characters</span>
          </nav>

          <p className="studio-eyebrow">
            <span className="studio-eyebrow-dot" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="page-hero-title">{title}</h1>
          <p className="page-hero-lead">{intro}</p>

          <div className="vm-disclosure-bar">
            <span className="cap-sig-badge">{disclosureBadge}</span>
            <span className="vm-disclosure-text">
              Subject: {characterName} — Fictional studio character demonstrated across five scenes.
            </span>
          </div>
        </div>
      </main>

      {/* Interactive Ecosystem Inspector */}
      <section className="vm-inspector-section" aria-labelledby="vm-stage-heading">
        <div className="studio-container">
          <div className="vm-inspector-grid">
            <div className="vm-selector-col">
              <div className="vm-specs-card">
                <p className="lightbox-variations-label">IDENTITY LOCK PARAMETERS</p>
                <div className="vm-specs-list">
                  {identitySpecs.map((spec) => (
                    <div key={spec.label} className="vm-spec-item">
                      <span className="vm-spec-k">{spec.label}</span>
                      <span className="vm-spec-v">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="opc-concept-list"
                role="tablist"
                aria-label="Select virtual character scene"
              >
                {frames.map((frame) => {
                  const isActive = frame.id === activeFrame.id;
                  return (
                    <button
                      key={frame.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`opc-concept-tab ${isActive ? "is-active" : ""}`}
                      onClick={() => setSelectedFrameId(frame.id)}
                    >
                      <span className="opc-concept-num">{frame.code.slice(0, 2)}</span>
                      <div className="opc-concept-text">
                        <span className="opc-concept-title">{frame.title}</span>
                        <span className="opc-concept-env">{frame.formatTag}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="vm-stage-col" role="tabpanel" aria-label={activeFrame.title}>
              <div className="vm-stage-frame">
                <OptimizedImage
                  src={activeFrame.image}
                  alt={activeFrame.alt}
                  sizes="(max-width: 767px) 92vw, 680px"
                  priority
                  className="vm-stage-img"
                />
              </div>
              <div className="vm-stage-caption">
                <div className="vm-stage-head">
                  <span className="detail-class-badge">{activeFrame.code}</span>
                  <span className="vm-stage-tag">{activeFrame.formatTag}</span>
                </div>
                <h2 id="vm-stage-heading" className="vm-stage-title">
                  {activeFrame.title}
                </h2>
                <p className="vm-stage-copy">{activeFrame.caption}</p>
                <p className="vm-consistency-note">
                  <strong>Consistency marker:</strong> {activeFrame.consistencyDetails}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Side-by-Side Contact Sequence */}
      <section className="sc-section" aria-labelledby="vm-sequence-heading">
        <div className="sc-container">
          <div className="sc-header-row">
            <div className="sc-header-copy">
              <p className="studio-eyebrow">
                <span className="studio-eyebrow-dot" aria-hidden="true" />
                FULL ECOSYSTEM SEQUENCE
              </p>
              <h2 className="sc-heading" id="vm-sequence-heading">
                Same Identity Across Turnaround, Product &amp; Social Formats
              </h2>
            </div>
            <Link to="/services/visual-production" className="sc-archive-link">
              AI Visual Production Department →
            </Link>
          </div>

          <div className="vm-sequence-grid">
            {frames.map((frame) => (
              <article
                key={frame.id}
                className={`vm-seq-card ${frame.aspectRatio === "3/2" ? "is-wide" : ""} ${selectedFrameId === frame.id ? "is-highlighted" : ""}`}
                onClick={() => setSelectedFrameId(frame.id)}
              >
                <div className="vm-seq-media">
                  <OptimizedImage
                    src={frame.image}
                    alt={frame.alt}
                    sizes={
                      frame.aspectRatio === "3/2"
                        ? "(max-width: 767px) 92vw, 600px"
                        : "(max-width: 767px) 92vw, 400px"
                    }
                  />
                </div>
                <div className="vm-seq-body">
                  <span className="opc-matrix-usecase">
                    {frame.code} · {frame.formatTag}
                  </span>
                  <h3 className="opc-matrix-title">{frame.title}</h3>
                  <p className="opc-matrix-note">{frame.caption}</p>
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
              COMMISSION CHARACTER DIRECTION
            </p>
            <h2 className="page-cta-heading">
              Want a consistent brand character built for your product line?
            </h2>
          </div>
          <div className="hero-cta-group" style={{ marginBottom: 0 }}>
            <Link
              to="/contact"
              search={{ service: "AI Visual Production" }}
              className="btn-studio-primary"
            >
              Enquire About Character Models <span aria-hidden="true">→</span>
            </Link>
            <Link to="/creative-capabilities" className="btn-studio-secondary">
              Back to Capabilities
            </Link>
          </div>
        </div>
      </section>
    </StudioLayout>
  );
}
