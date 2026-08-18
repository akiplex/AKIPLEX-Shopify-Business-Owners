import React from 'react';
import { Mail, Phone, MapPin, ArrowRight, Instagram, Star, ExternalLink, Twitter, Facebook, User } from 'lucide-react';
import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-slate-800/80">
          {/* Col 1 & 2: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="https://res.cloudinary.com/fcxahwnk/image/upload/v1785937575/NEW_LOGO_mdbkmo.png"
                alt="Akiplex Technologies Logo"
                className="w-10 h-10 object-contain rounded-xl"
              />
              <div>
                <span className="font-black text-2xl text-white tracking-tight">
                  Akiplex <span className="text-[#A6CF03]">Technologies</span>
                </span>
                <div className="text-[10px] text-[#A6CF03] font-bold tracking-wider uppercase">
                  Ecommerce Growth Studio
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed max-w-sm font-medium">
              Ecommerce growth studio. Founded by Samson Akinpelu.
            </p>

            {/* Social & Portfolio Links */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <a
                href="https://www.trustpilot.com/review/akiplextechnologies.com"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-xl bg-[#00b67a]/15 border border-[#00b67a]/40 text-[#00b67a] hover:bg-[#00b67a]/25 text-xs font-bold flex items-center gap-1.5 transition-colors"
                aria-label="Trustpilot Review"
              >
                <Star className="w-3.5 h-3.5 fill-[#00b67a]" />
                Trustpilot
              </a>
              <a
                href="https://www.google.com/search?q=Akiplex+Technologies&stick=H4sIAAAAAAAA_-NgU1I1qDA0MDG3MDVMtrSwSDFKNTC2AgqZmxkbWJgYGqalphiaGxksYhVxzM4syEmtUAhJTc7Iy8_JT89MLQYArP7oy0AAAAA&hl=en&mat=CYAyHu3G7lToElcBa0lj__NxsMz1LjHIgC-OWuT4IqyDf9I4Er_2DKNOxhLaWCk1sBu9yJD74tGrKIGoXHYpSAnvoiCkP8Rpwr3bWZruau--99MVUPUkxHJ6u1_0lQhCR2s&authuser=0"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400 hover:bg-blue-500/20 text-xs font-bold flex items-center gap-1.5 transition-colors"
                aria-label="Google Business Profile"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Google Business
              </a>
              <a
                href="https://www.behance.net/akiplex"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors"
                aria-label="Behance"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Behance
              </a>
              <a
                href="https://www.fiverr.com/akinpelu_segunn"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 text-xs font-bold flex items-center gap-1.5 transition-colors"
                aria-label="Fiverr"
              >
                <Star className="w-3.5 h-3.5 fill-emerald-400" />
                Fiverr
              </a>
              <a
                href="https://www.instagram.com/akiplex"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 hover:bg-purple-500/20 text-xs font-bold flex items-center gap-1.5 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-3.5 h-3.5 text-purple-400" />
                Instagram
              </a>
              <a
                href="https://x.com/akiplex"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400 hover:bg-sky-500/20 text-xs font-bold flex items-center gap-1.5 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-3.5 h-3.5 text-sky-400" />
                Twitter
              </a>
              <a
                href="https://www.facebook.com/akiplex"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/20 text-xs font-bold flex items-center gap-1.5 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-3.5 h-3.5 text-indigo-400" />
                Facebook
              </a>
            </div>
          </div>

          {/* Col 3: Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-[#A6CF03] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-[#A6CF03] transition-colors">
                  About Me
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('portfolio')} className="hover:text-[#A6CF03] transition-colors">
                  Projects Done
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-[#A6CF03] transition-colors">
                  Engineering Services
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-[#A6CF03] transition-colors">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4 & 5: About Me Section */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              About Me
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              Hi, I'm <strong className="text-white">Samson Akinpelu</strong>, Founder of Akiplex Technologies. I specialize in designing and launching high-converting Shopify storefronts, bespoke ecommerce architectures, and modern web solutions that scale brands.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-[#A6CF03] hover:bg-slate-800 transition-colors"
              >
                <User className="w-3.5 h-3.5" />
                View Full Bio & Experience
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Copyright & Links */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © 2026 Akiplex Technologies. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <a href="mailto:akiplextechnologies@gmail.com" className="hover:text-[#A6CF03] transition-colors font-medium text-slate-200">
              akiplextechnologies@gmail.com
            </a>
            <span className="text-slate-700">•</span>
            <a href="mailto:samson@hotdeal.space" className="hover:text-[#A6CF03] transition-colors font-medium text-slate-400">
              samson@hotdeal.space
            </a>
            <span className="text-slate-700">•</span>
            <a href="tel:+2349036066672" className="hover:text-[#A6CF03] transition-colors">
              +2349036066672
            </a>
            <span className="text-slate-700">•</span>
            <span className="text-slate-500 cursor-default select-none">Privacy Policy</span>
            <span className="text-slate-700">•</span>
            <span className="text-slate-500 cursor-default select-none">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
