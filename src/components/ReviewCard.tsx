import React, { useMemo, useRef, useState, useLayoutEffect, useEffect } from 'react';
import { Star, Quote, FileText, Image as ImageIcon } from 'lucide-react';
import { ReviewItem } from '../types';

interface WordPart {
  text: string;
  bold: boolean;
}

type WordUnit = WordPart[];

function parseToWordUnits(text: string): WordUnit[] {
  if (!text) return [];
  const parts = text.split(/(\*\*[\s\S]*?\*\*|<b>[\s\S]*?<\/b>|<strong>[\s\S]*?<\/strong>)/g);
  const units: WordUnit[] = [];
  let pendingSpace = true;

  for (const part of parts) {
    if (!part) continue;

    let content = part;
    let bold = false;

    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      content = part.slice(2, -2);
      bold = true;
    } else if (
      (part.startsWith('<b>') && part.endsWith('</b>')) ||
      (part.startsWith('<strong>') && part.endsWith('</strong>'))
    ) {
      content = part.replace(/^<(b|strong)>/, '').replace(/<\/(b|strong)>$/, '');
      bold = true;
    }

    const normalized = content.replace(/\s+/g, ' ');
    const pieces = normalized.split(' ');

    pieces.forEach((piece, idx) => {
      if (idx > 0) {
        pendingSpace = true;
      }
      if (!piece) return;

      if (!pendingSpace && units.length > 0) {
        units[units.length - 1].push({ text: piece, bold });
      } else {
        units.push([{ text: piece, bold }]);
      }
      pendingSpace = false;
    });
  }

  return units;
}

function getUnitPlainText(unit: WordUnit | undefined): string {
  if (!unit) return '';
  return unit.map((p) => p.text).join('');
}

function getTruncationSuffix(lastPlain: string, count: number): string {
  if (count <= 0) return '...';
  if (lastPlain.endsWith('...') || lastPlain.endsWith('…')) return '';
  const endsWithPunctuation = /[^\p{L}\p{N}\p{M}]$/u.test(lastPlain);
  return endsWithPunctuation ? ' ...' : '...';
}

function populateMeasureElement(
  el: HTMLElement,
  units: WordUnit[],
  count: number,
  isTruncated: boolean
) {
  el.textContent = '';
  el.appendChild(document.createTextNode('״'));

  for (let i = 0; i < count; i++) {
    if (i > 0) {
      el.appendChild(document.createTextNode(' '));
    }
    const unit = units[i];
    for (const part of unit) {
      if (part.bold) {
        const strong = document.createElement('strong');
        strong.className = 'font-bold text-[#112b4e]';
        strong.textContent = part.text;
        el.appendChild(strong);
      } else {
        el.appendChild(document.createTextNode(part.text));
      }
    }
  }

  if (isTruncated) {
    const lastPlain = count > 0 ? getUnitPlainText(units[count - 1]) : '';
    const suffix = getTruncationSuffix(lastPlain, count);
    if (suffix) {
      el.appendChild(document.createTextNode(suffix));
    }
  } else {
    el.appendChild(document.createTextNode('״'));
  }
}

interface TruncatedReviewTextProps {
  text: string;
  maxLines?: number;
}

