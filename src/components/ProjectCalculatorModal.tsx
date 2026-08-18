import React, { useState } from 'react';
import { Calculator, CheckCircle2, ArrowRight, ShieldAlert, Sparkles, Send } from 'lucide-react';
import { PageRoute } from '../types';

interface ProjectCalculatorProps {
  onRequestQuoteWithEstimate?: (estimateData: string) => void;
  onNavigate?: (page: PageRoute) => void;
}

export const ProjectCalculatorModal: React.FC<ProjectCalculatorProps> = ({
  onRequestQuoteWithEstimate,
  onNavigate,
}) => {
  const [platform, setPlatform] = useState<'web' | 'mobile' | 'ai' | 'fullstack'>('fullstack');
  const [complexity, setComplexity] = useState<'mvp' | 'growth' | 'enterprise'>('growth');
  const [aiFeatures, setAiFeatures] = useState<boolean>(true);
  const [uiDesignLevel, setUiDesignLevel] = useState<'standard' | 'custom' | 'bespoke'>('custom');
  const [speed, setSpeed] = useState<'standard' | 'accelerated' | 'express'>('accelerated');
  const [submitted, setSubmitted] = useState<boolean>(false);

  // Calculate dynamic estimate
  let basePrice = 8000;
  let baseWeeks = 4;

  if (platform === 'web') basePrice = 6500;
  if (platform === 'mobile') basePrice = 8500;
  if (platform === 'ai') basePrice = 10000;
  if (platform === 'fullstack') basePrice = 14000;

  if (complexity === 'mvp') {
    basePrice *= 0.8;
    baseWeeks = Math.max(3, Math.round(baseWeeks * 0.8));
  } else if (complexity === 'enterprise') {
    basePrice *= 1.8;
    baseWeeks = Math.round(baseWeeks * 1.8);
  }

  if (aiFeatures) {
    basePrice += 4500;
    baseWeeks += 1;
  }

  if (uiDesignLevel === 'custom') basePrice += 2500;
  if (uiDesignLevel === 'bespoke') basePrice += 5000;

  if (speed === 'accelerated') basePrice *= 1.15;
  if (speed === 'express') basePrice *= 1.3;

  const estimatedMin = Math.round(basePrice * 0.9);
  const estimatedMax = Math.round(basePrice * 1.15);

  const handleSendEstimate = () => {
    const summary = `Estimated Scope: ${platform.toUpperCase()} (${complexity}), AI Features: ${aiFeatures ? 'Yes' : 'No'}, Design: ${uiDesignLevel}, Speed: ${speed}. Est: $${estimatedMin.toLocaleString()} - $${estimatedMax.toLocaleString()}`;
    if (onRequestQuoteWithEstimate) {
      onRequestQuoteWithEstimate(summary);
    } else if (onNavigate) {
      onNavigate('contact');
    }
  };

  return (
    <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 md:p-10 space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
          <Calculator className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
            Interactive Project Cost & Timeline Estimator
          </h2>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
            Select your architectural scope to generate an instant transparent quote estimate
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Form Selectors */}
        <div className="lg:col-span-2 space-y-6">
          {/* 1. Platform & Type */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              1. Platform & Application Type
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: 'web', label: 'Web App' },
                { id: 'mobile', label: 'Mobile App' },
                { id: 'ai', label: 'AI Automation' },
                { id: 'fullstack', label: 'Full Enterprise Suite' },
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPlatform(p.id as any)}
                  className={`p-3 rounded-xl text-xs font-bold border text-center transition-all ${
                    platform === p.id
                      ? 'bg-[#A6CF03] text-black border-[#A6CF03] shadow-md shadow-[#A6CF03]/20'
                      : 'bg-slate-900 text-slate-200 border-slate-800 hover:border-[#A6CF03]/50'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Scale & Complexity */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              2. Product Scale & Scale Requirements
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'mvp', label: 'MVP Prototype', desc: 'Core feature set for early testing' },
                { id: 'growth', label: 'Growth Scale', desc: 'Production app with rich features' },
                { id: 'enterprise', label: 'Enterprise Grade', desc: 'High concurrency, SOC2, SLAs' },
              ].map((c) => (
                <button
                  key={c.id}
                  onClick={() => setComplexity(c.id as any)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    complexity === c.id
                      ? 'bg-[#A6CF03]/15 text-[#A6CF03] border-[#A6CF03] font-bold'
                      : 'bg-slate-900 text-slate-300 border-slate-800'
                  }`}
                >
                  <div className="text-xs font-bold mb-0.5">{c.label}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
                    {c.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 3. AI Capabilities & Custom UI */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  Gemini / AI Workflows
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Autonomous agents, RAG, custom LLM logic
                </div>
              </div>
              <button
                onClick={() => setAiFeatures(!aiFeatures)}
                className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                  aiFeatures ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    aiFeatures ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60">
              <label className="text-xs font-bold text-slate-900 dark:text-white block mb-1">
                UI/UX Design Tier
              </label>
              <select
                value={uiDesignLevel}
                onChange={(e) => setUiDesignLevel(e.target.value as any)}
                className="w-full py-1.5 px-3 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200"
              >
                <option value="standard">Standard Responsive System</option>
                <option value="custom">Custom Brand Design System</option>
                <option value="bespoke">Bespoke 3D / Micro-Interactions</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Live Estimate Card */}
        <div className="p-6 md:p-8 rounded-3xl bg-slate-950 text-white border border-slate-800 shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">
                Estimated Investment
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30">
                Transparent Quote
              </span>
            </div>

            <div>
              <div className="text-3xl md:text-4xl font-black text-blue-400 tracking-tight">
                ${estimatedMin.toLocaleString()} - ${estimatedMax.toLocaleString()}
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Includes source code, cloud setup, QA, and 30-day post-launch warranty.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800/80 space-y-2 text-xs text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-400">Estimated Duration:</span>
                <span className="font-bold text-white">{baseWeeks} - {baseWeeks + 2} Weeks</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Recommended Stack:</span>
                <span className="font-semibold text-cyan-300">React 19 + Node + Gemini</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Team Allocation:</span>
                <span className="font-semibold text-emerald-400">3-4 Dedicated Engineers</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={handleSendEstimate}
              className="w-full py-3.5 px-4 rounded-xl bg-[#A6CF03] hover:bg-[#B8E000] text-black font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-[#A6CF03]/20 transition-all"
            >
              <Send className="w-4 h-4 text-black" />
              Lock In Estimate & Request Proposal
            </button>
            <p className="text-[10px] text-center text-slate-500">
              No obligation. We respond with a full technical scope document within 24 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
