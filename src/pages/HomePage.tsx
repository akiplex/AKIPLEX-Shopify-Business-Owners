import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Gauge,
  LayoutTemplate,
  MailCheck,
  ShieldCheck,
  SearchCheck,
  ShoppingCart,
  Palette,
  TrendingUp,
  Search,
  Mail,
  Target,
  CreditCard,
  Zap,
  Route,
  Package,
  Plus,
  Minus,
  ExternalLink,
  MessageCircle,
  Star,
  Globe,
} from 'lucide-react';
import { PageRoute, CaseStudy, ServiceItem } from '../types';
import {
  PROBLEM_SOLUTIONS,
  SERVICES_DATA,
  PACKAGES_DATA,
  PROCESS_STEPS,
  PORTFOLIO_DATA,
  TOOLS_MARQUEE,
  TESTIMONIALS_DATA,
  FAQ_DATA,
} from '../data/mockData';
import { OptimizedImage } from '../components/OptimizedImage';
import { SeoHead } from '../components/SeoHead';
import { ScrollReveal } from '../components/ScrollReveal';
import { MagneticButton } from '../components/MagneticButton';
import { ToolLogo } from '../components/ToolLogos';
import { FiverrReviewsCarousel } from '../components/FiverrReviewsCarousel';
import {
  BUSINESS_EMAIL,
  WHATSAPP_URL,
  WHATSAPP_NUMBER_DISPLAY,
  HOURLY_RATE_DISPLAY,
  PRICING_DISCLAIMER,
  FOUNDER_PORTRAIT_URL,
  FOUNDER_PORTRAIT_SRCSET,
  buildCloudinarySrcSet,
} from '../constants/site';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCaseStudy: (caseStudy: CaseStudy) => void;
  onSelectService: (service: ServiceItem) => void;
  onOpenAudit: (focus?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectCaseStudy,
  onSelectService,
  onOpenAudit,
}) => {
  // FAQ State (default 6 Shopify questions, expandable to all 15)
  const [openFaq, setOpenFaq] = useState<string>('faq-timeline');
  const [showAllFaqs, setShowAllFaqs] = useState<boolean>(false);

  // Process Timeline Scroll Progress
  const processSectionRef = useRef<HTMLElement>(null);
  const [processProgress, setProcessProgress] = useState<number>(0.25);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProcessProgress(1);
      return;
    }

    const handleScroll = () => {
      const el = processSectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const start = viewportH * 0.8;
      const end = viewportH * 0.25;
      const total = rect.height + (start - end);
      const current = start - rect.top;
      const ratio = Math.min(1, Math.max(0.1, current / Math.max(total * 0.65, 1)));
      setProcessProgress(ratio);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const visibleFaqs = showAllFaqs
    ? FAQ_DATA
    : FAQ_DATA.filter((faq) => faq.coreShopify);

  const renderProblemIcon = (iconName: string) => {
    switch (iconName) {
      case 'Gauge':
        return <Gauge className="w-5 h-5" aria-hidden="true" />;
      case 'LayoutTemplate':
        return <LayoutTemplate className="w-5 h-5" aria-hidden="true" />;
      case 'MailCheck':
        return <MailCheck className="w-5 h-5" aria-hidden="true" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5" aria-hidden="true" />;
      case 'SearchCheck':
      default:
        return <SearchCheck className="w-5 h-5" aria-hidden="true" />;
    }
  };

  const renderServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShoppingCart':
        return <ShoppingCart className="w-5 h-5" aria-hidden="true" />;
      case 'Palette':
        return <Palette className="w-5 h-5" aria-hidden="true" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5" aria-hidden="true" />;
      case 'Search':
        return <Search className="w-5 h-5" aria-hidden="true" />;
      case 'Mail':
        return <Mail className="w-5 h-5" aria-hidden="true" />;
      case 'Target':
        return <Target className="w-5 h-5" aria-hidden="true" />;
      case 'CreditCard':
        return <CreditCard className="w-5 h-5" aria-hidden="true" />;
      case 'Zap':
        return <Zap className="w-5 h-5" aria-hidden="true" />;
      case 'Route':
        return <Route className="w-5 h-5" aria-hidden="true" />;
      case 'Package':
      default:
        return <Package className="w-5 h-5" aria-hidden="true" />;
    }
  };

  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-[#0B0F17] text-[#F8FAFC]">
      <SeoHead
        metadata={{
          title: 'AKIPLEX Technologies | Shopify Developer & Ecommerce Growth Agency',
          description:
            'AKIPLEX Technologies by Samson A. — Founder & CEO, AKIPLEX Technologies, building fast, conversion-focused Shopify stores, technical SEO, and email automation for ecommerce brands worldwide.',
          canonicalUrl: 'https://akiplextechnologies.com/',
        }}
      />

      {/* 1. HERO SECTION (11% 48px square grid with radial mask + drifting 500px lime 30% & emerald 25% glow blobs + noise overlay) */}
      <section className="relative overflow-hidden bg-[#0B0F17] pt-16 pb-20 sm:pt-24 sm:pb-28">
        {/* Background Layer (z-0, always behind content, visible on mobile & desktop, active animation) */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {/* Square Grid (11% white opacity, 48px squares, radial edge fade) */}
          <div className="absolute inset-0 bg-square-grid" />

          {/* Two Slow-Drifting Blurred Glow Blobs (500px, blur 120px, 20s drift) */}
          <div className="animate-blob-one absolute -top-28 -left-24 sm:left-[12%] w-[500px] h-[500px] rounded-full bg-[#A3E635]/30 blur-[120px]" />
          <div className="animate-blob-two absolute top-1/4 -right-24 sm:right-[10%] w-[500px] h-[500px] rounded-full bg-[#34D399]/25 blur-[120px]" />

          {/* Subtle Noise Texture Overlay */}
          <div className="absolute inset-0 bg-noise-overlay" />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-6 sm:gap-7">
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#121826]/80 backdrop-blur-md border border-white/[0.08] text-xs sm:text-sm font-medium text-[#F8FAFC]">
            <span className="w-2 h-2 rounded-full bg-[#A3E635] animate-pulse shrink-0" aria-hidden="true" />
            <span>Shopify Partner • Available for new projects</span>
          </div>

          {/* Main H1 — Instantly visible (no fade-in hiding delay) */}
          <h1 className="hero-headline font-heading font-extrabold text-[#F8FAFC] max-w-4xl mx-auto">
            Shopify stores that{' '}
            <span className="bg-gradient-to-r from-[#A3E635] to-[#34D399] bg-clip-text text-transparent">
              turn clicks into revenue.
            </span>
          </h1>

          {/* Subline */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            I’m <strong className="font-bold text-slate-100">Samson A.</strong>, Founder &amp; CEO of AKIPLEX Technologies. I design, speed up, and optimize Shopify stores with conversion-focused UX, technical SEO, and Klaviyo automation for ecommerce brands worldwide.
          </p>

          {/* Hero Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <MagneticButton
              type="button"
              onClick={() => onOpenAudit()}
              className="btn-shine w-full sm:w-auto px-7 py-4 rounded-2xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-sm inline-flex items-center justify-center gap-2 shadow-[0_12px_32px_rgba(163,230,53,0.25)] transition-colors"
            >
              <span>Get a Free Store Audit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener"
              className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#25D366] font-semibold text-sm border border-[#25D366]/35 inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={scrollToWork}
              className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-[#121826] hover:bg-[#182032] text-[#F8FAFC] font-semibold text-sm border border-white/[0.08] hover:border-white/20 inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>View My Work</span>
            </button>
          </div>

          {/* 3 Trust Points */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-[#CBD5E1]">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#A3E635]" aria-hidden="true" />
              Shopify Partner
            </span>
            <span className="hidden sm:inline text-white/20" aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#34D399]" aria-hidden="true" />
              Worldwide clients
            </span>
            <span className="hidden sm:inline text-white/20" aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#A3E635]" aria-hidden="true" />
              Clear, honest pricing
            </span>
          </div>
        </div>
      </section>

      {/* PART 3 — TRUST STRIP */}
      <section
        className="bg-[#121826] border-t border-white/[0.08] py-3.5"
        aria-label="Verified Fiverr client trust strip"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs sm:text-sm font-medium text-[#F8FAFC] flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <span className="text-amber-400 font-bold">5.0 ★</span>
            <span>Fiverr rating • 22 reviews • Clients in US, Japan, Romania, Bulgaria, Morocco, Hong Kong &amp; more</span>
          </p>
        </div>
      </section>

      {/* 2. TOOLS MARQUEE */}
      <section
        className="bg-[#0F1420] border-y border-white/[0.08] py-8 overflow-hidden"
        aria-label="Platforms and tools I work with"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 mb-5 text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-[#CBD5E1]">
            Platforms & tools I build and integrate with
          </p>
        </div>

        <div className="relative w-full overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#0F1420] to-transparent z-10 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#0F1420] to-transparent z-10 pointer-events-none"
            aria-hidden="true"
          />

          <div className="animate-tools-marquee flex items-center gap-4">
            {[...TOOLS_MARQUEE, ...TOOLS_MARQUEE, ...TOOLS_MARQUEE].map((tool, idx) => (
              <ToolLogo key={`${tool.id}-${idx}`} id={tool.id} name={tool.name} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROBLEM -> SOLUTION SECTION */}
      <section id="problems" className="bg-[#0B0F17] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
          <ScrollReveal>
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
                Problem & Solution
              </p>
              <h2 className="section-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
                Good products, but low sales?
              </h2>
              <p className="text-base text-[#CBD5E1] leading-relaxed">
                Most Shopify stores do not have a traffic problem. They leak buyers between the landing page and checkout. Here are the five issues I fix most often.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROBLEM_SOLUTIONS.map((item, idx) => (
              <ScrollReveal key={item.id} delayMs={idx * 80} className="h-full">
                <article className="h-full rounded-2xl bg-[#121826] border border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:border-[#A3E635]/40 transition-colors">
                  <div className="space-y-4">
                    <div className="w-11 h-11 rounded-xl bg-[#A3E635]/10 text-[#A3E635] flex items-center justify-center">
                      {renderProblemIcon(item.iconName)}
                    </div>
                    <h3 className="text-xl font-bold text-[#F8FAFC]">
                      {item.problem}
                    </h3>
                    <p className="text-sm text-[#CBD5E1] leading-relaxed">
                      {item.symptom}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08] space-y-1.5">
                    <div className="text-xs font-semibold text-[#34D399]">
                      How I fix it
                    </div>
                    <p className="text-sm text-[#F8FAFC] leading-relaxed">
                      {item.solution}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            ))}

            {/* 6th Grid Card: Clear CTA Anchor */}
            <ScrollReveal delayMs={400} className="h-full">
              <div className="h-full rounded-2xl bg-gradient-to-br from-[#121826] to-[#0F1420] border border-[#A3E635]/30 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-[#A3E635]">
                    Not sure where your store is leaking sales?
                  </div>
                  <h3 className="text-xl font-bold text-[#F8FAFC]">
                    Let me inspect your store and point out the exact fixes.
                  </h3>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    I will review your speed, product pages, trust signals, and checkout flow, then send you a practical breakdown.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenAudit('Store bottleneck review')}
                  className="btn-shine w-full py-3.5 px-5 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Get a Free Store Audit</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION (10 Services) */}
      <section id="services" className="bg-[#0F1420] border-y border-white/[0.08] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
                  What I Do
                </p>
                <h2 className="section-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
                  Shopify & Ecommerce Growth Services
                </h2>
                <p className="text-base text-[#CBD5E1] leading-relaxed">
                  Focused, practical services built to improve storefront speed, shopper trust, search visibility, and conversion rate.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="self-start md:self-auto px-5 py-2.5 rounded-xl bg-[#121826] hover:bg-[#1A2236] border border-white/[0.08] text-sm font-medium text-[#F8FAFC] inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <span>View Detailed Pricing</span>
                <ArrowRight className="w-4 h-4 text-[#A3E635]" aria-hidden="true" />
              </button>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service, idx) => (
              <ScrollReveal key={service.id} delayMs={(idx % 3) * 80} className="h-full">
                <div className="h-full rounded-2xl bg-[#121826] border border-white/[0.08] p-6 sm:p-7 flex flex-col justify-between space-y-6 hover:-translate-y-1 hover:border-[#A3E635]/50 hover:shadow-[0_12px_32px_rgba(163,230,53,0.1)] transition-all duration-200 group">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="w-11 h-11 rounded-xl bg-[#A3E635]/10 text-[#A3E635] flex items-center justify-center">
                        {renderServiceIcon(service.iconName)}
                      </div>
                      <span className="text-xs font-medium text-[#CBD5E1]">
                        {service.category}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#F8FAFC] group-hover:text-[#A3E635] transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-sm text-[#CBD5E1] leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-2">
                    <div className="text-xs font-semibold text-[#F8FAFC] tabular-nums">
                      <span>{service.startingPrice}</span>
                      {service.priceNote && (
                        <span className="block text-[11px] font-normal text-[#CBD5E1]">
                          ({service.priceNote.toLowerCase()})
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      className="text-sm font-semibold text-[#A3E635] hover:text-[#BEF264] inline-flex items-center gap-1.5 transition-colors shrink-0"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <p className="text-xs text-[#CBD5E1] text-center">
            {PRICING_DISCLAIMER}
          </p>

          {/* Section Next Step */}
          <ScrollReveal>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl bg-[#121826] border border-white/[0.08]">
              <p className="text-sm text-[#F8FAFC] font-medium">
                Want to know which service will give your store the biggest lift first?
              </p>
              <button
                type="button"
                onClick={() => onOpenAudit()}
                className="btn-shine shrink-0 px-6 py-3 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <span>Get a Free Store Audit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4B. PACKAGES & PRICING SECTION (4 cards, Growth Optimization Most Popular + $15/hour) */}
      <section id="pricing" className="bg-[#0B0F17] pt-20 sm:pt-24 pb-4">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
                  Packages &amp; Pricing
                </p>
                <h2 className="section-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
                  Clear packages built for every stage of growth
                </h2>
                <p className="text-base text-[#CBD5E1] leading-relaxed">
                  {PRICING_DISCLAIMER}
                </p>
              </div>

              <div className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-[#121826] border border-white/[0.08] text-xs font-medium text-[#CBD5E1] whitespace-nowrap">
                Hourly Support: <strong className="text-[#A3E635] font-bold">{HOURLY_RATE_DISPLAY}</strong>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PACKAGES_DATA.map((pkg, idx) => (
              <ScrollReveal key={pkg.id} delayMs={idx * 80} className="h-full">
                <div
                  className={`h-full rounded-2xl p-6 flex flex-col justify-between space-y-6 transition-colors ${
                    pkg.popular
                      ? 'bg-[#121826] border-2 border-[#A3E635] shadow-[0_12px_36px_rgba(163,230,53,0.12)]'
                      : 'bg-[#121826] border border-white/[0.08] hover:border-[#A3E635]/40'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-[#F8FAFC]">{pkg.name}</h3>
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
                      {pkg.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-[#CBD5E1]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#34D399] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenAudit(pkg.name)}
                    className={`btn-shine w-full py-3 px-4 rounded-xl font-bold text-xs inline-flex items-center justify-center gap-1.5 transition-colors ${
                      pkg.popular
                        ? 'bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17]'
                        : 'bg-[#0B0F17] hover:bg-[#A3E635] text-[#F8FAFC] hover:text-[#0B0F17] border border-white/[0.12]'
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-4 rounded-xl bg-[#121826] border border-white/[0.08] text-xs text-[#CBD5E1]">
            <span>{PRICING_DISCLAIMER}</span>
            <button
              type="button"
              onClick={() => onNavigate('calculator')}
              className="font-semibold text-[#A3E635] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>Open Interactive Scope Estimator</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. PROCESS TIMELINE SECTION */}
      <section ref={processSectionRef} id="process" className="bg-[#0B0F17] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-14">
          <ScrollReveal>
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
                How I Work
              </p>
              <h2 className="section-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
                A clear four-step process from audit to launch
              </h2>
              <p className="text-base text-[#CBD5E1] leading-relaxed">
                No guesswork or bloated agency handoffs. You work directly with me from initial store review through post-launch monitoring.
              </p>
            </div>
          </ScrollReveal>

          {/* Timeline Container */}
          <div className="relative">
            {/* Desktop Horizontal Progress Track */}
            <div
              className="hidden lg:block absolute top-6 left-6 right-6 h-[2px] bg-white/[0.08] rounded-full overflow-hidden"
              aria-hidden="true"
            >
              <div
                className="h-full w-full bg-gradient-to-r from-[#A3E635] to-[#34D399] origin-left transition-transform duration-150 ease-out"
                style={{ transform: `scaleX(${processProgress})` }}
              />
            </div>

            {/* Mobile Vertical Progress Track */}
            <div
              className="lg:hidden absolute top-6 bottom-6 left-6 w-[2px] bg-white/[0.08] rounded-full overflow-hidden"
              aria-hidden="true"
            >
              <div
                className="w-full h-full bg-gradient-to-b from-[#A3E635] to-[#34D399] origin-top transition-transform duration-150 ease-out"
                style={{ transform: `scaleY(${processProgress})` }}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
              {PROCESS_STEPS.map((item, idx) => (
                <ScrollReveal key={item.step} delayMs={idx * 80}>
                  <div className="pl-16 lg:pl-0 lg:pt-16 relative space-y-3">
                    {/* Step Node */}
                    <div className="absolute left-0 top-0 lg:left-0 lg:top-0 w-12 h-12 rounded-2xl bg-[#121826] border border-[#A3E635]/50 text-[#A3E635] font-heading font-bold text-sm tabular-nums flex items-center justify-center shadow-[0_0_20px_rgba(163,230,53,0.12)]">
                      {item.step}
                    </div>

                    <h3 className="text-lg font-bold text-[#F8FAFC]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#CBD5E1] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <ScrollReveal>
            <div className="flex justify-start">
              <button
                type="button"
                onClick={() => onOpenAudit('Step 1: Free Store Audit')}
                className="btn-shine px-6 py-3.5 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-sm inline-flex items-center gap-2 transition-colors"
              >
                <span>Start Step 1 — Get a Free Store Audit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. FOUNDER SECTION (NO background image; solid base with soft radial lime glow behind portrait only) */}
      <section id="about" className="bg-[#0F1420] border-y border-white/[0.08] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-[#121826] border border-white/[0.08] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Portrait Column with Soft Radial Lime Glow Directly Behind Portrait */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[320px] flex items-center justify-center">
                {/* Radial Lime Glow directly behind portrait only */}
                <div
                  className="absolute inset-0 -m-6 rounded-full pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(163, 230, 53, 0.28) 0%, rgba(52, 211, 153, 0.1) 45%, transparent 72%)',
                  }}
                  aria-hidden="true"
                />

                <div className="relative w-full rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0B0F17] p-3">
                  <OptimizedImage
                    src={FOUNDER_PORTRAIT_URL}
                    srcSet={FOUNDER_PORTRAIT_SRCSET}
                    sizes="(max-width: 640px) 280px, 320px"
                    alt="Samson A. — Founder & CEO, AKIPLEX Technologies"
                    width={320}
                    height={360}
                    className="w-full h-[340px] sm:h-[360px] object-contain object-top rounded-xl"
                  />
                </div>
              </div>
            </div>

            {/* Founder Copy Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
                  Meet the Founder
                </p>
                <h2 className="section-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
                  Samson A.
                </h2>
                <p className="text-sm font-medium text-[#34D399]">
                  Founder &amp; CEO, AKIPLEX Technologies · Shopify Partner
                </p>
              </div>

              <p className="text-base text-[#CBD5E1] leading-relaxed">
                I’m Samson A., Founder &amp; CEO, AKIPLEX Technologies. I founded AKIPLEX Technologies to help online brands build stores that actually work as business assets. I specialize in Shopify store design and redesign, conversion optimization, technical SEO, payment gateway integration, and Klaviyo automation.
              </p>

              <p className="text-sm text-[#CBD5E1] leading-relaxed">
                Over the years, I have worked with businesses across different niches and countries—always focusing on clarity, fast load times, and friction-free checkout experiences rather than surface-level templates.
              </p>

              {/* Belief & Signature */}
              <div className="p-5 rounded-2xl bg-[#0B0F17] border border-white/[0.08] space-y-2">
                <p className="text-base sm:text-lg font-heading font-semibold text-[#F8FAFC] leading-snug">
                  “Business growth should be honest, practical and sustainable.”
                </p>
                <p className="text-sm font-semibold text-[#A3E635] italic tracking-wide">
                  — Samson A.
                </p>
              </div>

              {/* Actions & Verified Profiles */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenAudit('Working with Samson A.')}
                  className="btn-shine px-6 py-3 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <span>Get a Free Store Audit</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="px-5 py-3 rounded-xl bg-[#0B0F17] hover:bg-white/[0.04] border border-white/[0.08] text-sm font-medium text-[#F8FAFC] transition-colors"
                >
                  Read Full Story
                </button>

                <a
                  href="https://www.fiverr.com/akinpelu_segunn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 rounded-xl bg-[#0B0F17] hover:border-[#34D399]/50 border border-white/[0.08] text-sm font-medium text-[#34D399] inline-flex items-center gap-1.5 transition-colors"
                >
                  <Star className="w-3.5 h-3.5 fill-[#34D399]" aria-hidden="true" />
                  Fiverr
                </a>

                <a
                  href="https://www.instagram.com/akiplex"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 rounded-xl bg-[#0B0F17] hover:border-[#A3E635]/50 border border-white/[0.08] text-sm font-medium text-[#F8FAFC] transition-colors"
                >
                  @akiplex
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SELECTED WORK SECTION (First 4 Fiverr Projects + View All Projects) */}
      <section id="work" className="bg-[#0B0F17] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
                  Selected Work
                </p>
                <h2 className="section-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
                  Shopify Stores &amp; Growth Projects
                </h2>
                <p className="text-base text-[#CBD5E1] leading-relaxed">
                  Real client stores, marketing funnels, and integrations delivered via Fiverr. Click any project to view the full breakdown.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="self-start md:self-auto px-5 py-2.5 rounded-xl bg-[#121826] hover:bg-[#1A2236] border border-white/[0.08] hover:border-[#A3E635]/50 text-sm font-semibold text-[#F8FAFC] inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <span>View All Projects</span>
                <ArrowRight className="w-4 h-4 text-[#A3E635]" aria-hidden="true" />
              </button>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PORTFOLIO_DATA.slice(0, 4).map((study, idx) => (
              <ScrollReveal key={study.id} delayMs={(idx % 2) * 80} className="h-full">
                <article className="h-full rounded-2xl overflow-hidden bg-[#121826] border border-white/[0.08] hover:border-[#A3E635]/50 transition-all duration-200 flex flex-col justify-between group">
                  <div className="p-5 sm:p-6 pb-0 space-y-5">
                    {/* 16:10 Rounded Image on top with zoom on hover */}
                    <button
                      type="button"
                      onClick={() => onSelectCaseStudy(study)}
                      className="w-full text-left relative aspect-[16/10] rounded-xl bg-[#0B0F17] overflow-hidden border border-white/[0.08] block focus-visible:outline-2 focus-visible:outline-[#A3E635]"
                      aria-label={`View details for ${study.title}`}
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
                      <div className="text-xs font-semibold text-[#A3E635]">
                        {study.category}
                      </div>

                      <h3 className="text-xl font-bold text-[#F8FAFC] group-hover:text-[#A3E635] transition-colors">
                        {study.title}
                      </h3>

                      <p className="text-sm text-[#CBD5E1] leading-relaxed line-clamp-2">
                        {study.summary}
                      </p>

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

                  <div className="p-5 sm:p-6 pt-5 mt-5 flex items-center justify-between gap-4 border-t border-white/[0.06]">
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
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl bg-[#121826] border border-white/[0.08]">
              <p className="text-sm text-[#F8FAFC] font-medium">
                Want to see all 8 client projects across Shopify stores, CRO, payments, and courses?
              </p>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="px-5 py-3 rounded-xl bg-[#0B0F17] hover:border-[#A3E635]/50 border border-white/[0.08] text-[#F8FAFC] font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <span>View All Projects</span>
                  <ArrowRight className="w-4 h-4 text-[#A3E635]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAudit('New Shopify store or redesign')}
                  className="btn-shine px-6 py-3 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <span>Get a Free Store Audit</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 8. FIVERR REVIEWS SECTION (Auto-scrolling carousel, pauses on hover, swipe on mobile) */}
      <section id="testimonials" className="bg-[#0F1420] border-y border-white/[0.08] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#121826] border border-amber-400/30 text-xs font-semibold text-amber-300">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                  <span>5.0 ★ from 22 reviews on Fiverr</span>
                </div>
                <h2 className="section-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
                  What my clients say
                </h2>
                <p className="text-base text-[#CBD5E1] leading-relaxed">
                  Unedited reviews from Shopify and ecommerce clients I have worked with on Fiverr across the US, Japan, Europe, Africa, and Asia.
                </p>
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
          </ScrollReveal>

          {/* Auto-Scrolling Carousel (pauses on hover, swipe on mobile) */}
          <FiverrReviewsCarousel reviews={TESTIMONIALS_DATA} />

          {/* Trustpilot & Google Business Verified Profiles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="rounded-2xl bg-[#121826] border border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[#F8FAFC]">
                  <Star className="w-4 h-4 text-[#34D399] fill-[#34D399]" aria-hidden="true" />
                  <span>Trustpilot Reviews</span>
                </div>
                <h3 className="text-lg font-bold text-[#F8FAFC]">
                  Worked with AKIPLEX Technologies?
                </h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  Read or leave an honest, verified review on our official Trustpilot profile.
                </p>
              </div>
              <a
                href="https://www.trustpilot.com/review/akiplextechnologies.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-[#34D399]/15 hover:bg-[#34D399]/25 border border-[#34D399]/30 text-[#34D399] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Leave a Review on Trustpilot</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-2xl bg-[#121826] border border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[#F8FAFC]">
                  <Globe className="w-4 h-4 text-[#A3E635]" aria-hidden="true" />
                  <span>Google Business Profile</span>
                </div>
                <h3 className="text-lg font-bold text-[#F8FAFC]">
                  AKIPLEX Technologies on Google
                </h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  Verify our official Google Business listing, service overview, and client feedback directly on Google Search.
                </p>
              </div>
              <a
                href="https://www.google.com/search?q=Akiplex+Technologies&stick=H4sIAAAAAAAA_-NgU1I1qDA0MDG3MDVMtrSwSDFKNTC2AgqZmxkbWJgYGqalphiaGxksYhVxzM4syEmtUAhJTc7Iy8_JT89MLQYArP7oy0AAAAA&hl=en&mat=CYAyHu3G7lToElcBa0lj__NxsMz1LjHIgC-OWuT4IqyDf9I4Er_2DKNOxhLaWCk1sBu9yJD74tGrKIGoXHYpSAnvoiCkP8Rpwr3bWZruau--99MVUPUkxHJ6u1_0lQhCR2s&authuser=0"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-[#0B0F17] hover:border-[#A3E635]/50 border border-white/[0.08] text-[#F8FAFC] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>View Business on Google</span>
                <ExternalLink className="w-4 h-4 text-[#A3E635]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <ScrollReveal>
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => onOpenAudit()}
                className="btn-shine px-6 py-3.5 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-sm inline-flex items-center gap-2 transition-colors"
              >
                <span>Get a Free Store Audit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 9. FAQ ACCORDION SECTION */}
      <section id="faq" className="bg-[#0B0F17] py-20 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-10">
          <ScrollReveal>
            <div className="text-center space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
                FAQ
              </p>
              <h2 className="section-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
                Got Questions?
              </h2>
              <p className="text-base text-[#CBD5E1]">
                Straight answers about Shopify timelines, pricing, theme safety, and post-launch support.
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-3">
            {visibleFaqs.map((faq) => {
              const isOpen = openFaq === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl bg-[#121826] border border-white/[0.08] overflow-hidden transition-colors hover:border-white/20"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-[#A3E635]"
                  >
                    <span className="font-semibold text-base text-slate-100">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#A3E635] shrink-0" aria-hidden="true" />
                    ) : (
                      <Plus className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
                    )}
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="px-6 pb-5 pt-1 text-sm text-slate-300 leading-relaxed border-t border-white/[0.06]"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={() => setShowAllFaqs((prev) => !prev)}
              className="text-sm font-medium text-[#CBD5E1] hover:text-[#F8FAFC] underline underline-offset-4 transition-colors"
            >
              {showAllFaqs ? 'Show top 6 Shopify questions' : `View all ${FAQ_DATA.length} questions`}
            </button>

            <button
              type="button"
              onClick={() => onOpenAudit('Question after reading FAQ')}
              className="btn-shine px-6 py-3 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-sm inline-flex items-center gap-2 transition-colors"
            >
              <span>Still have a question? Get a Free Store Audit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA SECTION (Lighter version of hero grid + glow) */}
      <section id="audit" className="relative overflow-hidden bg-[#0F1420] border-t border-white/[0.08] py-20 sm:py-28">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div className="absolute inset-0 bg-square-grid-light" />
          <div className="animate-blob-one absolute -bottom-28 left-1/4 w-[420px] h-[420px] rounded-full bg-[#A3E635]/15 blur-[120px]" />
          <div className="animate-blob-two absolute -top-24 right-1/4 w-[400px] h-[400px] rounded-full bg-[#34D399]/15 blur-[120px]" />
          <div className="absolute inset-0 bg-noise-overlay" />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 text-center space-y-8">
          <div className="max-w-2xl mx-auto space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
              Next Step
            </p>
            <h2 className="section-heading text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] leading-tight">
              Ready to grow your Shopify store?
            </h2>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              Send me your store URL and tell me what you want to fix or launch. I will give you an honest review of what is holding sales back and how to fix it.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticButton
              type="button"
              onClick={() => onOpenAudit()}
              className="btn-shine w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-sm inline-flex items-center justify-center gap-2 shadow-[0_12px_32px_rgba(163,230,53,0.25)] transition-colors"
            >
              <span>Get a Free Store Audit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener"
              className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/35 text-[#25D366] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href={`mailto:${BUSINESS_EMAIL}?subject=Free%20Shopify%20Store%20Audit%20Request`}
              className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-[#121826] hover:bg-[#182032] border border-white/[0.08] text-[#F8FAFC] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Mail className="w-4 h-4 text-[#A3E635]" aria-hidden="true" />
              <span>Email Me</span>
            </a>
          </div>

          <p className="text-xs text-[#CBD5E1]">
            Direct response in under 2 hours · {BUSINESS_EMAIL} · {WHATSAPP_NUMBER_DISPLAY}
          </p>
        </div>
      </section>
    </div>
  );
};
