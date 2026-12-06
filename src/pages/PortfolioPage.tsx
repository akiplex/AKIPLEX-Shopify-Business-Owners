import React, { useState } from 'react';
import { PORTFOLIO_DATA, TESTIMONIALS_DATA } from '../data/mockData';
import { PageRoute, CaseStudy, PortfolioCategory } from '../types';
import { OptimizedImage } from '../components/OptimizedImage';
import { SeoHead } from '../components/SeoHead';
import { FiverrReviewCard } from '../components/FiverrReviewCard';
import { buildCloudinarySrcSet } from '../constants/site';
import { ArrowRight, ExternalLink, Star, CheckCircle2 } from 'lucide-react';

interface PortfolioPageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCaseStudy: (caseStudy: CaseStudy) => void;
}

type FilterOption = 'All' | PortfolioCategory;

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onNavigate,
  onSelectCaseStudy,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<FilterOption>('All');

  const filterTabs: FilterOption[] = [
    'All',
    'Shopify Stores',
    'Marketing & CRO',
    'Payments',
    'Online Courses',
  ];

  const filteredProjects =
    categoryFilter === 'All'
      ? PORTFOLIO_DATA
      : PORTFOLIO_DATA.filter((project) => project.category === categoryFilter);

  return (
    <div className="pt-12 pb-20 max-w-[1200px] mx-auto px-4 sm:px-6 space-y-20">
      <SeoHead
        metadata={{
          title: 'Fiverr Portfolio & Client Reviews | AKIPLEX Technologies',
          description:
            'Explore real Shopify stores, CRO & marketing growth, payment gateway setups, and online course builds delivered via Fiverr by Samson A.',
          canonicalUrl: 'https://akiplextechnologies.com/portfolio',
        }}
      />

      {/* Portfolio Header & Filter Tabs */}
      <section className="space-y-10">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
            Portfolio
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
            Projects Delivered via Fiverr
          </h1>
          <p className="text-base text-[#CBD5E1] leading-relaxed">
            Real Shopify stores, conversion optimization, marketing funnels, online courses, and payment gateway integrations completed for clients worldwide.
          </p>

          {/* Filter Tabs */}
          <div
            className="flex flex-wrap items-center justify-center gap-2 pt-3"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {filterTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={categoryFilter === tab}
                onClick={() => setCategoryFilter(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  categoryFilter === tab
                    ? 'bg-[#A3E635] text-[#0B0F17]'
                    : 'bg-[#121826] text-[#CBD5E1] hover:text-[#F8FAFC] border border-white/[0.08]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((study) => (
            <article
              key={study.id}
              className="rounded-2xl overflow-hidden bg-[#121826] border border-white/[0.08] hover:border-[#A3E635]/50 transition-colors flex flex-col justify-between group"
            >
              <div className="p-5 sm:p-6 pb-0 space-y-5">
                {/* 16:10 Rounded Image on top with zoom on hover */}
                <button
                  type="button"
                  onClick={() => onSelectCaseStudy(study)}
                  className="w-full relative aspect-[16/10] rounded-xl overflow-hidden bg-[#0B0F17] border border-white/[0.08] block text-left"
                  aria-label={`View project ${study.title}`}
                >
                  <OptimizedImage
                    src={study.imageUrl}
                    srcSet={buildCloudinarySrcSet(study.imageUrl, [400, 700, 1000])}
                    sizes="(max-width: 768px) 92vw, 560px"
                    alt={study.title}
                    fallbackTitle={study.title}
                    width={700}
                    height={438}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0B0F17]/85 backdrop-blur-md border border-[#34D399]/30 text-[11px] font-semibold text-[#34D399]">
                    <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                    {study.deliveredVia}
                  </span>
                </button>

                <div className="space-y-3">
                  {/* Category Tag */}
                  <div className="text-xs font-semibold text-[#A3E635]">
                    {study.category}
                  </div>

                  {/* Title */}
                  <h2 className="font-heading text-xl font-bold text-[#F8FAFC] group-hover:text-[#A3E635] transition-colors">
                    {study.title}
                  </h2>

                  {/* 2-line Summary */}
                  <p className="text-sm text-[#CBD5E1] leading-relaxed line-clamp-2">
                    {study.summary}
                  </p>

                  {/* Services Chips */}
                  <div className="space-y-1.5 pt-1">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#CBD5E1]">
                      Services
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {study.services.map((service) => (
                        <span
                          key={service}
                          className="px-2.5 py-1 rounded-lg bg-[#0B0F17] border border-white/[0.08] text-[11px] font-medium text-[#F8FAFC]"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Action */}
              <div className="p-5 sm:p-6 pt-5 mt-5 border-t border-white/[0.06] flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onSelectCaseStudy(study)}
                  className="btn-shine px-4 py-2.5 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>View Project</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>

                <a
                  href={study.fiverrUrl || 'https://www.fiverr.com/akinpelu_segunn'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#CBD5E1] hover:text-[#34D399] inline-flex items-center gap-1 transition-colors"
                >
                  <span>Fiverr Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PART 2 — FULL FIVERR REVIEWS MASONRY SECTION */}
      <section id="fiverr-reviews" className="pt-8 border-t border-white/[0.08] space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#121826] border border-amber-400/30 text-xs font-semibold text-amber-300">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span>5.0 ★ from 22 reviews on Fiverr</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
              What my clients say
            </h2>
          </div>

          <a
            href="https://www.fiverr.com/akinpelu_segunn"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto px-5 py-3 rounded-xl bg-[#121826] hover:border-[#A3E635]/50 border border-white/[0.08] text-[#F8FAFC] text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <span>See all reviews on Fiverr</span>
            <ExternalLink className="w-4 h-4 text-[#A3E635]" aria-hidden="true" />
          </a>
        </div>

        {/* Masonry Grid of All Reviews */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
          {TESTIMONIALS_DATA.map((review) => (
            <FiverrReviewCard
              key={review.id}
              review={review}
              className="break-inside-avoid mb-6"
            />
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <div className="p-8 sm:p-12 rounded-2xl bg-[#121826] border border-white/[0.08] text-center space-y-4">
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
          Having Issues with Store sales, Slow Store speed or Gateway ?
        </h2>
        <p className="text-sm text-[#CBD5E1] max-w-xl mx-auto">
          Request a free store audit and I will show you what to fix first.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="btn-shine px-6 py-3.5 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-sm inline-flex items-center gap-2 transition-colors"
        >
          <span>Get a Free Store Audit</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
