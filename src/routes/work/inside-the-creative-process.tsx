import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { creativeWorkflowNodes } from "../../data/studio-config";
import { StudioLayout } from "../../components/StudioLayout";

export const Route = createFileRoute("/work/inside-the-creative-process")({
  head: () => ({
    meta: [
      { title: "Inside the Creative Process | Designmela Studio" },
      {
        name: "description",
        content:
          "Interactive seven-node production breakdown demonstrating how Designmela Studio turns a single product brief into moodboards, storyboards, scenes, motion sequences and final campaign creatives.",
      },
    ],
  }),
  component: InsideCreativeProcessPage,
});

function InsideCreativeProcessPage() {
  const [activeNodeIdx, setActiveNodeIdx] = useState<number>(0);
  const activeNode = creativeWorkflowNodes[activeNodeIdx] ?? creativeWorkflowNodes[0]!;

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActiveNodeIdx((idx + 1) % creativeWorkflowNodes.length);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActiveNodeIdx((idx - 1 + creativeWorkflowNodes.length) % creativeWorkflowNodes.length);
    }
  };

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
            An interactive breakdown illustrating how one studio brief moves step by step through
            concept direction, materiality moodboards, storyboarding, scene lighting, vertical
            motion and launch deliverables. Select any connected node below to inspect that stage.
          </p>
        </div>
      </main>

      {/* ================================================================= */}
      {/* INTERACTIVE NODE-BASED WORKFLOW CANVAS                            */}
      {/* ================================================================= */}
      <section className="wf-canvas-section" aria-labelledby="wf-canvas-heading">
        <div className="studio-container">
          <div className="wf-canvas-topbar">
            <div>
              <h2 id="wf-canvas-heading" className="wf-canvas-label">
                STUDIO PRODUCTION GRAPH · 7 CONNECTED STAGES
              </h2>
              <p className="wf-canvas-sub">
                Structured workflow breakdown (non-destructive node progression · click or use arrow
                keys)
              </p>
            </div>
            <div className="wf-step-controls">
              <button
                type="button"
                className="wf-nav-btn"
                disabled={activeNodeIdx === 0}
                onClick={() => setActiveNodeIdx((i) => Math.max(0, i - 1))}
              >
                ← Prev Node
              </button>
              <span className="wf-step-readout">
                Stage {activeNode.step} / 0{creativeWorkflowNodes.length}
              </span>
              <button
                type="button"
                className="wf-nav-btn"
                disabled={activeNodeIdx >= creativeWorkflowNodes.length - 1}
                onClick={() =>
                  setActiveNodeIdx((i) => Math.min(creativeWorkflowNodes.length - 1, i + 1))
                }
              >
                Next Node →
              </button>
            </div>
          </div>

          {/* Interactive Connected Node Canvas (Horizontal desktop flow / vertical mobile rail) */}
          <div className="wf-graph-shell" role="tablist" aria-label="Creative production stages">
            {creativeWorkflowNodes.map((node, idx) => {
              const isSelected = idx === activeNodeIdx;
              const isCompleted = idx <= activeNodeIdx;
              return (
                <div key={node.id} className="wf-node-wrapper">
                  {idx > 0 && (
                    <div
                      className={`wf-connector ${isCompleted ? "is-energized" : ""}`}
                      aria-hidden="true"
                    >
                      <span className="wf-connector-line" />
                      <span className="wf-connector-arrow" />
                    </div>
                  )}

                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`wf-node ${isSelected ? "is-selected" : ""} ${isCompleted ? "is-reached" : ""}`}
                    onClick={() => setActiveNodeIdx(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                  >
                    <div className="wf-node-header">
                      <span className="wf-node-step">{node.step}</span>
                      <span className="wf-node-port" aria-hidden="true" />
                    </div>
                    <div className="wf-node-thumb">
                      <img src={node.image} alt="" draggable={false} />
                    </div>
                    <span className="wf-node-title">{node.label}</span>
                    <span className="wf-node-role">{node.role}</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Selected Node Stage Inspector Panel */}
          {activeNode && (
            <div
              key={activeNode.id}
              className="wf-stage-inspector"
              role="tabpanel"
              aria-label={`Stage ${activeNode.step}: ${activeNode.label}`}
            >
              <div className="wf-inspector-media">
                {activeNode.mediaType === "video" && activeNode.video ? (
                  <div className="wf-inspector-video-wrap">
                    <video
                      key={activeNode.video}
                      src={activeNode.video}
                      poster={activeNode.image}
                      controls
                      playsInline
                      className="wf-inspector-video"
                    />
                  </div>
                ) : activeNode.mediaType === "comparison" && activeNode.secondaryImage ? (
                  <div className="wf-inspector-pair">
                    <figure className="wf-pair-item">
                      <img src={activeNode.image} alt={activeNode.headline} draggable={false} />
                    </figure>
                    <figure className="wf-pair-item">
                      <img
                        src={activeNode.secondaryImage}
                        alt={`${activeNode.label} secondary comparison`}
                        draggable={false}
                      />
                    </figure>
                  </div>
                ) : (
                  <div className="wf-inspector-single">
                    <img src={activeNode.image} alt={activeNode.headline} draggable={false} />
                  </div>
                )}
                <p className="wf-inspector-caption">{activeNode.caption}</p>
              </div>

              <div className="wf-inspector-copy">
                <div className="wf-inspector-meta">
                  <span className="wf-stage-badge">STAGE {activeNode.step}</span>
                  <span className="wf-stage-role">{activeNode.role}</span>
                </div>

                <h3 className="wf-inspector-title">{activeNode.label}</h3>
                <p className="wf-inspector-headline">{activeNode.headline}</p>
                <p className="wf-inspector-summary">{activeNode.summary}</p>

                <div className="wf-decisions-box">
                  <p className="wf-decisions-heading">PRODUCTION DECISIONS AT THIS NODE</p>
                  <ul className="wf-decisions-list">
                    {activeNode.decisions.map((decision) => (
                      <li key={decision}>{decision}</li>
                    ))}
                  </ul>
                </div>

                <div className="wf-inspector-footer">
                  <Link to="/work/from-brief-to-final-film" className="sc-archive-link">
                    See Short-Form Film Case Study →
                  </Link>
                </div>
              </div>
            </div>
          )}

          <p className="wf-transparency-note">
            Workflow note: This canvas is an interactive editorial breakdown reconstructing the
            stages connecting brief, visual references, lighting setup, motion and deliverables
            across studio examples—not a real-time cloud node editor session recording.
          </p>
        </div>
      </section>

      <section className="page-cta-band">
        <div className="studio-container page-cta-inner">
          <div>
            <p className="studio-eyebrow">
              <span className="studio-eyebrow-dot" aria-hidden="true" />
              BRING US YOUR BRIEF
            </p>
            <h2 className="page-cta-heading">
              Ready to turn one product brief into a coherent campaign system?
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
