import { useEffect, useState, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { heroShowcaseGroups, type HeroShowcaseCard } from "../data/studio-config";

function HeroMediaTile({ card }: { card: HeroShowcaseCard }) {
  const [videoReady, setVideoReady] = useState(false);
  const [rotIdx, setRotIdx] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (card.kind !== "rotating-image" || !card.rotatingImages?.length) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const timer = window.setInterval(() => {
      setRotIdx((prev) => (prev + 1) % card.rotatingImages!.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [card]);

  useEffect(() => {
    if (card.kind !== "video") return;
    const el = videoRef.current;
    if (!el) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      el.pause();
      return;
    }
    el.muted = true;
    el.play().catch(() => {
      // Fallback: poster stays visible automatically if browser blocks autoplay
    });
  }, [card.kind]);

  return (
    <Link
      to={card.to as "/work"}
      className={`hsc-card hsc-card--${card.shape}`}
      aria-label={`${card.title} — ${card.label}`}
    >
      <div className="hsc-media">
        {card.kind === "video" ? (
          <>
            <img
              src={card.poster || card.src}
              alt={card.alt}
              draggable={false}
              className={`hsc-poster ${videoReady ? "is-faded" : ""}`}
            />
            <video
              ref={videoRef}
              src={card.src}
              poster={card.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              onPlaying={() => setVideoReady(true)}
              onError={() => setVideoReady(false)}
              className="hsc-video"
            />
          </>
        ) : card.kind === "rotating-image" && card.rotatingImages?.length ? (
          card.rotatingImages.map((img, i) => (
            <img
              key={img.src}
              src={img.src}
              alt={img.alt}
              draggable={false}
              className={`hsc-rot-img ${i === rotIdx ? "is-active" : ""}`}
            />
          ))
        ) : (
          <img src={card.src} alt={card.alt} draggable={false} className="hsc-img" />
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
  return (
    <div className="hsc-wrapper" aria-label="Curated showcase of videos and product visuals">
      {/* Group 1: 4 cards — 3 video + 1 image (3:1 video-to-image ratio) */}
      <div className="hsc-group hsc-group--one">
        {heroShowcaseGroups.group1.map((card) => (
          <HeroMediaTile key={card.id} card={card} />
        ))}
      </div>

      {/* Group 2: 3 cards — 2 video + 1 subtle rotating image sequence (2:1 video-to-image ratio) */}
      <div className="hsc-group hsc-group--two">
        {heroShowcaseGroups.group2.map((card) => (
          <HeroMediaTile key={card.id} card={card} />
        ))}
      </div>
    </div>
  );
}
