import React, { useState, useEffect } from 'react';
import { PageRoute, CaseStudy, SeoMetaData } from './types';
import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
import { SeoInspectorModal } from './components/SeoInspectorModal';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CompressorPage } from './pages/CompressorPage';
import { DEFAULT_SEO } from './utils/seo';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const [isSeoInspectorOpen, setIsSeoInspectorOpen] = useState<boolean>(false);
  const [prefilledService, setPrefilledService] = useState<string>('');
  const [prefilledEstimate, setPrefilledEstimate] = useState<string>('');

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectServiceForQuote = (serviceTitle: string) => {
    setPrefilledService(serviceTitle);
  };

  const handleQuoteWithEstimate = (estimateSummary: string) => {
    setPrefilledEstimate(estimateSummary);
    handleNavigate('contact');
  };

  // Determine active SEO metadata based on current page
  const getPageSeo = (): SeoMetaData => {
    switch (currentPage) {
      case 'services':
        return {
          ...DEFAULT_SEO,
          title: 'Engineering & AI Services | Akiplex Technologies',
          description:
            'Explore Akiplex Technologies full suite of software development services: Custom Web Architecture, Mobile Apps, Gemini AI Workflows, Cloud DevOps, and CRM Systems.',
          canonicalUrl: 'https://akiplextechnologies.lovable.app/services',
          schemaType: 'Service',
        };
      case 'portfolio':
        return {
          ...DEFAULT_SEO,
          title: 'Case Studies & Portfolio | Akiplex Technologies',
          description:
            'Explore real-world software & AI engineering case studies delivered by Akiplex Technologies for leaders in FinTech, Healthcare, Logistics, and E-Commerce.',
          canonicalUrl: 'https://akiplextechnologies.lovable.app/portfolio',
        };
      case 'calculator':
        return {
          ...DEFAULT_SEO,
          title: 'Project Cost Calculator | Akiplex Technologies',
          description:
            'Estimate your custom software, mobile app, or AI project investment in seconds with our interactive calculator.',
          canonicalUrl: 'https://akiplextechnologies.lovable.app/calculator',
        };
      case 'compressor':
        return {
          ...DEFAULT_SEO,
          title: 'Automated Image Compression Engine | Akiplex Technologies',
          description:
            'Client-side Canvas image compressor tool converting images to optimized WebP format for 80%+ faster web asset load times.',
          canonicalUrl: 'https://akiplextechnologies.lovable.app/compressor',
        };
      case 'about':
        return {
          ...DEFAULT_SEO,
          title: 'About Akiplex Technologies | Software & AI Engineering Company',
          description:
            'Akiplex Technologies is a premier global software engineering firm specializing in high-performance web applications, cloud infrastructure, and AI automation.',
          canonicalUrl: 'https://akiplextechnologies.lovable.app/about',
        };
      case 'contact':
        return {
          ...DEFAULT_SEO,
          title: 'Contact Engineering Team | Akiplex Technologies',
          description:
            'Get in touch with Akiplex Technologies senior software architects to discuss your web, mobile, or AI automation project.',
          canonicalUrl: 'https://akiplextechnologies.lovable.app/contact',
          schemaType: 'ContactPage',
        };
      default:
        return DEFAULT_SEO;
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[var(--background)] text-[var(--text)] font-sans selection:bg-[#A6CF03] selection:text-black transition-colors duration-300 flex flex-col justify-between">
        {/* Navigation Header */}
        <Header
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onOpenSeoInspector={() => setIsSeoInspectorOpen(true)}
        />

        {/* Main Content Area */}
        <main className="flex-1">
          {currentPage === 'home' && (
            <HomePage
              onNavigate={handleNavigate}
              onSelectCaseStudy={setSelectedCaseStudy}
            />
          )}

          {currentPage === 'services' && (
            <ServicesPage
              onNavigate={handleNavigate}
              onSelectServiceForQuote={handleSelectServiceForQuote}
            />
          )}

          {currentPage === 'portfolio' && (
            <PortfolioPage
              onNavigate={handleNavigate}
              onSelectCaseStudy={setSelectedCaseStudy}
            />
          )}

          {currentPage === 'calculator' && (
            <CalculatorPage
              onNavigate={handleNavigate}
              onRequestQuoteWithEstimate={handleQuoteWithEstimate}
            />
          )}

          {currentPage === 'compressor' && <CompressorPage />}

          {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}

          {currentPage === 'contact' && (
            <ContactPage
              prefilledService={prefilledService}
              prefilledEstimate={prefilledEstimate}
            />
          )}
        </main>

        {/* Footer */}
        <Footer onNavigate={handleNavigate} />

        {/* Case Study Detail Modal */}
        <CaseStudyModal
          caseStudy={selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
          onRequestQuote={() => handleNavigate('contact')}
        />

        {/* SEO Inspector & Social Card Preview Modal */}
        <SeoInspectorModal
          isOpen={isSeoInspectorOpen}
          onClose={() => setIsSeoInspectorOpen(false)}
          currentSeo={getPageSeo()}
        />
      </div>
    </ThemeProvider>
  );
}
