import React, { useState } from 'react';
import { MessageSquare, ArrowDown, Pencil } from 'lucide-react';
import reviewsSpeechesData from '../data/reviewsSpeeches.json';
import { ReviewItem } from '../types';
import { ReviewModal } from './ReviewModal';
import { ReviewCard } from './ReviewCard';

interface SpeechesHomeProps {
  onNavigate: (tabId: string) => void;
}

export const SpeechesHome: React.FC<SpeechesHomeProps> = ({ onNavigate }) => {
  const reviews: ReviewItem[] = reviewsSpeechesData;
  const [selectedReview, setSelectedReview] = useState<ReviewItem | null>(null);

  const scrollToReviews = () => {
    const el = document.getElementById('speeches-reviews-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#f5f8fc] space-y-16 pb-20">
      
      {/* 1. Hero Section for Speeches & Writing */}
      <section className="relative overflow-hidden py-12 md:py-16 min-h-[340px] md:min-h-[400px] flex items-center border-b border-[#ea0011]/15 bg-gradient-to-b from-[#fff5f5] via-[#fdf8f8] to-[#f5f8fc]">
        {/* Full-height uncropped podium image on the left, fading smoothly into the background toward the text */}
        <img
          src="/speeches-podium-hero.jpg"
          alt="פודיום ריק עם מיקרופונים על במה לקראת נאום"
          referrerPolicy="no-referrer"
          className="absolute inset-y-0 left-0 h-full w-auto max-w-none pointer-events-none z-0 opacity-25 md:opacity-55 lg:opacity-95 [mask-image:linear-gradient(to_right,black_0%,black_42%,transparent_94%)] [-webkit-mask-image:linear-gradient(to_right,black_0%,black_42%,transparent_94%)]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#fff5f5]/20 via-transparent to-[#f5f8fc]/30 pointer-events-none z-0"
          aria-hidden="true"
        />
        <div className="diagonal-stripe-red opacity-20" />
        <div className="diagonal-stripe-navy opacity-10" />

        <div className="max-w-[1280px] mx-auto px-4 md:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Right: Text & Action */}
            <div className="lg:col-span-7 space-y-6 text-right">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ea0011]/10 border border-[#ea0011]/20 text-[#ea0011] text-xs md:text-sm font-bold shadow-sm">
                <Pencil className="w-4 h-4 text-[#ea0011]" />
                <span>כתיבת תוכן ונאומים</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#112b4e] leading-[1.2] tracking-tight">
                מילים שמזקקות את הרגש.<br />
                <span className="text-[#ea0011]">נאומים שנכנסים ישר ללב.</span>
              </h1>

              {/* Navigation Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  onClick={scrollToReviews}
                  className="bg-[#ea0011] hover:bg-[#c9000e] text-white px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base shadow-md hover:shadow-xl transition-all duration-200 flex items-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-5 h-5 text-white" />
                  <span>המלצות על תוכן ונאומים</span>
                  <ArrowDown className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Left: Reserved empty space */}
            <div className="lg:col-span-5 relative" />

          </div>
        </div>
      </section>


      {/* All Speeches Reviews */}
      <section
        id="speeches-reviews-section"
        className="max-w-[1280px] mx-auto px-4 md:px-8 space-y-8 text-right scroll-mt-24"
      >
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#112b4e]">
            מה מספרים מי שנעזרו בשירותי הכתיבה של משה?
          </h2>
          <p className="text-sm sm:text-base text-[#425d7e]">
            לחצו על כל המלצה לפתיחת התוכן המלא.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((rev) => (
            <ReviewCard
              key={rev.id}
              review={rev}
              onClick={() => setSelectedReview(rev)}
              variant="speeches"
              cardStyle="speeches"
            />
          ))}
        </div>
      </section>


      {/* 5. Bottom Call to Action */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="rounded-3xl bg-[#ea0011] text-white p-8 md:p-12 shadow-2xl relative overflow-hidden text-right flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl z-10">
            <h3 className="text-2xl sm:text-3xl font-extrabold">יש לכם אירוע בפתח וצריכים נאום מרגש?</h3>
            <p className="text-sm sm:text-base text-[#ffdad5] leading-relaxed">
              צרו איתי קשר כדי להפוך את הרעיון למילים.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 z-10">
            <button
              onClick={() => onNavigate('contact')}
              className="bg-[#112b4e] hover:bg-[#0c1f36] text-white px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base shadow-lg transition-all cursor-pointer"
            >
              שיחת התייעצות ופרטי קשר
            </button>
          </div>
        </div>
      </section>

      {/* Review Modal */}
      <ReviewModal
        review={selectedReview}
        onClose={() => setSelectedReview(null)}
        type="speeches"
      />

    </div>
  );
};
