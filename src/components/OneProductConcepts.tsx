import { useState, useRef, type PointerEvent } from "react";
import { oneProductShowcase } from "../data/studio-config";
import { OptimizedImage } from "./StudioMedia";

interface OneProductConceptsProps {
  onExploreClick?: () => void;
}

export function OneProductConcepts({ onExploreClick }: OneProductConceptsProps) {
  const { eyebrow, heading, description, ctaLabel, originalProduct, concepts } = oneProductShowcase;

  const [activeConceptId, setActiveConceptId] = useState<string>(concepts[0]?.id ?? "");
  const [sliderPosition, setSliderPosition] = useState<number>(52);
  const stageRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const activeConcept = concepts.find((c) => c.id === activeConceptId) ?? concepts[0];

  const updateSliderFromClientX = (clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(8, Math.min(92, rawPct));
    setSliderPosition(Math.round(clamped));
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).tagName === "INPUT") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDragging.current = true;
    updateSliderFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    updateSliderFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  return (
    <section className="opc-section" id="one-product" aria-labelledby="opc-heading">
      <div className="opc-inner">
        {/* Top Editorial Header */}
        <div className="opc-header-row">
          <div className="opc-header">
            <p className="studio-eyebrow">
              <span className="studio-eyebrow-dot" aria-hidden="true" />
              {eyebrow}
            </p>
            <h2 className="opc-heading" id="opc-heading">
              {heading}
            </h2>
            <p className="opc-description">{description}</p>
          </div>

          <div className="opc-header-cta">
            <button type="button" className="btn-studio-primary" onClick={onExploreClick}>
              <span>{ctaLabel}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        {/* Main Editorial Comparison Layout */}
        <div className="opc-grid">
          {/* Left: Original Source Packshot + 6 Concept Selector Tabs */}
          <div className="opc-controls-col">
            <div className="opc-origin-card">
              <div className="opc-origin-thumb">
                <OptimizedImage
                  src={originalProduct.image}
                  alt={originalProduct.alt}
                  sizes="96px"
                />
              </div>
              <div className="opc-origin-meta">
                <span className="opc-origin-label">{originalProduct.label}</span>
                <h3 className="opc-origin-title">{originalProduct.title}</h3>
                <p className="opc-origin-note">{originalProduct.note}</p>
              </div>
            </div>

            <div
              className="opc-concept-list"
              role="tablist"
              aria-label="Select creative direction generated from source bottle"
            >
              {concepts.map((concept) => {
                const isSelected = concept.id === activeConcept?.id;
                return (
                  <button
                    key={concept.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`opc-concept-tab ${isSelected ? "is-active" : ""}`}
                    onClick={() => setActiveConceptId(concept.id)}
                  >
                    <span className="opc-concept-num">{concept.number}</span>
                    <div className="opc-concept-text">
                      <span className="opc-concept-title">{concept.title}</span>
                      <span className="opc-concept-env">{concept.environment}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive Before / After Visual Stage */}
          {activeConcept && (
            <div className="opc-stage-col">
              <div
                ref={stageRef}
                className="opc-compare-stage"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onLostPointerCapture={handlePointerUp}
              >
                {/* Transformed Concept Visual (Right side) */}
                <OptimizedImage
                  src={activeConcept.image}
                  alt={activeConcept.alt}
                  sizes="(max-width: 767px) 92vw, 640px"
                  className="opc-compare-img"
                />

                {/* Original Source Packshot Layer (Left clip) */}
                <div
                  className="opc-compare-original-clip"
                  style={{
                    clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
                  }}
                >
                  <OptimizedImage
                    src={originalProduct.image}
                    alt={originalProduct.alt}
                    sizes="(max-width: 767px) 92vw, 640px"
                    className="opc-compare-img"
                  />
                </div>

                {/* Hairline Divider & Handle */}
                <div
                  className="opc-compare-divider"
                  style={{ left: `${sliderPosition}%` }}
                  aria-hidden="true"
                >
                  <span className="opc-compare-handle">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M5.5 4L2 8L5.5 12M10.5 4L14 8L10.5 12"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>

                {/* Corner Labels */}
                <span className="opc-stage-badge opc-stage-badge--left">Original Product</span>
                <span className="opc-stage-badge opc-stage-badge--right">
                  {activeConcept.number} · {activeConcept.title}
                </span>

                {/* Accessible Range Control */}
                <input
                  type="range"
                  min={8}
                  max={92}
                  value={sliderPosition}
                  aria-label="Compare original product photograph and transformed campaign visual"
                  className="opc-compare-range"
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                />
              </div>

              <div className="opc-stage-caption">
                <div>
                  <p className="opc-stage-direction-label">
                    DIRECTION {activeConcept.number} · {activeConcept.useCase}
                  </p>
                  <p className="opc-stage-direction-note">{activeConcept.directionNote}</p>
                </div>
                <span className="opc-stage-hint">Drag divider to compare</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
