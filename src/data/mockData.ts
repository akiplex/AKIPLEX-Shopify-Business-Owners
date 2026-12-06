import {
  ServiceItem,
  CaseStudy,
  FAQItem,
  Testimonial,
  TechStackItem,
  ProblemSolutionItem,
  ProcessStepItem,
} from '../types';

export const PROBLEM_SOLUTIONS: ProblemSolutionItem[] = [
  {
    id: 'slow-loading',
    problem: 'Slow loading',
    symptom: 'Bloated themes, oversized images, and leftover app scripts make shoppers leave before your store even finishes loading.',
    solution: 'I audit and trim unused code, compress images to WebP, and streamline Liquid templates so pages load cleanly on mobile.',
    iconName: 'Gauge',
  },
  {
    id: 'weak-product-pages',
    problem: 'Weak product pages',
    symptom: 'Visitors land on your product page, get confused by unclear benefits or buried shipping info, and exit without adding to cart.',
    solution: 'I restructure your product pages with clear value hierarchy, scannable specs, sticky buy controls, and smooth variant selection.',
    iconName: 'LayoutTemplate',
  },
  {
    id: 'no-email-automations',
    problem: 'No email automations',
    symptom: 'You pay for ads to bring shoppers in once, and when they leave without buying, there is no system to bring them back.',
    solution: 'I set up automated Klaviyo welcome, browse abandonment, cart recovery, and post-purchase retention flows.',
    iconName: 'MailCheck',
  },
  {
    id: 'low-trust',
    problem: 'Low trust',
    symptom: 'Generic layouts, missing reviews, or unreliable payment gateways make first-time buyers hesitate at checkout.',
    solution: 'I integrate verified review displays, transparent shipping and return blocks, and properly configured payment gateways.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'poor-search-visibility',
    problem: 'Poor search visibility',
    symptom: 'High-intent shoppers search Google for your products every day, but your collections and product pages never show up.',
    solution: 'I fix technical Shopify SEO, structured schema, internal linking, and collection copy so buyers find your store organically.',
    iconName: 'SearchCheck',
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'shopify-dev',
    title: 'Shopify Store Design & Development',
    shortDesc: 'Custom Shopify 2.0 storefronts built from the ground up to earn trust and convert mobile traffic.',
    fullDesc: 'I design and develop custom Shopify online stores engineered around how your buyers actually browse, compare, and check out.',
    category: 'Ecommerce',
    iconName: 'ShoppingCart',
    features: [
      'Custom Shopify 2.0 theme architecture & Liquid code',
      'Mobile-first product & collection layouts',
      'Slide-out cart drawer with clear shipping info',
      'Payment gateway, shipping & tax wiring',
      'Clean speed optimization before launch',
    ],
    techStack: ['Shopify 2.0', 'Liquid', 'Tailwind CSS', 'Klaviyo', 'Stripe'],
    timeline: '2 - 5 Weeks',
    startingPrice: '$2,500',
  },
  {
    id: 'shopify-redesign',
    title: 'Shopify Store Redesign',
    shortDesc: 'Modernize an outdated or cluttered storefront on a duplicate theme with zero downtime.',
    fullDesc: 'I analyze what is holding your current Shopify store back and rebuild the visual hierarchy, navigation, and product pages without taking your live store offline.',
    category: 'Ecommerce',
    iconName: 'Palette',
    features: [
      'Full UX & navigation audit of your existing store',
      'Duplicate-theme build so live sales never pause',
      'Brand-consistent typography & visual hierarchy',
      'Updated product page and cart drawer structure',
      'Pre-launch cross-device QA testing',
    ],
    techStack: ['Shopify 2.0', 'Liquid', 'Figma', 'UX Design'],
    timeline: '2 - 4 Weeks',
    startingPrice: 'Custom Quote',
  },
  {
    id: 'cro-optimization',
    title: 'Conversion Rate Optimization (CRO)',
    shortDesc: 'Find where visitors drop off and rebuild the pages costing you the most sales.',
    fullDesc: 'I review your store analytics, user journeys, product pages, and checkout flow to remove buying friction and turn more clicks into completed orders.',
    category: 'Growth',
    iconName: 'TrendingUp',
    features: [
      'Full store & checkout funnel audit',
      'Product page messaging & layout improvements',
      'Cart drawer & upsell flow refinement',
      'Mobile tap-target and navigation fixes',
      'Clear prioritized action roadmap',
    ],
    techStack: ['GA4', 'Hotjar', 'Shopify Plus', 'Liquid', 'GTM'],
    timeline: '1 - 3 Weeks',
    startingPrice: '$1,800',
  },
  {
    id: 'shopify-seo',
    title: 'Shopify SEO & Search Optimization',
    shortDesc: 'Technical SEO, clean site structure, and search-ready product pages that bring organic buyers.',
    fullDesc: 'I optimize your Shopify store architecture, metadata, structured JSON-LD schema, and collection pages so your products rank for buyer-intent searches.',
    category: 'Marketing',
    iconName: 'Search',
    features: [
      'Technical Shopify SEO & crawl health audit',
      'Collection & product title/meta optimization',
      'Schema markup for rich product snippets',
      'Internal linking & clean URL structure',
      'Google Search Console setup & indexing checks',
    ],
    techStack: ['Google Search Console', 'Schema.org', 'Shopify SEO', 'GA4'],
    timeline: '2 - 4 Weeks',
    startingPrice: 'Custom Quote',
  },
  {
    id: 'email-automation',
    title: 'Klaviyo Email & SMS Automation',
    shortDesc: 'Automated lifecycle flows that recover abandoned carts and turn first-time buyers into repeat customers.',
    fullDesc: 'I connect and configure Klaviyo with your Shopify store to capture leads cleanly and run targeted flows for welcome series, cart recovery, and retention.',
    category: 'Marketing',
    iconName: 'Mail',
    features: [
      'Klaviyo & Shopify deep integration',
      'Welcome, browse & abandoned cart flows',
      'Post-purchase & repeat-order sequences',
      'On-brand email template design',
      'List segmentation & clean deliverability setup',
    ],
    techStack: ['Klaviyo', 'Shopify', 'Email Design', 'Segmentation'],
    timeline: '1 - 2 Weeks',
    startingPrice: 'Custom Quote',
  },
  {
    id: 'ecommerce-growth',
    title: 'Ecommerce Growth & Strategy Consulting',
    shortDesc: 'Practical, data-backed roadmaps covering offer positioning, retention, and store scaling.',
    fullDesc: 'I work directly with store owners as a technical and growth partner to align design, product positioning, retention marketing, and analytics.',
    category: 'Growth',
    iconName: 'Target',
    features: [
      'Storefront & offer positioning review',
      'Customer acquisition & retention alignment',
      'Monthly growth priorities & execution support',
      'Analytics tracking & conversion monitoring',
      'Direct founder-to-founder guidance',
    ],
    techStack: ['Shopify', 'GA4', 'Klaviyo', 'Meta Ads', 'Google Ads'],
    timeline: 'Ongoing / Monthly',
    startingPrice: '$2,500/mo',
  },
  {
    id: 'payment-gateway',
    title: 'Payment Gateway Setup & Integration',
    shortDesc: 'Reliable checkout and payment gateway configuration so international customers can pay without friction.',
    fullDesc: 'I configure and troubleshoot Shopify Payments, Stripe, PayPal, and approved third-party gateways so your checkout works smoothly across regions.',
    category: 'Ecommerce',
    iconName: 'CreditCard',
    features: [
      'Stripe & third-party gateway configuration',
      'Multi-currency & payout flow structuring',
      'Checkout trust badges & policy alignment',
      'Test-order verification before going live',
      'Troubleshooting failed checkout redirects',
    ],
    techStack: ['Shopify Payments', 'Stripe', 'PayPal', 'Checkout UX'],
    timeline: '3 - 7 Days',
    startingPrice: '$150',
  },
  {
    id: 'speed-optimization',
    title: 'Store Speed & Performance Optimization',
    shortDesc: 'Trim heavy scripts and optimize assets so your storefront feels responsive on every device.',
    fullDesc: 'I audit app bloat, defer render-blocking scripts, and convert heavy media into fast WebP assets to improve Core Web Vitals and shopper retention.',
    category: 'Engineering',
    iconName: 'Zap',
    features: [
      'Theme code & leftover app script cleanup',
      'WebP image compression & lazy loading',
      'Critical CSS & font loading optimization',
      'Mobile speed & layout shift fixes',
      'Before-and-after speed benchmark report',
    ],
    techStack: ['Liquid', 'WebP', 'Core Web Vitals', 'JavaScript'],
    timeline: '1 - 2 Weeks',
    startingPrice: 'Custom Quote',
  },
  {
    id: 'customer-journey',
    title: 'Customer Journey & Funnel Optimization',
    shortDesc: 'Smooth the path from landing page to checkout so fewer shoppers drop off along the way.',
    fullDesc: 'I map every step a visitor takes—from ad click or search landing to collection filtering, cart drawer, and checkout—removing guesswork and dead ends.',
    category: 'Design',
    iconName: 'Route',
    features: [
      'Landing page to product page alignment',
      'Collection filtering & smart search setup',
      'Friction-free slide-out cart experience',
      'Trust signals placed at key decision points',
      'Mobile thumb-zone navigation layout',
    ],
    techStack: ['Shopify 2.0', 'Judge.me', 'Hotjar', 'UX Architecture'],
    timeline: '1 - 3 Weeks',
    startingPrice: 'Custom Quote',
  },
  {
    id: 'custom-automation',
    title: 'Custom Web & AI Automation Solutions',
    shortDesc: 'Custom web applications, order workflows, and practical AI tools tailored to your operations.',
    fullDesc: 'When off-the-shelf Shopify apps fall short, I build custom React web interfaces, API integrations, and automated support or operations workflows.',
    category: 'Artificial Intelligence',
    iconName: 'Bot',
    features: [
      'Custom React & TypeScript web applications',
      'Automated customer support & order workflows',
      'Custom Shopify app & API integrations',
      'Gemini AI workflow & lead routing tools',
      'Clean, maintainable documentation & handover',
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'Gemini API', 'Shopify API'],
    timeline: '3 - 6 Weeks',
    startingPrice: '$4,500',
  },
];

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    step: '01',
    title: 'Understand the problem',
    description:
      'I review your store, traffic behavior, checkout flow, and business goals so we know exactly where sales are being lost before touching design or code.',
  },
  {
    step: '02',
    title: 'Develop the right strategy',
    description:
      'I put together a clear, prioritized plan covering layout changes, product positioning, speed fixes, SEO, and automations tailored to your store.',
  },
  {
    step: '03',
    title: 'Implement',
    description:
      'I build and configure everything carefully—custom Liquid sections, responsive mobile UX, payment gateways, tracking, and Klaviyo flows—with zero store downtime.',
  },
  {
    step: '04',
    title: 'Monitor progress',
    description:
      'Once live, I verify tracking, check real user behavior, resolve any friction that surfaces, and guide next steps for steady, sustainable growth.',
  },
];

