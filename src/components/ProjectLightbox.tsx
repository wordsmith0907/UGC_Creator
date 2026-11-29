import { useEffect, useRef, useState } from "react";
import type { StudioProject } from "../data/projects";

interface ProjectLightboxProps {
  project: StudioProject | null;
  onClose: () => void;
}

export function ProjectLightbox({ project, onClose }: ProjectLightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [selectedVariationIdx, setSelectedVariationIdx] = useState<number>(-1);

  useEffect(() => {
    setSelectedVariationIdx(-1);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    closeBtnRef.current?.focus({ preventScroll: true });

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const activeImage =
    selectedVariationIdx >= 0 && project.variations?.[selectedVariationIdx]
      ? project.variations[selectedVariationIdx].image
      : project.image;

  const activeAlt =
    selectedVariationIdx >= 0 && project.variations?.[selectedVariationIdx]
      ? project.variations[selectedVariationIdx].alt
      : project.title;

  return (
    <div
      className="lightbox"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} project details`}
    >
      <button
        ref={closeBtnRef}
        type="button"
        className="lightbox-close"
        onClick={onClose}
        aria-label="Close project viewer"
      >
        ✕
      </button>

      <div className="lightbox-content lightbox-editorial" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-media-wrap">
          {project.video && selectedVariationIdx === -1 ? (
            <video
              src={project.video}
              poster={project.poster || project.image}
              autoPlay
              controls
              playsInline
              className="lightbox-video"
            />
          ) : (
            <img src={activeImage} alt={activeAlt} className="lightbox-img" />
          )}
        </div>

        <div className="lightbox-details">
          <div className="lightbox-meta-row">
            <span className="lightbox-category-badge">{project.category}</span>
            <span className="lightbox-industry">{project.productIndustry}</span>
          </div>
          <h3 className="lightbox-title">{project.title}</h3>
          <p className="lightbox-concept">{project.concept}</p>

          {(project.originalImage || project.variations?.length) && (
            <div className="lightbox-variations">
              <p className="lightbox-variations-label">CONCEPT EXPLORATION</p>
              <div className="lightbox-variations-strip">
                {project.originalImage && (
                  <button
                    type="button"
                    className={`lightbox-var-thumb ${selectedVariationIdx === -1 ? "is-active" : ""}`}
                    onClick={() => setSelectedVariationIdx(-1)}
                    title="Lead concept visual"
                  >
                    <img src={project.image} alt={project.title} />
                    <span>Lead</span>
                  </button>
                )}
                {project.variations?.map((v, idx) => (
                  <button
                    key={v.label}
                    type="button"
                    className={`lightbox-var-thumb ${selectedVariationIdx === idx ? "is-active" : ""}`}
                    onClick={() => setSelectedVariationIdx(idx)}
                  >
                    <img src={v.image} alt={v.alt} />
                    <span>{v.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {project.isPlaceholder && (
            <p className="lightbox-placeholder-note">
              Placeholder sample visual — ready for final Designmela Studio production assets.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