const TruncatedReviewText: React.FC<TruncatedReviewTextProps> = ({ text, maxLines = 3 }) => {
  const units = useMemo(() => parseToWordUnits(text), [text]);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<HTMLParagraphElement | null>(null);
  const [truncState, setTruncState] = useState<{ count: number; isTruncated: boolean }>({
    count: units.length,
    isTruncated: false,
  });

  const measureRefFn = useRef<() => void>(() => {});

  measureRefFn.current = () => {
    const measureEl = measureRef.current;
    if (!measureEl) return;

    if (units.length === 0) {
      setTruncState((prev) =>
        prev.count === 0 && !prev.isTruncated ? prev : { count: 0, isTruncated: false }
      );
      return;
    }

    const style = window.getComputedStyle(measureEl);
    let lineHeight = parseFloat(style.lineHeight);
    if (!Number.isFinite(lineHeight) || lineHeight <= 0) {
      const fontSize = parseFloat(style.fontSize) || 16;
      lineHeight = fontSize * 1.625;
    }
    // Small buffer avoids false overflows from subpixel rounding while staying well below line 4
    const maxHeight = lineHeight * maxLines + lineHeight * 0.2;

    populateMeasureElement(measureEl, units, units.length, false);
    if (measureEl.scrollHeight <= maxHeight) {
      setTruncState((prev) =>
        prev.count === units.length && !prev.isTruncated
          ? prev
          : { count: units.length, isTruncated: false }
      );
      return;
    }

    let lo = 0;
    let hi = units.length - 1;
    let best = 0;

    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      populateMeasureElement(measureEl, units, mid, true);
      if (measureEl.scrollHeight <= maxHeight) {
        best = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }

    setTruncState((prev) =>
      prev.count === best && prev.isTruncated ? prev : { count: best, isTruncated: true }
    );
  };

  useLayoutEffect(() => {
    measureRefFn.current();
  }, [units, maxLines]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let rafId: number | null = null;
    const scheduleMeasure = () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        measureRefFn.current();
      });
    };

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleMeasure) : null;
    observer?.observe(container);

    let cancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measureRefFn.current();
      });
    }

    return () => {
      cancelled = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, []);

  const visibleCount = Math.min(truncState.count, units.length);
  const lastPlain = visibleCount > 0 ? getUnitPlainText(units[visibleCount - 1]) : '';
  const truncationSuffix = truncState.isTruncated ? getTruncationSuffix(lastPlain, visibleCount) : '״';

  return (
    <div ref={containerRef} className="relative">
      <p className="text-sm sm:text-base text-[#112b4e] leading-relaxed font-serif">
        ״
        {units.slice(0, visibleCount).map((unit, uIdx) => (
          <React.Fragment key={uIdx}>
            {uIdx > 0 && ' '}
            {unit.map((part, pIdx) =>
              part.bold ? (
                <strong key={pIdx} className="font-bold text-[#112b4e]">
                  {part.text}
                </strong>
              ) : (
                <React.Fragment key={pIdx}>{part.text}</React.Fragment>
              )
            )}
          </React.Fragment>
        ))}
        {truncationSuffix}
      </p>

      {/* Hidden mirror used for exact DOM RTL word-boundary measurement */}
      <p
        ref={measureRef}
        aria-hidden="true"
        className="text-sm sm:text-base text-[#112b4e] leading-relaxed font-serif absolute inset-x-0 top-0 invisible pointer-events-none select-none"
      />
    </div>
  );
};

