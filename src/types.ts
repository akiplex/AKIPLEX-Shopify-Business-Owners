export type PageRoute = 'home' | 'services' | 'portfolio' | 'calculator' | 'about' | 'contact' | 'compressor';

export type PortfolioCategory =
  | 'Shopify Stores'
  | 'Marketing & CRO'
  | 'Payments'
  | 'Online Courses';

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: string;
  iconName: string;
  features: string[];
  techStack: string[];
  timeline: string;
  startingPrice: string;
  priceNote?: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  description: string;
  highlights: string[];
  popular?: boolean;
  ctaLabel: string;
}

export interface ProblemSolutionItem {
  id: string;
  problem: string;
  symptom: string;
  solution: string;
  iconName: string;
}

export interface ProcessStepItem {
  step: string;
  title: string;
  description: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: PortfolioCategory;
  imageUrl: string;
  summary: string;
  services: string[];
  deliveredVia: string;
  featured?: boolean;
  fiverrUrl?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  coreShopify?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  translation?: string;
  username: string;
  country: string;
  countryFlag: string;
  service: string;
  rating: number;
}

export interface TechStackItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'AI & Data' | 'Cloud & DevOps' | 'Mobile';
  icon: string;
  description: string;
}

export interface CompressionResult {
  originalFile: File;
  originalSize: number;
  compressedSize: number;
  compressedDataUrl: string;
  compressedBlob: Blob;
  savingsPercentage: number;
  dimensions: {
    width: number;
    height: number;
  };
  quality: number;
  format: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  company: string;
  serviceCategory: string;
  budgetRange: string;
  timeline: string;
  message: string;
  attachment?: CompressionResult | null;
}

export interface SeoMetaData {
  title: string;
  description: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  canonicalUrl: string;
  schemaType?: 'Organization' | 'WebPage' | 'Service' | 'ContactPage';
}
