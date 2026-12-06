import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { PageRoute } from '../types';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenAudit: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenAudit,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { label: 'Services', sectionId: 'services' },
    { label: 'Work', sectionId: 'work' },
    { label: 'Process', sectionId: 'process' },
    { label: 'About', sectionId: 'about' },
    { label: 'FAQ', sectionId: 'faq' },
  ];

  const handleSectionClick = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    if (currentPage !== 'home') {
      onNavigate('home', sectionId);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-3 z-40 px-4 sm:px-6 pointer-events-none">
      <div
        className={`mx-auto pointer-events-auto transition-all duration-300 ease-out ${
          isScrolled ? 'max-w-[1100px]' : 'max-w-[1200px]'
        }`}
      >
        <div
          className={`rounded-full backdrop-blur-md bg-[#121826]/80 border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.45)] flex items-center justify-between gap-4 lg:gap-8 transition-all duration-300 ${
            isScrolled ? 'py-2 px-4 sm:px-5' : 'py-2.5 px-4 sm:px-6'
          }`}
        >
          {/* Zone 1: Brand Logo */}
          <button
            type="button"
            onClick={() => {
              setIsMobileMenuOpen(false);
              onNavigate('home');
            }}
            className="flex items-center gap-2.5 shrink-0 rounded-full pr-1 focus-visible:outline-2 focus-visible:outline-[#A3E635]"
            aria-label="AKIPLEX Technologies Home"
          >
            <img
              src="https://res.cloudinary.com/fcxahwnk/image/upload/v1785937575/NEW_LOGO_mdbkmo.png"
              alt="AKIPLEX Technologies Logo"
              width={32}
              height={32}
              className="w-8 h-8 object-contain rounded-lg shrink-0"
            />
            <span className="font-heading font-bold text-base sm:text-lg tracking-tight text-[#F8FAFC] whitespace-nowrap">
              AKIPLEX
            </span>
          </button>

          {/* Zone 2: Clean Typography Nav Links */}
          <nav
            className="hidden md:flex items-center gap-6 lg:gap-7"
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => (
              <button
                key={link.sectionId}
                type="button"
                onClick={() => handleSectionClick(link.sectionId)}
                className="relative text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#A3E635] hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Primary Lime CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenAudit();
              }}
              className="btn-shine hidden sm:inline-flex items-center gap-1.5 px-4 lg:px-5 py-2 rounded-full bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 shadow-[0_4px_20px_rgba(163,230,53,0.25)] transition-colors"
            >
              <span>Book a Free Audit</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#0B0F17]/80 border border-white/[0.08] text-[#F8FAFC] hover:border-[#A3E635]/40 transition-colors"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Menu */}
        {isMobileMenuOpen && (
          <div
            id="mobile-nav-menu"
            className="md:hidden mt-2 rounded-2xl backdrop-blur-xl bg-[#121826]/95 border border-white/[0.08] p-4 shadow-2xl space-y-2 transition-all duration-200"
          >
            <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <button
                  key={link.sectionId}
                  type="button"
                  onClick={() => handleSectionClick(link.sectionId)}
                  className="w-full text-left px-4 min-h-[44px] rounded-xl text-sm font-medium text-[#F8FAFC] hover:bg-white/[0.05] hover:text-[#A3E635] flex items-center justify-between transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#94A3B8]" aria-hidden="true" />
                </button>
              ))}
            </nav>

            <div className="pt-2 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenAudit();
                }}
                className="btn-shine w-full min-h-[44px] px-4 py-3 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <span>Book a Free Audit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
