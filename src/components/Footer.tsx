import React from 'react';
import { Globe, Mail, MessageCircle, ExternalLink, Instagram, Star, Twitter, Facebook } from 'lucide-react';
import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenAudit: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAudit }) => {
  const handleJump = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      onNavigate('home', sectionId);
    }
  };

  return (
    <footer className="bg-[#0B0F17] text-[#94A3B8] border-t border-white/[0.08] pt-16 pb-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          {/* Brand, Tagline & Social */}
          <div className="lg:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-[#A3E635] rounded-lg"
            >
              <img
                src="https://res.cloudinary.com/fcxahwnk/image/upload/v1785937575/NEW_LOGO_mdbkmo.png"
                alt="AKIPLEX Technologies Logo"
                width={40}
                height={40}
                loading="lazy"
                className="w-10 h-10 object-contain rounded-xl shrink-0"
              />
              <div>
                <div className="font-heading font-bold text-xl text-[#F8FAFC] tracking-tight">
                  AKIPLEX <span className="text-[#A3E635]">Technologies</span>
                </div>
                <div className="text-xs font-medium text-[#34D399]">
                  Digital Solutions Without Borders
                </div>
              </div>
            </button>

            <p className="text-sm text-[#94A3B8] leading-relaxed max-w-sm">
              Shopify Developer & Shopify Partner helping ecommerce brands turn traffic into sustainable revenue through speed, CRO, SEO, and automation.
            </p>

            <div className="flex flex-wrap items-center gap-3 text-xs text-[#F8FAFC]">
              <a
                href="https://akiplextechnologies.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#A3E635] transition-colors font-medium"
              >
                <Globe className="w-3.5 h-3.5 text-[#A3E635]" />
                akiplextechnologies.com
              </a>
              <span className="text-white/20" aria-hidden="true">·</span>
              <a
                href="https://www.instagram.com/akiplex"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#A3E635] transition-colors font-medium"
              >
                <Instagram className="w-3.5 h-3.5 text-[#A3E635]" />
                @akiplex
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <a
                href="https://www.trustpilot.com/review/akiplextechnologies.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-[#121826] border border-white/[0.08] hover:border-[#34D399]/50 text-xs font-medium text-[#F8FAFC] inline-flex items-center gap-1.5 transition-colors"
                aria-label="AKIPLEX Technologies on Trustpilot"
              >
                <Star className="w-3.5 h-3.5 text-[#34D399]" />
                Trustpilot
              </a>
              <a
                href="https://www.google.com/search?q=Akiplex+Technologies&stick=H4sIAAAAAAAA_-NgU1I1qDA0MDG3MDVMtrSwSDFKNTC2AgqZmxkbWJgYGqalphiaGxksYhVxzM4syEmtUAhJTc7Iy8_JT89MLQYArP7oy0AAAAA&hl=en&mat=CYAyHu3G7lToElcBa0lj__NxsMz1LjHIgC-OWuT4IqyDf9I4Er_2DKNOxhLaWCk1sBu9yJD74tGrKIGoXHYpSAnvoiCkP8Rpwr3bWZruau--99MVUPUkxHJ6u1_0lQhCR2s&authuser=0"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-[#121826] border border-white/[0.08] hover:border-[#A3E635]/50 text-xs font-medium text-[#F8FAFC] inline-flex items-center gap-1.5 transition-colors"
                aria-label="AKIPLEX Technologies on Google"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#A3E635]" />
                Google
              </a>
              <a
                href="https://www.behance.net/akiplex"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-[#121826] border border-white/[0.08] hover:border-[#A3E635]/50 text-xs font-medium text-[#F8FAFC] inline-flex items-center gap-1.5 transition-colors"
                aria-label="AKIPLEX Technologies on Behance"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#A3E635]" />
                Behance
              </a>
              <a
                href="https://www.fiverr.com/akinpelu_segunn"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-[#121826] border border-white/[0.08] hover:border-[#34D399]/50 text-xs font-medium text-[#F8FAFC] inline-flex items-center gap-1.5 transition-colors"
                aria-label="Akinpelu Samson on Fiverr"
              >
                <Star className="w-3.5 h-3.5 text-[#34D399]" />
                Fiverr
              </a>
              <a
                href="https://x.com/akiplex"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-[#121826] border border-white/[0.08] hover:border-[#A3E635]/50 text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                aria-label="AKIPLEX on X"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.facebook.com/akiplex"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-[#121826] border border-white/[0.08] hover:border-[#A3E635]/50 text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                aria-label="AKIPLEX on Facebook"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-[#F8FAFC]">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button type="button" onClick={() => handleJump('services')} className="hover:text-[#A3E635] transition-colors">
                  Services
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleJump('work')} className="hover:text-[#A3E635] transition-colors">
                  Selected Work
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleJump('process')} className="hover:text-[#A3E635] transition-colors">
                  Process
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleJump('about')} className="hover:text-[#A3E635] transition-colors">
                  About Samson
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleJump('faq')} className="hover:text-[#A3E635] transition-colors">
                  FAQ
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('calculator')} className="hover:text-[#A3E635] transition-colors">
                  Cost Estimator
                </button>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#F8FAFC]">Shopify Services</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button type="button" onClick={() => onNavigate('services')} className="hover:text-[#A3E635] transition-colors text-left">
                  Shopify Store Design & Build
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('services')} className="hover:text-[#A3E635] transition-colors text-left">
                  Shopify Store Redesign
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('services')} className="hover:text-[#A3E635] transition-colors text-left">
                  Conversion Rate Optimization
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('services')} className="hover:text-[#A3E635] transition-colors text-left">
                  Shopify SEO & Speed Fixes
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('services')} className="hover:text-[#A3E635] transition-colors text-left">
                  Klaviyo Email Automation
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('services')} className="hover:text-[#A3E635] transition-colors text-left">
                  Payment Gateway Setup
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-[#F8FAFC]">Get in Touch</h3>
            <div className="space-y-2.5 text-xs">
              <a
                href="mailto:akiplextechnologies@gmail.com"
                className="flex items-center gap-2 text-[#F8FAFC] hover:text-[#A3E635] transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#A3E635] shrink-0" />
                akiplextechnologies@gmail.com
              </a>
              <a
                href="mailto:samson@hotdeal.space"
                className="flex items-center gap-2 text-[#94A3B8] hover:text-[#A3E635] transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" />
                samson@hotdeal.space
              </a>
              <a
                href="https://wa.me/2349036066672"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#34D399] hover:underline font-medium"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                +2349036066672
              </a>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenAudit}
                className="btn-shine px-4 py-2.5 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-xs transition-colors w-full"
              >
                Get a Free Store Audit
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <div>
            © 2026 AKIPLEX Technologies. Founded by Akinpelu Samson. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[#94A3B8]/60 cursor-default select-none">Privacy Policy</span>
            <span aria-hidden="true" className="text-white/20">·</span>
            <span className="text-[#94A3B8]/60 cursor-default select-none">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
