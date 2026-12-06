import React from 'react';
import { ProjectCalculatorModal } from '../components/ProjectCalculatorModal';
import { PageRoute } from '../types';
import { SeoHead } from '../components/SeoHead';

interface CalculatorPageProps {
  onNavigate: (page: PageRoute) => void;
  onRequestQuoteWithEstimate: (estimateData: string) => void;
}

export const CalculatorPage: React.FC<CalculatorPageProps> = ({
  onNavigate,
  onRequestQuoteWithEstimate,
}) => {
  return (
    <div className="pt-28 sm:pt-32 pb-20 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <SeoHead
        metadata={{
          title: 'Shopify Project Cost Calculator | AKIPLEX Technologies',
          description:
            'Estimate your Shopify store build, redesign, CRO, or ecommerce growth investment in seconds with transparent pricing.',
          canonicalUrl: 'https://akiplextechnologies.com/calculator',
        }}
      />

      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A3E635]">
          Transparent Pricing
        </p>
        <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
          Estimate Your Shopify Project Investment
        </h1>
        <p className="text-sm text-[#94A3B8] leading-relaxed">
          Select your store scope, CRO needs, and timeline to get a clear starting budget range before booking your free audit.
        </p>
      </div>

      <ProjectCalculatorModal
        onRequestQuoteWithEstimate={onRequestQuoteWithEstimate}
        onNavigate={onNavigate}
      />
    </div>
  );
};
