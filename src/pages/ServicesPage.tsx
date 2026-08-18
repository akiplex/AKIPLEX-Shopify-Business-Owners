import React, { useState } from 'react';
import { Globe, Bot, Smartphone, ShoppingCart, Palette, Server, ArrowRight, CheckCircle2, Clock, Tag } from 'lucide-react';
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

  const categories = ['All', 'Ecommerce', 'Growth', 'Marketing', 'Engineering', 'Artificial Intelligence', 'Design'];

  const filteredServices = selectedCategory === 'All'
    ? SERVICES_DATA
    : SERVICES_DATA.filter((s) => s.category === selectedCategory);

  const handleQuoteClick = (title: string) => {
    onSelectServiceForQuote(title);
    onNavigate('contact');
  };

  return (
    <div className="pt-10 sm:pt-14 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      <SeoHead
        metadata={{
          title: 'Engineering & AI Services | Akiplex Technologies',
          description:
            'Explore Akiplex Technologies full suite of software development services: Custom Web Architecture, Mobile Apps, Gemini AI Workflows, Cloud DevOps, and CRM Systems.',
          canonicalUrl: 'https://akiplextechnologies.lovable.app/services',
          schemaType: 'Service',
        }}
      />

      {/* Header Banner */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#A6CF03]/10 text-[#A6CF03] border border-[#A6CF03]/30">
          Tailored Technical Solutions
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Enterprise Software & AI Capabilities
        </h1>
        <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-medium">
          We combine cutting-edge technology stacks with clean architectural design principles to build fast, secure, and future-proof digital products.
        </p>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#A6CF03] text-black shadow-md shadow-[#A6CF03]/20'
                  : 'bg-slate-900 text-slate-200 hover:bg-slate-800 hover:text-white border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Services Cards */}
      <div className="space-y-12">
        {filteredServices.map((service, index) => (
          <div
            key={service.id}
            className={`p-8 md:p-12 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl hover:border-[#A6CF03]/40 transition-all grid grid-cols-1 lg:grid-cols-3 gap-8 items-start ${
              index % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            {/* Col 1 & 2: Details */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-[#A6CF03]/10 text-[#A6CF03]">
                  {service.iconName === 'Globe' && <Globe className="w-6 h-6" />}
                  {service.iconName === 'Bot' && <Bot className="w-6 h-6" />}
                  {service.iconName === 'Smartphone' && <Smartphone className="w-6 h-6" />}
                  {service.iconName === 'ShoppingCart' && <ShoppingCart className="w-6 h-6" />}
                  {service.iconName === 'Palette' && <Palette className="w-6 h-6" />}
                  {service.iconName === 'Server' && <Server className="w-6 h-6" />}
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#A6CF03]">
                    {service.category}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    {service.title}
                  </h2>
                </div>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed font-medium">
                {service.fullDesc}
              </p>

              {/* Feature Checklist */}
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  Key Capabilities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {service.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-200 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#A6CF03] flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Badges */}
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  Core Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {service.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-xl text-xs font-semibold bg-slate-800 text-slate-200 border border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Col 3: Pricing & Action Box */}
            <div className="p-6 md:p-8 rounded-2xl bg-slate-950 border border-slate-800 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Tag className="w-4 h-4 text-[#A6CF03]" />
                  <span>Starting Investment</span>
                </div>
                <div className="text-3xl font-extrabold text-white">
                  {service.startingPrice}
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-800 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <span>Estimated Delivery: <strong className="text-white">{service.timeline}</strong></span>
                </div>
              </div>

              <a
                href={`mailto:akiplextechnologies@gmail.com?cc=samson@hotdeal.space&subject=${encodeURIComponent(`Quote Request: ${service.title}`)}&body=${encodeURIComponent(`Hi Samson,\n\nI would like to request a project quote for: ${service.title}.\n\nEstimated timeline needed: ${service.timeline}\n\nProject details:\n`)}`}
                className="w-full py-3.5 px-4 rounded-xl bg-[#A6CF03] hover:bg-[#B8E000] text-black font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-[#A6CF03]/20 transition-all"
              >
                Request Quote For {service.title}
                <ArrowRight className="w-4 h-4 text-black" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
