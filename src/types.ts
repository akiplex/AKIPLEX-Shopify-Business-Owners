export type PageRoute = 'home' | 'services' | 'portfolio' | 'calculator' | 'about' | 'contact' | 'compressor';

export type ThemeMode = 'dark' | 'light';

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
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  storeName?: string;
  storeUrl?: string;
  industry: string;
  category: 'web' | 'mobile' | 'ai' | 'cloud' | 'ecommerce';
  summary: string;
  challenge: string;
  solution: string;
  results: {
    label: string;
    value: string;
  }[];
  techStack: string[];
  imageUrl: string;
  featured: boolean;
  behanceUrl?: string;
  embedUrl?: string;
  liveUrl?: string;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
    company: string;
    avatar: string;
  };
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  industry: string;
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
