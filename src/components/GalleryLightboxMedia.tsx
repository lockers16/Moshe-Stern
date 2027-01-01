import React from 'react';
import { Images, Video, Play } from 'lucide-react';
import { GalleryMediaItem, formatMediaCountLabel } from '../utils/galleryMedia';
import { GalleryCoverImage } from './GalleryCoverImage';

interface MediaCountBadgeProps {
  photoCount: number;
  videoCount: number;
  variant?: 'hosting' | 'prayers';
  compact?: boolean;
}

export const MediaCountBadge: React.FC<MediaCountBadgeProps> = ({
  photoCount,
  videoCount,
  variant = 'hosting',
  compact = false,
}) => {
  const label = formatMediaCountLabel(photoCount, videoCount);
  if (!label) return null;

  const iconColor = variant === 'prayers' ? 'text-[#7dd3fc]' : 'text-[#ffdad5]';
  const borderColor = variant === 'prayers' ? 'border-[#7dd3fc]/40' : 'border-white/20';
  const sizeClass = compact ? 'px-2.5 py-0.5 gap-1' : 'px-3 py-1 gap-1.5 shadow-sm';
  const iconSize = compact ? 'w-3 h-3' : 'w-3.5 h-3.5';

  return (
    <span
      className={`bg-[#18457c]/90 text-white backdrop-blur-md text-xs font-bold rounded-full border ${borderColor} flex items-center ${sizeClass}`}
    >
      {photoCount > 0 && <Images className={`${iconSize} ${iconColor}`} />}
      {videoCount > 0 && <Video className={`${iconSize} ${iconColor}`} />}
      <span>{label}</span>
    </span>
  );
};

interface GalleryCardCoverProps {
  media: GalleryMediaItem | null;
  alt: string;
  fallbackImage?: string;
  imgClassName: string;
  showPlayBadgeOnVideo?: boolean;
}

const preventMediaAction = (e: React.SyntheticEvent) => {
  e.preventDefault();
};

export const GalleryCardCover: React.FC<GalleryCardCoverProps> = ({
  media,
  alt,
  fallbackImage = 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&auto=format&fit=crop&q=80',
  imgClassName,
  showPlayBadgeOnVideo = true,
}) => {
  if (!media) {
    return (
      <>
        <GalleryCoverImage src={fallbackImage} alt={alt} className={imgClassName} />
        <div
          className="absolute inset-0 z-[1] protected-media"
          onContextMenu={preventMediaAction}
          onDragStart={preventMediaAction}
          aria-hidden="true"
        />
      </>
    );
  }

  if (!media.isVideo) {
    return (
      <>
        <GalleryCoverImage src={media.url} alt={alt} className={imgClassName} />
        <div
          className="absolute inset-0 z-[1] protected-media"
          onContextMenu={preventMediaAction}
          onDragStart={preventMediaAction}
          aria-hidden="true"
        />
      </>
    );
  }

  return (
    <>
      {media.thumbnailUrl ? (
        <GalleryCoverImage src={media.thumbnailUrl} alt={alt} className={imgClassName} />
      ) : media.kind === 'video' ? (
        <video
          src={`${media.url}#t=0.5`}
          muted
          playsInline
          preload="metadata"
          controlsList="nodownload"
          disablePictureInPicture
          draggable={false}
          onContextMenu={preventMediaAction}
          onDragStart={preventMediaAction}
          aria-label={alt}
          className={`${imgClassName} protected-media pointer-events-none`}
        />
      ) : (
        <div className="w-full h-full bg-[#112b4e] flex items-center justify-center">
          <Video className="w-12 h-12 text-white/60" />
        </div>
      )}

      <div
        className="absolute inset-0 z-[1] protected-media"
        onContextMenu={preventMediaAction}
        onDragStart={preventMediaAction}
        aria-hidden="true"
      />

      {showPlayBadgeOnVideo && (
        <div className="absolute inset-0 z-[2] flex items-center justify-center pointer-events-none">
          <span className="w-12 h-12 rounded-full bg-black/55 backdrop-blur-sm border border-white/40 text-white flex items-center justify-center shadow-lg">
            <Play className="w-5 h-5 fill-white mr-0.5" />
          </span>
        </div>
      )}
    </>
  );
};

