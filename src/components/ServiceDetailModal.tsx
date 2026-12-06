import React, { useEffect } from 'react';
import { X, CheckCircle2, Clock, ArrowRight, Tag } from 'lucide-react';
import { ServiceItem } from '../types';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookAudit: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onBookAudit,
}) => {
  useEffect(() => {
    if (!service) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#121826] border border-white/[0.08] p-6 sm:p-8 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 rounded-xl bg-[#0B0F17] border border-white/[0.08] text-[#CBD5E1] hover:text-[#F8FAFC] transition-colors"
          aria-label="Close service details"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-2 pr-10">
          <div className="text-xs font-medium text-[#A3E635]">
            {service.category}
          </div>
          <h3 id="service-modal-title" className="text-2xl font-bold text-[#F8FAFC]">
            {service.title}
          </h3>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            {service.fullDesc}
          </p>
        </div>

        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-[#0B0F17] border border-white/[0.08]">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-[#CBD5E1]">
                <Tag className="w-3.5 h-3.5 text-[#A3E635]" />
                <span>Starting Price</span>
              </div>
              <div className="text-lg font-bold text-[#F8FAFC] tabular-nums">
                {service.startingPrice}
              </div>
              {service.priceNote && (
                <div className="text-[11px] text-[#CBD5E1]">{service.priceNote}</div>
              )}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-[#CBD5E1]">
                <Clock className="w-3.5 h-3.5 text-[#34D399]" />
                <span>Estimated Timeline</span>
              </div>
              <div className="text-lg font-bold text-[#F8FAFC] tabular-nums">
                {service.timeline}
              </div>
            </div>
          </div>
          <p className="text-[11px] text-[#CBD5E1]">
            Starting prices. Final quote after a free store review, based on scope.
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-[#F8FAFC]">
            What is included
          </h4>
          <ul className="space-y-2.5">
            {service.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-[#CBD5E1]">
                <CheckCircle2 className="w-4 h-4 text-[#A3E635] shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-medium text-[#CBD5E1]">
            Tools & Platforms
          </h4>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#F8FAFC]">
            {service.techStack.map((item, idx) => (
              <React.Fragment key={idx}>
                <span>{item}</span>
                {idx < service.techStack.length - 1 && (
                  <span className="text-[#94A3B8]" aria-hidden="true">·</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-5 py-3 rounded-xl bg-[#0B0F17] border border-white/[0.08] text-sm font-medium text-[#F8FAFC] hover:bg-white/[0.04] transition-colors"
          >
            Back to Services
          </button>
          <button
            onClick={() => {
              const title = service.title;
              onClose();
              onBookAudit(title);
            }}
            className="btn-shine px-6 py-3 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            Get a Free Store Audit
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
