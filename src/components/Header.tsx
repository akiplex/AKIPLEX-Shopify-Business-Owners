import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Calculator, ArrowRight, Zap, ChevronRight, ExternalLink } from 'lucide-react';
import { PageRoute } from '../types';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenSeoInspector?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenSeoInspector,
}) => {
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile drawer on escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navItems: { label: string; page: PageRoute }[] = [
    { label: 'Home', page: 'home' },
    { label: 'About Me', page: 'about' },
    { label: 'Projects Done', page: 'portfolio' },
    { label: 'Services', page: 'services' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleNavClick = (page: PageRoute) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="relative w-full z-40 bg-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#A6CF03] rounded-lg p-1"
          aria-label="Akiplex Technologies Home"
        >
          <img
            src="https://res.cloudinary.com/fcxahwnk/image/upload/v1785937575/NEW_LOGO_mdbkmo.png"
            alt="Akiplex Technologies Logo"
            className="w-10 h-10 object-contain rounded-xl group-hover:scale-105 transition-transform"
          />
          <div className="text-left">
            <div className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
              AKIPLEX
            </div>
            <div className="text-[10px] font-medium tracking-widest text-slate-400 uppercase -mt-0.5">
              TECHNOLOGIES
            </div>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/80 p-1.5 rounded-full border border-slate-800 backdrop-blur-sm">
          {navItems.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                onClick={() => handleNavClick(item.page)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-[#A6CF03] text-black shadow-md shadow-[#A6CF03]/30 font-extrabold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden sm:flex items-center gap-2">
          {/* Behance Quick Link */}
          <a
            href="https://www.behance.net/akiplex"
            target="_blank"
            rel="noreferrer"
            className="px-3 py-2 rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 text-xs font-bold flex items-center gap-1.5 transition-colors"
            title="Behance Portfolio"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Behance
          </a>

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-slate-600 dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Contact Quote Action */}
          <a
            href="mailto:akiplextechnologies@gmail.com?subject=Project%20Quote%20Inquiry%20-%20Akiplex%20Technologies"
            className="px-5 py-2.5 rounded-xl bg-[#A6CF03] hover:bg-[#B8E000] text-black font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-[#A6CF03]/20 transition-all ml-1"
          >
            Get Quote
            <ArrowRight className="w-3.5 h-3.5 text-black" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300"
            aria-label="Toggle theme mode"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute inset-x-0 top-full bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 p-6 shadow-2xl transition-all animate-fade-in z-50">
          <div className="space-y-2 mb-6">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavClick(item.page)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-between transition-colors ${
                  currentPage === item.page
                    ? 'bg-[#A6CF03] text-black font-extrabold'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900'
                }`}
              >
                <span>{item.label}</span>
                <ChevronRight className="w-4 h-4 opacity-50" />
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <a
              href="mailto:akiplextechnologies@gmail.com?subject=Project%20Quote%20Inquiry%20-%20Akiplex%20Technologies"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-3 px-4 rounded-xl bg-[#A6CF03] hover:bg-[#B8E000] text-black font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-[#A6CF03]/20"
            >
              Get Custom Project Quote
              <ArrowRight className="w-4 h-4 text-black" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
