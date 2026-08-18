import { ServiceItem, CaseStudy, FAQItem, Testimonial, TechStackItem } from '../types';
import shopifyPetMockup from '../assets/images/shopify_pet_mockup_1786980077566.jpg';
import shopifyDesignMockup from '../assets/images/shopify_design_mockup_1786980093259.jpg';
import thredsTrinkletsMockup from '../assets/images/threds_trinklets_mockup_1786980806088.jpg';
import sairratechMockup from '../assets/images/sairratech_mockup_1786980819720.jpg';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'shopify-dev',
    title: 'Shopify Store Design & Development',
    shortDesc: 'Bespoke, high-converting Shopify 2.0 store builds, custom Liquid themes, and headless storefronts.',
    fullDesc: 'We design and develop custom Shopify online stores engineered to elevate brand credibility, optimize customer journeys, and drive sustainable e-commerce growth.',
    category: 'Ecommerce',
    iconName: 'ShoppingCart',
    features: [
      'Custom Shopify 2.0 Theme Design & Liquid Coding',
      'Shopify Store Redesign & Mobile UX Enhancement',
      'Headless Shopify Storefronts (React / Next.js)',
      'Custom App & Payment Gateway Integrations',
      'Sub-Second Page Load Speed Optimization'
    ],
    techStack: ['Shopify 2.0', 'Liquid', 'React', 'Tailwind CSS', 'Klaviyo', 'Stripe'],
    timeline: '2 - 5 Weeks',
    startingPrice: '$2,500'
  },
  {
    id: 'cro-optimization',
    title: 'Conversion Rate Optimization (CRO)',
    shortDesc: 'Data-driven CRO audits, checkout optimization, A/B testing, and friction-free user journeys.',
    fullDesc: 'Turn store visitors into repeat buyers. We analyze user recording behavior, heatmap analytics, and checkout funnel drop-offs to implement revenue-maximizing UX improvements.',
    category: 'Growth',
    iconName: 'TrendingUp',
    features: [
      'Comprehensive Store & Checkout UX Audit',
      'Heatmap & User Behavior Recording Analysis',
      'A/B Split Testing & Value Proposition Messaging',
      'Cart Abandonment & One-Click Upsell Systems',
      'Mobile-First Touch & Tap Target Optimization'
    ],
    techStack: ['Hotjar', 'Google Analytics 4', 'VWO', 'Shopify Plus', 'Google Tag Manager'],
    timeline: '1 - 3 Weeks',
    startingPrice: '$1,800'
  },
  {
    id: 'ecommerce-growth',
    title: 'Ecommerce Growth & Digital Marketing',
    shortDesc: 'Full-funnel digital strategy, retention marketing, email automation, and store SEO optimization.',
    fullDesc: 'Build long-term brand equity and customer lifetime value. From Shopify SEO to automated Klaviyo email flows and social growth strategies.',
    category: 'Marketing',
    iconName: 'Target',
    features: [
      'Klaviyo Email & SMS Marketing Automation',
      'Shopify On-Page & Technical SEO Optimization',
      'Customer Retention & Subscription Workflows',
      'Omnichannel Brand Positioning Strategy',
      'Performance Analytics & ROI Dashboarding'
    ],
    techStack: ['Klaviyo', 'Google Search Console', 'SEMrush', 'Meta Pixel', 'Shopify SEO'],
    timeline: 'Ongoing / Monthly',
    startingPrice: '$2,500/mo'
  },
  {
    id: 'web-cloud',
    title: 'Custom Web & Cloud Architecture',
    shortDesc: 'Ultra-fast, scalable web applications built with React, Next.js, and serverless cloud infrastructure.',
    fullDesc: 'We architect enterprise-grade web applications with pixel-perfect responsive designs, instant load times, microservice backends, and bulletproof security.',
    category: 'Engineering',
    iconName: 'Globe',
    features: [
      'Single Page & Full-Stack SSR Web Apps',
      'Microservices & REST / GraphQL APIs',
      'Cloud Deployment on AWS, GCP & Vercel',
      'Automated CI/CD Pipelines & Zero-Downtime Releases',
      'SEO & Performance Optimization (100 Lighthouse score)'
    ],
    techStack: ['React 19', 'Next.js', 'Node.js', 'Express', 'TypeScript', 'Tailwind CSS', 'AWS', 'Docker'],
    timeline: '3 - 8 Weeks',
    startingPrice: '$5,000'
  },
  {
    id: 'ai-automation',
    title: 'Custom AI & Business Automation',
    shortDesc: 'Autonomous AI workflows, customer support bots, order processing pipelines, and LLM integrations.',
    fullDesc: 'Empower your online business with automated customer service, intelligent lead routing, inventory forecasting, and Gemini AI workflows.',
    category: 'Artificial Intelligence',
    iconName: 'Bot',
    features: [
      'Custom LLM Fine-tuning & Prompt Engineering',
      'Autonomous Multi-Agent AI Workflows',
      'Automated Lead Qualification & AI Customer Support',
      'Custom Inventory & Sales Forecasting AI',
      'Gemini API & OpenAI Middleware Services'
    ],
    techStack: ['Gemini API', 'OpenAI', 'LangChain', 'Python', 'FastAPI', 'Node.js'],
    timeline: '3 - 6 Weeks',
    startingPrice: '$4,500'
  },
  {
    id: 'uiux-design',
    title: 'UI/UX Product Design & Brand Positioning',
    shortDesc: 'Human-centered UI/UX design, interactive wireframing, e-commerce branding, and Figma design systems.',
    fullDesc: 'Turn complex brand ideas into clear visual identities. We create full Figma design systems, dark/light interactive prototypes, and conversion-focused store mockups.',
    category: 'Design',
    iconName: 'Palette',
    features: [
      'User Research, Persona Mapping & Wireframing',
      'High-Fidelity Interactive Prototypes',
      'Scalable Figma Design Systems & Token Libraries',
      'Brand Identity, Typography & Color Tokens',
      'Behance-Grade Visual Showcase Assets'
    ],
    techStack: ['Figma', 'Framer', 'Tailwind CSS', 'Photoshop', 'Illustrator'],
    timeline: '2 - 4 Weeks',
    startingPrice: '$3,000'
  }
];

