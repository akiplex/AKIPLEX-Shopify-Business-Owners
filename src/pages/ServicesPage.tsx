import React, { useState } from 'react';
import {
  ShoppingCart,
  LayoutTemplate,
  Zap,
  Mail,
  ShieldCheck,
  Search,
  Target,
  CreditCard,
  TrendingUp,
  Package,
  ArrowRight,
  CheckCircle2,
  Clock,
  Tag,
} from 'lucide-react';
import { PageRoute } from '../types';
import { SERVICES_DATA, PACKAGES_DATA } from '../data/mockData';
import { HOURLY_RATE_DISPLAY, PRICING_DISCLAIMER } from '../constants/site';
import { SeoHead } from '../components/SeoHead';

interface ServicesPageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onSelectServiceForQuote,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Ecommerce', 'Conversion', 'Performance', 'Marketing', 'Growth'];

  const filteredServices =
    selectedCategory === 'All'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((s) => s.category === selectedCategory);

  const handleQuoteClick = (title: string) => {
    onSelectServiceForQuote(title);
    onNavigate('contact');
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShoppingCart':
        return <ShoppingCart className="w-6 h-6" aria-hidden="true" />;
      case 'LayoutTemplate':
        return <LayoutTemplate className="w-6 h-6" aria-hidden="true" />;
      case 'Zap':
        return <Zap className="w-6 h-6" aria-hidden="true" />;
      case 'Mail':
        return <Mail className="w-6 h-6" aria-hidden="true" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6" aria-hidden="true" />;
      case 'Search':
        return <Search className="w-6 h-6" aria-hidden="true" />;
      case 'Target':
        return <Target className="w-6 h-6" aria-hidden="true" />;
      case 'CreditCard':
        return <CreditCard className="w-6 h-6" aria-hidden="true" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6" aria-hidden="true" />;
      case 'Package':
      default:
        return <Package className="w-6 h-6" aria-hidden="true" />;
    }
  };

  return (
    <div className="pt-12 pb-20 max-w-[1200px] mx-auto px-4 sm:px-6 space-y-16">
      <SeoHead
        metadata={{
          title: 'Shopify & Ecommerce Services & Pricing | AKIPLEX Technologies',
          description:
            'Explore Shopify store design, redesign, conversion optimization, speed optimization, SEO, paid ads setup, and growth packages by Samson A.',
          canonicalUrl: 'https://akiplextechnologies.com/services',
          schemaType: 'Service',
        }}
      />

      {/* Packages Overview */}
      <section className="space-y-8">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
            Packages &amp; Pricing
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
            Transparent Shopify Services &amp; Growth Packages
          </h1>
          <p className="text-base text-[#CBD5E1] leading-relaxed">
            Clear starting prices built around practical Shopify improvements, whether you need a single fix, a full store build, or monthly optimization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PACKAGES_DATA.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-2xl p-6 flex flex-col justify-between space-y-6 transition-colors ${
                pkg.popular
                  ? 'bg-[#121826] border-2 border-[#A3E635] shadow-[0_12px_36px_rgba(163,230,53,0.12)]'
                  : 'bg-[#121826] border border-white/[0.08] hover:border-[#A3E635]/40'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-[#F8FAFC]">{pkg.name}</h2>
                  {pkg.popular && (
                    <span className="px-2.5 py-1 rounded-lg bg-[#A3E635] text-[#0B0F17] text-[11px] font-bold whitespace-nowrap">
                      Most Popular
                    </span>
                  )}
                </div>

                <div className="text-2xl font-extrabold text-[#A3E635] tabular-nums">
                  {pkg.price}
                </div>

                <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                  {pkg.description}
                </p>

                <ul className="space-y-2 pt-2 border-t border-white/[0.08]">
                  {pkg.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-[#CBD5E1]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#34D399] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleQuoteClick(pkg.name)}
                className={`btn-shine w-full py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors ${
                  pkg.popular
                    ? 'bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17]'
                    : 'bg-[#0B0F17] hover:bg-[#A3E635] text-[#F8FAFC] hover:text-[#0B0F17] border border-white/[0.12]'
                }`}
              >
                <span>{pkg.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-4 rounded-xl bg-[#121826] border border-white/[0.08] text-xs text-[#CBD5E1]">
          <span>{PRICING_DISCLAIMER}</span>
          <span className="font-semibold text-[#F8FAFC] whitespace-nowrap">
            Hourly Rate: <span className="text-[#A3E635]">{HOURLY_RATE_DISPLAY}</span>
          </span>
        </div>
      </section>

      {/* Individual Services Breakdown */}
      <section className="space-y-8">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
            Individual Services
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
            Specialized Shopify &amp; Ecommerce Services
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#A3E635] text-[#0B0F17]'
                    : 'bg-[#121826] text-[#CBD5E1] hover:text-[#F8FAFC] border border-white/[0.08]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="p-6 sm:p-10 rounded-2xl bg-[#121826] border border-white/[0.08] hover:border-[#A3E635]/40 transition-colors grid grid-cols-1 lg:grid-cols-3 gap-8 items-start"
            >
              <div className="lg:col-span-2 space-y-5">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-[#A3E635]/10 text-[#A3E635]">
                    {renderIcon(service.iconName)}
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#A3E635]">
                      {service.category}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  {service.fullDesc}
                </p>

                <div className="space-y-2.5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]">
                    Key Deliverables
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {service.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-[#CBD5E1]">
                        <CheckCircle2 className="w-4 h-4 text-[#A3E635] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-[#CBD5E1] pt-1">
                  {service.techStack.map((tech, i) => (
                    <React.Fragment key={i}>
                      <span className="text-[#F8FAFC]">{tech}</span>
                      {i < service.techStack.length - 1 && (
                        <span className="text-white/20" aria-hidden="true">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#0B0F17] border border-white/[0.08] space-y-5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-[#CBD5E1]">
                    <Tag className="w-4 h-4 text-[#A3E635]" aria-hidden="true" />
                    <span>Starting Price</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tabular-nums">
                    {service.startingPrice}
                  </div>
                  {service.priceNote && (
                    <div className="text-xs text-[#CBD5E1]">{service.priceNote}</div>
                  )}
                </div>

                <div className="pt-4 border-t border-white/[0.08] text-xs text-[#CBD5E1] flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#34D399]" aria-hidden="true" />
                  <span>Estimated Timeline: <strong className="text-[#F8FAFC]">{service.timeline}</strong></span>
                </div>

                <button
                  type="button"
                  onClick={() => handleQuoteClick(service.title)}
                  className="btn-shine w-full py-3.5 px-4 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Get a Free Store Audit</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-[#CBD5E1] text-center">
          {PRICING_DISCLAIMER} Hourly rate: {HOURLY_RATE_DISPLAY}.
        </p>
      </section>
    </div>
  );
};