interface ReviewCardProps {
  review: ReviewItem;
  onClick: () => void;
  variant?: 'hosting' | 'speeches' | 'all' | 'prayers';
  cardStyle?: 'hosting' | 'speeches' | 'reviews' | 'prayers';
  className?: string;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({
  review,
  onClick,
  variant = 'hosting',
  cardStyle = 'reviews',
  className = '',
}) => {
  const hasRating = typeof review.rating === 'number' && review.rating > 0;
  const hasSubject = Boolean(review.subject && review.subject.trim() !== '');
  const hasDate = Boolean(review.date && review.date.trim() !== '');

  let attachmentUrl = '';
  let isPdf = false;
  if (typeof review.attachment === 'string' && review.attachment.trim() !== '') {
    attachmentUrl = review.attachment.trim();
    isPdf = attachmentUrl.toLowerCase().endsWith('.pdf');
  } else if (typeof review.attachment === 'object' && review.attachment && review.attachment.url) {
    attachmentUrl = review.attachment.url;
    isPdf = review.attachment.type === 'pdf' || attachmentUrl.toLowerCase().endsWith('.pdf');
  }
  const hasAttachment = Boolean(attachmentUrl);
  const isImg = hasAttachment && !isPdf;

  const isSpeechesAccent = cardStyle === 'speeches';
  const isSpeechesBadge = variant === 'speeches' || cardStyle === 'speeches';
  const isPrayers = variant === 'prayers' || cardStyle === 'prayers';

  const cardBorderClass = isSpeechesAccent
    ? 'border-[#ea0011]/15 hover:border-[#ea0011]/40'
    : isPrayers
    ? 'border-[#0ea5e9]/25 hover:border-[#0284c7]/50'
    : 'border-[#18457c]/15 hover:border-[#18457c]/40';

  const subjectBadgeClass = isSpeechesBadge
    ? 'bg-[#fff5f5] text-[#ea0011] border-[#ea0011]/20'
    : isPrayers
    ? 'bg-[#e0f2fe] text-[#18457c] border-[#0ea5e9]/25'
    : 'bg-[#eef3f8] text-[#18457c] border-[#18457c]/10';

  const quoteColorClass = isSpeechesAccent
    ? 'text-[#ea0011]/20'
    : isPrayers
    ? 'text-[#0ea5e9]/30'
    : 'text-[#18457c]/20';
  const footerBorderClass = isSpeechesAccent
    ? 'border-gray-100'
    : isPrayers
    ? 'border-[#0ea5e9]/15'
    : 'border-[#18457c]/10';
  const avatarBorderClass = isSpeechesAccent
    ? 'border-[#ea0011]/20'
    : isPrayers
    ? 'border-[#0ea5e9]/35'
    : 'border-[#18457c]/20';
  const avatarFallbackClass = isSpeechesAccent
    ? 'bg-[#ea0011]/10 text-[#ea0011]'
    : isPrayers
    ? 'bg-[#e0f2fe] text-[#18457c]'
    : 'bg-[#18457c]/10 text-[#18457c]';
  const readMoreColorClass = isPrayers ? 'text-[#0284c7]' : 'text-[#ea0011]';
  const starColorClass = isPrayers ? 'text-[#0284c7]' : 'text-[#ea0011]';
  const starFillClass = isPrayers ? 'fill-[#0284c7] text-[#0284c7]' : 'fill-[#ea0011] text-[#ea0011]';

  const hasAuthorInfo = Boolean(
    review.name?.trim() || review.role?.trim() || review.date?.trim() || review.avatarUrl
  );

  return (
    <div
      onClick={onClick}
      className={`group bg-white rounded-2xl p-6 sm:p-7 border ${cardBorderClass} shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col justify-between text-right relative overflow-hidden ${className}`}
    >
      {/* Top bar: Stars & Subject */}
      <div className="flex items-center justify-between gap-2 mb-4">
        {hasRating ? (
          <div className={`flex items-center ${starColorClass}`}>
            {Array.from({ length: review.rating! }).map((_, i) => (
              <Star key={i} className={`w-4 h-4 ${starFillClass}`} />
            ))}
          </div>
        ) : (
          <div />
        )}

        {hasSubject && (
          <span className={`text-[11px] font-bold px-2.5 py-1 rounded-md border ${subjectBadgeClass}`}>
            {review.subject}
          </span>
        )}
      </div>

      {/* Content: Word-boundary 3-line truncation with Quote icon */}
      <div className="space-y-2 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <Quote className={`w-6 h-6 ${quoteColorClass} -mb-1`} />
          <TruncatedReviewText text={review.content} maxLines={3} />
        </div>

        {/* Read more & Attachment Badge Row */}
        <div className="flex items-center justify-between gap-2 pt-2">
          <span className={`text-xs font-bold ${readMoreColorClass} group-hover:underline`}>
            קראו עוד...
          </span>

          {isPdf && (
            <div
              className={`flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg border shrink-0 ${
                isPrayers
                  ? 'text-[#0284c7] bg-[#e0f2fe] border-[#0ea5e9]/30'
                  : 'text-[#ea0011] bg-[#ea0011]/10 border-[#ea0011]/20'
              }`}
              title="מצורף קובץ PDF מלא"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>PDF</span>
            </div>
          )}
          {isImg && (
            <div
              className="flex items-center gap-1 text-[11px] font-bold text-[#18457c] bg-[#18457c]/10 px-2.5 py-1 rounded-lg border border-[#18457c]/20 shrink-0"
              title="מצורפת תמונת המלצה"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>תמונה</span>
            </div>
          )}
        </div>
      </div>

      {/* Author Info Footer (full width for name and role/title) */}
      {hasAuthorInfo && (
        <div className={`flex items-center gap-3.5 pt-4 mt-4 border-t ${footerBorderClass}`}>
          {review.avatarUrl ? (
            <img
              src={review.avatarUrl}
              alt={review.name || 'ממליץ'}
              className={`w-11 h-11 rounded-full object-cover border ${avatarBorderClass} shadow-xs shrink-0`}
            />
          ) : review.name && review.name.trim() !== '' ? (
            <div
              className={`w-11 h-11 rounded-full ${avatarFallbackClass} font-bold flex items-center justify-center text-sm shrink-0`}
            >
              {review.name.slice(0, 1)}
            </div>
          ) : null}

          <div className="flex-1 min-w-0">
            {review.name && review.name.trim() !== '' && (
              <div className="text-sm font-bold text-[#112b4e] leading-snug">
                {review.name}
              </div>
            )}
            {(review.role?.trim() || review.date?.trim()) && (
              <div
                className={`text-xs text-[#577291] leading-snug mt-0.5 ${
                  !review.name?.trim() ? 'font-bold text-[#112b4e]' : ''
                }`}
              >
                {review.role && review.role.trim() !== '' && hasDate
                  ? `${review.role} • ${review.date}`
                  : review.role || review.date}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
