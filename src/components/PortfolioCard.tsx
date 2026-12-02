import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import type { StudioProject } from "../data/projects";
import { videoPlaybackController } from "../lib/video-playback-controller";
import { OptimizedImage } from "./StudioMedia";
import { ManagedVideo } from "./ManagedVideo";

interface PortfolioCardProps {
  project: StudioProject;
  onOpen?: (p: StudioProject) => void;
  showCaseStudyLink?: boolean;
  compactMeta?: boolean;
}

export function PortfolioCard({
  project,
  onOpen,
  showCaseStudyLink = false,
  compactMeta = false,
}: PortfolioCardProps) {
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
      videoPlaybackController.notifyManualPlay(`portfolio-card-${project.id}`);
      vid.play().catch(() => {
        setIsPlaying(false);
      });
    });
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    videoPlaybackController.notifyPaused(`portfolio-card-${project.id}`);
    setIsPlaying(false);
  };

  const badgeLabel = project.videoVariations?.length
    ? `${project.videoVariations.length} Spots · Film`
    : project.slides?.length
      ? `${project.slides.length} Slides · Carousel`
      : project.video
        ? project.adFormat || "Video"
        : project.variations?.length
          ? `${project.variations.length} Views`
          : project.category;

  const mediaContent = (
    <>
      <OptimizedImage
        src={project.poster || project.image}
        alt={`${project.title} — ${project.productIndustry}`}
        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 420px"
        className={`sc-card-poster ${isPlaying ? "is-hidden" : ""}`}
      />

      {previewSource && hasRequestedVideo && (
        <ManagedVideo
          ref={videoRef}
          videoId={`portfolio-card-${project.id}`}
          src={previewSource}
          poster={project.poster || project.image}
          muted
          loop
          playsInline
          preload="none"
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
          {project.source?.toLowerCase().includes("synthetic") ||
          project.tags?.some((t) => /virtual model|ai talent/i.test(t)) ? (
            <span className="sc-card-disclosure">Synthetic Performer</span>
          ) : project.classification?.includes("Concept") ? (
            <span className="sc-card-disclosure">Concept Project</span>
          ) : null}
        </div>
        <h3 className="sc-card-title">{project.title}</h3>
        {!compactMeta && <p className="sc-card-concept">{project.concept}</p>}
        {showCaseStudyLink && (
          <Link
            to="/work/$projectId"
            params={{ projectId: project.id }}
            className="sc-card-detail-link"
          >
            Case Study <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </article>
  );
}