export const PORTFOLIO_DATA: CaseStudy[] = [
  {
    id: 'shopfluence-beauty-cosmetics',
    title: 'Shopfluence – Beauty & Cosmetics Shopify Store',
    category: 'Shopify Stores',
    imageUrl:
      'https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_portfolio_project_large,w_700/v1/attachments/project_item/attachment/e5d47fb2c5d62c19e73e394e947fd039-1773792935448/MOCKUP.png',
    summary:
      'A modern, sales-focused Shopify store for a beauty and cosmetics brand, with an elegant layout, optimized product pages and on-page SEO.',
    services: [
      'Store Design',
      'Product Page Optimization',
      'On-page SEO',
      'Mobile Responsive',
    ],
    deliveredVia: 'Delivered via Fiverr',
    featured: true,
    fiverrUrl: 'https://www.fiverr.com/akinpelu_segunn',
  },
  {
    id: 'siaratech-smart-electronics',
    title: 'Siaratech – Smart Electronics Shopify Store',
    category: 'Shopify Stores',
    imageUrl:
      'https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_portfolio_project_large,w_700/v1/attachments/project_item/attachment/ba5a2d220374f9e0098b85ca59e88548-1773793477181/mockup.png',
    summary:
      'A sleek, tech-inspired store for a smart electronics brand, built for easy product discovery, clear specs and a smooth path to checkout.',
    services: [
      'Store Design',
      'Product Pages',
      'Speed Optimization',
      'Basic SEO',
    ],
    deliveredVia: 'Delivered via Fiverr',
    featured: true,
    fiverrUrl: 'https://www.fiverr.com/akinpelu_segunn',
  },
  {
    id: 'slimfit-coffee-tea-world',
    title: 'SlimFit Coffee Tea World – Premium Store Redesign',
    category: 'Shopify Stores',
    imageUrl:
      'https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_portfolio_project_large,w_700/v1/attachments/project_item/attachment/2c35deb1d3d5ddd36225662daa597d41-1780871701846/new%20design.png',
    summary:
      'Redesigned the store on a premium Shopify theme for a cleaner, faster, conversion-focused experience with better navigation and mobile layout.',
    services: [
      'Store Redesign',
      'Mobile UX',
      'Navigation',
      'Performance',
    ],
    deliveredVia: 'Delivered via Fiverr',
    featured: true,
    fiverrUrl: 'https://www.fiverr.com/akinpelu_segunn',
  },
  {
    id: 'fishrod-store-marketing',
    title: 'Fishrod Store – Shopify Marketing & Sales Growth',
    category: 'Marketing & CRO',
    imageUrl:
      'https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_portfolio_project_large,w_700/v1/attachments/project_item/attachment/32e7d864f9393882ce491c61e4104f49-1773794705004/sales2.jpeg',
    summary:
      'Product optimization, page improvements, organic traffic and funnel adjustments for a fishing gear brand. The store began generating consistent sales.',
    services: [
      'Product Optimization',
      'Funnel Setup',
      'Organic Traffic',
      'Basic SEO',
    ],
    deliveredVia: 'Delivered via Fiverr',
    featured: true,
    fiverrUrl: 'https://www.fiverr.com/akinpelu_segunn',
  },
  {
    id: 'threads-and-trinkets-fashion',
    title: 'Threads and Trinkets – Fashion & Clothing Store',
    category: 'Shopify Stores',
    imageUrl:
      'https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_portfolio_project_large,w_700/v1/attachments/project_item/attachment/285cad8bcc754f90c9acd026f948cff6-1773793852289/mockup.png',
    summary:
      'A stylish, easy-to-navigate fashion store with organized collections, clear sizing info and a fast mobile shopping experience.',
    services: [
      'Store Design',
      'Collections',
      'Product Pages',
      'Mobile Optimization',
    ],
    deliveredVia: 'Delivered via Fiverr',
    featured: false,
    fiverrUrl: 'https://www.fiverr.com/akinpelu_segunn',
  },
  {
    id: 'business-growth-blueprint-course',
    title: 'Business Growth Blueprint – Online Course (LearnWorlds)',
    category: 'Online Courses',
    imageUrl:
      'https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_portfolio_project_large,w_700/v1/attachments/project_item/attachment/da0019d970e196ca66f1e23cd0b6020f-1773794168203/Modern%20Course%20Launch%20Promotion.png',
    summary:
      'A clean, structured online course platform for entrepreneurs, with organized modules, easy navigation and a consistent brand look.',
    services: [
      'Course Setup',
      'Content Structure',
      'UX',
      'LearnWorlds',
    ],
    deliveredVia: 'Delivered via Fiverr',
    featured: false,
    fiverrUrl: 'https://www.fiverr.com/akinpelu_segunn',
  },
  {
    id: 'shopify-payment-gateway-setup',
    title: 'Shopify Payment Gateway Setup – Secure Checkout',
    category: 'Payments',
    imageUrl:
      'https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_portfolio_project_large,w_700/v1/attachments/project_item/attachment/5fc211b6fbcf8f471d50c4f5d0fcfefb-1773794954422/Shopify%20payment.JPG',
    summary:
      'Configured and tested secure payment providers for a Shopify store so customers can check out smoothly, with fewer abandoned carts.',
    services: [
      'Payment Setup',
      'Checkout Testing',
      'Checkout Optimization',
    ],
    deliveredVia: 'Delivered via Fiverr',
    featured: false,
    fiverrUrl: 'https://www.fiverr.com/akinpelu_segunn',
  },
  {
    id: 'somi-skincare-haircare',
    title: 'SOMI – Premium Skincare & Haircare Store',
    category: 'Shopify Stores',
    imageUrl:
      'https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_portfolio_project_large,w_700/v1/attachments/project_item/attachment/ff8793bb8f90ed4bb41503ec1a17bc50-1793704627537/portfolio.png',
    summary:
      'Built from the ground up on the Shopify Origin theme with a soft pink, warm white and deep berry palette, plus brand trust sections.',
    services: [
      'Store Setup',
      'Theme Customization',
      'Branding',
      'Basic SEO',
    ],
    deliveredVia: 'Delivered via Fiverr',
    featured: false,
    fiverrUrl: 'https://www.fiverr.com/akinpelu_segunn',
  },
];

