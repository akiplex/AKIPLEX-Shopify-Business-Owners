import React, { useState } from 'react';
import { ArrowRight, Zap, ShieldCheck, Sparkles, Code2, Bot, Smartphone, Globe, ChevronRight, CheckCircle2, Star, Search, Plus, Minus, Calculator, Layers, Cpu, ShoppingCart, CreditCard, TrendingUp, ExternalLink } from 'lucide-react';
import { PageRoute, CaseStudy } from '../types';
import { SERVICES_DATA, PORTFOLIO_DATA, TESTIMONIALS_DATA, FAQ_DATA, DELIVERY_STEPS } from '../data/mockData';
import { OptimizedImage } from '../components/OptimizedImage';
import { SeoHead } from '../components/SeoHead';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCaseStudy: (caseStudy: CaseStudy) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectCaseStudy,
}) => {
  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState<string>('faq-1');
  const [faqSearch, setFaqSearch] = useState<string>('');

  // Interactive ROI Calculator State
  const [manualHours, setManualHours] = useState<number>(25);
  const [hourlyRate, setHourlyRate] = useState<number>(65);

  const annualManualCost = manualHours * hourlyRate * 52;
  const annualAiCost = Math.round(annualManualCost * 0.2); // 80% reduction
  const annualSavings = annualManualCost - annualAiCost;

  const filteredFaqs = FAQ_DATA.filter(
    (faq) =>
      faq.question.toLowerCase().includes(faqSearch.toLowerCase()) ||
      faq.answer.toLowerCase().includes(faqSearch.toLowerCase())
  );

  return (
    <div className="space-y-24 pb-20">
      <SeoHead
        metadata={{
          title: 'Akiplex Technologies | AI, Web & Cloud Engineering Agency',
          description:
            'Akiplex Technologies crafts high-speed digital products, cross-platform mobile apps, cloud infrastructure, and autonomous AI automation systems.',
          canonicalUrl: 'https://akiplextechnologies.lovable.app/',
        }}
      />

      {/* HERO SECTION - Ram Maheshwari & ThrillX Design Style */}
      <section className="relative pt-12 sm:pt-16 pb-20 overflow-hidden">
        {/* Glowing backdrop circles */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-tr from-blue-600/15 via-indigo-600/10 to-cyan-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#A6CF03]/10 text-[#A6CF03] border border-[#A6CF03]/30 text-xs font-extrabold">
            <span className="w-2.5 h-2.5 rounded-full bg-[#A6CF03] animate-pulse" />
            <span>Available for freelance & full-time work</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.1] max-w-5xl mx-auto">
            HEY, I'M <span className="bg-gradient-to-r from-[#A6CF03] via-lime-300 to-emerald-400 bg-clip-text text-transparent">AKINPELU SAMSON</span>
          </h1>

          {/* Subtitle / Core Tagline */}
          <div className="space-y-3 max-w-3xl mx-auto">
            <p className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Stores that turn clicks into revenue, not just traffic.
            </p>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              Founder & CEO of <strong className="text-white">Akiplex Technologies</strong>. I build high-converting Shopify stores, execute data-driven ecommerce growth strategies, and architect custom digital experiences that generate sustainable revenue.
            </p>
          </div>

          {/* Social Links Pill Bar - Inspired by Ram Maheshwari */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="https://www.fiverr.com/akinpelu_segunn"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-xs flex items-center gap-2 hover:bg-emerald-500/20 transition-all"
            >
              <Star className="w-4 h-4 fill-emerald-400 text-emerald-400" />
              Fiverr Profile
            </a>
            <a
              href="https://www.behance.net/akiplex"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-xl bg-[#A6CF03]/10 border border-[#A6CF03]/30 text-[#A6CF03] font-bold text-xs flex items-center gap-2 hover:bg-[#A6CF03]/20 transition-all"
            >
              <Layers className="w-4 h-4 text-[#A6CF03]" />
              Behance Portfolio
            </a>
            <a
              href="https://www.instagram.com/akiplex"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 font-bold text-xs flex items-center gap-2 hover:bg-purple-500/20 transition-all"
            >
              <Zap className="w-4 h-4 text-purple-400" />
              Instagram @akiplex
            </a>
          </div>

          {/* Action CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 rounded-2xl bg-[#A6CF03] hover:bg-[#B8E000] text-black font-extrabold text-sm flex items-center gap-3 shadow-xl shadow-[#A6CF03]/25 hover:scale-[1.02] transition-all"
            >
              Start Project Inquiry
              <ArrowRight className="w-4 h-4 text-black" />
            </button>

            <button
              onClick={() => onNavigate('calculator')}
              className="px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm border border-slate-700 flex items-center gap-3 shadow-md hover:scale-[1.02] transition-all"
            >
              <Calculator className="w-4 h-4 text-[#A6CF03]" />
              Estimate Project Cost
            </button>
          </div>

          {/* Trust Badges */}
          <div className="pt-12 flex flex-wrap items-center justify-center gap-8 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest border-t border-slate-200/60 dark:border-slate-800/60 max-w-4xl mx-auto">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Shopify 2.0 Expert
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Conversion Optimization (CRO)
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Data Driven Growth
            </span>
          </div>
        </div>
      </section>

      {/* FOUNDER SPOTLIGHT SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 text-white p-8 md:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Subtle cover image background glow */}
          <div className="absolute inset-0 opacity-15 pointer-events-none">
            <OptimizedImage
              src="https://res.cloudinary.com/fcxahwnk/image/upload/v1786025652/Akinplex_pjuxkp.png"
              alt="Cover Photo Banner"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Left Founder Photo */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative group w-full max-w-xs">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#A6CF03] via-emerald-400 to-cyan-400 rounded-2xl blur opacity-50 group-hover:opacity-90 transition duration-500" />
              <div className="relative rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 p-4">
                <OptimizedImage
                  src="https://res.cloudinary.com/fcxahwnk/image/upload/v1785938656/ME_d3zcdi.png"
                  alt="Akinpelu Samson - Founder & CEO"
                  className="w-full h-80 object-contain object-top rounded-xl"
                />
                <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent text-center">
                  <div className="font-extrabold text-sm text-white">Akinpelu Samson</div>
                  <div className="text-[11px] text-[#A6CF03] font-bold">Founder & CEO</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-7 space-y-5 relative">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-cyan-300 border border-cyan-400/30">
              <Sparkles className="w-3.5 h-3.5" /> Founder & CEO Profile
            </div>

            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Empowering Online Brands Through Technology, Commerce & Growth
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Hi, I'm <strong>Akinpelu Samson</strong>. I specialize in Shopify store design & development, ecommerce strategy, conversion optimization, and business automation. At Akiplex Technologies, we turn ambitious ideas into high performing online assets.
            </p>

            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-300">
              <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400">Shopify Development</span>
              <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-emerald-400">Ecommerce Growth</span>
              <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-blue-400">Conversion Optimization</span>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigate('about')}
                className="px-6 py-3 rounded-xl bg-[#A6CF03] hover:bg-[#B8E000] text-black font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-[#A6CF03]/20 transition-all"
              >
                Read Full Story
                <ArrowRight className="w-4 h-4 text-black" />
              </button>
              <a
                href="https://www.fiverr.com/akinpelu_segunn"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs flex items-center gap-2 shadow-lg transition-all"
              >
                <Star className="w-3.5 h-3.5 fill-black text-black" />
                Fiverr Profile
              </a>
              <a
                href="https://www.instagram.com/akiplex"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-2 border border-slate-700 transition-all"
              >
                @akiplex
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* METRICS COUNTER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 p-8 rounded-3xl bg-slate-950 text-white border border-slate-800 shadow-2xl">
          <div className="text-center p-4 border-r border-slate-800/80 last:border-none">
            <div className="text-3xl sm:text-5xl font-black text-blue-400 tracking-tight">120+</div>
            <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-2">
              Enterprise Solutions
            </div>
          </div>
          <div className="text-center p-4 border-r border-slate-800/80 last:border-none">
            <div className="text-3xl sm:text-5xl font-black text-cyan-400 tracking-tight">3.5x</div>
            <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-2">
              Average Speed Increase
            </div>
          </div>
          <div className="text-center p-4 border-r border-slate-800/80 last:border-none">
            <div className="text-3xl sm:text-5xl font-black text-emerald-400 tracking-tight">99.9%</div>
            <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-2">
              SLA Uptime Guarantee
            </div>
          </div>
          <div className="text-center p-4">
            <div className="text-3xl sm:text-5xl font-black text-amber-400 tracking-tight">$45M+</div>
            <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-2">
              Client Value Unlocked
            </div>
          </div>
        </div>
      </section>

      {/* CORE SOLUTIONS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#A6CF03]">
              Engineering Expertise
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Comprehensive Technology Solutions
            </h2>
            <p className="text-sm text-slate-300">
              From full-stack web applications to custom generative AI automation, we build scalable software systems designed for enterprise performance.
            </p>
          </div>

          <button
            onClick={() => onNavigate('services')}
            className="px-5 py-2.5 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white flex items-center gap-2 self-start md:self-auto transition-colors"
          >
            Explore All 6 Services
            <ChevronRight className="w-4 h-4 text-[#A6CF03]" />
          </button>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="p-8 rounded-3xl bg-slate-900 border border-slate-800 hover:border-[#A6CF03]/50 shadow-md hover:shadow-2xl transition-all group flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#A6CF03]/10 text-[#A6CF03] flex items-center justify-center group-hover:scale-110 transition-transform">
                  {service.iconName === 'Globe' && <Globe className="w-6 h-6" />}
                  {service.iconName === 'Bot' && <Bot className="w-6 h-6" />}
                  {service.iconName === 'Smartphone' && <Smartphone className="w-6 h-6" />}
                  {service.iconName === 'ShoppingCart' && <Code2 className="w-6 h-6" />}
                  {service.iconName === 'Palette' && <Sparkles className="w-6 h-6" />}
                  {service.iconName === 'Server' && <Cpu className="w-6 h-6" />}
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-[#A6CF03] transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {service.shortDesc}
                </p>

                <div className="space-y-2 pt-2">
                  {service.features.slice(0, 3).map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#A6CF03] flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400">
                  From {service.startingPrice}
                </span>
                <button
                  onClick={() => onNavigate('services')}
                  className="text-xs font-bold text-[#A6CF03] flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                >
                  Learn More <ArrowRight className="w-3.5 h-3.5 text-[#A6CF03]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW WE WORK SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#A6CF03]">
            OUR PROCESS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
            How we work
          </h2>
          <p className="text-base sm:text-xl font-medium text-slate-200">
            A four-step path to more revenue
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-7 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 hover:border-[#A6CF03]/50 shadow-md hover:shadow-xl transition-all">
            <div className="text-3xl font-black text-[#A6CF03]">01</div>
            <h3 className="font-bold text-xl text-white">Audit</h3>
            <p className="text-xs text-slate-200 leading-relaxed font-normal">
              We start with your data including traffic, checkout drop-off, and product mix to identify the real bottleneck.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 hover:border-[#A6CF03]/50 shadow-md hover:shadow-xl transition-all">
            <div className="text-3xl font-black text-[#A6CF03]">02</div>
            <h3 className="font-bold text-xl text-white">Design</h3>
            <p className="text-xs text-slate-200 leading-relaxed font-normal">
              Wireframe to high-fidelity store design built around the buying decision, not decoration.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 hover:border-[#A6CF03]/50 shadow-md hover:shadow-xl transition-all">
            <div className="text-3xl font-black text-[#A6CF03]">03</div>
            <h3 className="font-bold text-xl text-white">Build</h3>
            <p className="text-xs text-slate-200 leading-relaxed font-normal">
              Shopify build, payment gateway, automation and analytics wired so nothing breaks after launch.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 hover:border-[#A6CF03]/50 shadow-md hover:shadow-xl transition-all">
            <div className="text-3xl font-black text-[#A6CF03]">04</div>
            <h3 className="font-bold text-xl text-white">Scale</h3>
            <p className="text-xs text-slate-200 leading-relaxed font-normal">
              Post-launch CRO, SEO and lifecycle marketing to compound growth over time.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURED CASE STUDIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-[#A6CF03]/20 text-[#A6CF03] border border-[#A6CF03]/40">
              <Sparkles className="w-3.5 h-3.5" /> Proven Results
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Featured Case Studies
            </h2>
            <p className="text-sm sm:text-base text-slate-100 font-medium">
              Explore how we helped industry leaders transform legacy systems into high-speed digital engines.
            </p>
          </div>

          <button
            onClick={() => onNavigate('portfolio')}
            className="px-5 py-2.5 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white flex items-center gap-2 self-start md:self-auto transition-colors"
          >
            View All Projects
            <ChevronRight className="w-4 h-4 text-[#A6CF03]" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PORTFOLIO_DATA.map((study) => (
            <div
              key={study.id}
              onClick={() => onSelectCaseStudy(study)}
              className="rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-[#A6CF03]/60 shadow-md hover:shadow-2xl transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Project Mockup Display Cover Photo */}
                <div className="relative h-64 sm:h-72 w-full bg-slate-950 overflow-hidden border-b border-slate-800/80 group-hover:border-[#A6CF03]/50 transition-colors">
                  {/* Browser Mockup Window Header Bar */}
                  <div className="absolute top-0 inset-x-0 z-20 h-7.5 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 px-3 flex items-center justify-between pointer-events-none">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <div className="w-2 h-2 rounded-full bg-rose-500/80 flex-shrink-0" />
                      <div className="w-2 h-2 rounded-full bg-amber-500/80 flex-shrink-0" />
                      <div className="w-2 h-2 rounded-full bg-emerald-500/80 flex-shrink-0" />
                      <span className="ml-1.5 text-[9px] font-mono text-slate-200 font-semibold truncate max-w-[150px] sm:max-w-[200px]">
                        {study.storeUrl || `https://akiplex.com/${study.id}`}
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[8px] font-extrabold bg-[#A6CF03] text-black uppercase tracking-wider flex-shrink-0 shadow-sm">
                      Store: {study.storeName || study.client}
                    </span>
                  </div>

                  {/* Project Mockup Image Display - Perfectly fitted */}
                  <div className="w-full h-full pt-7.5 relative overflow-hidden bg-slate-950 flex items-center justify-center">
                    <OptimizedImage
                      src={study.imageUrl}
                      alt={`${study.title} Mockup`}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Subtle hover overlay */}
                    <div className="absolute inset-0 pt-7.5 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
                  </div>

                  {/* Industry Badge */}
                  <div className="absolute bottom-2.5 left-2.5 z-20 pointer-events-none">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-slate-950/90 text-white backdrop-blur-md border border-slate-800 shadow-md">
                      {study.industry}
                    </span>
                  </div>
                </div>

                <div className="p-6 md:p-8 space-y-4">
                  <h3 className="font-bold text-xl text-white group-hover:text-[#A6CF03] transition-colors line-clamp-2">
                    {study.title}
                  </h3>
                  <p className="text-sm text-slate-100 line-clamp-2 leading-relaxed font-normal">
                    {study.summary}
                  </p>

                  {/* High-visibility Results Key Metric Ribbon */}
                  <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800/90 flex items-center justify-between gap-3">
                    <div className="space-y-0.5 min-w-0">
                      <div className="text-sm sm:text-base font-black text-[#A6CF03]">
                        {study.results[0].value}
                      </div>
                      <div className="text-[11px] font-bold text-slate-100 uppercase tracking-wider truncate">
                        {study.results[0].label}
                      </div>
                    </div>
                    <span className="text-xs font-bold text-slate-100 group-hover:text-[#A6CF03] group-hover:translate-x-0.5 transition-all flex items-center gap-1 flex-shrink-0">
                      Read Story <ArrowRight className="w-3.5 h-3.5 text-[#A6CF03]" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT WE DO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#A6CF03]">
            OUR CORE SERVICES
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
            WHAT WE DO
          </h2>
          <p className="text-base sm:text-xl font-medium text-slate-200">
            Bad design is expensive. We build the version that sells.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Shopify Store Design */}
          <div className="p-7 rounded-3xl bg-slate-900 border border-slate-800 space-y-5 hover:border-[#A6CF03]/50 shadow-md hover:shadow-2xl transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-[#A6CF03]/10 text-[#A6CF03]">
                  <ShoppingCart className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
                  From $300
                </span>
              </div>
              <h3 className="font-bold text-xl text-white group-hover:text-[#A6CF03] transition-colors">
                Shopify Store Design
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Custom, fast Shopify stores built around how your buyers actually shop, not a recycled theme.
              </p>
              <ul className="space-y-2 pt-2 border-t border-slate-800">
                <li className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#A6CF03] flex-shrink-0" /> Theme customisation
                </li>
                <li className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#A6CF03] flex-shrink-0" /> Product page systems
                </li>
                <li className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#A6CF03] flex-shrink-0" /> Speed & mobile UX
                </li>
              </ul>
            </div>
            <button
              onClick={() => onNavigate('contact')}
              className="w-full mt-4 py-3 px-4 rounded-xl bg-[#A6CF03] hover:bg-[#B8E000] text-black font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-[#A6CF03]/20"
            >
              Get Started <ArrowRight className="w-3.5 h-3.5 text-black" />
            </button>
          </div>

          {/* Ecommerce Gateway Setup */}
          <div className="p-7 rounded-3xl bg-slate-900 border border-slate-800 space-y-5 hover:border-[#A6CF03]/50 shadow-md hover:shadow-2xl transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400">
                  <CreditCard className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
                  From $150
                </span>
              </div>
              <h3 className="font-bold text-xl text-white group-hover:text-[#A6CF03] transition-colors">
                Ecommerce Gateway Setup
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Get paid anywhere. Stripe and third-party gateway setup for merchants in restricted regions.
              </p>
              <ul className="space-y-2 pt-2 border-t border-slate-800">
                <li className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#A6CF03] flex-shrink-0" /> Stripe & alternatives
                </li>
                <li className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#A6CF03] flex-shrink-0" /> Payout structuring
                </li>
                <li className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#A6CF03] flex-shrink-0" /> Checkout trust
                </li>
              </ul>
            </div>
            <button
              onClick={() => onNavigate('contact')}
              className="w-full mt-4 py-3 px-4 rounded-xl bg-[#A6CF03] hover:bg-[#B8E000] text-black font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-[#A6CF03]/20"
            >
              Get Started <ArrowRight className="w-3.5 h-3.5 text-black" />
            </button>
          </div>

          {/* Conversion Optimisation */}
          <div className="p-7 rounded-3xl bg-slate-900 border border-slate-800 space-y-5 hover:border-[#A6CF03]/50 shadow-md hover:shadow-2xl transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-bold">
                  Project based
                </span>
              </div>
              <h3 className="font-bold text-xl text-white group-hover:text-[#A6CF03] transition-colors">
                Conversion Optimisation
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                We audit the funnel, find where revenue leaks, and rebuild the pages that cost you the most.
              </p>
              <ul className="space-y-2 pt-2 border-t border-slate-800">
                <li className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#A6CF03] flex-shrink-0" /> CRO audit
                </li>
                <li className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#A6CF03] flex-shrink-0" /> A/B ready layouts
                </li>
                <li className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#A6CF03] flex-shrink-0" /> Analytics wiring
                </li>
              </ul>
            </div>
            <button
              onClick={() => onNavigate('contact')}
              className="w-full mt-4 py-3 px-4 rounded-xl bg-[#A6CF03] hover:bg-[#B8E000] text-black font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-[#A6CF03]/20"
            >
              Get Started <ArrowRight className="w-3.5 h-3.5 text-black" />
            </button>
          </div>

          {/* Automation & SEO */}
          <div className="p-7 rounded-3xl bg-slate-900 border border-slate-800 space-y-5 hover:border-[#A6CF03]/50 shadow-md hover:shadow-2xl transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400">
                  <Zap className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/30 text-xs font-bold">
                  Retainer
                </span>
              </div>
              <h3 className="font-bold text-xl text-white group-hover:text-[#A6CF03] transition-colors">
                Automation & SEO
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Email/SMS flows and buyer-intent SEO that keep orders coming in between campaigns.
              </p>
              <ul className="space-y-2 pt-2 border-t border-slate-800">
                <li className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#A6CF03] flex-shrink-0" /> Klaviyo flows
                </li>
                <li className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#A6CF03] flex-shrink-0" /> Technical SEO
                </li>
                <li className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#A6CF03] flex-shrink-0" /> Content that ranks
                </li>
              </ul>
            </div>
            <button
              onClick={() => onNavigate('contact')}
              className="w-full mt-4 py-3 px-4 rounded-xl bg-[#A6CF03] hover:bg-[#B8E000] text-black font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-[#A6CF03]/20"
            >
              Get Started <ArrowRight className="w-3.5 h-3.5 text-black" />
            </button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 overflow-hidden">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#A6CF03]">
            Client Feedback
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Trusted By Technical Founders & Executives
          </h2>
          <p className="text-xs text-slate-400 font-medium">
            (Hover over reviews to pause scrolling)
          </p>
        </div>

        {/* Animated Infinite Marquee Container moving left-to-right */}
        <div className="relative w-full overflow-hidden py-4">
          {/* Gradient overlay fades */}
          <div className="absolute top-0 bottom-0 left-0 w-16 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-16 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee-right flex gap-6">
            {[...TESTIMONIALS_DATA, ...TESTIMONIALS_DATA].map((t, idx) => (
              <div
                key={`${t.id}-${idx}`}
                className="w-[320px] sm:w-[380px] p-6 sm:p-7 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl hover:border-[#A6CF03]/50 space-y-5 flex flex-col justify-between flex-shrink-0 transition-all hover:scale-[1.02]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#A6CF03]/10 text-[#A6CF03] border border-[#A6CF03]/20 uppercase tracking-wider">
                      {t.industry}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 italic leading-relaxed font-medium">
                    "{t.quote}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                  <OptimizedImage
                    src={t.avatar}
                    alt={t.author}
                    className="w-10 h-10 rounded-full object-cover border border-slate-700"
                  />
                  <div>
                    <div className="text-xs font-extrabold text-white">
                      {t.author}
                    </div>
                    <div className="text-[11px] text-slate-400 font-semibold">
                      {t.role}, <span className="text-[#A6CF03]">{t.company}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VERIFIED REVIEWS & PUBLIC BUSINESS SHOWCASE SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 border border-slate-800 space-y-8 relative overflow-hidden">
          {/* Subtle ambient lighting */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#00b67a]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="text-center space-y-3 max-w-2xl mx-auto relative z-10">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#A6CF03]">
              Verified Reputation & Ratings
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Share Your Experience & Explore Our Verified Presence
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              We value transparent collaboration. Drop us a review on Trustpilot or explore our verified business profile on Google Search.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
            {/* Trustpilot Review Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-[#00b67a]/60 transition-all group flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {/* Trustpilot Brand Indicator */}
                    <div className="w-8 h-8 rounded-lg bg-[#00b67a] flex items-center justify-center text-black font-black text-base shadow-md shadow-[#00b67a]/30">
                      ★
                    </div>
                    <div>
                      <span className="font-extrabold text-white text-base tracking-tight">
                        Trustpilot
                      </span>
                      <span className="block text-[11px] text-emerald-400 font-semibold">
                        Verified Business Reviews
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-5 h-5 rounded bg-[#00b67a] flex items-center justify-center text-white text-[11px] font-bold">
                        ★
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white group-hover:text-[#00b67a] transition-colors">
                    Have you worked with Akiplex Technologies?
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    Your feedback helps us continuously refine our Shopify development, CRO frameworks, and client support. Drop your honest review on Trustpilot.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://www.trustpilot.com/review/akiplextechnologies.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full py-3.5 px-6 rounded-xl bg-[#00b67a] hover:bg-[#00c987] text-black font-extrabold text-xs gap-2 transition-all shadow-lg shadow-[#00b67a]/20"
                >
                  <Star className="w-4 h-4 fill-black text-black" />
                  Leave a Review on Trustpilot
                  <ExternalLink className="w-3.5 h-3.5 text-black" />
                </a>
              </div>
            </div>

            {/* Google Business Profile Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-blue-500/60 transition-all group flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {/* Google Icon / Brand */}
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center font-bold text-sm shadow-md">
                      <span className="text-blue-500 font-black">G</span>
                    </div>
                    <div>
                      <span className="font-extrabold text-white text-base tracking-tight">
                        Google Business Profile
                      </span>
                      <span className="block text-[11px] text-blue-400 font-semibold">
                        Knowledge Panel & Search
                      </span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase tracking-wider">
                    Official Entity
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                    Akiplex Technologies on Google
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    Explore our official Google listing, service catalog, verified entity credentials, and business insights on Google Search.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://www.google.com/search?q=Akiplex+Technologies&stick=H4sIAAAAAAAA_-NgU1I1qDA0MDG3MDVMtrSwSDFKNTC2AgqZmxkbWJgYGqalphiaGxksYhVxzM4syEmtUAhJTc7Iy8_JT89MLQYArP7oy0AAAAA&hl=en&mat=CYAyHu3G7lToElcBa0lj__NxsMz1LjHIgC-OWuT4IqyDf9I4Er_2DKNOxhLaWCk1sBu9yJD74tGrKIGoXHYpSAnvoiCkP8Rpwr3bWZruau--99MVUPUkxHJ6u1_0lQhCR2s&authuser=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full py-3.5 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs gap-2 transition-all shadow-lg shadow-blue-600/20"
                >
                  <Globe className="w-4 h-4 text-white" />
                  View Business on Google
                  <ExternalLink className="w-3.5 h-3.5 text-white" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#A6CF03]">
            Got Questions?
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Everything you need to know about our Shopify development, ecommerce growth strategy, and digital solutions.
          </p>
        </div>

        {/* Search bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#A6CF03] absolute left-4 top-3.5" />
          <input
            type="text"
            value={faqSearch}
            onChange={(e) => setFaqSearch(e.target.value)}
            placeholder="Search questions (e.g., Shopify, redesign, sales, process, support)..."
            className="w-full py-3.5 pl-11 pr-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#A6CF03] transition-colors shadow-inner"
          />
        </div>

        {/* Accordions */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden transition-all hover:border-slate-700"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? '' : faq.id)}
                  className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 focus:outline-none hover:bg-slate-800/40 transition-colors"
                >
                  <span className="font-bold text-sm text-white flex items-center gap-2">
                    <span className="text-[#A6CF03] font-mono text-xs">•</span> {faq.question}
                  </span>
                  {isOpen ? (
                    <Minus className="w-4 h-4 text-[#A6CF03] flex-shrink-0" />
                  ) : (
                    <Plus className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-xs text-slate-200 leading-relaxed font-normal border-t border-slate-800/80 pt-3.5 bg-slate-950/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* FINAL CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-10 md:p-16 rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-slate-900 text-white text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-cyan-400/20 rounded-full blur-2xl pointer-events-none" />

          <h2 className="text-3xl md:text-5xl font-black tracking-tight max-w-3xl mx-auto leading-tight">
            Ready to fix what your store is losing?
          </h2>
          <p className="text-sm md:text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Tell us about the brand, the traffic, and the goal. You get a straight answer on what to fix first and what it takes.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 rounded-2xl bg-[#A6CF03] hover:bg-[#B8E000] text-black font-extrabold text-xs sm:text-sm shadow-xl shadow-[#A6CF03]/30 transition-all flex items-center gap-2 transform hover:scale-105"
            >
              Book a project call
              <ArrowRight className="w-4 h-4 text-black" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
