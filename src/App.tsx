import React, { useState, useEffect, Suspense, lazy } from 'react';
import { PageRoute, CaseStudy, ServiceItem, SeoMetaData } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';
import { DEFAULT_SEO } from './utils/seo';

// Lazy-load secondary pages
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const PortfolioPage = lazy(() =>
  import('./pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage }))
);
const CalculatorPage = lazy(() =>
  import('./pages/CalculatorPage').then((m) => ({ default: m.CalculatorPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const CompressorPage = lazy(() =>
  import('./pages/CompressorPage').then((m) => ({ default: m.CompressorPage }))
);

// Lazy-load modals only when opened
const CaseStudyModal = lazy(() =>
  import('./components/CaseStudyModal').then((m) => ({ default: m.CaseStudyModal }))
);
const ServiceDetailModal = lazy(() =>
  import('./components/ServiceDetailModal').then((m) => ({ default: m.ServiceDetailModal }))
);
const AuditModal = lazy(() =>
  import('./components/AuditModal').then((m) => ({ default: m.AuditModal }))
);
const SeoInspectorModal = lazy(() =>
  import('./components/SeoInspectorModal').then((m) => ({ default: m.SeoInspectorModal }))
);

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="w-8 h-8 rounded-full border-2 border-[#A3E635]/30 border-t-[#A3E635] animate-spin" aria-label="Loading page" />
    </div>
  );
}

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
            'Explore Shopify store design, redesign, conversion rate optimization (CRO), technical SEO, Klaviyo automation, and payment gateway setup by Samson A.',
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
            'Client side Canvas image compressor converting store product photos to WebP for faster page loads.',
          canonicalUrl: 'https://akiplextechnologies.com/compressor',
        };
      case 'about':
        return {
          ...DEFAULT_SEO,
          title: 'About Samson A. | Founder & CEO, AKIPLEX Technologies',
          description:
            'Meet Samson A., Founder & CEO, AKIPLEX Technologies, helping ecommerce brands grow online.',
          canonicalUrl: 'https://akiplextechnologies.com/about',
        };
      case 'contact':
        return {
          ...DEFAULT_SEO,
          title: 'Book a Free Store Audit | AKIPLEX Technologies',
          description:
            'Message Samson A. for a free Shopify store audit, redesign quote, or ecommerce growth consultation.',
          canonicalUrl: 'https://akiplextechnologies.com/contact',
          schemaType: 'ContactPage',
        };
      default:
        return DEFAULT_SEO;
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] text-[#F8FAFC] font-sans selection:bg-[#A3E635] selection:text-[#0B0F17] flex flex-col justify-between">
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

          {currentPage !== 'home' && (
            <Suspense fallback={<PageFallback />}>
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

              {currentPage === 'about' && (
                <AboutPage
                  onNavigate={handleNavigate}
                  onOpenAudit={() => handleOpenAudit()}
                />
              )}

              {currentPage === 'contact' && (
                <ContactPage
                  prefilledService={prefilledService}
                  prefilledEstimate={prefilledEstimate}
                />
              )}
            </Suspense>
          )}
        </main>

        <Footer onNavigate={handleNavigate} onOpenAudit={() => handleOpenAudit()} />
        <FloatingWhatsApp />

        {selectedCaseStudy && (
          <Suspense fallback={null}>
            <CaseStudyModal
              caseStudy={selectedCaseStudy}
              onClose={() => setSelectedCaseStudy(null)}
              onRequestQuote={() => {
                setSelectedCaseStudy(null);
                handleOpenAudit(selectedCaseStudy?.title);
              }}
            />
          </Suspense>
        )}

        {selectedService && (
          <Suspense fallback={null}>
            <ServiceDetailModal
              service={selectedService}
              onClose={() => setSelectedService(null)}
              onBookAudit={(serviceTitle) => handleOpenAudit(serviceTitle)}
            />
          </Suspense>
        )}

        {isAuditOpen && (
          <Suspense fallback={null}>
            <AuditModal
              isOpen={isAuditOpen}
              initialFocus={auditFocus}
              onClose={() => setIsAuditOpen(false)}
              onOpenFullContact={(serviceTitle) => {
                setPrefilledService(serviceTitle);
                handleNavigate('contact');
              }}
            />
          </Suspense>
        )}

        {isSeoInspectorOpen && (
          <Suspense fallback={null}>
            <SeoInspectorModal
              isOpen={isSeoInspectorOpen}
              onClose={() => setIsSeoInspectorOpen(false)}
              currentSeo={getPageSeo()}
            />
          </Suspense>
        )}
      </div>
  );
}
