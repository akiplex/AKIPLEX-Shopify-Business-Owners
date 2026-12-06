import React, { useState } from 'react';
import { Calculator, Sparkles, Send } from 'lucide-react';
import { PageRoute } from '../types';
import { HOURLY_RATE_DISPLAY, PRICING_DISCLAIMER } from '../constants/site';

interface ProjectCalculatorProps {
  onRequestQuoteWithEstimate?: (estimateData: string) => void;
  onNavigate?: (page: PageRoute) => void;
}

type PackageScope = 'starter-fix' | 'design-redesign' | 'growth-opt' | 'full-setup';
type AddonOption = 'none' | 'email-seo' | 'ads-setup' | 'full-bundle';

export const ProjectCalculatorModal: React.FC<ProjectCalculatorProps> = ({
  onRequestQuoteWithEstimate,
  onNavigate,
}) => {
  const [packageScope, setPackageScope] = useState<PackageScope>('growth-opt');
  const [addon, setAddon] = useState<AddonOption>('none');
  const [includeSpeedOrTrust, setIncludeSpeedOrTrust] = useState<boolean>(false);
  const [supportMode, setSupportMode] = useState<'one-time' | 'monthly' | 'hourly'>('one-time');

  let minPrice = 250;
  let maxPrice = 450;
  let timeframe = '3 to 7 Days';
  let scopeLabel = 'Growth Optimization';

  if (packageScope === 'starter-fix') {
    minPrice = 100;
    maxPrice = 150;
    timeframe = '1 to 3 Days';
    scopeLabel = 'Starter Fix';
  } else if (packageScope === 'design-redesign') {
    minPrice = 150;
    maxPrice = 400;
    timeframe = '5 to 14 Days';
    scopeLabel = 'Shopify Store Design & Redesign';
  } else if (packageScope === 'growth-opt') {
    minPrice = 250;
    maxPrice = 450;
    timeframe = '3 to 7 Days';
    scopeLabel = 'Growth Optimization';
  } else if (packageScope === 'full-setup') {
    minPrice = 500;
    maxPrice = 900;
    timeframe = '7 to 14 Days';
    scopeLabel = 'Full Store Growth Setup';
  }

  if (supportMode === 'one-time') {
    if (addon === 'email-seo') {
      minPrice += 100;
      maxPrice += 300;
    } else if (addon === 'ads-setup') {
      minPrice += 100;
      maxPrice += 300;
    } else if (addon === 'full-bundle') {
      minPrice += 150;
      maxPrice += 350;
    }

    if (includeSpeedOrTrust) {
      minPrice += 50;
      maxPrice += 150;
    }
  }

  const displayRange =
    supportMode === 'monthly'
      ? '$200 to $500 / month'
      : supportMode === 'hourly'
      ? HOURLY_RATE_DISPLAY
      : `$${minPrice} to $${maxPrice}`;

  const handleSendEstimate = () => {
    const modeNote =
      supportMode === 'monthly'
        ? 'Ongoing Growth Management ($200 to $500 / month)'
        : supportMode === 'hourly'
        ? `Hourly Support (${HOURLY_RATE_DISPLAY})`
        : `${scopeLabel} (${displayRange})`;
    const addonLabels: Record<AddonOption, string> = {
      none: '',
      'email-seo': 'Email Marketing & Automation',
      'ads-setup': 'Paid Ads Setup (ad budget not included)',
      'full-bundle': 'SEO & Product Visibility',
    };
    const addonNote = addon !== 'none' ? ` + ${addonLabels[addon]}` : '';
    const summary = `Estimated Scope: ${modeNote}${addonNote}`;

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
            Shopify Project Cost &amp; Scope Estimator
          </h2>
          <p className="text-xs md:text-sm text-[#CBD5E1]">
            Standard transparent starting ranges across fixes, store builds, and monthly growth
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Form Selectors */}
        <div className="lg:col-span-2 space-y-6">
          {/* 1. Engagement Mode */}
          <div className="space-y-3">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#CBD5E1]">
              1. How would you like to work together?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { id: 'one-time', label: 'Project Package ($100 to $900)' },
                { id: 'monthly', label: 'Ongoing Monthly ($200 to $500/mo)' },
                { id: 'hourly', label: 'Hourly Support ($15/hour)' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSupportMode(m.id as typeof supportMode)}
                  className={`p-3 rounded-xl text-xs font-bold border text-center transition-all ${
                    supportMode === m.id
                      ? 'bg-[#A3E635] text-[#0B0F17] border-[#A3E635]'
                      : 'bg-[#0B0F17] text-[#F8FAFC] border-white/[0.08] hover:border-[#A3E635]/40'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {supportMode === 'one-time' && (
            <>
              {/* 2. Core Package */}
              <div className="space-y-3">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#CBD5E1]">
                  2. Core Package or Store Build
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    {
                      id: 'starter-fix',
                      label: 'Starter Fix ($100 to $150)',
                      desc: 'One key fix: speed, product page, or payment/checkout issue',
                    },
                    {
                      id: 'design-redesign',
                      label: 'Store Design & Redesign ($150 to $400)',
                      desc: 'Custom Shopify storefront or zero downtime redesign',
                    },
                    {
                      id: 'growth-opt',
                      label: 'Growth Optimization ($250 to $450) · Popular',
                      desc: 'Store audit, product page + speed, trust signals, basic SEO',
                    },
                    {
                      id: 'full-setup',
                      label: 'Full Store Growth Setup ($500 to $900)',
                      desc: 'Design/redesign, CRO, email automations, SEO & payment setup',
                    },
                  ].map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setPackageScope(c.id as PackageScope)}
                      className={`p-3.5 rounded-xl border text-left transition-all ${
                        packageScope === c.id
                          ? 'bg-[#A3E635]/10 text-[#A3E635] border-[#A3E635]'
                          : 'bg-[#0B0F17] text-[#F8FAFC] border-white/[0.08] hover:border-white/20'
                      }`}
                    >
                      <div className="text-xs font-bold mb-1">{c.label}</div>
                      <div className="text-[11px] text-[#CBD5E1] leading-snug">
                        {c.desc}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Optional Add-Ons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-white/[0.08] bg-[#0B0F17]">
                  <label htmlFor="calc-addon-select" className="text-xs font-bold text-[#F8FAFC] block mb-1.5">
                    3. Optional Marketing / Growth Add On
                  </label>
                  <select
                    id="calc-addon-select"
                    value={addon}
                    onChange={(e) => setAddon(e.target.value as AddonOption)}
                    className="w-full py-2 px-3 rounded-lg text-xs bg-[#121826] border border-white/[0.1] text-[#F8FAFC] focus:outline-none focus:border-[#A3E635]"
                  >
                    <option value="none">No extra marketing add on ($0)</option>
                    <option value="email-seo">Email Marketing &amp; Automation (+$100 to $300)</option>
                    <option value="ads-setup">Paid Ads Setup (+$100 to $300, ad budget excluded)</option>
                    <option value="full-bundle">SEO &amp; Product Visibility (+$100 to $350)</option>
                  </select>
                </div>

                <div className="p-4 rounded-xl border border-white/[0.08] bg-[#0B0F17] flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold text-[#F8FAFC] flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-[#A3E635]" />
                      Reviews / Product Page Boost
                    </div>
                    <div className="text-[11px] text-[#CBD5E1] mt-0.5">
                      Product reviews &amp; trust signals (+$50 to $150)
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="Toggle reviews and product page boost"
                    onClick={() => setIncludeSpeedOrTrust(!includeSpeedOrTrust)}
                    className={`w-12 h-6 rounded-full transition-colors relative p-1 flex-shrink-0 ${
                      includeSpeedOrTrust ? 'bg-[#A3E635]' : 'bg-white/20'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-[#0B0F17] transition-transform ${
                        includeSpeedOrTrust ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right Live Estimate Card */}
        <div className="p-6 md:p-7 rounded-2xl bg-[#0B0F17] text-[#F8FAFC] border border-white/[0.08] flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-semibold text-[#CBD5E1] tracking-wider">
                Starting Range
              </span>
              <span className="text-[11px] font-semibold text-[#34D399]">
                Transparent Pricing
              </span>
            </div>

            <div>
              <div className="font-heading text-3xl font-extrabold text-[#A3E635] tracking-tight tabular-nums">
                {displayRange}
              </div>
              <p className="text-xs text-[#CBD5E1] mt-2 leading-relaxed">
                {PRICING_DISCLAIMER}
              </p>
            </div>

            <div className="pt-4 border-t border-white/[0.08] space-y-2.5 text-xs text-[#CBD5E1]">
              <div className="flex justify-between">
                <span>Estimated Timeline:</span>
                <span className="font-semibold text-[#F8FAFC]">
                  {supportMode === 'monthly' ? 'Monthly Retainer' : supportMode === 'hourly' ? 'Flexible Hours' : timeframe}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Hourly Rate:</span>
                <span className="font-semibold text-[#34D399]">{HOURLY_RATE_DISPLAY}</span>
              </div>
              <div className="flex justify-between">
                <span>Lead Developer:</span>
                <span className="font-semibold text-[#F8FAFC]">Samson A.</span>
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
            <p className="text-[11px] text-center text-[#CBD5E1]">
              No obligation. Free store review included.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