export const PORTFOLIO_DATA: CaseStudy[] = [
  {
    id: 'shopify-pet-product-launch',
    title: 'Shopify Store Successfully Launched (Pet Product)',
    client: 'Pet Care & Accessories Brand',
    storeName: 'Pet Care Essentials Store',
    storeUrl: 'https://petcareessentials.com',
    industry: 'E-Commerce / Pet Care',
    category: 'ecommerce',
    summary: 'A bespoke, high-converting Shopify 2.0 store build designed for pet products with custom Liquid sections, engaging product galleries, and seamless cart checkout.',
    challenge: 'The client needed a captivating, trust-building Shopify store for pet supplies to maximize online conversion rate, reduce cart friction, and showcase product quality.',
    solution: 'Designed and engineered an engaging Shopify 2.0 theme with high-res product galleries, instant slide-out cart drawer, customer review integration, and mobile-first tap responsiveness.',
    results: [
      { label: 'Store Status', value: '100% Live' },
      { label: 'Mobile UX Grade', value: '99/100' },
      { label: 'Conversion Funnel', value: 'Optimized' }
    ],
    techStack: ['Shopify 2.0', 'Liquid', 'Klaviyo', 'Tailwind CSS', 'Conversion Rate Optimization'],
    imageUrl: shopifyPetMockup,
    featured: true,
    behanceUrl: 'https://www.behance.net/gallery/232385195/SHOPIFY-STORE-SUCCESSFULLY-LAUNCHED-%28-PET-PRODUCT%29',
    embedUrl: 'https://www.behance.net/embed/project/232385195?ilo0=1',
    liveUrl: 'https://www.fiverr.com/akinpelu_segunn',
    testimonial: {
      quote: 'Akinpelu Samson developed a stunning, ultra-fast Shopify store for our pet brand. The attention to detail, conversion strategy, and execution were world-class.',
      author: 'Pet Brand Client',
      role: 'E-Commerce Manager',
      company: 'Pet Care Essentials',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    }
  },
  {
    id: 'shopify-store-design-showcase',
    title: 'Shopify Store Design & Brand Positioning',
    client: 'E-Commerce Brand',
    storeName: 'Apex Retail Store',
    storeUrl: 'https://apexstore.com',
    industry: 'E-Commerce / Retail',
    category: 'ecommerce',
    summary: 'A high-converting Shopify 2.0 storefront design with custom UI/UX wireframing, conversion-focused sections, and elegant brand positioning.',
    challenge: 'Establishing a premium digital storefront identity that balances rich visual brand storytelling with ultra-fast mobile navigation and high checkout conversion rates.',
    solution: 'Designed and prototyped modern Shopify 2.0 theme layouts featuring hero promotional banners, sticky quick-buy drawers, trust badging, and responsive mobile UX.',
    results: [
      { label: 'UX Rating', value: '100% Pass' },
      { label: 'Design System', value: 'Shopify 2.0' },
      { label: 'Behance Showcase', value: 'Featured' }
    ],
    techStack: ['Shopify 2.0', 'Figma', 'UI/UX Design', 'Liquid', 'Ecommerce Growth'],
    imageUrl: shopifyDesignMockup,
    featured: true,
    behanceUrl: 'https://www.behance.net/gallery/231981397/SHOPIFY-STORE-DESIGN',
    embedUrl: 'https://www.behance.net/embed/project/231981397?ilo0=1',
    liveUrl: 'https://www.fiverr.com/akinpelu_segunn',
    testimonial: {
      quote: 'Samson designed a clean, captivating Shopify store layout that perfectly captured our vision and elevated our product positioning.',
      author: 'Store Director',
      role: 'Founder & CEO',
      company: 'E-Commerce Retail Brand',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    }
  },
  {
    id: 'threds-trinklets-online-store',
    title: 'Threds & Trinklets Online Store',
    client: 'Threds & Trinklets',
    storeName: 'Threds & Trinklets Store',
    storeUrl: 'https://thredstrinklets.com',
    industry: 'E-Commerce / Fashion & Accessories',
    category: 'ecommerce',
    summary: 'Custom Shopify storefront and brand identity for Threds & Trinklets, featuring curated product collections, seamless checkout flows, and mobile-optimized browsing.',
    challenge: 'The brand needed a modern, aesthetically pleasing online store that seamlessly highlighted fashion accessories and jewelry collections while maximizing conversion rates.',
    solution: 'Designed and built an intuitive Shopify 2.0 store with custom gallery sliders, sticky cart drawer, wishlist integrations, and high-speed image optimization.',
    results: [
      { label: 'Conversion Funnel', value: 'Optimized' },
      { label: 'Mobile Score', value: '98/100' },
      { label: 'Behance Showcase', value: 'Featured' }
    ],
    techStack: ['Shopify 2.0', 'Liquid', 'UI/UX Design', 'Klaviyo', 'CRO'],
    imageUrl: thredsTrinkletsMockup,
    featured: true,
    behanceUrl: 'https://www.behance.net/gallery/232194597/Threds-Trinklets-ONLINE-STORE',
    embedUrl: 'https://www.behance.net/embed/project/232194597?ilo0=1',
    liveUrl: 'https://www.fiverr.com/akinpelu_segunn',
    testimonial: {
      quote: 'The online store for Threds & Trinklets came out beautifully! Samson made the navigation effortless and the design truly represents our brand.',
      author: 'E-Commerce Lead',
      role: 'Brand Manager',
      company: 'Threds & Trinklets',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
    }
  },
  {
    id: 'sairratech-shopify-store',
    title: 'Sairratech Shopify Store (Newly Launched)',
    client: 'Sairratech',
    storeName: 'Sairratech Store',
    storeUrl: 'https://sairratech.com',
    industry: 'E-Commerce / Tech & Electronics',
    category: 'ecommerce',
    summary: 'Newly launched custom Shopify store for Sairratech, engineered for high-tech product showcases, clear spec comparisons, and rapid purchase conversion.',
    challenge: 'Sairratech required a sleek, high-tech e-commerce storefront capable of cleanly organizing tech catalog items with fast search and instant mobile checkout.',
    solution: 'Engineered a custom Shopify 2.0 store layout featuring interactive product spec modals, sub-second search filtering, conversion badges, and automated cart triggers.',
    results: [
      { label: 'Launch Status', value: '100% Live' },
      { label: 'Page Speed', value: '99/100' },
      { label: 'Mobile UX', value: 'Flawless' }
    ],
    techStack: ['Shopify 2.0', 'Liquid', 'Tailwind CSS', 'Klaviyo', 'Stripe'],
    imageUrl: sairratechMockup,
    featured: true,
    behanceUrl: 'https://www.behance.net/gallery/233274253/SAIRRATECH-SHOPIFY-STORE-%28-NEWLY-LAUNCHED-%29',
    embedUrl: 'https://www.behance.net/embed/project/233274253?ilo0=1',
    liveUrl: 'https://www.fiverr.com/akinpelu_segunn',
    testimonial: {
      quote: 'Sairratech store was launched seamlessly! The tech specs are easy to read and our customers are loving the checkout speed.',
      author: 'Operations Director',
      role: 'Founder',
      company: 'Sairratech',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
    }
  }
];

