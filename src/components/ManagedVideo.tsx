import { useEffect, useId, useRef, type Ref, type VideoHTMLAttributes } from "react";
import { videoPlaybackController } from "../lib/video-playback-controller";

export interface ManagedVideoProps extends Omit<
  VideoHTMLAttributes<HTMLVideoElement>,
  "src" | "autoPlay"
> {
  src: string;
  webmSrc?: string | undefined;
  poster?: string | undefined;
  /** Unique controller identifier override; defaults to React useId() */
  videoId?: string | undefined;
  /** Enable muted visibility-gated autoplay (>= 60% in view, pauses < 30%) */
  autoPlayWhenVisible?: boolean | undefined;
  /** Play once immediately when mounted inside an active lightbox/modal */
  autoPlayOnMount?: boolean | undefined;
  /** Explicitly identify as a modal/lightbox foreground video */
  isModalMedia?: boolean | undefined;
  ref?: Ref<HTMLVideoElement> | undefined;
}

export function ManagedVideo({
  src,
  webmSrc,
  poster,
  videoId,
  autoPlayWhenVisible = false,
  autoPlayOnMount = false,
  isModalMedia = false,
  muted = true,
  loop = false,
  controls = false,
  playsInline = true,
  preload = "metadata",
  onPlay,
  onPause,
  onEnded,
  onPlaying,
  onError,
  className,
  ref,
  ...rest
}: ManagedVideoProps) {
  const reactId = useId();
  const id = videoId ?? `managed-video-${reactId}`;
  const internalRef = useRef<HTMLVideoElement | null>(null);

  const assignRef = (node: HTMLVideoElement | null) => {
    internalRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && typeof ref === "object") {
      (ref as { current: HTMLVideoElement | null }).current = node;
    }
  };

  useEffect(() => {
    const el = internalRef.current;
    if (!el) return;

    if (!isModalMedia && muted) {
      el.muted = true;
    }

    videoPlaybackController.register(id, el, autoPlayWhenVisible);

    if (autoPlayOnMount) {
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduced) {
        if (isModalMedia) {
          videoPlaybackController.pauseAll(id);
        } else {
          videoPlaybackController.notifyManualPlay(id);
        }
        const p = el.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {});
        }
      }
    }

    let observer: IntersectionObserver | null = null;
    if (autoPlayWhenVisible && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.target === el) {
              videoPlaybackController.reportVisibility(id, entry.intersectionRatio);
            }
          }
        },
        { threshold: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1] },
      );
      observer.observe(el);
    }

    return () => {
      observer?.disconnect();
      videoPlaybackController.unregister(id);
    };
  }, [id, autoPlayWhenVisible, autoPlayOnMount, isModalMedia, muted, src]);

  return (
    <video
      ref={assignRef}
      poster={poster}
      muted={muted}
      loop={loop}
      controls={controls}
      playsInline={playsInline}
      preload={preload}
      className={className}
      onPlay={(e) => {
        if (isModalMedia) {
          videoPlaybackController.pauseAll(id);
        } else if (!autoPlayWhenVisible) {
          videoPlaybackController.notifyManualPlay(id);
        }
        onPlay?.(e);
      }}
      onPause={(e) => {
        videoPlaybackController.notifyPaused(id);
        onPause?.(e);
      }}
      onEnded={(e) => {
        videoPlaybackController.notifyPaused(id);
        onEnded?.(e);
      }}
      onPlaying={onPlaying}
      onError={onError}
      {...rest}
    >
      {webmSrc && <source src={webmSrc} type="video/webm" />}
      <source src={src} type="video/mp4" />
    </video>
  );
}
