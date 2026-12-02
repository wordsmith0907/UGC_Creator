import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import type { StudioProject } from "../data/projects";
import { videoPlaybackController } from "../lib/video-playback-controller";
import { OptimizedImage } from "./StudioMedia";
import { ManagedVideo } from "./ManagedVideo";

interface ProjectLightboxProps {
  project: StudioProject | null;
  onClose: () => void;
}

export function ProjectLightbox({ project, onClose }: ProjectLightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [selectedVariationIdx, setSelectedVariationIdx] = useState<number>(-1);
  const [activeSlideIdx, setActiveSlideIdx] = useState<number>(0);
  const [activeVideoIdx, setActiveVideoIdx] = useState<number>(0);
  const [videoError, setVideoError] = useState<boolean>(false);

  useEffect(() => {
    setSelectedVariationIdx(-1);
    setActiveSlideIdx(0);
    setActiveVideoIdx(0);
    setVideoError(false);

    if (!project) return;
    const urls: string[] = [];
    project.slides?.forEach((s) => urls.push(s.image));
    project.variations?.forEach((v) => urls.push(v.image));
    project.videoVariations?.forEach((vv) => urls.push(vv.poster));
    if (project.originalImage) urls.push(project.originalImage);
    urls.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [project]);

  const slides = project?.slides;
  const hasSlides = Boolean(slides && slides.length > 0);

  useEffect(() => {
    videoPlaybackController.setModalOpen(Boolean(project));
    return () => {
      videoPlaybackController.setModalOpen(false);
    };
  }, [project]);

  useEffect(() => {
    if (!project) return;
    closeBtnRef.current?.focus({ preventScroll: true });

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (hasSlides && slides) {
        if (e.key === "ArrowRight") {
          setActiveSlideIdx((i) => Math.min(slides.length - 1, i + 1));
        } else if (e.key === "ArrowLeft") {
          setActiveSlideIdx((i) => Math.max(0, i - 1));
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose, hasSlides, slides]);

  if (!project) return null;

  const activeSlide = hasSlides && slides ? (slides[activeSlideIdx] ?? slides[0]) : undefined;

  const activeVideoItem = project.videoVariations?.[activeVideoIdx];
  const currentVideoSrc = activeVideoItem?.video ?? project.video;
  const currentVideoPoster = activeVideoItem?.poster ?? project.poster ?? project.image;

  const activeImage = activeSlide
    ? activeSlide.image
    : selectedVariationIdx === -2 && project.originalImage
      ? project.originalImage
      : selectedVariationIdx >= 0 && project.variations?.[selectedVariationIdx]
        ? project.variations[selectedVariationIdx].image
        : activeVideoItem
          ? activeVideoItem.poster
          : project.image;

  const activeAlt = activeSlide
    ? activeSlide.alt
    : selectedVariationIdx === -2
      ? "Original neutral studio product packshot"
      : selectedVariationIdx >= 0 && project.variations?.[selectedVariationIdx]
        ? project.variations[selectedVariationIdx].alt
        : activeVideoItem
          ? activeVideoItem.alt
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
        {/* Media Stage */}
        <div className="lightbox-media-column">
          <div className="lightbox-media-wrap">
            {currentVideoSrc && selectedVariationIdx === -1 && !hasSlides && !videoError ? (
              <ManagedVideo
                key={currentVideoSrc}
                videoId={`lightbox-${project.id}-${activeVideoIdx}`}
                src={currentVideoSrc}
                poster={currentVideoPoster}
                isModalMedia
                autoPlayOnMount
                muted={false}
                controls
                playsInline
                onError={() => setVideoError(true)}
                className="lightbox-video"
              />
            ) : (
              <OptimizedImage
                src={activeImage}
                alt={activeAlt}
                sizes="(max-width: 767px) 92vw, 680px"
                priority
                className="lightbox-img"
              />
            )}
          </div>

          {/* Interactive Carousel Slide Navigation Controls */}
          {hasSlides && slides && (
            <div className="lightbox-carousel-controls">
              <button
                type="button"
                className="lightbox-slide-nav-btn"
                disabled={activeSlideIdx === 0}
                onClick={() => setActiveSlideIdx((i) => Math.max(0, i - 1))}
                aria-label="Previous slide"
              >
                ← Prev
              </button>
              <span className="lightbox-slide-counter">
                Slide {String(activeSlideIdx + 1).padStart(2, "0")} /{" "}
                {String(slides.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                className="lightbox-slide-nav-btn"
                disabled={activeSlideIdx >= slides.length - 1}
                onClick={() => setActiveSlideIdx((i) => Math.min(slides.length - 1, i + 1))}
                aria-label="Next slide"
              >
                Next →
              </button>
            </div>
          )}
        </div>

        {/* Details & Thumbnails Sidebar */}
        <div className="lightbox-details">
          <div className="lightbox-meta-row">
            <span className="lightbox-category-badge">{project.category}</span>
            <span className="lightbox-industry">{project.classification}</span>
          </div>
          <h3 className="lightbox-title">{project.title}</h3>
          <p className="lightbox-concept">{project.concept}</p>

          {project.executionNotes && (
            <p className="lightbox-execution-note">{project.executionNotes}</p>
          )}

          {project.tags && project.tags.length > 0 && (
            <div className="lightbox-tags" aria-label="Project keywords">
              {project.tags.map((tag) => (
                <span key={tag} className="lightbox-tag-pill">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {project.videoVariations && project.videoVariations.length > 0 && (
            <div className="lightbox-variations">
              <p className="lightbox-variations-label">
                CAMPAIGN SPOTS ({project.videoVariations.length})
              </p>
              <div className="lightbox-variations-strip">
                {project.videoVariations.map((vv, idx) => (
                  <button
                    key={vv.label}
                    type="button"
                    className={`lightbox-var-thumb ${activeVideoIdx === idx ? "is-active" : ""}`}
                    onClick={() => {
                      setVideoError(false);
                      setActiveVideoIdx(idx);
                    }}
                    aria-label={`Play ${vv.label}`}
                  >
                    <OptimizedImage src={vv.poster} alt={vv.alt} sizes="110px" />
                    <span>{vv.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeSlide && (
            <div className="lightbox-active-slide-info">
              <span className="lightbox-variations-label">
                ACTIVE SLIDE · {activeSlide.slideNumber}
              </span>
              <p className="lightbox-slide-title-text">{activeSlide.title}</p>
            </div>
          )}

          {/* Multi-Slide Filmstrip */}
          {hasSlides && slides && (
            <div className="lightbox-variations">
              <p className="lightbox-variations-label">BROWSE ALL SLIDES</p>
              <div className="lightbox-variations-strip">
                {slides.map((s, idx) => (
                  <button
                    key={s.slideNumber}
                    type="button"
                    className={`lightbox-var-thumb ${activeSlideIdx === idx ? "is-active" : ""}`}
                    onClick={() => setActiveSlideIdx(idx)}
                    aria-label={`View slide ${s.slideNumber}: ${s.title}`}
                  >
                    <OptimizedImage src={s.image} alt={s.alt} sizes="110px" />
                    <span>Slide {s.slideNumber}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* One Product, Multiple Concepts Variation Strip */}
          {!hasSlides && (project.originalImage || project.variations?.length) && (
            <div className="lightbox-variations">
              <p className="lightbox-variations-label">CONCEPT EXPLORATION</p>
              <div className="lightbox-variations-strip">
                {project.originalImage && (
                  <button
                    type="button"
                    className={`lightbox-var-thumb ${selectedVariationIdx === -2 ? "is-active" : ""}`}
                    onClick={() => setSelectedVariationIdx(-2)}
                  >
                    <OptimizedImage
                      src={project.originalImage}
                      alt="Original product input"
                      sizes="110px"
                    />
                    <span>00 Source</span>
                  </button>
                )}
                {project.variations?.map((v, idx) => (
                  <button
                    key={v.label}
                    type="button"
                    className={`lightbox-var-thumb ${selectedVariationIdx === idx || (selectedVariationIdx === -1 && idx === 0) ? "is-active" : ""}`}
                    onClick={() => setSelectedVariationIdx(idx)}
                  >
                    <OptimizedImage src={v.image} alt={v.alt} sizes="110px" />
                    <span>{v.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="lightbox-footer-actions">
            <Link
              to="/work/$projectId"
              params={{ projectId: project.id }}
              className="lightbox-detail-link"
              onClick={onClose}
            >
              Open Dedicated Project View →
            </Link>
            <p className="lightbox-source-note">{project.source}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
