import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  creativeCapabilitiesConfig,
  productToVideoShowcaseData,
  type CreativeCapabilityItem,
} from "../data/studio-config";
import { OptimizedImage } from "./StudioMedia";
import { ManagedVideo } from "./ManagedVideo";

function CapabilityVideoPreview({ cap }: { cap: CreativeCapabilityItem }) {
  const [ready, setReady] = useState(false);

  return (
    <div className="cap-film-stage">
      <OptimizedImage
        src={cap.videoPoster || cap.primaryImage}
        alt={cap.primaryAlt}
        sizes="(max-width: 767px) 92vw, 320px"
        className={`cap-film-poster ${ready ? "is-hidden" : ""}`}
      />
      {cap.videoSrc && (
        <ManagedVideo
          videoId={`cap-${cap.id}`}
          src={cap.videoSrc}
          webmSrc={cap.videoWebm}
          poster={cap.videoPoster || cap.primaryImage}
          autoPlayWhenVisible
          muted
          loop
          playsInline
          preload="none"
          onPlaying={() => setReady(true)}
          onPause={() => setReady(false)}
          className="cap-film-video"
        />
      )}
      <span className="cap-media-chip">Motion · Sound Design</span>
    </div>
  );
}

function CapabilityCardVisual({ cap }: { cap: CreativeCapabilityItem }) {
  if (cap.mediaKind === "character-suite") {
    return (
      <div className="cap-visual cap-visual--character">
        <div className="cap-char-main">
          <OptimizedImage
            src={cap.primaryImage}
            alt={cap.primaryAlt}
            sizes="(max-width: 767px) 92vw, 680px"
          />
          <span className="cap-media-chip">Turnaround · Front / Profile / 3-4</span>
        </div>
        {cap.secondaryImages && (
          <div className="cap-char-strip">
            {cap.secondaryImages.map((img) => (
              <div key={img.src} className="cap-char-thumb">
                <OptimizedImage
                  src={img.src}
                  alt={img.alt}
                  sizes="(max-width: 767px) 30vw, 200px"
                />
                {img.label && <span className="cap-thumb-caption">{img.label}</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (cap.mediaKind === "concept-triptych") {
    const subs = cap.secondaryImages ?? [];
    return (
      <div className="cap-visual cap-visual--concepts">
        <div className="cap-concept-lead">
          <OptimizedImage
            src={cap.primaryImage}
            alt={cap.primaryAlt}
            sizes="(max-width: 767px) 62vw, 320px"
          />
        </div>
        <div className="cap-concept-stack">
          {subs.map((img) => (
            <div key={img.src} className="cap-concept-sub">
              <OptimizedImage src={img.src} alt={img.alt} sizes="(max-width: 767px) 34vw, 180px" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (cap.mediaKind === "opc-split") {
    const variants = cap.secondaryImages ?? [];
    return (
      <div className="cap-visual cap-visual--opc">
        <div className="cap-opc-source">
          <OptimizedImage
            src={cap.primaryImage}
            alt={cap.primaryAlt}
            sizes="(max-width: 767px) 44vw, 220px"
          />
          <span className="cap-thumb-caption">00 Source Lock</span>
        </div>
        <div className="cap-opc-variants">
          {variants.map((img) => (
            <div key={img.src} className="cap-opc-var">
              <OptimizedImage src={img.src} alt={img.alt} sizes="(max-width: 767px) 22vw, 130px" />
              {img.label && <span className="cap-thumb-caption">{img.label}</span>}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (cap.mediaKind === "carousel-spread") {
    const slides = cap.secondaryImages ?? [];
    return (
      <div className="cap-visual cap-visual--carousel">
        <div className="cap-carousel-cover">
          <OptimizedImage
            src={cap.primaryImage}
            alt={cap.primaryAlt}
            sizes="(max-width: 767px) 60vw, 280px"
          />
        </div>
        {slides[0] && (
          <div className="cap-carousel-peek">
            <OptimizedImage
              src={slides[0].src}
              alt={slides[0].alt}
              sizes="(max-width: 767px) 44vw, 190px"
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="cap-visual cap-visual--film">
      <CapabilityVideoPreview cap={cap} />
    </div>
  );
}

function CapabilityCardLink({
  cap,
  className,
}: {
  cap: CreativeCapabilityItem;
  className: string;
}) {
  const isWorkFiltered = cap.to.startsWith("/work?category=");
  const categoryQuery = isWorkFiltered
    ? decodeURIComponent(cap.to.replace("/work?category=", ""))
    : undefined;

  const content = (
    <>
      <CapabilityCardVisual cap={cap} />
      <div className="cap-card-body">
        <div className="cap-card-meta-row">
          <span className="cap-num-label">CAPABILITY {cap.number}</span>
          {cap.badge && <span className="cap-sig-badge">{cap.badge}</span>}
        </div>
        <h3 className="cap-card-title">{cap.title}</h3>
        <p className="cap-card-copy">{cap.supportingCopy}</p>
        <div className="cap-card-footer">
          <span className="cap-disclosure">{cap.disclosure}</span>
          <span className="cap-explore-cta">
            {cap.ctaLabel} <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>
    </>
  );

  if (categoryQuery) {
    return (
      <Link to="/work" search={{ category: categoryQuery }} className={`cap-card ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <Link to={cap.to as "/work"} className={`cap-card ${className}`}>
      {content}
    </Link>
  );
}

export function CreativeCapabilities({ showOverviewLink = true }: { showOverviewLink?: boolean }) {
  const [c1, c2, c3, c4, c5] = creativeCapabilitiesConfig;

  return (
    <section className="cap-section" aria-labelledby="cap-heading">
      <div className="studio-container">
        <div className="sc-header-row reveal-on-scroll">
          <div className="sc-header-copy">
            <p className="studio-eyebrow">
              <span className="studio-eyebrow-dot" aria-hidden="true" />
              CREATIVE CAPABILITIES
            </p>
            <h2 className="sc-heading" id="cap-heading">
              Five Signature Creative Possibilities
            </h2>
          </div>
          <div className="cap-header-aside">
            <p className="sc-description">
              Not another checklist of agency retainers—these five core capabilities demonstrate the
              visual worlds, characters, and story systems we architect.
            </p>
            {showOverviewLink && (
              <Link to="/creative-capabilities" className="sc-archive-link">
                Capabilities Index →
              </Link>
            )}
          </div>
        </div>

        <div className="cap-asymmetric-grid">
          {c1 && <CapabilityCardLink cap={c1} className="cap-card--hero" />}
          {c2 && <CapabilityCardLink cap={c2} className="cap-card--concepts" />}
          {c3 && <CapabilityCardLink cap={c3} className="cap-card--opc" />}
          {c4 && <CapabilityCardLink cap={c4} className="cap-card--carousel" />}
          {c5 && <CapabilityCardLink cap={c5} className="cap-card--film" />}
        </div>

        <Link to="/work/from-product-image-to-video" className="ptv-home-strip">
          <div className="ptv-home-strip-copy">
            <span className="cap-num-label">{productToVideoShowcaseData.previewStrip.eyebrow}</span>
            <p className="ptv-home-strip-title">
              {productToVideoShowcaseData.previewStrip.headline}
            </p>
          </div>
          <div className="ptv-home-strip-frames" aria-hidden="true">
            <div className="ptv-mini-step">
              <OptimizedImage
                src={productToVideoShowcaseData.previewStrip.sourceThumb}
                alt={productToVideoShowcaseData.previewStrip.sourceAlt}
                sizes="100px"
              />
              <span>01 Packshot</span>
            </div>
            <span className="ptv-mini-arrow">→</span>
            <div className="ptv-mini-step is-wide">
              <OptimizedImage
                src={productToVideoShowcaseData.previewStrip.storyboardThumb}
                alt={productToVideoShowcaseData.previewStrip.storyboardAlt}
                sizes="150px"
              />
              <span>02 Storyboard</span>
            </div>
            <span className="ptv-mini-arrow">→</span>
            <div className="ptv-mini-step">
              <OptimizedImage
                src={productToVideoShowcaseData.previewStrip.videoPosterThumb}
                alt={productToVideoShowcaseData.previewStrip.videoPosterAlt}
                sizes="100px"
              />
              <span>03 Film ▶</span>
            </div>
          </div>
          <span className="cap-explore-cta">Explore workflow →</span>
        </Link>
      </div>
    </section>
  );
}
