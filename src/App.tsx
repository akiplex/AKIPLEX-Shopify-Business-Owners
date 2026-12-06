import React, { useState, useEffect } from 'react';
import { PageRoute, CaseStudy, ServiceItem, SeoMetaData } from './types';
import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { AuditModal } from './components/AuditModal';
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
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(null);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [isAuditOpen, setIsAuditOpen] = useState<boolean>(false);
  const [auditFocus, setAuditFocus] = useState<string>('');
  const [isSeoInspectorOpen, setIsSeoInspectorOpen] = useState<boolean>(false);
  const [prefilledService, setPrefilledService] = useState<string>('');
  const [prefilledEstimate, setPrefilledEstimate] = useState<string>('');

  const handleNavigate = (page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);
    if (sectionId) {
      setPendingSectionId(sectionId);
    } else {
      setPendingSectionId(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (currentPage === 'home' && pendingSectionId) {
      const timer = setTimeout(() => {
        const el = document.getElementById(pendingSectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setPendingSectionId(null);
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [currentPage, pendingSectionId]);

  const handleOpenAudit = (focus?: string) => {
    setAuditFocus(focus || '');
    setIsAuditOpen(true);
  };

  const handleSelectServiceForQuote = (serviceTitle: string) => {
    setPrefilledService(serviceTitle);
  };

  const handleQuoteWithEstimate = (estimateSummary: string) => {
    setPrefilledEstimate(estimateSummary);
    handleNavigate('contact');
  };

  const getPageSeo = (): SeoMetaData => {
    switch (currentPage) {
      case 'services':
        return {
          ...DEFAULT_SEO,
          title: 'Shopify & Ecommerce Services | AKIPLEX Technologies',
          description:
            'Explore Shopify store design, redesign, conversion rate optimization (CRO), technical SEO, Klaviyo automation, and payment gateway setup by Akinpelu Samson.',
          canonicalUrl: 'https://akiplextechnologies.com/services',
          schemaType: 'Service',
        };
      case 'portfolio':
        return {
          ...DEFAULT_SEO,
          title: 'Selected Shopify Work & Case Studies | AKIPLEX Technologies',
          description:
            'Explore Shopify storefront designs and builds delivered by AKIPLEX Technologies.',
          canonicalUrl: 'https://akiplextechnologies.com/portfolio',
        };
      case 'calculator':
        return {
          ...DEFAULT_SEO,
          title: 'Project Cost Calculator | AKIPLEX Technologies',
          description:
            'Estimate your Shopify store design or ecommerce project scope with transparent pricing.',
          canonicalUrl: 'https://akiplextechnologies.com/calculator',
        };
      case 'compressor':
        return {
          ...DEFAULT_SEO,
          title: 'WebP Image Compressor | AKIPLEX Technologies',
          description:
            'Client-side Canvas image compressor converting store product photos to WebP for faster page loads.',
          canonicalUrl: 'https://akiplextechnologies.com/compressor',
        };
      case 'about':
        return {
          ...DEFAULT_SEO,
          title: 'About Akinpelu Samson | Founder & Shopify Developer at AKIPLEX Technologies',
          description:
            'Meet Akinpelu Samson, Founder of AKIPLEX Technologies and Shopify Partner helping ecommerce brands grow online.',
          canonicalUrl: 'https://akiplextechnologies.com/about',
        };
      case 'contact':
        return {
          ...DEFAULT_SEO,
          title: 'Book a Free Store Audit | AKIPLEX Technologies',
          description:
            'Message Akinpelu Samson for a free Shopify store audit, redesign quote, or ecommerce growth consultation.',
          canonicalUrl: 'https://akiplextechnologies.com/contact',
          schemaType: 'ContactPage',
        };
      default:
        return DEFAULT_SEO;
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#0B0F17] text-[#94A3B8] font-sans selection:bg-[#A3E635] selection:text-[#0B0F17] flex flex-col justify-between">
        <Header
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onOpenAudit={() => handleOpenAudit()}
        />

        <main className="flex-1">
          {currentPage === 'home' && (
            <HomePage
              onNavigate={handleNavigate}
              onSelectCaseStudy={setSelectedCaseStudy}
              onSelectService={setSelectedService}
              onOpenAudit={handleOpenAudit}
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

        <Footer onNavigate={handleNavigate} onOpenAudit={() => handleOpenAudit()} />

        <CaseStudyModal
          caseStudy={selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
          onRequestQuote={() => {
            setSelectedCaseStudy(null);
            handleOpenAudit(selectedCaseStudy?.title);
          }}
        />

        <ServiceDetailModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onBookAudit={(serviceTitle) => handleOpenAudit(serviceTitle)}
        />

        <AuditModal
          isOpen={isAuditOpen}
          initialFocus={auditFocus}
          onClose={() => setIsAuditOpen(false)}
          onOpenFullContact={(serviceTitle) => {
            setPrefilledService(serviceTitle);
            handleNavigate('contact');
          }}
        />

        <SeoInspectorModal
          isOpen={isSeoInspectorOpen}
          onClose={() => setIsSeoInspectorOpen(false)}
          currentSeo={getPageSeo()}
        />
      </div>
    </ThemeProvider>
  );
}
