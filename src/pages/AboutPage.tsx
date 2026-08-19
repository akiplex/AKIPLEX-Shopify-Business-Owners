import React from 'react';
import { PageRoute } from '../types';
import { SeoHead } from '../components/SeoHead';
import {
  ShoppingBag,
  TrendingUp,
  Target,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Star,
  ExternalLink,
  Instagram,
  Award,
  Layers,
  Zap,
} from 'lucide-react';
import { OptimizedImage } from '../components/OptimizedImage';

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
      desc: 'Seamless navigation and high conversion pathways take priority over superficial decoration.',
    },
    {
      num: '03',
      title: 'Data before assumptions.',
      desc: 'Empirical analytics, user testing, and CRO data guide every performance decision.',
    },
    {
      num: '04',
      title: 'Long term growth over short term results.',
      desc: 'We build scalable ecommerce foundations engineered for continuous revenue expansion.',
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
    <div className="pt-10 sm:pt-14 pb-20 space-y-16">
      <SeoHead
        metadata={{
          title: 'About Me | Akinpelu Samson | Founder & CEO of Akiplex Technologies',
          description:
            'Akinpelu Samson is the Founder & CEO of Akiplex Technologies, specializing in Shopify development, ecommerce growth strategy, and digital marketing.',
          canonicalUrl: 'https://akiplextechnologies.lovable.app/about',
        }}
      />

      {/* Cover Photo Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-950 p-4 sm:p-6 lg:p-8 min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] flex flex-col justify-end">
          <OptimizedImage
            src="https://res.cloudinary.com/fcxahwnk/image/upload/v1787147994/profile_pic_long_bjsp6s.jpg"
            alt="Akiplex Technologies Cover Photo Banner"
            className="absolute inset-0 w-full h-full object-cover object-top opacity-85"
          />
          <div className="relative z-10 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent rounded-2xl p-6 sm:p-10 mt-auto">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full gap-4">
              <div className="space-y-1">
                <span className="px-3 py-1 rounded-full text-[11px] font-extrabold bg-[#A6CF03]/20 text-[#A6CF03] border border-[#A6CF03]/30 tracking-wider uppercase">
                  Ecommerce Growth Studio
                </span>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Akiplex Technologies
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 font-medium">
                  Founded by Akinpelu Samson
                </p>
              </div>

              {/* Social Quick Badges */}
              <div className="flex items-center gap-3">
                <a
                  href="https://www.fiverr.com/akinpelu_segunn"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg transition-all"
                >
                  <Star className="w-3.5 h-3.5 fill-slate-950" />
                  Fiverr Profile
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href="https://www.instagram.com/akiplex"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 text-white font-bold text-xs flex items-center gap-2 shadow-lg transition-all"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  @akiplex
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 pt-10">
        {/* Founder Intro Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Portrait Image (5 cols) with top-aligned framing so head is not cut off */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group w-full max-w-sm">
              <div className="absolute -inset-1 bg-gradient-to-tr from-[#A6CF03] via-emerald-400 to-cyan-400 rounded-3xl blur opacity-40 group-hover:opacity-70 transition duration-500" />
              <div className="relative rounded-3xl overflow-hidden border-2 border-slate-800 bg-slate-900 shadow-2xl p-6 sm:p-8 flex flex-col items-center">
                <OptimizedImage
                  src="https://res.cloudinary.com/fcxahwnk/image/upload/v1787148002/profile_pic_short_jv0wv1.png"
                  alt="Akinpelu Samson - Founder & CEO of Akiplex Technologies"
                  className="w-full h-[400px] sm:h-[460px] object-contain object-top rounded-2xl transform hover:scale-105 transition-transform duration-500"
                />
                <div className="pt-6 text-white text-center w-full">
                  <div className="font-extrabold text-xl text-white">Akinpelu Samson</div>
                  <div className="text-xs text-[#A6CF03] font-bold mt-0.5">
                    Founder & CEO, Akiplex Technologies
                  </div>
                  <div className="text-[11px] text-slate-300 mt-1">@akiplex</div>
                </div>
              </div>
            </div>
          </div>

          {/* About Me Story (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#A6CF03]/10 text-[#A6CF03] border border-[#A6CF03]/30">
              <Sparkles className="w-3.5 h-3.5" /> About Me
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-snug">
              Hi, I'm Akinpelu Samson.
            </h2>

            <p className="text-base font-bold text-[#A6CF03] leading-relaxed">
              I'm the Founder & CEO of Akiplex Technologies, a digital growth and ecommerce solutions company dedicated to helping businesses build, optimize, and scale successful online brands.
            </p>

            <p className="text-sm text-slate-200 leading-relaxed font-medium">
              My passion lies in turning ideas into high performing digital experiences that not only look professional but also deliver measurable business results. I specialize in Shopify development, ecommerce growth strategy, conversion optimization, digital marketing, and business automation, helping brands create online stores that attract customers, increase conversions, and generate sustainable revenue.
            </p>

            <p className="text-sm text-slate-200 leading-relaxed font-medium">
              Over the years, I have worked with businesses across different industries, providing tailored solutions that improve user experience, strengthen brand credibility, and unlock new growth opportunities. Every project I take on is driven by a commitment to quality, innovation, and long term success.
            </p>

            <p className="text-sm text-slate-200 leading-relaxed font-medium">
              At Akiplex Technologies, I believe that a great website is more than just good design, it should be a powerful business asset. That's why I combine strategic thinking, data driven decision making, and modern technology to build solutions that help businesses compete and thrive in today's digital landscape.
            </p>
          </div>
        </div>

        {/* What I Do Section */}
        <div className="space-y-8 p-8 sm:p-12 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#A6CF03]">
              <ShoppingBag className="w-4 h-4" /> Capabilities & Services
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              What I Do
            </h2>
            <p className="text-sm text-slate-300">
              I help businesses and entrepreneurs with:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {servicesList.map((service, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-start gap-3 hover:border-[#A6CF03]/50 transition-colors"
              >
                <div className="p-1.5 rounded-lg bg-[#A6CF03]/10 text-[#A6CF03] flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-white leading-snug">
                  {service}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* My Approach Section */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#A6CF03]">
              <Target className="w-4 h-4" /> Methodology
            </div>
            <h2 className="text-3xl font-extrabold text-white">
              My Approach
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
              Every business has unique goals, challenges, and opportunities. Rather than applying the same strategy to every project, I take time to understand each client's business, target audience, and objectives before creating a customized solution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((pr, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 space-y-3 hover:border-[#A6CF03]/50 transition-colors relative"
              >
                <div className="text-2xl font-black text-[#A6CF03]">{pr.num}</div>
                <h3 className="font-bold text-sm text-white leading-snug">{pr.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{pr.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* My Mission & Why Work With Me (2 Cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Mission Box */}
          <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 text-white border border-slate-800 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[#A6CF03]/20 text-[#A6CF03] flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-extrabold text-white">My Mission</h3>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
              My mission is to empower businesses with technology, ecommerce solutions, and digital strategies that drive meaningful growth. I aim to help brands establish a strong online presence, improve customer experiences, and achieve lasting success through innovative and practical solutions.
            </p>
          </div>

          {/* Why Work With Me Box */}
          <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-extrabold text-white">
              Why Work With Me
            </h3>
            <p className="text-xs text-slate-300">
              Choosing the right partner can make a significant difference in your business growth. When you work with me, you can expect:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {whyWorkWithMe.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-[#A6CF03] flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Beyond The Work & Contact Callout */}
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-950 text-white border border-slate-800 space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-extrabold text-white">Beyond the Work</h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              I'm passionate about continuous learning, emerging technologies, and the future of ecommerce. I regularly explore new tools, strategies, and industry trends to ensure my clients benefit from modern, effective solutions that keep them ahead of the competition.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Whether you're launching a new Shopify store, improving an existing ecommerce business, or looking for a strategic partner to support your digital growth, I'm here to help.
            </p>
          </div>

          <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <div className="text-lg font-black text-white">Akiplex Technologies</div>
              <div className="text-xs text-slate-400">Founded by Akinpelu Samson</div>
              <div className="text-xs font-bold text-cyan-400 tracking-wider uppercase mt-1">
                Technology. Commerce. Growth.
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://www.fiverr.com/akinpelu_segunn"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs flex items-center gap-2"
              >
                Hire on Fiverr
                <ExternalLink className="w-3.5 h-3.5 text-black" />
              </a>

              <a
                href="https://www.instagram.com/akiplex"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-2"
              >
                Instagram @akiplex
                <Instagram className="w-3.5 h-3.5 text-white" />
              </a>

              <button
                onClick={() => onNavigate('contact')}
                className="px-5 py-3 rounded-xl bg-[#A6CF03] hover:bg-[#B8E000] text-black font-extrabold text-xs flex items-center gap-2"
              >
                Get In Touch
                <ArrowRight className="w-3.5 h-3.5 text-black" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

