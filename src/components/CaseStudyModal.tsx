import React from 'react';
import { X, CheckCircle, ExternalLink, ArrowRight, Layers, Sparkles } from 'lucide-react';
import { CaseStudy } from '../types';
import { OptimizedImage } from './OptimizedImage';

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
  if (!caseStudy) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-slate-900/60 text-white hover:bg-slate-900 backdrop-blur-md transition-colors"
          aria-label="Close case study details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Banner Mockup Window Frame */}
        <div className="relative h-64 md:h-80 w-full bg-slate-950 overflow-hidden border-b border-slate-800">
          {/* Browser Mockup Window Header Bar */}
          <div className="absolute top-0 inset-x-0 z-20 h-8 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 px-4 flex items-center justify-between pointer-events-none">
            <div className="flex items-center gap-1.5 min-w-0">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80 flex-shrink-0" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80 flex-shrink-0" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 flex-shrink-0" />
              <span className="ml-2 text-xs font-mono text-slate-300 font-semibold truncate max-w-[200px] sm:max-w-[280px]">
                {caseStudy.storeUrl || `https://akiplex.com/${caseStudy.id}`}
              </span>
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold bg-[#A6CF03] text-black uppercase tracking-wider shadow-sm">
                Store: {caseStudy.storeName || caseStudy.client}
              </span>
            </div>
          </div>

          {/* Project Mockup Image */}
          <div className="w-full h-full pt-8 relative">
            <OptimizedImage
              src={caseStudy.imageUrl}
              alt={`${caseStudy.title} Mockup`}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 pt-8 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex items-end p-6 md:p-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#A6CF03] text-black uppercase tracking-wider">
                    {caseStudy.industry}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800/80 text-white backdrop-blur-sm border border-slate-700">
                    {caseStudy.client}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-snug">
                  {caseStudy.title}
                </h2>
              </div>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 md:p-8 space-y-8">
          {/* Metrics Ribbon */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-2xl bg-slate-950 border border-slate-800">
            {caseStudy.results.map((res, i) => (
              <div key={i} className="text-center p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <div className="text-2xl md:text-3xl font-black text-[#A6CF03]">
                  {res.value}
                </div>
                <div className="text-xs text-white font-bold uppercase tracking-wider mt-1">
                  {res.label}
                </div>
              </div>
            ))}
          </div>

          {/* Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3 p-5 rounded-2xl bg-slate-950 border border-slate-800/80">
              <h3 className="text-xs font-black uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                The Business Challenge
              </h3>
              <p className="text-sm text-slate-100 leading-relaxed font-normal">
                {caseStudy.challenge}
              </p>
            </div>

            <div className="space-y-3 p-5 rounded-2xl bg-slate-950 border border-slate-800/80">
              <h3 className="text-xs font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                Akiplex Solution Engineering
              </h3>
              <p className="text-sm text-slate-100 leading-relaxed font-normal">
                {caseStudy.solution}
              </p>
            </div>
          </div>

          {/* Interactive Behance Embed Preview */}
          {caseStudy.embedUrl && (
            <div className="space-y-3">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#A6CF03] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#A6CF03]" />
                Interactive Behance Project Embed
              </h3>
              <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 p-2 flex justify-center">
                <iframe
                  src={caseStudy.embedUrl}
                  height="380"
                  width="100%"
                  className="w-full max-w-xl rounded-xl border-0"
                  allowFullScreen
                  loading="lazy"
                  allow="clipboard-write"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title={caseStudy.title}
                />
              </div>
            </div>
          )}

          {/* Tech Stack Tags */}
          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#A6CF03]" />
              Technologies & Infrastructure Deployed
            </h3>
            <div className="flex flex-wrap gap-2">
              {caseStudy.techStack.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-xl text-xs font-semibold bg-slate-800 text-slate-100 border border-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Testimonial Quote if present */}
          {caseStudy.testimonial && (
            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
              <Sparkles className="w-6 h-6 text-[#A6CF03]" />
              <p className="text-sm md:text-base italic text-slate-100 leading-relaxed font-medium">
                "{caseStudy.testimonial.quote}"
              </p>
              <div className="flex items-center gap-3 pt-2">
                <OptimizedImage
                  src={caseStudy.testimonial.avatar}
                  alt={caseStudy.testimonial.author}
                  className="w-10 h-10 rounded-full object-cover border border-slate-700"
                />
                <div>
                  <div className="text-sm font-bold text-white">
                    {caseStudy.testimonial.author}
                  </div>
                  <div className="text-xs text-slate-300 font-medium">
                    {caseStudy.testimonial.role}, {caseStudy.testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CTA Footer */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {caseStudy.behanceUrl && (
                <a
                  href={caseStudy.behanceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 text-xs font-bold flex items-center gap-1.5 transition-all"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Behance Showcase
                </a>
              )}
              {caseStudy.liveUrl && (
                <a
                  href={caseStudy.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 text-xs font-bold flex items-center gap-1.5 transition-all"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Live Preview / Fiverr
                </a>
              )}
            </div>

            <a
              href={`mailto:akiplextechnologies@gmail.com?cc=samson@hotdeal.space&subject=${encodeURIComponent(`Custom Build Quote Inquiry - ${caseStudy.title}`)}&body=${encodeURIComponent(`Hi Samson,\n\nI am interested in a custom build similar to ${caseStudy.title}.\n\nProject details:\n`)}`}
              onClick={onClose}
              className="px-6 py-3 rounded-xl bg-[#A6CF03] hover:bg-[#B8E000] text-black font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-[#A6CF03]/20 transition-all"
            >
              Request Custom Build Quote
              <ArrowRight className="w-4 h-4 text-black" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
