/**
 * Cloudinary Media Delivery & CDN Configuration
 * Cloud Name: pkzixzey
 */

const CLOUD_NAME = "pkzixzey";
const BASE_VIDEO = `https://res.cloudinary.com/${CLOUD_NAME}/video/upload`;
const BASE_IMAGE = `https://res.cloudinary.com/${CLOUD_NAME}/image/upload`;

export const cloudinaryMedia = {
  // Videos (Full Optimized Quality: q_auto, f_auto)
  videos: {
    video1: `${BASE_VIDEO}/q_auto,f_auto/v1795829512/ugc-portfolio/ringview/video-1.mp4`,
    video3: `${BASE_VIDEO}/q_auto,f_auto/v1795829561/ugc-portfolio/ringview/video-3.mp4`,
    video5: `${BASE_VIDEO}/q_auto,f_auto/v1795829563/ugc-portfolio/ringview/video-5.mp4`,
    video7: `${BASE_VIDEO}/q_auto,f_auto/v1795829564/ugc-portfolio/ringview/video-7.mp4`,
  },

  // 3-Second Hover Loops (Lightweight previews: so_0, du_3, q_auto, f_auto)
  previews3s: {
    video1: `${BASE_VIDEO}/so_0,du_3,q_auto,f_auto/v1795829512/ugc-portfolio/ringview/video-1.mp4`,
    video3: `${BASE_VIDEO}/so_0,du_3,q_auto,f_auto/v1795829561/ugc-portfolio/ringview/video-3.mp4`,
    video5: `${BASE_VIDEO}/so_0,du_3,q_auto,f_auto/v1795829563/ugc-portfolio/ringview/video-5.mp4`,
    video7: `${BASE_VIDEO}/so_0,du_3,q_auto,f_auto/v1795829564/ugc-portfolio/ringview/video-7.mp4`,
  },

  // Auto-generated Posters / Video Thumbnails
  posters: {
    poster1: `${BASE_IMAGE}/q_auto,f_auto/v1795829568/ugc-portfolio/ringview/poster-1.jpg`,
    poster3: `${BASE_IMAGE}/q_auto,f_auto/v1795829569/ugc-portfolio/ringview/poster-3.jpg`,
    poster5: `${BASE_IMAGE}/q_auto,f_auto/v1795829570/ugc-portfolio/ringview/poster-5.jpg`,
    poster7: `${BASE_IMAGE}/q_auto,f_auto/v1795829570/ugc-portfolio/ringview/poster-7.jpg`,
  },

  // Editorial Carousel Photography
  photos: {
    photo0: `${BASE_IMAGE}/q_auto,f_auto/v1795829566/ugc-portfolio/ringview/photo-0.jpg`,
    photo2: `${BASE_IMAGE}/q_auto,f_auto/v1795829566/ugc-portfolio/ringview/photo-2.jpg`,
    photo4: `${BASE_IMAGE}/q_auto,f_auto/v1795829567/ugc-portfolio/ringview/photo-4.jpg`,
    photo6: `${BASE_IMAGE}/q_auto,f_auto/v1795829568/ugc-portfolio/ringview/photo-6.jpg`,
  },
};

/**
 * Utility to generate custom duration previews (e.g. 3s, 5s)
 */
export function getCloudinaryPreviewUrl(
  fullVideoUrl: string,
  durationSeconds: number = 3,
  startOffsetSeconds: number = 0
): string {
  if (!fullVideoUrl.includes("/video/upload/")) return fullVideoUrl;
  return fullVideoUrl.replace(
    "/video/upload/",
    `/video/upload/so_${startOffsetSeconds},du_${durationSeconds},q_auto,f_auto/`
  );
}

/**
 * Utility to generate instant poster frame from video URL
 */
export function getCloudinaryPosterUrl(
  fullVideoUrl: string,
  offsetSeconds: number = 0
): string {
  if (!fullVideoUrl.includes("/video/upload/")) return fullVideoUrl;
  return fullVideoUrl
    .replace("/video/upload/", `/video/upload/so_${offsetSeconds},q_auto,f_auto/`)
    .replace(/\.[^.]+$/, ".jpg");
}
