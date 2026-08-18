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
    <div className="pt-10 sm:pt-14 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <SeoHead
        metadata={{
          title: 'Project Cost Calculator | Akiplex Technologies',
          description:
            'Estimate your custom software, mobile app, or AI project investment in seconds with our interactive calculator.',
          canonicalUrl: 'https://akiplextechnologies.lovable.app/calculator',
        }}
      />

      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
          Transparent Pricing
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Estimate Your Product Engineering Investment
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          Tailor scope, features, and delivery speed to get a preliminary cost range and timeline.
        </p>
      </div>

      <ProjectCalculatorModal
        onRequestQuoteWithEstimate={onRequestQuoteWithEstimate}
        onNavigate={onNavigate}
      />
    </div>
  );
};
