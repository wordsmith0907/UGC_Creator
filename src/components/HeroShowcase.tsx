import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { heroShowcaseGroups, type HeroShowcaseCard } from "../data/studio-config";
import { OptimizedImage } from "./StudioMedia";
import { ManagedVideo } from "./ManagedVideo";

function HeroMediaTile({
  card,
  allowMediaMount = true,
}: {
  card: HeroShowcaseCard;
  allowMediaMount?: boolean;
}) {
  const [videoReady, setVideoReady] = useState(false);
  const [rotIdx, setRotIdx] = useState(0);

  useEffect(() => {
    if (card.kind !== "rotating-image" || !card.rotatingImages?.length || !allowMediaMount) {
      return;
    }
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const timer = window.setInterval(() => {
      setRotIdx((prev) => (prev + 1) % card.rotatingImages!.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [card, allowMediaMount]);

  const sizes =
    card.shape === "landscape"
      ? "(max-width: 767px) 46vw, 480px"
      : "(max-width: 767px) 46vw, 360px";

  return (
    <Link
      to={card.to as "/work"}
      className={`hsc-card hsc-card--${card.shape}`}
      aria-label={`${card.title} — ${card.label}`}
    >
      <div className="hsc-media">
        {card.kind === "video" ? (
          <>
            <OptimizedImage
              src={card.poster || card.src}
              alt={card.alt}
              sizes={sizes}
              priority={card.group === 1}
              className={`hsc-poster ${videoReady ? "is-faded" : ""}`}
            />
            {allowMediaMount && (
              <ManagedVideo
                videoId={`hero-${card.id}`}
                src={card.src}
                webmSrc={card.webmSrc}
                poster={card.poster}
                autoPlayWhenVisible
                muted
                loop
                playsInline
                preload={card.group === 1 ? "auto" : "metadata"}
                onPlaying={() => setVideoReady(true)}
                onPause={() => setVideoReady(false)}
                onError={() => setVideoReady(false)}
                className="hsc-video"
              />
            )}
          </>
        ) : card.kind === "rotating-image" && card.rotatingImages?.length ? (
          card.rotatingImages.map((img, i) => (
            <OptimizedImage
              key={img.src}
              src={img.src}
              alt={img.alt}
              sizes={sizes}
              priority={card.group === 1 || i === 0}
              className={`hsc-rot-img ${i === rotIdx ? "is-active" : ""}`}
            />
          ))
        ) : (
          <OptimizedImage
            src={card.src}
            alt={card.alt}
            sizes={sizes}
            priority={card.group === 1}
            className="hsc-img"
          />
        )}
      </div>

      <div className="hsc-overlay">
        <span className="hsc-badge">{card.label}</span>
        <span className="hsc-title">{card.title}</span>
      </div>
    </Link>
  );
}

export function HeroShowcase() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    setIsDesktop(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="hsc-wrapper" aria-label="Curated showcase of videos and product visuals">
      {/* Group 1: 4 cards — 3 video + 1 image (3:1 video-to-image ratio) */}
      <div className="hsc-group hsc-group--one">
        {heroShowcaseGroups.group1.map((card) => (
          <HeroMediaTile key={card.id} card={card} allowMediaMount />
        ))}
      </div>

      {/* Group 2: 3 cards — 2 video + 1 subtle rotating image sequence (desktop only download) */}
      <div className="hsc-group hsc-group--two">
        {heroShowcaseGroups.group2.map((card) => (
          <HeroMediaTile key={card.id} card={card} allowMediaMount={isDesktop} />
        ))}
      </div>
    </div>
  );
}