interface GalleryStageItemProps {
  media: GalleryMediaItem;
  title: string;
  index: number;
}

export const GalleryStageItem: React.FC<GalleryStageItemProps> = ({
  media,
  title,
  index,
}) => {
  if (media.kind === 'youtube' || media.kind === 'vimeo') {
    return (
      <div
        className="w-full max-w-4xl aspect-video max-h-[55vh] bg-black flex items-center justify-center protected-media"
        onContextMenu={preventMediaAction}
      >
        <iframe
          key={media.embedUrl}
          src={media.embedUrl}
          title={`${title} - סרטון ${index + 1}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="w-full h-full border-0"
        />
      </div>
    );
  }

  if (media.kind === 'video') {
    return (
      <video
        key={media.url}
        src={media.url}
        controls
        controlsList="nodownload"
        disablePictureInPicture
        playsInline
        preload="metadata"
        draggable={false}
        onContextMenu={preventMediaAction}
        onDragStart={preventMediaAction}
        aria-label={`${title} - סרטון ${index + 1}`}
        className="max-h-[55vh] w-auto max-w-full bg-black outline-none protected-media"
      />
    );
  }

  return (
    <div
      className="relative flex items-center justify-center max-h-[55vh] max-w-full protected-media"
      onContextMenu={preventMediaAction}
      onDragStart={preventMediaAction}
    >
      <img
        src={media.url}
        alt={`${title} - תמונה ${index + 1}`}
        draggable={false}
        onContextMenu={preventMediaAction}
        onDragStart={preventMediaAction}
        className="max-h-[55vh] w-auto max-w-full object-contain transition-all duration-300 protected-media pointer-events-none"
      />
      <div
        className="absolute inset-0 z-[1] protected-media"
        onContextMenu={preventMediaAction}
        onDragStart={preventMediaAction}
        aria-hidden="true"
      />
    </div>
  );
};

interface GalleryThumbnailContentProps {
  media: GalleryMediaItem;
  index: number;
}

export const GalleryThumbnailContent: React.FC<GalleryThumbnailContentProps> = ({
  media,
  index,
}) => {
  if (!media.isVideo) {
    return (
      <img
        src={media.url}
        alt={`תמונה ממוזערת ${index + 1}`}
        draggable={false}
        onContextMenu={preventMediaAction}
        onDragStart={preventMediaAction}
        className="w-full h-full object-cover protected-media pointer-events-none"
      />
    );
  }

  return (
    <span
      className="relative block w-full h-full bg-[#112b4e] protected-media"
      onContextMenu={preventMediaAction}
      onDragStart={preventMediaAction}
    >
      {media.thumbnailUrl ? (
        <img
          src={media.thumbnailUrl}
          alt={`סרטון ממוזער ${index + 1}`}
          draggable={false}
          onContextMenu={preventMediaAction}
          onDragStart={preventMediaAction}
          className="w-full h-full object-cover protected-media pointer-events-none"
        />
      ) : media.kind === 'video' ? (
        <video
          src={`${media.url}#t=0.5`}
          muted
          playsInline
          preload="metadata"
          controlsList="nodownload"
          disablePictureInPicture
          draggable={false}
          onContextMenu={preventMediaAction}
          onDragStart={preventMediaAction}
          aria-label={`סרטון ממוזער ${index + 1}`}
          className="w-full h-full object-cover protected-media pointer-events-none"
        />
      ) : (
        <span className="w-full h-full flex items-center justify-center">
          <Video className="w-5 h-5 text-white/70" />
        </span>
      )}
      <span className="absolute inset-0 bg-black/35 flex items-center justify-center pointer-events-none">
        <span className="w-6 h-6 rounded-full bg-black/65 text-white flex items-center justify-center border border-white/60">
          <Play className="w-3 h-3 fill-white mr-0.5" />
        </span>
      </span>
    </span>
  );
};

