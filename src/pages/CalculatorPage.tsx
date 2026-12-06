import React, { Suspense, lazy } from 'react';
import { PageRoute } from '../types';
import { SeoHead } from '../components/SeoHead';

const ProjectCalculatorModal = lazy(() =>
  import('../components/ProjectCalculatorModal').then((m) => ({
    default: m.ProjectCalculatorModal,
  }))
);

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
        <p className="text-sm text-[#CBD5E1] leading-relaxed">
          Select your store scope, CRO needs, and timeline to get a clear starting budget range before booking your free audit.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="rounded-2xl bg-[#121826] border border-white/[0.08] p-12 text-center text-sm text-[#CBD5E1]">
            Loading estimator...
          </div>
        }
      >
        <ProjectCalculatorModal
          onRequestQuoteWithEstimate={onRequestQuoteWithEstimate}
          onNavigate={onNavigate}
        />
      </Suspense>
    </div>
  );
};
