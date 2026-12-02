import { useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { creativeWorkflowNodes } from "../data/studio-config";
import { OptimizedImage } from "./StudioMedia";
import { ManagedVideo } from "./ManagedVideo";

export function InteractiveProcessCanvas() {
  const [activeNodeIdx, setActiveNodeIdx] = useState<number>(0);
  const activeNode = creativeWorkflowNodes[activeNodeIdx] ?? creativeWorkflowNodes[0]!;

  const handleKeyDown = (e: KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActiveNodeIdx((idx + 1) % creativeWorkflowNodes.length);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActiveNodeIdx((idx - 1 + creativeWorkflowNodes.length) % creativeWorkflowNodes.length);
    }
  };

  return (
    <section className="wf-canvas-section" aria-labelledby="wf-canvas-heading">
      <div className="studio-container">
        <div className="wf-canvas-topbar">
          <div>
            <h2 id="wf-canvas-heading" className="wf-canvas-label">
              CREATIVE PRODUCTION GRAPH · 7 CONNECTED STAGES
            </h2>
            <p className="wf-canvas-sub">
              Interactive creative process breakdown — select any node to inspect visual references,
              storyboard frames, motion or deliverables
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

        {/* Connected Canvas: Desktop horizontal staggered conduits / Mobile vertical connected sequence */}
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
                    <OptimizedImage src={node.image} alt="" sizes="140px" />
                  </div>
                  <span className="wf-node-title">{node.label}</span>
                  <span className="wf-node-role">{node.role}</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Stage Reveal Panel */}
        <div
          key={activeNode.id}
          className="wf-stage-inspector"
          role="tabpanel"
          aria-label={`Stage ${activeNode.step}: ${activeNode.label}`}
        >
          <div className="wf-inspector-media">
            {activeNode.mediaType === "video" && activeNode.video ? (
              <div className="wf-inspector-video-wrap">
                <ManagedVideo
                  key={activeNode.video}
                  videoId={`process-canvas-${activeNode.id}`}
                  src={activeNode.video}
                  poster={activeNode.image}
                  controls
                  muted={false}
                  playsInline
                  preload="metadata"
                  className="wf-inspector-video"
                />
              </div>
            ) : activeNode.mediaType === "comparison" && activeNode.secondaryImage ? (
              <div className="wf-inspector-pair">
                <figure className="wf-pair-item">
                  <OptimizedImage
                    src={activeNode.image}
                    alt={activeNode.headline}
                    sizes="(max-width: 767px) 45vw, 340px"
                  />
                </figure>
                <figure className="wf-pair-item">
                  <OptimizedImage
                    src={activeNode.secondaryImage}
                    alt={`${activeNode.label} secondary comparison`}
                    sizes="(max-width: 767px) 45vw, 340px"
                  />
                </figure>
              </div>
            ) : (
              <div className="wf-inspector-single">
                <OptimizedImage
                  src={activeNode.image}
                  alt={activeNode.headline}
                  sizes="(max-width: 767px) 92vw, 620px"
                />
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
                Inspect Short-Form Film Case Study →
              </Link>
            </div>
          </div>
        </div>

        <p className="wf-transparency-note">
          Creative process note: Illustrative studio workflow breakdown combining genuine moodboard,
          storyboard, lighting and video examples—designed for clarity rather than acting as a live
          software recording.
        </p>
      </div>
    </section>
  );
}