export const TOOLS_MARQUEE = [
  { id: 'shopify', name: 'Shopify' },
  { id: 'klaviyo', name: 'Klaviyo' },
  { id: 'google-ads', name: 'Google Ads' },
  { id: 'meta-ads', name: 'Meta Ads' },
  { id: 'tiktok-ads', name: 'TikTok Ads' },
  { id: 'judgeme', name: 'Judge.me' },
  { id: 'gsc', name: 'Google Search Console' },
];

export const TECH_STACK_DATA: TechStackItem[] = [
  { name: 'Shopify 2.0 & Liquid', category: 'Frontend', icon: 'ShoppingCart', description: 'Custom modular sections, theme architecture, and storefront speed' },
  { name: 'React / TypeScript', category: 'Frontend', icon: 'Code2', description: 'Custom storefront components and web applications' },
  { name: 'Tailwind CSS', category: 'Frontend', icon: 'Palette', description: 'Responsive, high-contrast UI systems' },
  { name: 'Klaviyo & Email Flows', category: 'Backend', icon: 'Mail', description: 'Automated lifecycle retention and cart recovery' },
  { name: 'Gemini AI & APIs', category: 'AI & Data', icon: 'Bot', description: 'Practical automation workflows and custom integrations' },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'fiverr-review-1',
    quote:
      "I'm really impressed with the work Akiplex did on my store. He did an excellent job, paid attention to details, and delivered improvements that made a real difference. His professionalism, dedication, and understanding of what my store needed were outstanding. I highly recommend Akiplex to anyone looking to improve their store, enhance its performance, and achieve a more professional look. You can confidently trust him with your project.",
    username: 'kendricklouw20',
    country: 'United States',
    countryFlag: '🇺🇸',
    service: 'E-Commerce Marketing Strategy',
    rating: 5,
  },
  {
    id: 'fiverr-review-2',
    quote:
      'Great seller! Fast communication and top-notch work on my Shopify marketing funnel and landing page. Exceeded my expectations. 5 stars!',
    username: 'wuyuetian',
    country: 'Japan',
    countryFlag: '🇯🇵',
    service: 'E-Commerce Marketing Strategy (Ongoing collaboration)',
    rating: 5,
  },
  {
    id: 'fiverr-review-3',
    quote:
      "He blew my mind..... what i've been struggling with in 1month he got it fixed in couple of hours..... i will recommend him over and over",
    username: 'brightelo',
    country: 'Nigeria',
    countryFlag: '🇳🇬',
    service: 'Shopify Payments & Integrations',
    rating: 5,
  },
  {
    id: 'fiverr-review-4',
    quote: 'I had problems with my gate way, but he fixed them very fast',
    username: 'fishwishrod',
    country: 'Bulgaria',
    countryFlag: '🇧🇬',
    service: 'Shopify Payments & Integrations',
    rating: 5,
  },
  {
    id: 'fiverr-review-5',
    quote:
      "Made new product images for the product page he created. I'm just blown away by how fast he is working, I thought the delivery would be bad for that price, but it exceeded my expectations",
    username: 'fishwishrod',
    country: 'Bulgaria',
    countryFlag: '🇧🇬',
    service: 'E-Commerce Marketing Strategy',
    rating: 5,
  },
  {
    id: 'fiverr-review-6',
    quote: 'Always a pleasure to work with does the best every single time',
    username: 'helloiamher',
    country: 'United States',
    countryFlag: '🇺🇸',
    service: 'E-Commerce Marketing Strategy',
    rating: 5,
  },
  {
    id: 'fiverr-review-7',
    quote: 'Thank you so much to help me for creating my shopify store',
    username: 'azim_bd',
    country: 'Bangladesh',
    countryFlag: '🇧🇩',
    service: 'Shopify Payments & Integrations',
    rating: 5,
  },
  {
    id: 'fiverr-review-8',
    quote: 'We worked together, and it was all good and professional.',
    username: 'zak_scales',
    country: 'Morocco',
    countryFlag: '🇲🇦',
    service: 'Shopify Payments & Integrations',
    rating: 5,
  },
  {
    id: 'fiverr-review-9',
    quote: 'a fost foarte bine si profesionist recomand',
    translation: 'English: "It was very good and professional, I recommend."',
    username: 'luxlabel261',
    country: 'Romania',
    countryFlag: '🇷🇴',
    service: 'E-Commerce Marketing Strategy',
    rating: 5,
  },
  {
    id: 'fiverr-review-10',
    quote: 'Created excellent copy for my product page',
    username: 'fishwishrod',
    country: 'Bulgaria',
    countryFlag: '🇧🇬',
    service: 'E-Commerce Marketing Strategy',
    rating: 5,
  },
  {
    id: 'fiverr-review-11',
    quote: 'Made a new product page in just a day',
    username: 'fishwishrod',
    country: 'Bulgaria',
    countryFlag: '🇧🇬',
    service: 'E-Commerce Marketing Strategy',
    rating: 5,
  },
  {
    id: 'fiverr-review-12',
    quote: 'Optimized the product page that he created, great work',
    username: 'fishwishrod',
    country: 'Bulgaria',
    countryFlag: '🇧🇬',
    service: 'E-Commerce Marketing Strategy',
    rating: 5,
  },
  {
    id: 'fiverr-review-13',
    quote: 'Always a pleasure to work with always does great work',
    username: 'helloiamher',
    country: 'United States',
    countryFlag: '🇺🇸',
    service: 'eLearning Content Development',
    rating: 5,
  },
  {
    id: 'fiverr-review-14',
    quote: 'Did a great job, recommend',
    username: 'fishwishrod',
    country: 'Bulgaria',
    countryFlag: '🇧🇬',
    service: 'Shopify Payments & Integrations',
    rating: 5,
  },
  {
    id: 'fiverr-review-15',
    quote: 'nice work!',
    username: 'forsall',
    country: 'Hong Kong',
    countryFlag: '🇭🇰',
    service: 'Shopify',
    rating: 5,
  },
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-timeline',
    question: 'How long does a Shopify project take?',
    answer:
      'Project timelines depend on the size and complexity of the work. A targeted speed, gateway, or CRO update typically takes 1 to 2 weeks, while a full Shopify store design or redesign takes 2 to 5 weeks. I provide a clear estimated timeline before we begin.',
    category: 'Timelines',
    coreShopify: true,
  },
  {
    id: 'faq-pricing',
    question: 'How does your pricing work?',
    answer:
      'I provide clear, honest project pricing before any work starts—no hidden retainers or surprise fees. Conversion Rate Optimization (CRO) projects start at $1,800, Shopify Store Design & Development starts at $2,500, and standalone payment gateway setup starts at $150. After a free store audit, you receive an exact quote tailored to your scope.',
    category: 'Pricing',
    coreShopify: true,
  },
  {
    id: 'faq-downtime',
    question: 'Will my store go offline during a redesign?',
    answer:
      'No. Your live store stays online and keeps accepting orders throughout the entire project. I build and test your redesign on an unpublished duplicate theme inside your Shopify admin, and we only publish it once you approve every page on desktop and mobile.',
    category: 'Shopify',
    coreShopify: true,
  },
  {
    id: 'faq-existing-theme',
    question: 'Do you work with my existing theme?',
    answer:
      'Yes. If your current theme already has a solid foundation, I can optimize, customize, and clean it up using custom Liquid sections and speed fixes—saving you from rebuilding unnecessarily. If your theme is holding back mobile UX or conversions, I will honestly recommend upgrading to a clean Shopify 2.0 build.',
    category: 'Shopify',
    coreShopify: true,
  },
  {
    id: 'faq-international',
    question: 'Do you work with international clients outside your country?',
    answer:
      'Yes. AKIPLEX Technologies works with Shopify store owners and ecommerce brands internationally. All communication, audits, store builds, and support happen seamlessly online regardless of your time zone.',
    category: 'Global',
    coreShopify: true,
  },
  {
    id: 'faq-support',
    question: 'Do you provide support after launch?',
    answer:
      'Yes. Successful ecommerce growth goes beyond launch day. Depending on your project and agreement, I provide post-launch monitoring, troubleshooting, guidance for your team, and ongoing CRO, SEO, or Klaviyo support as your store grows.',
    category: 'Support',
    coreShopify: true,
  },
  {
    id: 'faq-about-akiplex',
    question: 'What is Akiplex Technologies?',
    answer:
      'Akiplex Technologies is a digital growth and ecommerce solutions company founded by Samson A. We help businesses build, optimize, and scale their online presence through Shopify development, conversion optimization, digital marketing, automation, and technology solutions.',
    category: 'About',
    coreShopify: false,
  },
  {
    id: 'faq-services',
    question: 'What services does Akiplex Technologies provide?',
    answer:
      'We provide Shopify store development and redesign, ecommerce growth strategy, conversion rate optimization (CRO), Shopify SEO, digital marketing, Klaviyo email automation, website speed optimization, payment gateway integration, and customer journey optimization.',
    category: 'Services',
    coreShopify: false,
  },
  {
    id: 'faq-new-and-existing',
    question: 'Do you work with new and existing Shopify stores?',
    answer:
      'Yes. We work with both new businesses launching their first Shopify store and established businesses looking to redesign, optimize, or scale an existing store.',
    category: 'Shopify',
    coreShopify: false,
  },
  {
    id: 'faq-redesign',
    question: 'Can you redesign my existing Shopify store?',
    answer:
      'Yes. We can analyze your existing store, identify design and conversion issues, improve the user experience, strengthen trust elements, optimize product pages, and create a more professional shopping experience.',
    category: 'Shopify',
    coreShopify: false,
  },
  {
    id: 'faq-sales',
    question: 'Can you help me increase sales?',
    answer:
      'Yes. While no legitimate service can guarantee a specific sales result, we can identify and improve the factors that influence ecommerce performance, including user experience, product positioning, trust, conversion friction, customer journey, SEO, and email retention.',
    category: 'Growth',
    coreShopify: false,
  },
  {
    id: 'faq-customized',
    question: 'Do you offer customized solutions?',
    answer:
      'Yes. Every business has different goals, customers, products, and challenges. We evaluate your specific situation and recommend solutions based on your business objectives rather than applying a one-size-fits-all approach.',
    category: 'Solutions',
    coreShopify: false,
  },
  {
    id: 'faq-process',
    question: 'How does the process work?',
    answer:
      'Our process begins with understanding your business and store challenges, followed by developing the right strategy. We then implement the agreed Shopify, CRO, SEO, or automation updates and monitor progress after launch.',
    category: 'Process',
    coreShopify: false,
  },
  {
    id: 'faq-founder',
    question: 'Who founded Akiplex Technologies?',
    answer:
      'Akiplex Technologies was founded by Samson A., Founder & CEO, AKIPLEX Technologies, a Shopify developer, Shopify Partner, and ecommerce growth strategist focused on helping businesses build stronger digital experiences and grow online.',
    category: 'Leadership',
    coreShopify: false,
  },
  {
    id: 'faq-different',
    question: 'What makes Akiplex Technologies different?',
    answer:
      'Our approach is centered around strategy, customer experience, and practical business improvement. Instead of focusing only on decoration, we look at the bigger picture—from how customers discover a brand to how they interact, convert, and return.',
    category: 'Advantage',
    coreShopify: false,
  },
];

export const DELIVERY_STEPS = PROCESS_STEPS;
