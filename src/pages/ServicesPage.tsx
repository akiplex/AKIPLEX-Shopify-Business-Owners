import React, { useState } from 'react';
import {
  ShoppingCart,
  Palette,
  TrendingUp,
  Search,
  Mail,
  Target,
  CreditCard,
  Zap,
  Route,
  Bot,
  ArrowRight,
  CheckCircle2,
  Clock,
  Tag,
} from 'lucide-react';
import { PageRoute } from '../types';
import { SERVICES_DATA } from '../data/mockData';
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

  const categories = ['All', 'Ecommerce', 'Growth', 'Marketing', 'Engineering', 'Design', 'Artificial Intelligence'];

  const filteredServices = selectedCategory === 'All'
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
      case 'Palette':
        return <Palette className="w-6 h-6" aria-hidden="true" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6" aria-hidden="true" />;
      case 'Search':
        return <Search className="w-6 h-6" aria-hidden="true" />;
      case 'Mail':
        return <Mail className="w-6 h-6" aria-hidden="true" />;
      case 'Target':
        return <Target className="w-6 h-6" aria-hidden="true" />;
      case 'CreditCard':
        return <CreditCard className="w-6 h-6" aria-hidden="true" />;
      case 'Zap':
        return <Zap className="w-6 h-6" aria-hidden="true" />;
      case 'Route':
        return <Route className="w-6 h-6" aria-hidden="true" />;
      case 'Bot':
      default:
        return <Bot className="w-6 h-6" aria-hidden="true" />;
    }
  };

  return (
    <div className="pt-12 pb-20 max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
      <SeoHead
        metadata={{
          title: 'Shopify & Ecommerce Services | AKIPLEX Technologies',
          description:
            'Explore Shopify store design, redesign, conversion rate optimization (CRO), technical SEO, Klaviyo automation, and payment gateway setup by Akinpelu Samson.',
          canonicalUrl: 'https://akiplextechnologies.com/services',
          schemaType: 'Service',
        }}
      />

      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
          Services & Pricing
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
          Shopify & Ecommerce Growth Capabilities
        </h1>
        <p className="text-base text-[#94A3B8] leading-relaxed">
          Clear, honest project pricing and practical execution designed to make your Shopify store faster, easier to trust, and built to convert.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#A3E635] text-[#0B0F17]'
                  : 'bg-[#121826] text-[#94A3B8] hover:text-[#F8FAFC] border border-white/[0.08]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-8">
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
                  <h2 className="text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                    {service.title}
                  </h2>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                {service.fullDesc}
              </p>

              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]">
                  Key Deliverables
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {service.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-[#94A3B8]">
                      <CheckCircle2 className="w-4 h-4 text-[#A3E635] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8] pt-1">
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
                <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                  <Tag className="w-4 h-4 text-[#A3E635]" aria-hidden="true" />
                  <span>Starting Investment</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tabular-nums">
                  {service.startingPrice}
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] text-xs text-[#94A3B8] flex items-center gap-2">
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
    </div>
  );
};