export const TECH_STACK_DATA: TechStackItem[] = [
  { name: 'React 19 / Next.js', category: 'Frontend', icon: 'Code2', description: 'Server components, hydration optimization, lightning fast UX' },
  { name: 'TypeScript', category: 'Frontend', icon: 'FileCode', description: 'Strict static typing for robust enterprise applications' },
  { name: 'Tailwind CSS', category: 'Frontend', icon: 'Palette', description: 'Utility-first responsive design system with zero runtime CSS overhead' },
  { name: 'Node.js & Express', category: 'Backend', icon: 'Server', description: 'High-throughput async event-driven REST and GraphQL APIs' },
  { name: 'Python & FastAPI', category: 'Backend', icon: 'Cpu', description: 'High-speed asynchronous Python services for AI workloads' },
  { name: 'Gemini AI & LLMs', category: 'AI & Data', icon: 'Bot', description: 'Multimodal intelligence, agentic workflows, and domain RAG' },
  { name: 'PostgreSQL & Redis', category: 'AI & Data', icon: 'Database', description: 'ACID-compliant relational storage with in-memory caching' },
  { name: 'AWS & GCP Cloud', category: 'Cloud & DevOps', icon: 'Cloud', description: 'Multi-region auto-scaling, serverless, and IAM security' },
  { name: 'Flutter & React Native', category: 'Mobile', icon: 'Smartphone', description: 'Single codebase native cross-platform deployment' },
  { name: 'Docker & Kubernetes', category: 'Cloud & DevOps', icon: 'Layers', description: 'Containerized deployment pipelines with zero downtime' }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't-review-1',
    quote: 'Akiplex Technologies completely transformed the look and user experience of my Shopify store. Samson understood what needed to be improved and made the store feel much more professional and trustworthy. The communication throughout the project was excellent, and I’m very happy with the final result.',
    author: 'Liam Parker',
    role: 'Brand Director',
    company: 'Verve Apparel',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    industry: 'Shopify Store Redesign'
  },
  {
    id: 't-review-2',
    quote: 'Working with Akiplex Technologies was a great experience. Samson looked beyond the design of my store and focused on the customer journey, conversion opportunities, and overall ecommerce strategy. His recommendations were practical and easy to understand. I would definitely recommend Akiplex Technologies.',
    author: 'Chloe Bennett',
    role: 'Founder & CEO',
    company: 'Velvet & Oak',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    industry: 'Ecommerce Growth'
  },
  {
    id: 't-review-3',
    quote: 'I needed help improving my Shopify store and Akiplex Technologies delivered exactly what I was looking for. The work was professional, organized, and completed with great attention to detail. Samson was responsive throughout the project and made sure everything was properly implemented.',
    author: 'Ethan Wright',
    role: 'Operations Lead',
    company: 'Horizon Goods',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    industry: 'Shopify Development'
  },
  {
    id: 't-review-4',
    quote: 'Excellent experience working with Akiplex Technologies. Samson was knowledgeable, patient, and professional from start to finish. He took the time to understand my goals and provided solutions that actually made sense for my business. I’m very pleased with the work.',
    author: 'Natalie Brooks',
    role: 'Co-Founder',
    company: 'Aura Essentials',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    industry: 'Professional & Reliable'
  },
  {
    id: 't-review-5',
    quote: 'Akiplex Technologies provided much more than just technical support. Samson helped me understand how design, customer experience, marketing, and conversion all work together. The entire process was smooth and professional, and I now have a much clearer direction for growing my online business.',
    author: 'Daniel Morgan',
    role: 'Managing Director',
    company: 'Apex Commerce',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    industry: 'Full Digital Support'
  },
  {
    id: 't1',
    quote: 'Akiplex Technologies took our rough prototype and engineered an enterprise platform that scaled effortlessly to 500,000 active users. Their attention to detail, speed, and communication were unmatched.',
    author: 'Elena Rostova',
    role: 'Co-Founder & CEO',
    company: 'Vanguard AI',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    industry: 'SaaS'
  },
  {
    id: 't2',
    quote: 'The AI automation system designed by Akiplex reduced our customer ticket processing time from 4 hours down to under 30 seconds. The ROI was clear within the first month.',
    author: 'David Chen',
    role: 'VP of Operations',
    company: 'Scribe Global',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    industry: 'Enterprise'
  },
  {
    id: 't3',
    quote: 'Finding a tech partner that genuinely understands both high-end UI/UX and complex cloud architecture is rare. Akiplex delivers world-class engineering on time, every time.',
    author: 'Sophia Martinez',
    role: 'Product Lead',
    company: 'Apex Mobility',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    industry: 'Mobile'
  },
  {
    id: 't4',
    quote: 'Akinpelu Samson completely transformed our Shopify e-commerce presence. Our store loading time dropped by 65%, and conversion rates jumped by 42% in just two weeks!',
    author: 'Marcus Thorne',
    role: 'Founder & CEO',
    company: 'Lumina Commerce',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    industry: 'E-Commerce'
  },
  {
    id: 't5',
    quote: 'Working with Akiplex on our custom Gemini AI integration was seamless. They built a robust, high-throughput microservice backend that handles thousands of automated customer workflows daily.',
    author: 'Sarah Jenkins',
    role: 'CTO',
    company: 'NexaFlow Systems',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    industry: 'AI & Cloud'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is Akiplex Technologies?',
    answer:
      'Akiplex Technologies is a digital growth and ecommerce solutions company founded by Akinpelu Samson. We help businesses build, optimize, and scale their online presence through Shopify development, conversion optimization, digital marketing, automation, and technology solutions.',
    category: 'About'
  },
  {
    id: 'faq-2',
    question: 'What services does Akiplex Technologies provide?',
    answer:
      'We provide Shopify store development and redesign, ecommerce growth strategy, conversion rate optimization (CRO), Shopify SEO, digital marketing, automation, website optimization, customer journey optimization, and other digital growth solutions.',
    category: 'Services'
  },
  {
    id: 'faq-3',
    question: 'Do you work with businesses outside your country?',
    answer:
      'Yes. Akiplex Technologies works with businesses and entrepreneurs internationally. Our digital services allow us to collaborate with clients remotely regardless of their location.',
    category: 'Global'
  },
  {
    id: 'faq-4',
    question: 'Do you work with new and existing Shopify stores?',
    answer:
      'Yes. We work with both new businesses launching their first Shopify store and established businesses looking to redesign, optimize, or scale an existing store.',
    category: 'Shopify'
  },
  {
    id: 'faq-5',
    question: 'Can you redesign my existing Shopify store?',
    answer:
      'Yes. We can analyze your existing store, identify design and conversion issues, improve the user experience, strengthen trust elements, optimize product pages, and create a more professional shopping experience.',
    category: 'Shopify'
  },
  {
    id: 'faq-6',
    question: 'Do you only provide Shopify services?',
    answer:
      'No. Shopify is one of our core areas of expertise, but Akiplex Technologies provides broader ecommerce and digital growth solutions, including SEO, conversion optimization, digital marketing, automation, and technology solutions.',
    category: 'Services'
  },
  {
    id: 'faq-7',
    question: 'Can you help me increase sales?',
    answer:
      'Yes. While no legitimate service can guarantee a specific sales result, we can identify and improve factors that influence ecommerce performance, including user experience, product positioning, trust, conversion friction, customer journey, SEO, and marketing strategy.',
    category: 'Growth'
  },
  {
    id: 'faq-8',
    question: 'Do you offer customized solutions?',
    answer:
      'Yes. Every business has different goals, customers, products, and challenges. We evaluate your specific situation and recommend solutions based on your business objectives rather than applying a one-size-fits-all approach.',
    category: 'Solutions'
  },
  {
    id: 'faq-9',
    question: 'How does the process work?',
    answer:
      'Our typical process begins with understanding your business and goals, followed by an analysis of your current digital presence. We then develop a strategy, execute the agreed solutions, review the results, and provide recommendations for continued growth.',
    category: 'Process'
  },
  {
    id: 'faq-10',
    question: 'How long does a Shopify project take?',
    answer:
      'Project timelines depend on the size and complexity of the work. A simple store setup or optimization project may require less time than a complete redesign, migration, or comprehensive ecommerce growth project. We provide an estimated timeline before starting.',
    category: 'Timelines'
  },
  {
    id: 'faq-11',
    question: 'Do you provide support after completing a project?',
    answer:
      'Yes. We believe successful digital growth goes beyond project delivery. Depending on the service and agreement, we can provide guidance, optimization, troubleshooting, and ongoing growth support after completion.',
    category: 'Support'
  },
  {
    id: 'faq-12',
    question: 'How can I get started with Akiplex Technologies?',
    answer:
      'Simply contact us and tell us about your business, your current challenges, and what you want to achieve. We will review your needs and recommend the most appropriate next step.',
    category: 'Onboarding'
  },
  {
    id: 'faq-13',
    question: 'Who founded Akiplex Technologies?',
    answer:
      'Akiplex Technologies was founded by Akinpelu Samson, a Shopify and ecommerce growth strategist focused on helping businesses build stronger digital experiences and grow online.',
    category: 'Leadership'
  },
  {
    id: 'faq-14',
    question: 'Why should I choose Akiplex Technologies?',
    answer:
      'We combine technology, ecommerce strategy, user experience, and digital marketing to look beyond simply making a website look good. Our focus is on creating digital experiences that support real business objectives, improve customer journeys, and create opportunities for sustainable growth.',
    category: 'Advantage'
  },
  {
    id: 'faq-15',
    question: 'What makes Akiplex Technologies different?',
    answer:
      'Our approach is centered around strategy, customer experience, and measurable business improvement. Instead of focusing only on design or individual services, we look at the bigger picture from how customers discover a brand to how they interact, convert, and return.',
    category: 'Advantage'
  }
];

export const DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Requirements & Scope Analysis',
    description: 'In-depth discovery session to map business goals, technical constraints, user personas, and core KPIs.'
  },
  {
    step: '02',
    title: 'Architecture & Strategy Planning',
    description: 'Engineering blueprint definition covering database schemas, API contracts, cloud topology, and security standards.'
  },
  {
    step: '03',
    title: 'UI/UX Prototyping & Design',
    description: 'Human-centered interactive Figma wireframes and design token system creation with client feedback rounds.'
  },
  {
    step: '04',
    title: 'Agile Engineering & AI Sprinting',
    description: 'Iterative 2-week development sprints with continuous staging previews, automated unit tests, and code reviews.'
  },
  {
    step: '05',
    title: 'QA, Speed & Security Audits',
    description: 'Rigorous end-to-end testing, image compression optimization, load testing, and SOC2/HIPAA security hardening.'
  },
  {
    step: '06',
    title: 'Deployment & Ongoing Support',
    description: 'Zero-downtime production release, SEO indexing verification, team handover, and ongoing SLA maintenance.'
  }
];
