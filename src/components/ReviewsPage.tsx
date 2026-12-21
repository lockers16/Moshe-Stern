import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import reviewsHostingData from '../data/reviewsHosting.json';
import reviewsSpeechesData from '../data/reviewsSpeeches.json';
import { ReviewItem } from '../types';
import { ReviewModal } from './ReviewModal';
import { ReviewCard } from './ReviewCard';

interface ReviewsPageProps {
  type?: 'hosting' | 'speeches' | 'all';
}

export const ReviewsPage: React.FC<ReviewsPageProps> = ({ type = 'all' }) => {
  const reviews: ReviewItem[] =
    type === 'hosting'
      ? reviewsHostingData
      : type === 'speeches'
      ? reviewsSpeechesData
      : [...reviewsHostingData, ...reviewsSpeechesData];

  const [selectedReview, setSelectedReview] = useState<ReviewItem | null>(null);

  const pageTitle =
    type === 'hosting'
      ? 'המלצות – הנחיית טקסים'
      : type === 'speeches'
      ? 'המלצות – כתיבת נאומים'
      : 'המלצות';

  const pageSubtitle =
    type === 'hosting'
      ? 'המלצות של לקוחות, עיריות ומארגני אירועים שהונחו על ידי משה שטרן'
      : type === 'speeches'
      ? 'המלצות של נואמים, בעלי שמחה וארגונים שנכתבו עבורם נאומים וטקסטים אישיים'
      : 'המלצות של לקוחות ושותפים שעבדו עם משה שטרן';

  return (
    <section className="py-12 md:py-16 bg-[#f5f8fc] relative overflow-hidden" id="reviews-page">
      {/* Decorative diagonal stripes */}
      <div className="diagonal-stripe-navy opacity-15" />
      <div className="diagonal-stripe-red opacity-20" />

      <div className="max-w-[1280px] mx-auto px-4 md:px-8 space-y-10 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18457c]/10 text-[#18457c] text-xs font-bold shadow-sm">
            <MessageSquare className="w-3.5 h-3.5 text-[#ea0011]" />
            <span>מילים מהלב של לקוחות ושותפים</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-[#112b4e] tracking-tight">
            {pageTitle}
          </h1>
          <p className="text-base md:text-lg text-[#2d4869] leading-relaxed">
            {pageSubtitle}. לחצו על כל המלצה לפתיחת התוכן המלא.
          </p>
        </div>

        {/* 3-Column Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              onClick={() => setSelectedReview(review)}
              variant={type}
              cardStyle="reviews"
            />
          ))}
        </div>

      </div>

      {/* Full Review Modal */}
      <ReviewModal
        review={selectedReview}
        onClose={() => setSelectedReview(null)}
        type={type}
      />
    </section>
  );
};
