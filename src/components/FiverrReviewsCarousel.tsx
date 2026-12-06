import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Testimonial } from '../types';
import { FiverrReviewCard } from './FiverrReviewCard';

interface FiverrReviewsCarouselProps {
  reviews: Testimonial[];
}

export const FiverrReviewsCarousel: React.FC<FiverrReviewsCarouselProps> = ({ reviews }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate items once so auto-scroll loops seamlessly while supporting native mobile swipe
  const loopItems = [...reviews, ...reviews];

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 38;

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (!isPaused && el) {
        el.scrollLeft += speedPxPerSec * dt;
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0 && el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPaused, reviews.length]);

  const scrollByCard = (dir: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(400, Math.round(el.clientWidth * 0.85));
    if (dir === 'prev') {
      if (el.scrollLeft <= 10) {
        el.scrollLeft = el.scrollWidth / 2;
      }
      el.scrollBy({ left: -step, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: step, behavior: 'smooth' });
    }
  };

  return (
    <div
      className="relative space-y-5"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Scrollable Auto-Scrolling Track (Swipeable on mobile) */}
      <div className="relative">
        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto scroll-smooth snap-x sm:snap-none pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ WebkitOverflowScrolling: 'touch' }}
          role="region"
          aria-label="Verified Fiverr client reviews carousel"
        >
          {loopItems.map((review, idx) => (
            <div
              key={`${review.id}-${idx}`}
              className="w-[86vw] sm:w-[360px] lg:w-[380px] shrink-0 snap-start"
            >
              <FiverrReviewCard review={review} className="h-full" />
            </div>
          ))}
        </div>
      </div>

      {/* Controls + Mobile Swipe Hint */}
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs text-[#CBD5E1]">
          Hover to pause · Swipe to browse all {reviews.length} reviews
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByCard('prev')}
            className="w-10 h-10 rounded-xl bg-[#121826] border border-white/[0.08] hover:border-[#A3E635]/50 text-[#F8FAFC] flex items-center justify-center transition-colors"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard('next')}
            className="w-10 h-10 rounded-xl bg-[#121826] border border-white/[0.08] hover:border-[#A3E635]/50 text-[#F8FAFC] flex items-center justify-center transition-colors"
            aria-label="Next review"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
