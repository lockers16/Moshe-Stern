import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  BookOpen,
  Images,
  MessageSquare,
  ArrowDown,
  Calendar,
  MapPin,
  X,
  ChevronRight,
  ChevronLeft,
  Layers,
  ZoomIn,
} from 'lucide-react';
import prayersGalleryData from '../data/prayersGallery.json';
import reviewsPrayersData from '../data/reviewsPrayers.json';
import { GalleryEventItem, ReviewItem } from '../types';
import { ReviewModal } from './ReviewModal';
import { ReviewCard } from './ReviewCard';
import FormattedText from './FormattedText';
import { getEventMedia, getMediaCounts, getCoverMedia } from '../utils/galleryMedia';
import {
  MediaCountBadge,
  GalleryCardCover,
  GalleryStageItem,
  GalleryThumbnailContent,
} from './GalleryLightboxMedia';

interface PrayersHomeProps {
  onNavigate: (tabId: string) => void;
}

export const PrayersHome: React.FC<PrayersHomeProps> = ({ onNavigate }) => {
  const events: GalleryEventItem[] = prayersGalleryData as GalleryEventItem[];
  const reviews: ReviewItem[] = reviewsPrayersData as ReviewItem[];

  const [selectedCategory, setSelectedCategory] = useState<string>('הכל');
  const [selectedReview, setSelectedReview] = useState<ReviewItem | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<GalleryEventItem | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  // Extract distinct categories dynamically from prayersGallery.json
  const categoriesList = useMemo(() => {
    const dynamicSet = new Set<string>();
    events.forEach((evt) => {
      if (evt.categories) {
        evt.categories.split(',').forEach((c) => {
          const trimmed = c.trim();
          if (trimmed) dynamicSet.add(trimmed);
        });
      }
    });
    if (dynamicSet.size === 0) return [];
    return ['הכל', ...Array.from(dynamicSet)];
  }, [events]);

  const filteredEvents = useMemo(() => {
    if (selectedCategory === 'הכל') return events;
    return events.filter((evt) => {
      if (!evt.categories) return false;
      const cats = evt.categories.split(',').map((c) => c.trim());
      return cats.includes(selectedCategory);
    });
  }, [events, selectedCategory]);

  const openEventModal = (item: GalleryEventItem) => {
    setSelectedEvent(item);
    setCurrentImageIndex(0);
  };

  const closeEventModal = () => {
    setSelectedEvent(null);
    setCurrentImageIndex(0);
  };

  const selectedMedia = useMemo(
    () => (selectedEvent ? getEventMedia(selectedEvent) : []),
    [selectedEvent]
  );

  const handleNextImage = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (selectedMedia.length <= 1) return;
      setCurrentImageIndex((prev) => (prev + 1) % selectedMedia.length);
    },
    [selectedMedia.length]
  );

  const handlePrevImage = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (selectedMedia.length <= 1) return;
      setCurrentImageIndex(
        (prev) => (prev - 1 + selectedMedia.length) % selectedMedia.length
      );
    },
    [selectedMedia.length]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedEvent) return;
      if (e.key === 'Escape') closeEventModal();
      if (e.key === 'ArrowLeft') handleNextImage();
      if (e.key === 'ArrowRight') handlePrevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedEvent, handleNextImage, handlePrevImage]);

  return (
    <div className="bg-white space-y-16 pb-20">
      {/* 1. Hero Section (White with Blue & Sky Blue accents) */}
      <section className="relative overflow-hidden pt-10 pb-16 md:pt-14 md:pb-20 border-b border-[#0ea5e9]/20 bg-gradient-to-b from-white via-[#f0f9ff]/60 to-white">
        {/* Minimal decorative diagonal lines on the left side only (away from text) */}
        <div
          className="hidden lg:block absolute top-[70px] left-0 w-[260px] h-[2px] bg-[#0ea5e9] origin-top-left -rotate-[25deg] opacity-25 pointer-events-none z-0"
          aria-hidden="true"
        />
        <div
          className="hidden lg:block absolute top-[130px] left-0 w-[300px] h-[1.5px] bg-[#38bdf8] origin-top-left -rotate-[25deg] opacity-20 pointer-events-none z-0"
          aria-hidden="true"
        />

        <div className="max-w-[1280px] mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Right: Text & Scroll Actions */}
            <div className="lg:col-span-7 space-y-6 text-right">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#e0f2fe] border border-[#0ea5e9]/30 text-[#18457c] text-xs md:text-sm font-bold shadow-xs">
                <BookOpen className="w-4 h-4 text-[#0284c7]" />
                <span>הובלת תפילות</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#112b4e] leading-[1.2] tracking-tight">
                הובלת תפילות מרגשת ומרוממת
                <br />
                <span className="text-[#0284c7]">בקול נעים, בדיוק ובכבוד</span>
              </h1>

              {/* Smooth scroll action buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  onClick={() => scrollToSection('prayers-gallery-section')}
                  className="bg-[#18457c] hover:bg-[#123662] text-white px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base shadow-md hover:shadow-xl transition-all duration-200 flex items-center gap-2 cursor-pointer"
                >
                  <Images className="w-5 h-5 text-[#7dd3fc]" />
                  <span>לגלריית התפילות</span>
                  <ArrowDown className="w-4 h-4" />
                </button>

                <button
                  onClick={() => scrollToSection('prayers-reviews-section')}
                  className="bg-white hover:bg-[#f0f9ff] text-[#0284c7] border-2 border-[#0ea5e9]/40 hover:border-[#0284c7] px-5 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-xs"
                >
                  <MessageSquare className="w-5 h-5 text-[#18457c]" />
                  <span>המלצות</span>
                </button>
              </div>
            </div>

            {/* Left: Featured Image (החליפו כאן את הנתיב לתמונת הובלת התפילות הרצויה) */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-[#0ea5e9]/25 bg-[#e0f2fe] aspect-[4/3] group">
                <img
                  src="/hosting-president-house.jpg"
                  alt="משה שטרן - הובלת תפילות"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Prayers Gallery Section */}
      <section
        id="prayers-gallery-section"
        className="max-w-[1280px] mx-auto px-4 md:px-8 space-y-8 text-right scroll-mt-24"
      >
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#112b4e]">
            גלריית תפילות ומעמדים
          </h2>
          {events.length > 0 && (
            <p className="text-sm sm:text-base text-[#425d7e]">
              לחצו על כל אירוע לפתיחת אלבום התמונות המלא.
            </p>
          )}
        </div>

        {/* Category Filters (only rendered when categories exist in JSON) */}
        {categoriesList.length > 1 && (
          <div className="flex items-center flex-wrap gap-2">
            <span className="text-xs font-bold text-[#577291] ml-2 flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-[#0284c7]" />
              סינון לפי קטגוריה:
            </span>
            {categoriesList.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer shadow-xs ${
                    isSelected
                      ? 'bg-[#18457c] text-white shadow-md shadow-[#18457c]/20'
                      : 'bg-[#f0f9ff] text-[#18457c] border border-[#0ea5e9]/25 hover:bg-[#e0f2fe] hover:border-[#0284c7]/40'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {events.length === 0 ? (
          <div className="p-10 sm:p-12 text-center bg-[#f0f9ff]/60 rounded-2xl border border-dashed border-[#0ea5e9]/40 text-[#425d7e] space-y-2">
            <Images className="w-8 h-8 text-[#0284c7] mx-auto opacity-80" />
            <p className="text-sm sm:text-base font-semibold text-[#18457c]">
              גלריית התפילות תתעדכן בקרוב
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredEvents.map((item) => {
                const mediaList = getEventMedia(item);
                const { photoCount, videoCount } = getMediaCounts(mediaList);
                const coverMedia = getCoverMedia(mediaList);

                return (
                  <div
                    key={item.id}
                    onClick={() => openEventModal(item)}
                    className="group relative rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-2xl transition-all duration-300 border border-[#0ea5e9]/25 hover:border-[#18457c]/40 cursor-pointer flex flex-col"
                  >
                    {/* Cover Image / Video Container */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#18457c]">
                      <GalleryCardCover
                        media={coverMedia}
                        alt={item.title}
                        imgClassName="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#112b4e]/85 via-[#112b4e]/20 to-transparent opacity-60 group-hover:opacity-85 transition-opacity pointer-events-none" />

                      {/* Media count indicator */}
                      <div className="absolute top-3.5 right-3.5 z-10">
                        <MediaCountBadge photoCount={photoCount} videoCount={videoCount} variant="prayers" />
                      </div>

                      {/* Hover action button */}
                      <div className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        <span className="px-4 py-2 rounded-xl bg-white/95 text-[#18457c] text-xs font-bold shadow-lg flex items-center gap-1.5 backdrop-blur-sm transform translate-y-2 group-hover:translate-y-0 transition-transform">
                          <ZoomIn className="w-4 h-4 text-[#0284c7]" />
                          <span>לפתיחת אלבום האירוע</span>
                        </span>
                      </div>
                    </div>

                    {/* Card Text Content */}
                    <div className="p-5 space-y-3 flex-1 flex flex-col justify-between text-right">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs text-[#577291] font-semibold flex-wrap">
                          {item.location && (
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-[#0284c7]" />
                              {item.location}
                            </span>
                          )}
                          {item.location && item.date && <span>•</span>}
                          {item.date && (
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-[#18457c]" />
                              {item.date}
                            </span>
                          )}
                        </div>

                        <h3 className="text-lg font-bold text-[#112b4e] leading-snug group-hover:text-[#0284c7] transition-colors">
                          {item.title}
                        </h3>

                        {item.description && item.description.trim() !== '' && (
                          <p className="text-xs text-[#425d7e] leading-relaxed line-clamp-2">
                            <FormattedText text={item.description} />
                          </p>
                        )}
                      </div>

                      {/* Categories badges */}
                      {item.categories && item.categories.trim() !== '' && (
                        <div className="pt-2 border-t border-[#0ea5e9]/15 flex flex-wrap gap-1.5">
                          {item.categories.split(',').map((cat, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-0.5 bg-[#e0f2fe] text-[#18457c] text-[11px] font-semibold rounded-md"
                            >
                              {cat.trim()}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredEvents.length === 0 && (
              <div className="p-12 text-center bg-[#f0f9ff]/50 rounded-2xl border border-[#0ea5e9]/20 text-[#577291]">
                לא נמצאו אירועים בקטגוריה זו.
              </div>
            )}
          </>
        )}
      </section>

      {/* 3. Prayers Reviews Section */}
      <section
        id="prayers-reviews-section"
        className="w-full py-14 bg-gradient-to-b from-[#f0f9ff]/70 via-[#e0f2fe]/35 to-white border-y border-[#0ea5e9]/20 scroll-mt-24"
      >
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 space-y-8 text-right">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#112b4e]">
              מה מספרים על הובלת התפילות?
            </h2>
            {reviews.length > 0 && (
              <p className="text-sm sm:text-base text-[#425d7e]">
                לחצו על כל המלצה לפתיחת התוכן המלא.
              </p>
            )}
          </div>

          {reviews.length === 0 ? (
            <div className="p-10 sm:p-12 text-center bg-white rounded-2xl border border-dashed border-[#0ea5e9]/40 text-[#425d7e] space-y-2">
              <MessageSquare className="w-8 h-8 text-[#0284c7] mx-auto opacity-80" />
              <p className="text-sm sm:text-base font-semibold text-[#18457c]">
                המלצות על הובלת התפילות יתווספו בקרוב
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {reviews.map((rev) => (
                <ReviewCard
                  key={rev.id}
                  review={rev}
                  onClick={() => setSelectedReview(rev)}
                  variant="prayers"
                  cardStyle="prayers"
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Bottom Call to Action */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="rounded-3xl bg-gradient-to-l from-[#18457c] via-[#155e9c] to-[#0284c7] text-white p-8 md:p-12 shadow-2xl relative overflow-hidden text-right flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl z-10">
            <h3 className="text-2xl sm:text-3xl font-extrabold">
              מחפשים שליח ציבור לתפילה מיוחדת?
            </h3>
            <p className="text-sm sm:text-base text-[#e0f2fe] leading-relaxed">
              צרו איתי קשר לבירור זמינות והתאמה לאופי הקהילה והתפילה.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 z-10">
            <button
              onClick={() => onNavigate('contact')}
              className="bg-white hover:bg-[#e0f2fe] text-[#18457c] px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base shadow-lg transition-all cursor-pointer"
            >
              פרטי קשר ושיחה מהירה
            </button>
          </div>
        </div>
      </section>

      {/* Review Modal */}
      <ReviewModal
        review={selectedReview}
        onClose={() => setSelectedReview(null)}
        type="prayers"
      />

      {/* Event Lightbox Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0c1f36]/90 backdrop-blur-md animate-in fade-in duration-200"
          onClick={closeEventModal}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl border border-[#7dd3fc]/40 max-h-[95vh] flex flex-col relative text-right"
            onClick={(e) => e.stopPropagation()}
            dir="rtl"
          >
            {/* Top Bar */}
            <div className="px-5 py-4 border-b border-[#0ea5e9]/20 bg-[#f0f9ff] flex items-center justify-between">
              <div className="text-right space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-[#112b4e]">
                  {selectedEvent.title}
                </h3>
                <div className="flex items-center gap-2 text-xs text-[#577291]">
                  {selectedEvent.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#0284c7]" />
                      {selectedEvent.location}
                    </span>
                  )}
                  {selectedEvent.location && selectedEvent.date && <span>•</span>}
                  {selectedEvent.date && <span>{selectedEvent.date}</span>}
                </div>
              </div>

              <button
                onClick={closeEventModal}
                className="p-2 rounded-full hover:bg-[#e0f2fe] text-[#112b4e] transition-colors cursor-pointer"
                aria-label="סגור גלריה"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Media Stage */}
            {(() => {
              const safeIndex = selectedMedia.length > 0 ? Math.min(currentImageIndex, selectedMedia.length - 1) : 0;
              const currentMedia = selectedMedia[safeIndex];
              if (!currentMedia) return null;

              return (
                <>
                  <div
                    className="relative bg-[#0d223c] flex items-center justify-center min-h-[320px] sm:min-h-[420px] max-h-[55vh] overflow-hidden protected-media"
                    onContextMenu={(e) => e.preventDefault()}
                  >
                    <GalleryStageItem media={currentMedia} title={selectedEvent.title} index={safeIndex} />

                    {selectedMedia.length > 1 && (
                      <>
                        <button
                          onClick={handlePrevImage}
                          aria-label="פריט קודם"
                          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-sm transition-transform hover:scale-110 cursor-pointer z-10"
                        >
                          <ChevronRight className="w-6 h-6" />
                        </button>
                        <button
                          onClick={handleNextImage}
                          aria-label="פריט הבא"
                          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-sm transition-transform hover:scale-110 cursor-pointer z-10"
                        >
                          <ChevronLeft className="w-6 h-6" />
                        </button>
                      </>
                    )}

                    {/* Counter Pill (overlay for images only so it never blocks video controls) */}
                    {!currentMedia.isVideo && (
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/60 text-white text-xs font-semibold backdrop-blur-sm z-10 pointer-events-none">
                        תמונה {safeIndex + 1} מתוך {selectedMedia.length}
                      </div>
                    )}
                  </div>

                  {currentMedia.isVideo && (
                    <div className="bg-[#0d223c] py-2 flex justify-center border-t border-white/10">
                      <span className="px-3 py-1 rounded-full bg-black/50 text-white text-xs font-semibold">
                        סרטון {safeIndex + 1} מתוך {selectedMedia.length}
                      </span>
                    </div>
                  )}

                  {/* Thumbnail Strip */}
                  {selectedMedia.length > 1 && (
                    <div className="px-4 py-3 bg-[#f0f9ff] border-t border-[#0ea5e9]/15 flex items-center justify-center gap-2 overflow-x-auto hide-scrollbar">
                      {selectedMedia.map((mediaItem, idx) => (
                        <button
                          key={`${mediaItem.url}-${idx}`}
                          onClick={() => setCurrentImageIndex(idx)}
                          onContextMenu={(e) => e.preventDefault()}
                          className={`w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer protected-media ${
                            safeIndex === idx
                              ? 'border-[#0284c7] scale-105 shadow-md ring-2 ring-[#7dd3fc]'
                              : 'border-transparent opacity-65 hover:opacity-100'
                          }`}
                        >
                          <GalleryThumbnailContent media={mediaItem} index={idx} />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              );
            })()}

            {/* Event Description */}
            {selectedEvent.description && selectedEvent.description.trim() !== '' && (
              <div className="p-5 sm:p-6 overflow-y-auto space-y-2 text-right">
                <h4 className="text-xs font-bold text-[#0284c7] uppercase tracking-wider">
                  על האירוע:
                </h4>
                <p className="text-sm sm:text-base text-[#2d4869] leading-relaxed whitespace-pre-line">
                  <FormattedText text={selectedEvent.description} />
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
