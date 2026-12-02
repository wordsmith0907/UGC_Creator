import type { ImgHTMLAttributes } from "react";
import { MEDIA_MANIFEST } from "../data/media-manifest";

export interface OptimizedImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
}

const DEFAULT_SIZES = "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 520px";

/**
 * Renders responsive AVIF + WebP <picture> sources only for verified variants
 * in MEDIA_MANIFEST, preserving intrinsic dimensions to avoid layout shifts.
 */
export function OptimizedImage({
  src,
  alt,
  sizes = DEFAULT_SIZES,
  priority = false,
  loading,
  decoding,
  fetchPriority,
  width,
  height,
  draggable = false,
  ...rest
}: OptimizedImageProps) {
  const meta = MEDIA_MANIFEST[src];
  const base = src.endsWith(".webp") ? src.slice(0, -5) : null;

  const hasResponsiveWebp = Boolean(meta?.w480 && base);
  const hasAvif = Boolean((meta?.avif || meta?.a480) && base);

  const avifSrcSet =
    hasAvif && base
      ? [
          meta?.a480 ? `${base}-480w.avif 480w` : null,
          meta?.avif ? `${base}.avif ${meta.w}w` : null,
        ]
          .filter(Boolean)
          .join(", ")
      : undefined;

  const webpSrcSet =
    hasResponsiveWebp && base && meta ? `${base}-480w.webp 480w, ${src} ${meta.w}w` : undefined;

  const resolvedLoading = priority ? "eager" : (loading ?? "lazy");
  const resolvedDecoding = priority ? "sync" : (decoding ?? "async");
  const resolvedPriority = priority ? "high" : fetchPriority;

  return (
    <picture style={{ display: "contents" }}>
      {avifSrcSet && <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />}
      {webpSrcSet && <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />}
      <img
        src={src}
        alt={alt}
        width={width ?? meta?.w}
        height={height ?? meta?.h}
        loading={resolvedLoading}
        decoding={resolvedDecoding}
        fetchPriority={resolvedPriority}
        draggable={draggable}
        {...rest}
      />
    </picture>
  );
}
