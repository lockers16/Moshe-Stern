import { GalleryEventItem } from '../types';

export type MediaKind = 'image' | 'video' | 'youtube' | 'vimeo';

export interface GalleryMediaItem {
  url: string;
  embedUrl?: string;
  thumbnailUrl?: string;
  kind: MediaKind;
  isVideo: boolean;
}

const VIDEO_EXT_REGEX = /\.(mp4|webm|mov|m4v|ogv|ogg)(\?|#|$)/i;

export function normalizeMediaUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:')
  ) {
    return trimmed;
  }
  return `/${trimmed}`;
}

export function extractYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      const id = parsed.pathname.slice(1).split('/')[0];
      return id || null;
    }
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const v = parsed.searchParams.get('v');
      if (v) return v;
      const parts = parsed.pathname.split('/').filter(Boolean);
      if (parts[0] === 'embed' || parts[0] === 'shorts' || parts[0] === 'live') {
        return parts[1] || null;
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function extractVimeoId(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '');
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const parts = parsed.pathname.split('/').filter(Boolean);
      const id = [...parts].reverse().find((p) => /^\d+$/.test(p));
      return id || null;
    }
  } catch {
    return null;
  }
  return null;
}

export function toMediaItem(rawUrl: string): GalleryMediaItem {
  const url = normalizeMediaUrl(rawUrl);

  const ytId = extractYouTubeId(url);
  if (ytId) {
    return {
      url,
      embedUrl: `https://www.youtube.com/embed/${ytId}?rel=0`,
      thumbnailUrl: `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`,
      kind: 'youtube',
      isVideo: true,
    };
  }

  const vimeoId = extractVimeoId(url);
  if (vimeoId) {
    return {
      url,
      embedUrl: `https://player.vimeo.com/video/${vimeoId}`,
      kind: 'vimeo',
      isVideo: true,
    };
  }

  if (VIDEO_EXT_REGEX.test(url)) {
    return {
      url,
      kind: 'video',
      isVideo: true,
    };
  }

  return {
    url,
    thumbnailUrl: url,
    kind: 'image',
    isVideo: false,
  };
}

/**
 * Returns all images and videos of an event in order.
 * Supports placing videos directly inside `images` (e.g. .mp4 / YouTube / Vimeo URLs)
 * and/or inside a separate optional `videos` array.
 */
export function getEventMedia(event: GalleryEventItem): GalleryMediaItem[] {
  const rawList = [
    ...(Array.isArray(event.images) ? event.images : []),
    ...(Array.isArray(event.videos) ? event.videos : []),
  ];
  return rawList
    .filter((entry) => typeof entry === 'string' && entry.trim() !== '')
    .map(toMediaItem);
}

export function getMediaCounts(media: GalleryMediaItem[]): {
  photoCount: number;
  videoCount: number;
} {
  let photoCount = 0;
  let videoCount = 0;
  for (const item of media) {
    if (item.isVideo) {
      videoCount += 1;
    } else {
      photoCount += 1;
    }
  }
  return { photoCount, videoCount };
}

/**
 * Formats the Hebrew album media count label:
 * - "תמונה אחת" / "5 תמונות"
 * - "סרטון אחד" / "2 סרטונים"
 * - "5 תמונות וסרטון אחד" / "5 תמונות ו-2 סרטונים"
 * - "תמונה אחת וסרטון אחד" / "תמונה אחת ו-2 סרטונים"
 */
export function formatMediaCountLabel(photoCount: number, videoCount: number): string {
  const photoPart =
    photoCount === 1 ? 'תמונה אחת' : photoCount > 1 ? `${photoCount} תמונות` : '';
  const videoPart =
    videoCount === 1 ? 'סרטון אחד' : videoCount > 1 ? `${videoCount} סרטונים` : '';

  if (photoPart && videoPart) {
    const connector = videoCount === 1 ? 'ו' : 'ו-';
    return `${photoPart} ${connector}${videoPart}`;
  }
  if (photoPart) return photoPart;
  if (videoPart) return videoPart;
  return '';
}

/**
 * Picks the best cover media for a gallery card:
 * prefers the first image if available, otherwise uses the first video.
 */
export function getCoverMedia(media: GalleryMediaItem[]): GalleryMediaItem | null {
  if (media.length === 0) return null;
  return media.find((m) => !m.isVideo) || media[0];
}
