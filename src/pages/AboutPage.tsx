import React from 'react';
import { PageRoute } from '../types';
import { SeoHead } from '../components/SeoHead';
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
  Globe,
  Compass,
  Sparkles,
  Award,
  HeartHandshake,
  RefreshCw,
  BarChart3,
  Handshake,
  ArrowRight,
  Star,
  ExternalLink,
  Instagram,
  MessageCircle,
  MapPin,
} from 'lucide-react';
import { OptimizedImage } from '../components/OptimizedImage';
import {
  BUSINESS_EMAIL,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_NUMBER_E164,
  WHATSAPP_URL,
  FOUNDER_BANNER_URL,
  FOUNDER_BANNER_SRCSET,
  FOUNDER_PORTRAIT_URL,
  FOUNDER_PORTRAIT_SRCSET,
} from '../constants/site';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenAudit?: (focus?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenAudit }) => {
  const whatWeDoServices = [
    {
      title: 'Shopify Store Design & Redesign',
      desc: 'Custom Shopify 2.0 storefronts built or modernized with zero downtime.',
      icon: ShoppingCart,
    },
    {
      title: 'Product Page Optimization & Buy Now',
      desc: 'Persuasive product layouts with clear benefits and seamless purchase controls.',
      icon: LayoutTemplate,
    },
    {
      title: 'Website Speed Optimization',
      desc: 'Clean Liquid templates, trimmed scripts, and fast mobile loading.',
      icon: Zap,
    },
    {
      title: 'Email Marketing & Automation',
      desc: 'Automated Klaviyo and Shopify flows for welcome, cart recovery, and retention.',
      icon: Mail,
    },
    {
      title: 'Product Reviews & Trust Signals',
      desc: 'Verified review widgets, store guarantees, and clear buyer reassurance.',
      icon: ShieldCheck,
    },
    {
      title: 'SEO & Product Visibility',
      desc: 'Technical Shopify SEO, structured schema, and search ready collections.',
      icon: Search,
    },
    {
      title: 'Paid Ads Setup (Multi Platform)',
      desc: 'Accurate tracking pixels, product feeds, and structured ad campaign setup.',
      icon: Target,
    },
    {
      title: 'Payment Gateway Setup & Checkout Fix',
      desc: 'Reliable payment providers configured cleanly to reduce checkout drop offs.',
      icon: CreditCard,
    },
    {
      title: 'Trending Product Research & Testing',
      desc: 'Vetted high potential products backed by demand and margin evaluation.',
      icon: TrendingUp,
    },
    {
      title: 'Product Upload & Dropshipping Setup',
      desc: 'Organized product imports, clean descriptions, and automated supplier sync.',
      icon: Package,
    },
  ];

  const approachSteps = [
    {
      step: '1',
      title: '1. Understand the problem',
      desc: 'We study your store, customer journey, analytics, and goals to uncover where opportunities and conversions are being lost.',
    },
    {
      step: '2',
      title: '2. Develop the right strategy',
      desc: 'We craft a practical, prioritized roadmap aligned with your brand positioning, buyer behavior, and revenue targets.',
    },
    {
      step: '3',
      title: '3. Implement effective solutions',
      desc: 'We execute clean Shopify design, speed tuning, CRO, SEO, payment setup, and automation carefully with zero store downtime.',
    },
    {
      step: '4',
      title: '4. Monitor progress',
      desc: 'After implementation, we track performance, verify customer flows, and refine next steps for consistent long term growth.',
    },
  ];

  const coreValues = [
    {
      title: 'Integrity and transparency',
      desc: 'Honest recommendations, clear communication, and upfront pricing with no hidden surprises.',
      icon: ShieldCheck,
    },
    {
      title: 'Innovation and creativity',
      desc: 'Fresh thinking and modern ecommerce execution tailored to each brand.',
      icon: Sparkles,
    },
    {
      title: 'Professionalism',
      desc: 'Organized delivery, attention to detail, and dependable timelines on every project.',
      icon: Award,
    },
    {
      title: 'Customer satisfaction',
      desc: 'Every storefront improvement is focused on serving both our clients and their shoppers.',
      icon: HeartHandshake,
    },
    {
      title: 'Continuous improvement',
      desc: 'Always refining methods, testing performance, and adapting to evolving ecommerce standards.',
      icon: RefreshCw,
    },
    {
      title: 'Sustainable business growth',
      desc: 'Practical foundations built for lasting revenue rather than short term gimmicks.',
      icon: BarChart3,
    },
    {
      title: 'Long term partnerships',
      desc: 'Supporting brands beyond launch day as a trusted ecommerce growth partner.',
      icon: Handshake,
    },
  ];

  const handleAuditClick = () => {
    if (onOpenAudit) {
      onOpenAudit('About AKIPLEX Store Audit');
    } else {
      onNavigate('contact');
    }
  };

  return (
    <div className="pt-12 pb-20 space-y-16 bg-[#0B0F17] text-[#F8FAFC]">
      <SeoHead
        metadata={{
          title: 'About AKIPLEX Technologies | Founded by Samson A.',
          description:
            'AKIPLEX Technologies is an international digital solutions agency specializing in Shopify development, ecommerce growth, conversion optimization, SEO, automation, and digital marketing.',
          canonicalUrl: 'https://akiplextechnologies.com/about',
        }}
      />

      {/* Top Agency Banner */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] bg-[#121826] min-h-[340px] sm:min-h-[420px] flex flex-col justify-end p-6 sm:p-10">
          <OptimizedImage
            src={FOUNDER_BANNER_URL}
            srcSet={FOUNDER_BANNER_SRCSET}
            sizes="(max-width: 768px) 95vw, 1200px"
            alt="AKIPLEX Technologies Cover Banner"
            width={1200}
            height={420}
            priority
            className="absolute inset-0 w-full h-full object-cover object-top opacity-75"
          />
          <div className="relative z-10 bg-gradient-to-t from-[#0B0F17] via-[#0B0F17]/90 to-transparent -m-6 sm:-m-10 p-6 sm:p-10 mt-auto">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
                  About AKIPLEX Technologies
                </p>
                <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
                  Digital Solutions Without Borders
                </h1>
                <p className="text-sm sm:text-base text-[#CBD5E1]">
                  International digital solutions agency founded by Samson A.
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

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-16">
        {/* About AKIPLEX Technologies & How It Started */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-8 sm:p-10 rounded-2xl bg-[#121826] border border-white/[0.08] space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
              Overview
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
              About AKIPLEX Technologies
            </h2>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              AKIPLEX Technologies is an international digital solutions agency specializing in Shopify development, ecommerce growth, conversion optimization, SEO, automation and digital marketing.
            </p>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              Founded by Samson A., a Shopify Developer, Shopify Partner and Ecommerce Growth Strategist, AKIPLEX supports ecommerce businesses across different countries and markets.
            </p>
          </div>

          <div className="p-8 sm:p-10 rounded-2xl bg-[#121826] border border-white/[0.08] space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#34D399]">
              Our Story
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
              How It Started
            </h2>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              AKIPLEX Technologies, formerly known as Shopfluence, was established with a passion for technology, ecommerce and helping businesses succeed online.
            </p>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              Through working with Shopify store owners across different markets, we discovered that many businesses have strong products but struggle with slow pages, unclear customer journeys, weak conversion elements, and disconnected marketing systems. AKIPLEX Technologies grew to bridge that gap with practical, results focused digital solutions.
            </p>
          </div>
        </section>

        {/* What We Do */}
        <section className="space-y-8 p-8 sm:p-10 rounded-2xl bg-[#121826] border border-white/[0.08]">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
              Capabilities
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
              What We Do
            </h2>
            <p className="text-sm sm:text-base text-[#CBD5E1]">
              We help Shopify merchants and growing ecommerce brands build stronger stores and consistent conversion systems.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whatWeDoServices.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-[#0B0F17] border border-white/[0.08] hover:border-[#A3E635]/40 transition-colors space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#A3E635]/10 text-[#A3E635] flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#F8FAFC] leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Our International Operations */}
        <section className="p-8 sm:p-10 rounded-2xl bg-[#121826] border border-white/[0.08] flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#34D399]">
              <Globe className="w-4 h-4" aria-hidden="true" />
              <span>Global Reach</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
              Our International Operations
            </h2>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              AKIPLEX Technologies operates internationally, serving clients across the United States, Europe, Asia, Africa, and other regions worldwide. Every store audit, Shopify build, redesign, and optimization project is handled seamlessly online across time zones with clear communication and reliable support.
            </p>
          </div>

          <div className="shrink-0 p-5 rounded-xl bg-[#0B0F17] border border-white/[0.08] space-y-2 w-full md:w-64">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#A3E635]">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Operations</span>
            </div>
            <div className="text-lg font-bold text-[#F8FAFC]">Worldwide</div>
            <p className="text-xs text-[#CBD5E1]">
              Remote Shopify &amp; ecommerce execution without borders.
            </p>
          </div>
        </section>

        {/* Our Approach & 4 Step Process Timeline */}
        <section className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Methodology</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
              Our Approach
            </h2>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              Every business has unique goals, audiences, and challenges. We follow a structured four step process to turn store bottlenecks into measurable improvements.
            </p>
          </div>

          <div className="relative">
            <div
              className="hidden lg:block absolute top-6 left-6 right-6 h-[2px] bg-gradient-to-r from-[#A3E635] to-[#34D399]/60"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {approachSteps.map((item) => (
                <div
                  key={item.step}
                  className="p-6 rounded-2xl bg-[#121826] border border-white/[0.08] space-y-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#0B0F17] border border-[#A3E635]/50 text-[#A3E635] font-heading font-bold text-base flex items-center justify-center">
                    {item.step}
                  </div>
                  <h3 className="text-base font-bold text-[#F8FAFC]">{item.title}</h3>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What We Believe, Our Mission, Our Vision */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="p-7 rounded-2xl bg-[#121826] border border-white/[0.08] space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
              Philosophy
            </p>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#F8FAFC]">
              What We Believe
            </h2>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              We believe that a great ecommerce website is more than attractive design. It should work as a dependable business asset built on honesty, practical strategy, and sustainable growth.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-[#121826] border border-white/[0.08] space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#34D399]">
              Purpose
            </p>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#F8FAFC]">
              Our Mission
            </h2>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              Our mission is to help ecommerce businesses grow through clean Shopify development, honest strategy, conversion optimization, and digital systems that build lasting revenue.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-[#121826] border border-white/[0.08] space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
              Direction
            </p>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#F8FAFC]">
              Our Vision
            </h2>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              Our vision is to be a trusted global ecommerce partner delivering digital solutions without borders for brands ready to launch, optimize, and scale sustainably.
            </p>
          </div>
        </section>

        {/* Our Core Values */}
        <section className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
              Standards
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
              Our Core Values
            </h2>
            <p className="text-sm sm:text-base text-[#CBD5E1]">
              The principles that guide every client project and partnership at AKIPLEX Technologies.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {coreValues.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#121826] border border-white/[0.08] hover:border-[#34D399]/40 transition-colors space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#34D399]/10 text-[#34D399] flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-[#F8FAFC]">{val.title}</h3>
                  <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Our Founder (NO background image, soft radial lime glow behind portrait) */}
        <section className="rounded-2xl bg-[#121826] border border-white/[0.08] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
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
              <div className="relative w-full rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0B0F17] p-5 flex flex-col items-center">
                <OptimizedImage
                  src={FOUNDER_PORTRAIT_URL}
                  srcSet={FOUNDER_PORTRAIT_SRCSET}
                  sizes="(max-width: 640px) 280px, 340px"
                  alt="Samson A., Founder & CEO, AKIPLEX Technologies"
                  width={340}
                  height={400}
                  className="w-full h-[380px] object-contain object-top rounded-xl"
                />
                <div className="pt-5 text-center space-y-1">
                  <div className="font-heading font-bold text-lg text-[#F8FAFC]">
                    Samson A.
                  </div>
                  <div className="text-xs text-[#A3E635] font-semibold">
                    Founder &amp; CEO, AKIPLEX Technologies
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
              Leadership
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
              Our Founder
            </h2>
            <p className="text-sm font-semibold text-[#34D399]">
              Samson A. | Founder &amp; CEO, AKIPLEX Technologies
            </p>
            <p className="text-xs sm:text-sm font-medium text-[#A3E635]">
              Shopify Developer | Shopify Partner | Ecommerce Growth Strategist | Digital Marketing Expert
            </p>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              Samson A. founded AKIPLEX Technologies to help online brands build Shopify stores that function as reliable revenue assets. With hands on expertise across Shopify 2.0 development, conversion optimization, technical SEO, payment gateways, and Klaviyo automation, he works directly with store owners worldwide to turn visitor traffic into lasting customer trust and measurable growth.
            </p>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              Rather than relying on surface level templates, every project focuses on clarity, fast load performance, smooth checkout flows, and practical next steps tailored to the store.
            </p>
          </div>
        </section>

        {/* Connect With Us + Contact Block */}
        <section className="rounded-2xl bg-[#121826] border border-white/[0.08] p-8 sm:p-10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#A3E635]">
                Connect With Us
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                AKIPLEX Technologies: Digital Solutions Without Borders.
              </h2>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Ready to review your store, resolve speed or checkout issues, or plan a redesign? Reach out directly by email or WhatsApp.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleAuditClick}
                className="btn-shine px-6 py-3.5 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Get a Free Store Audit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener"
                className="px-6 py-3.5 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/35 text-[#25D366] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-white/[0.08] text-sm">
            <div className="p-4 rounded-xl bg-[#0B0F17] border border-white/[0.08] space-y-1">
              <div className="text-xs font-semibold text-[#CBD5E1]">Website</div>
              <a
                href="https://akiplextechnologies.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#A3E635] hover:underline break-all"
              >
                https://akiplextechnologies.com/
              </a>
            </div>

            <div className="p-4 rounded-xl bg-[#0B0F17] border border-white/[0.08] space-y-1">
              <div className="text-xs font-semibold text-[#CBD5E1]">Social media</div>
              <a
                href="https://www.instagram.com/akiplex"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#F8FAFC] hover:text-[#A3E635]"
              >
                @akiplex
              </a>
            </div>

            <div className="p-4 rounded-xl bg-[#0B0F17] border border-white/[0.08] space-y-1">
              <div className="text-xs font-semibold text-[#CBD5E1]">Business Email</div>
              <a
                href={`mailto:${BUSINESS_EMAIL}`}
                className="text-sm font-semibold text-[#A3E635] hover:underline break-all"
              >
                {BUSINESS_EMAIL}
              </a>
            </div>

            <div className="p-4 rounded-xl bg-[#0B0F17] border border-white/[0.08] space-y-1">
              <div className="text-xs font-semibold text-[#CBD5E1]">Operations &amp; WhatsApp</div>
              <div className="text-xs font-medium text-[#CBD5E1]">Operations: Worldwide</div>
              <a
                href={`tel:${WHATSAPP_NUMBER_E164}`}
                className="text-sm font-semibold text-[#34D399] hover:underline block"
              >
                {WHATSAPP_NUMBER_DISPLAY}
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
