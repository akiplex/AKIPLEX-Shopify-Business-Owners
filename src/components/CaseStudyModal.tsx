import React, { useEffect } from 'react';
import { X, ExternalLink, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CaseStudy } from '../types';
import { OptimizedImage } from './OptimizedImage';
import { buildCloudinarySrcSet } from '../constants/site';

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  onRequestQuote: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  caseStudy,
  onClose,
  onRequestQuote,
}) => {
  useEffect(() => {
    if (!caseStudy) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [caseStudy, onClose]);

  if (!caseStudy) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#121826] text-[#F8FAFC] border border-white/[0.08] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-xl bg-[#0B0F17]/90 border border-white/[0.1] text-[#F8FAFC] hover:border-[#A3E635]/50 transition-colors"
          aria-label="Close project details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Project Image Cover */}
        <div className="relative aspect-[16/10] w-full bg-[#0B0F17] overflow-hidden border-b border-white/[0.08]">
          <OptimizedImage
            src={caseStudy.imageUrl}
            srcSet={buildCloudinarySrcSet(caseStudy.imageUrl, [400, 700, 1000])}
            sizes="(max-width: 768px) 95vw, 768px"
            alt={caseStudy.title}
            fallbackTitle={caseStudy.title}
            width={700}
            height={438}
            priority
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B0F17]/85 backdrop-blur-md border border-[#34D399]/30 text-xs font-semibold text-[#34D399]">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              {caseStudy.deliveredVia}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#A3E635]">
              {caseStudy.category}
            </div>
            <h2
              id="case-study-title"
              className="font-heading text-2xl sm:text-3xl font-bold text-[#F8FAFC] leading-snug"
            >
              {caseStudy.title}
            </h2>
          </div>

          <div className="p-5 rounded-xl bg-[#0B0F17] border border-white/[0.08] space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#CBD5E1]">
              Project Overview
            </h3>
            <p className="text-sm sm:text-base text-[#F8FAFC] leading-relaxed">
              {caseStudy.summary}
            </p>
          </div>

          {/* Services Chips */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#CBD5E1]">
              Services
            </h3>
            <div className="flex flex-wrap gap-2">
              {caseStudy.services.map((service) => (
                <span
                  key={service}
                  className="px-3 py-1.5 rounded-lg bg-[#0B0F17] border border-white/[0.08] text-xs font-medium text-[#F8FAFC]"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <a
              href={caseStudy.fiverrUrl || 'https://www.fiverr.com/akinpelu_segunn'}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-[#0B0F17] border border-white/[0.08] hover:border-[#34D399]/50 text-[#34D399] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>View Fiverr Profile</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onRequestQuote}
              className="btn-shine px-6 py-3 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
            >
              <span>Get a Free Store Audit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
