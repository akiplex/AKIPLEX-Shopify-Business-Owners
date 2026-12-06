import React from 'react';
import { PageRoute } from '../types';
import { SeoHead } from '../components/SeoHead';
import {
  ShoppingBag,
  TrendingUp,
  Target,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Star,
  ExternalLink,
  Instagram,
} from 'lucide-react';
import { OptimizedImage } from '../components/OptimizedImage';
import {
  FOUNDER_BANNER_URL,
  FOUNDER_BANNER_SRCSET,
  FOUNDER_PORTRAIT_URL,
  FOUNDER_PORTRAIT_SRCSET,
} from '../constants/site';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const servicesList = [
    'Shopify Store Design & Development',
    'Shopify Store Redesign',
    'Ecommerce Strategy & Growth Consulting',
    'Conversion Rate Optimization (CRO)',
    'Shopify SEO & Store Optimization',
    'Digital Marketing',
    'Email Marketing & Automation',
    'Customer Journey Optimization',
    'Payment Gateway Integration',
    'Brand Positioning & Online Growth',
    'Website Performance Optimization',
  ];

  const principles = [
    {
      num: '01',
      title: 'Strategy before execution.',
      desc: 'Deep discovery and clear market positioning precede every line of code or design layout.',
    },
    {
      num: '02',
      title: 'User experience before aesthetics.',
      desc: 'Seamless navigation and clear conversion pathways take priority over superficial decoration.',
    },
    {
      num: '03',
      title: 'Data before assumptions.',
      desc: 'Real analytics, user testing, and CRO data guide every storefront decision.',
    },
    {
      num: '04',
      title: 'Long term growth over short term results.',
      desc: 'We build practical ecommerce foundations designed for sustainable revenue growth.',
    },
  ];

  const whyWorkWithMe = [
    'A results driven approach',
    'Clear and professional communication',
    'Attention to detail',
    'Strategic thinking beyond design',
    'Reliable support throughout your project',
    'Solutions tailored to your business goals',
  ];

  return (
    <div className="pt-12 pb-20 space-y-16">
      <SeoHead
        metadata={{
          title: 'About Samson A. | Founder & CEO, AKIPLEX Technologies',
          description:
            'Samson A. is the Founder & CEO, AKIPLEX Technologies, specializing in Shopify development, conversion optimization, and ecommerce growth.',
          canonicalUrl: 'https://akiplextechnologies.com/about',
        }}
      />

      {/* Cover Photo Banner */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] bg-[#121826] min-h-[360px] sm:min-h-[440px] flex flex-col justify-end p-6 sm:p-10">
          <OptimizedImage
            src={FOUNDER_BANNER_URL}
            srcSet={FOUNDER_BANNER_SRCSET}
            sizes="(max-width: 768px) 95vw, 1200px"
            alt="AKIPLEX Technologies Cover Photo Banner"
            width={1200}
            height={440}
            priority
            className="absolute inset-0 w-full h-full object-cover object-top opacity-80"
          />
          <div className="relative z-10 bg-gradient-to-t from-[#0B0F17] via-[#0B0F17]/85 to-transparent -m-6 sm:-m-10 p-6 sm:p-10 mt-auto">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
                  Shopify Partner & Ecommerce Growth Studio
                </p>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-[#F8FAFC]">
                  AKIPLEX Technologies
                </h1>
                <p className="text-sm text-[#CBD5E1]">
                  Founded by Samson A.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://www.fiverr.com/akinpelu_segunn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#34D399] hover:bg-[#34D399]/90 text-[#0B0F17] font-bold text-xs inline-flex items-center gap-1.5 transition-colors"
                >
                  <Star className="w-3.5 h-3.5 fill-[#0B0F17]" aria-hidden="true" />
                  Fiverr Profile
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
                <a
                  href="https://www.instagram.com/akiplex"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#121826] border border-white/[0.08] hover:border-[#A3E635]/50 text-[#F8FAFC] font-semibold text-xs inline-flex items-center gap-1.5 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#A3E635]" aria-hidden="true" />
                  @akiplex
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-16">
        {/* Founder Intro Section (no background image, soft radial lime glow behind portrait) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm flex items-center justify-center">
              <div
                className="absolute inset-0 -m-6 rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(163, 230, 53, 0.25) 0%, rgba(52, 211, 153, 0.08) 45%, transparent 72%)',
                }}
                aria-hidden="true"
              />
              <div className="relative w-full rounded-2xl overflow-hidden border border-white/[0.08] bg-[#121826] p-5 flex flex-col items-center">
                <OptimizedImage
                  src={FOUNDER_PORTRAIT_URL}
                  srcSet={FOUNDER_PORTRAIT_SRCSET}
                  sizes="(max-width: 640px) 280px, 340px"
                  alt="Samson A. — Founder & CEO, AKIPLEX Technologies"
                  width={340}
                  height={400}
                  className="w-full h-[380px] object-contain object-top rounded-xl"
                />
                <div className="pt-5 text-center">
                  <div className="font-heading font-bold text-lg text-[#F8FAFC]">
                    Samson A.
                  </div>
                  <div className="text-xs text-[#A3E635] font-medium mt-0.5">
                    Founder &amp; CEO, AKIPLEX Technologies · @akiplex
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
              About Me
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
              Hi, I’m Samson A.
            </h2>
            <p className="text-base font-medium text-[#A3E635] leading-relaxed">
              I’m the Founder &amp; CEO, AKIPLEX Technologies, a digital growth and ecommerce solutions company dedicated to helping businesses build, optimize, and scale successful online brands.
            </p>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              My focus is turning ideas into high-performing Shopify stores that not only look trustworthy but also deliver measurable business results. I specialize in Shopify development, ecommerce growth strategy, conversion optimization, digital marketing, and business automation.
            </p>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              Over the years, I have worked with businesses across different industries, providing tailored solutions that improve user experience, strengthen brand credibility, and unlock practical growth opportunities.
            </p>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              At AKIPLEX Technologies, I believe that a great website is more than just good design—it should be a reliable business asset. Business growth should be honest, practical and sustainable.
            </p>
          </div>
        </div>

        {/* What I Do */}
        <div className="space-y-6 p-8 sm:p-10 rounded-2xl bg-[#121826] border border-white/[0.08]">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>Capabilities & Services</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
              What I Do
            </h2>
            <p className="text-sm text-[#CBD5E1]">
              I help businesses and entrepreneurs with:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {servicesList.map((service, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#0B0F17] border border-white/[0.08] flex items-start gap-3 hover:border-[#A3E635]/40 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-[#A3E635] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm font-medium text-[#F8FAFC] leading-snug">
                  {service}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* My Approach */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
              <Target className="w-4 h-4" aria-hidden="true" />
              <span>Methodology</span>
            </div>
            <h2 className="text-3xl font-bold text-[#F8FAFC]">My Approach</h2>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              Every business has unique goals, challenges, and opportunities. I take time to understand your store, customers, and objectives before recommending a solution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((pr, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#121826] border border-white/[0.08] space-y-3"
              >
                <div className="text-2xl font-bold text-[#A3E635] tabular-nums">{pr.num}</div>
                <h3 className="font-bold text-base text-[#F8FAFC]">{pr.title}</h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">{pr.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission & Why Work With Me */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl bg-[#121826] border border-white/[0.08] space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[#A3E635]/10 text-[#A3E635] flex items-center justify-center">
              <TrendingUp className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-bold text-[#F8FAFC]">My Mission</h3>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              My mission is to help ecommerce businesses grow with clean Shopify development, honest strategy, and practical optimization. I aim to help brands build trustworthy storefronts, improve customer journeys, and create lasting revenue foundations.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#121826] border border-white/[0.08] space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[#34D399]/10 text-[#34D399] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-bold text-[#F8FAFC]">Why Work With Me</h3>
            <p className="text-sm text-[#CBD5E1]">
              When we work together, you can expect:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {whyWorkWithMe.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 text-sm text-[#F8FAFC]">
                  <CheckCircle2 className="w-4 h-4 text-[#A3E635] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Beyond the Work CTA */}
        <div className="p-8 sm:p-10 rounded-2xl bg-[#121826] border border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl font-bold text-[#F8FAFC]">Beyond the Work</h3>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              Whether you are launching your first Shopify store or optimizing an established brand, I am ready to review your store and show you practical next steps.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="btn-shine shrink-0 px-6 py-3.5 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-sm inline-flex items-center gap-2 transition-colors"
          >
            <span>Get a Free Store Audit</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
