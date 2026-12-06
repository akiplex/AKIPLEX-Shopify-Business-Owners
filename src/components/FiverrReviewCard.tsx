import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';
import { Testimonial } from '../types';

interface FiverrReviewCardProps {
  review: Testimonial;
  className?: string;
}

export const FiverrReviewCard: React.FC<FiverrReviewCardProps> = ({
  review,
  className = '',
}) => {
  return (
    <article
      className={`rounded-2xl bg-[#121826] border border-white/[0.08] hover:border-[#A3E635]/40 p-6 flex flex-col justify-between space-y-5 transition-colors ${className}`}
    >
      <div className="space-y-4">
        {/* Top Row: 5 Gold Stars + Verified Label */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div
            className="flex items-center gap-1 text-amber-400"
            aria-label={`${review.rating} out of 5 stars`}
          >
            {[...Array(review.rating)].map((_, idx) => (
              <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" />
            ))}
          </div>

          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#34D399]">
            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            Verified Fiverr review
          </span>
        </div>

        {/* Exact Review Text */}
        <div className="space-y-2">
          <blockquote className="text-sm sm:text-[15px] text-[#F8FAFC] leading-relaxed">
            “{review.quote}”
          </blockquote>
          {review.translation && (
            <p className="text-xs text-[#94A3B8] italic leading-relaxed">
              {review.translation}
            </p>
          )}
        </div>
      </div>

      {/* Client Meta */}
      <div className="pt-4 border-t border-white/[0.08] space-y-1">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-sm font-semibold text-[#F8FAFC]">
            {review.username}
          </span>
          <span className="text-xs text-[#94A3B8] inline-flex items-center gap-1.5">
            <span aria-hidden="true">{review.countryFlag}</span>
            <span>{review.country}</span>
          </span>
        </div>
        <div className="text-xs text-[#A3E635] font-medium">
          {review.service}
        </div>
      </div>
    </article>
  );
};
