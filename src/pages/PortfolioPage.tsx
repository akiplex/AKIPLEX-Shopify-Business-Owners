import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/mockData';
import { PageRoute, CaseStudy } from '../types';
import { OptimizedImage } from '../components/OptimizedImage';
import { SeoHead } from '../components/SeoHead';
import { ArrowRight, Sparkles, Filter } from 'lucide-react';

interface PortfolioPageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCaseStudy: (caseStudy: CaseStudy) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onNavigate,
  onSelectCaseStudy,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'ecommerce', label: 'Shopify & E-Commerce' },
  ];

  // Ensure no duplicate projects exist in the project list
  const uniqueProjects = PORTFOLIO_DATA.filter((project, index, self) =>
    index === self.findIndex((p) => p.id === project.id || p.title === project.title)
  );

  const filteredProjects = categoryFilter === 'all'
    ? uniqueProjects
    : uniqueProjects.filter((p) => p.category === categoryFilter);

  return (
    <div className="pt-10 sm:pt-14 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <SeoHead
        metadata={{
          title: 'Case Studies & Portfolio | Akiplex Technologies',
          description:
            'Explore real-world software & AI engineering case studies delivered by Akiplex Technologies for leaders in FinTech, Healthcare, Logistics, and E-Commerce.',
          canonicalUrl: 'https://akiplextechnologies.lovable.app/portfolio',
        }}
      />

      {/* Header Banner */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#A6CF03]/10 text-[#A6CF03] border border-[#A6CF03]/30">
          Client Success Stories
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Proven Software & AI Impact
        </h1>
        <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-medium">
          Detailed breakdowns of challenges solved, architectural solutions deployed, and measurable business metrics achieved for our enterprise partners.
        </p>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                categoryFilter === cat.id
                  ? 'bg-[#A6CF03] text-black shadow-md shadow-[#A6CF03]/20'
                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Behance & Fiverr Links */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="https://www.behance.net/akiplex"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl bg-[#A6CF03]/10 border border-[#A6CF03]/30 text-[#A6CF03] font-bold text-xs flex items-center gap-1.5 hover:bg-[#A6CF03]/20 transition-all"
          >
            Check Past Work on Behance
          </a>
          <a
            href="https://www.fiverr.com/akinpelu_segunn"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-xs flex items-center gap-1.5 hover:bg-emerald-500/20 transition-all"
          >
            Order on Fiverr Profile
          </a>
        </div>
      </div>

      {/* Case Study Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((study) => (
          <div
            key={study.id}
            onClick={() => onSelectCaseStudy(study)}
            className="rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-[#A6CF03]/60 shadow-md hover:shadow-2xl transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-4">
              {/* Project Mockup Display Cover Photo */}
              <div className="relative h-64 sm:h-72 w-full bg-slate-950 overflow-hidden border-b border-slate-800/80 group-hover:border-[#A6CF03]/50 transition-colors">
                {/* Browser Mockup Window Header Bar */}
                <div className="absolute top-0 inset-x-0 z-20 h-8 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 px-3 flex items-center justify-between pointer-events-none">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80 flex-shrink-0" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80 flex-shrink-0" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 flex-shrink-0" />
                    <span className="ml-2 text-[10px] font-mono text-slate-300 font-semibold truncate max-w-[180px] sm:max-w-[220px]">
                      {study.storeUrl || `https://akiplex.com/${study.id}`}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <span className="px-2.5 py-0.5 rounded text-[9px] font-extrabold bg-[#A6CF03] text-black uppercase tracking-wider shadow-sm">
                      Store: {study.storeName || study.client}
                    </span>
                  </div>
                </div>

                {/* Project Mockup Image Display - Perfectly fitted */}
                <div className="w-full h-full pt-8 relative overflow-hidden bg-slate-950 flex items-center justify-center">
                  <OptimizedImage
                    src={study.imageUrl}
                    alt={`${study.title} Mockup`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Subtle hover gradient overlay */}
                  <div className="absolute inset-0 pt-8 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
                </div>

                {/* Industry & Client Badges */}
                <div className="absolute bottom-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-slate-950/90 text-white backdrop-blur-md border border-slate-800 shadow-md">
                    {study.industry}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#A6CF03] text-black shadow-md">
                    {study.client}
                  </span>
                </div>
              </div>

              <div className="p-6 md:p-8 space-y-4">
                <h3 className="font-bold text-xl text-white group-hover:text-[#A6CF03] transition-colors">
                  {study.title}
                </h3>

                <p className="text-sm text-slate-100 line-clamp-3 leading-relaxed font-normal">
                  {study.summary}
                </p>

                {/* Key Metrics Ribbon with high visibility fonts */}
                <div className="grid grid-cols-3 gap-2 p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                  {study.results.map((res, i) => (
                    <div key={i} className="space-y-0.5">
                      <div className="text-sm sm:text-base font-black text-[#A6CF03]">
                        {res.value}
                      </div>
                      <div className="text-[11px] font-bold text-slate-100 uppercase tracking-wider truncate">
                        {res.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {study.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-slate-100 border border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 md:p-8 pt-0 flex items-center justify-between text-xs font-bold text-[#A6CF03]">
              <span>Explore Full Technical Breakdown</span>
              <ArrowRight className="w-4 h-4 text-[#A6CF03] group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {/* Footer CTA */}
      <div className="p-8 md:p-12 rounded-3xl bg-slate-950 text-white text-center space-y-4 border border-slate-800">
        <h2 className="text-2xl sm:text-3xl font-extrabold">
          Having Issues with Store sales, Slow Store speed or Gateway ?
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
          Schedule a discovery call to discuss how Akiplex can audit, optimize, and scale your store.
        </p>
        <button
          onClick={() => onNavigate('contact')}
          className="px-6 py-3 rounded-xl bg-[#A6CF03] hover:bg-[#B8E000] text-black font-extrabold text-xs shadow-lg shadow-[#A6CF03]/20 transition-all"
        >
          Book Store Audit & Consultation
        </button>
      </div>
    </div>
  );
};
