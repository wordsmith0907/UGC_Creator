import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import type { StudioProject } from "../data/projects";

interface PortfolioCardProps {
  project: StudioProject;
  onOpen?: (p: StudioProject) => void;
  showCaseStudyLink?: boolean;
}

export function PortfolioCard({ project, onOpen, showCaseStudyLink = false }: PortfolioCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasRequestedVideo, setHasRequestedVideo] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const previewSource = project.video;

  const handleMouseEnter = () => {
    if (!previewSource) return;
    setHasRequestedVideo(true);
    requestAnimationFrame(() => {
      const vid = videoRef.current;
      if (!vid) return;
      vid.currentTime = 0;
      vid.play().catch(() => {
        setIsPlaying(false);
      });
    });
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setIsPlaying(false);
  };

  const badgeLabel = project.videoVariations?.length
    ? `${project.videoVariations.length} Spots · Brand Reel`
    : project.video
      ? project.adFormat || "UGC Video"
      : project.slides?.length
        ? `${project.slides.length} Slides · Carousel`
        : project.contentKind === "brand-identity"
          ? "Brand Identity"
          : project.contentKind === "social-post"
            ? "Social Post"
            : project.contentKind === "opc"
              ? "6 Concepts"
              : project.variations?.length
                ? `${project.variations.length} Visuals · Series`
                : "Product Shoot";

  const mediaContent = (
    <>
      <img
        src={project.poster || project.image}
        alt={`${project.title} — ${project.productIndustry}`}
        loading="eager"
        decoding="async"
        draggable={false}
        className={`sc-card-poster ${isPlaying ? "is-hidden" : ""}`}
      />

      {previewSource && hasRequestedVideo && (
        <video
          ref={videoRef}
          src={previewSource}
          poster={project.poster || project.image}
          muted
          loop
          playsInline
          preload="metadata"
          onPlaying={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => {
            setIsPlaying(false);
            setHasRequestedVideo(false);
          }}
          className="sc-card-video"
        />
      )}

      {project.video && (
        <div className="sc-card-badges sc-card-badges--video">
          <span className="sc-card-media-type">
            <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
              <path d="M2.5 1.8L10 6L2.5 10.2V1.8Z" />
            </svg>
            {badgeLabel}
          </span>
        </div>
      )}
    </>
  );

  return (
    <article className="sc-card" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      {onOpen ? (
        <div
          className={`sc-card-media ${project.mediaFit === "contain" ? "sc-card-media--contain" : ""}`}
          onClick={() => onOpen(project)}
          role="button"
          tabIndex={0}
          aria-label={`View ${project.title} (${project.category})`}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpen(project);
            }
          }}
        >
          {mediaContent}
        </div>
      ) : (
        <Link
          to="/work/$projectId"
          params={{ projectId: project.id }}
          className={`sc-card-media ${project.mediaFit === "contain" ? "sc-card-media--contain" : ""}`}
          aria-label={`View ${project.title} (${project.category})`}
        >
          {mediaContent}
        </Link>
      )}

      <div className="sc-card-info">
        <div className="sc-card-meta">
          <span className="sc-card-num-tag">{project.number}</span>
          <span className="sc-card-category">{badgeLabel}</span>
          <span className="sc-card-dot" aria-hidden="true">
            ·
          </span>
          <span className="sc-card-industry">{project.productIndustry}</span>
        </div>
        <h3 className="sc-card-title">{project.title}</h3>
        <p className="sc-card-concept">{project.concept}</p>
        {showCaseStudyLink && (
          <Link
            to="/work/$projectId"
            params={{ projectId: project.id }}
            className="sc-card-detail-link"
          >
            View Case Study <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </article>
  );
}
