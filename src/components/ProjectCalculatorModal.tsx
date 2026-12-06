import React, { useState } from 'react';
import { Calculator, Sparkles, Send } from 'lucide-react';
import { PageRoute } from '../types';

interface ProjectCalculatorProps {
  onRequestQuoteWithEstimate?: (estimateData: string) => void;
  onNavigate?: (page: PageRoute) => void;
}

export const ProjectCalculatorModal: React.FC<ProjectCalculatorProps> = ({
  onRequestQuoteWithEstimate,
  onNavigate,
}) => {
  const [projectType, setProjectType] = useState<'new-store' | 'redesign' | 'cro' | 'growth-suite'>('new-store');
  const [storeScale, setStoreScale] = useState<'starter' | 'growth' | 'brand'>('growth');
  const [includeAutomations, setIncludeAutomations] = useState<boolean>(true);
  const [designTier, setDesignTier] = useState<'clean-theme' | 'custom-sections' | 'bespoke'>('custom-sections');

  let basePrice = 2500;
  let baseWeeks = 3;

  if (projectType === 'new-store') {
    basePrice = 2500;
    baseWeeks = 3;
  } else if (projectType === 'redesign') {
    basePrice = 2000;
    baseWeeks = 2;
  } else if (projectType === 'cro') {
    basePrice = 1800;
    baseWeeks = 2;
  } else if (projectType === 'growth-suite') {
    basePrice = 3800;
    baseWeeks = 4;
  }

  if (storeScale === 'starter') {
    basePrice = Math.max(1800, Math.round(basePrice * 0.9));
  } else if (storeScale === 'growth') {
    basePrice = Math.round(basePrice * 1.15);
    baseWeeks += 1;
  } else if (storeScale === 'brand') {
    basePrice = Math.round(basePrice * 1.45);
    baseWeeks += 2;
  }

  if (includeAutomations) {
    basePrice += 600;
    baseWeeks += 1;
  }

  if (designTier === 'custom-sections') basePrice += 500;
  if (designTier === 'bespoke') basePrice += 1200;

  const estimatedMin = Math.round(basePrice * 0.95);
  const estimatedMax = Math.round(basePrice * 1.2);

  const handleSendEstimate = () => {
    const summary = `Estimated Scope: ${projectType.toUpperCase()} (${storeScale}), Klaviyo & SEO Automations: ${
      includeAutomations ? 'Yes' : 'No'
    }, Design: ${designTier}. Est: $${estimatedMin.toLocaleString()} - $${estimatedMax.toLocaleString()}`;
    if (onRequestQuoteWithEstimate) {
      onRequestQuoteWithEstimate(summary);
    } else if (onNavigate) {
      onNavigate('contact');
    }
  };

  return (
    <div className="rounded-2xl bg-[#121826] border border-white/[0.08] p-6 md:p-10 space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-xl bg-[#A3E635]/10 border border-[#A3E635]/20 text-[#A3E635]">
          <Calculator className="w-6 h-6" />
        </div>
        <div>
          <h2 className="font-heading text-xl md:text-2xl font-bold text-[#F8FAFC]">
            Shopify Project Cost &amp; Timeline Estimator
          </h2>
          <p className="text-xs md:text-sm text-[#94A3B8]">
            Select your store requirements to preview an honest investment range
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Form Selectors */}
        <div className="lg:col-span-2 space-y-6">
          {/* 1. Project Type */}
          <div className="space-y-3">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              1. Store Scope
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: 'new-store', label: 'New Shopify Store' },
                { id: 'redesign', label: 'Store Redesign' },
                { id: 'cro', label: 'CRO & Speed' },
                { id: 'growth-suite', label: 'Full Growth Suite' },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setProjectType(p.id as typeof projectType)}
                  className={`p-3 rounded-xl text-xs font-bold border text-center transition-all ${
                    projectType === p.id
                      ? 'bg-[#A3E635] text-[#0B0F17] border-[#A3E635]'
                      : 'bg-[#0B0F17] text-[#F8FAFC] border-white/[0.08] hover:border-[#A3E635]/40'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Catalog & Traffic Scale */}
          <div className="space-y-3">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              2. Store Size &amp; Catalog Complexity
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'starter', label: 'Focused Catalog', desc: '1 to 15 core products with clean setup' },
                { id: 'growth', label: 'Growing Brand', desc: 'Collections, upsells, and custom funnels' },
                { id: 'brand', label: 'Multi-Collection Store', desc: 'Large catalog, custom sections, full CRO' },
              ].map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setStoreScale(c.id as typeof storeScale)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    storeScale === c.id
                      ? 'bg-[#A3E635]/10 text-[#A3E635] border-[#A3E635]'
                      : 'bg-[#0B0F17] text-[#F8FAFC] border-white/[0.08] hover:border-white/20'
                  }`}
                >
                  <div className="text-xs font-bold mb-1">{c.label}</div>
                  <div className="text-[11px] text-[#94A3B8] leading-snug">
                    {c.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Email / SEO Automations & UI Tier */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-white/[0.08] bg-[#0B0F17] flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-[#F8FAFC] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#A3E635]" />
                  Klaviyo &amp; Shopify SEO
                </div>
                <div className="text-[11px] text-[#94A3B8] mt-0.5">
                  Abandoned cart flows, welcome emails, metadata
                </div>
              </div>
              <button
                type="button"
                aria-label="Toggle Klaviyo and Shopify SEO automations"
                onClick={() => setIncludeAutomations(!includeAutomations)}
                className={`w-12 h-6 rounded-full transition-colors relative p-1 flex-shrink-0 ${
                  includeAutomations ? 'bg-[#A3E635]' : 'bg-white/20'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-[#0B0F17] transition-transform ${
                    includeAutomations ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="p-4 rounded-xl border border-white/[0.08] bg-[#0B0F17]">
              <label htmlFor="calc-design-tier" className="text-xs font-bold text-[#F8FAFC] block mb-1.5">
                Storefront Design Level
              </label>
              <select
                id="calc-design-tier"
                value={designTier}
                onChange={(e) => setDesignTier(e.target.value as typeof designTier)}
                className="w-full py-2 px-3 rounded-lg text-xs bg-[#121826] border border-white/[0.1] text-[#F8FAFC] focus:outline-none focus:border-[#A3E635]"
              >
                <option value="clean-theme">Streamlined Theme Customization</option>
                <option value="custom-sections">Custom Conversion Sections</option>
                <option value="bespoke">Full Custom Brand Storefront</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Live Estimate Card */}
        <div className="p-6 md:p-7 rounded-2xl bg-[#0B0F17] text-[#F8FAFC] border border-white/[0.08] flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-semibold text-[#94A3B8] tracking-wider">
                Estimated Investment
              </span>
              <span className="text-[11px] font-semibold text-[#34D399]">
                Transparent Quote
              </span>
            </div>

            <div>
              <div className="font-heading text-3xl font-extrabold text-[#A3E635] tracking-tight">
                ${estimatedMin.toLocaleString()} - ${estimatedMax.toLocaleString()}
              </div>
              <p className="text-xs text-[#94A3B8] mt-1.5 leading-relaxed">
                Includes full Shopify setup, mobile optimization, QA testing, and post-launch support.
              </p>
            </div>

            <div className="pt-4 border-t border-white/[0.08] space-y-2.5 text-xs text-[#94A3B8]">
              <div className="flex justify-between">
                <span>Estimated Timeline:</span>
                <span className="font-semibold text-[#F8FAFC]">{baseWeeks} to {baseWeeks + 1} Weeks</span>
              </div>
              <div className="flex justify-between">
                <span>Core Platform:</span>
                <span className="font-semibold text-[#34D399]">Shopify Liquid + CRO</span>
              </div>
              <div className="flex justify-between">
                <span>Lead Developer:</span>
                <span className="font-semibold text-[#F8FAFC]">Akinpelu Samson</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={handleSendEstimate}
              className="btn-shine w-full py-3.5 px-4 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <Send className="w-4 h-4 text-[#0B0F17]" />
              Send Estimate &amp; Request Audit
            </button>
            <p className="text-[11px] text-center text-[#94A3B8]">
              No obligation. I reply within 2 hours with a clear plan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
