import React, { useState, useMemo } from 'react';
import { MessageSquare, ArrowLeft, Pencil, Quote } from 'lucide-react';
import reviewsSpeechesData from '../data/reviewsSpeeches.json';
import featuredItems from '../data/featuredItems.json';
import { ReviewItem } from '../types';
import { ReviewModal } from './ReviewModal';
import { ReviewCard } from './ReviewCard';

interface SpeechesHomeProps {
  onNavigate: (tabId: string) => void;
}

export const SpeechesHome: React.FC<SpeechesHomeProps> = ({ onNavigate }) => {
  const reviews: ReviewItem[] = reviewsSpeechesData;
  const [selectedReview, setSelectedReview] = useState<ReviewItem | null>(null);

  // Load reviews according to featuredItems.speechesReviews in order: [right, center, left]
  const previewReviews = useMemo(() => {
    const { right, center, left } = featuredItems.speechesReviews || {};
    const requestedIds = [right, center, left].filter(Boolean);
    const map = new Map(reviews.map((r) => [r.id, r]));
    const list: ReviewItem[] = [];

    requestedIds.forEach((id) => {
      const item = map.get(id);
      if (item && !list.some((existing) => existing.id === item.id)) {
        list.push(item);
      }
    });

    if (list.length < 3) {
      for (const r of reviews) {
        if (!list.some((existing) => existing.id === r.id)) {
          list.push(r);
          if (list.length === 3) break;
        }
      }
    }

    return list;
  }, [reviews]);

  return (
    <div className="bg-[#f5f8fc] space-y-16 pb-20">
      
      {/* 1. Hero Section for Speeches & Writing */}
      <section className="relative overflow-hidden pt-10 pb-16 md:pt-14 md:pb-20 border-b border-[#ea0011]/15 bg-gradient-to-b from-[#fff5f5] via-[#fdf8f8] to-[#f5f8fc]">
        <div className="diagonal-stripe-red opacity-20" />
        <div className="diagonal-stripe-navy opacity-10" />

        <div className="max-w-[1280px] mx-auto px-4 md:px-8 relative z-10">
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

              <p className="text-base sm:text-lg text-[#2d4869] leading-relaxed max-w-2xl">
                רוצים לברך בחופה, לשאת דרשת בר מצווה מעצימה, להודות לתורמים בערב גאלה או להיפרד מאדם יקר? משה שטרן מקשיב לסיפור שלכם והופך אותו לנאום מבריק, אותנטי ומותאם אישית לקול הייחודי שלכם.
              </p>

              {/* Navigation Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  onClick={() => onNavigate('speeches-reviews')}
                  className="bg-[#ea0011] hover:bg-[#c9000e] text-white px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base shadow-md hover:shadow-xl transition-all duration-200 flex items-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-5 h-5 text-white" />
                  <span>המלצות על תוכן ונאומים</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Left: Featured Showcase Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-[#ea0011]/20 bg-white p-6 sm:p-8 space-y-4 text-right">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <span className="text-xs font-bold px-3 py-1 rounded bg-[#ea0011]/10 text-[#ea0011]">
                    מלאכת הכתיבה
                  </span>
                  <Quote className="w-7 h-7 text-[#ea0011]/25" />
                </div>

                <h3 className="text-lg font-bold text-[#112b4e]">
                  ״הנאום הטוב ביותר הוא זה שנשמע בדיוק כמוכם – רק הגרסה המנוסחת והמרגשת ביותר שלכם״
                </h3>

                <p className="text-xs sm:text-sm text-[#425d7e] leading-relaxed">
                  הכתיבה נעשית מתוך שותפות מלאה, בקצב הדיבור הנוח לכם, תוך הדרכה מעשית על אינטונציה, נשימות ועמידה מול קהל.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 4. Taste of Speeches Reviews */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-8 space-y-8 text-right">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ea0011]/10 text-[#ea0011] text-xs font-bold">
              <MessageSquare className="w-3.5 h-3.5 text-[#ea0011]" />
              <span>המלצות לקוחות</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#112b4e]">
              מה מספרים מי שנעזרו בשירותי הכתיבה של משה?
            </h2>
          </div>

          <button
            onClick={() => onNavigate('speeches-reviews')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#ea0011] hover:text-[#c9000e] transition-colors cursor-pointer bg-white px-4 py-2 rounded-xl border border-[#ea0011]/25 shadow-xs self-start sm:self-auto"
          >
            <span>לכל ההמלצות</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {previewReviews.map((rev) => (
            <ReviewCard
              key={rev.id}
              review={rev}
              onClick={() => setSelectedReview(rev)}
              variant="speeches"
              cardStyle="speeches"
              className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] max-w-[400px]"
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
              צרו קשר עם משה שטרן כדי להפוך את הרעיון למילים.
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
