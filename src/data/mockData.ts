import {
  ServiceItem,
  PricingPackage,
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
    solution: 'I set up automated Klaviyo welcome, browse abandonment, cart recovery, and post purchase retention flows.',
    iconName: 'MailCheck',
  },
  {
    id: 'low-trust',
    problem: 'Low trust',
    symptom: 'Generic layouts, missing reviews, or unreliable payment gateways make first time buyers hesitate at checkout.',
    solution: 'I integrate verified review displays, transparent shipping and return blocks, and properly configured payment gateways.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'poor-search-visibility',
    problem: 'Poor search visibility',
    symptom: 'High intent shoppers search Google for your products every day, but your collections and product pages never show up.',
    solution: 'I fix technical Shopify SEO, structured schema, internal linking, and collection copy so buyers find your store organically.',
    iconName: 'SearchCheck',
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'shopify-design-redesign',
    title: 'Shopify Store Design & Redesign',
    shortDesc: 'Custom Shopify 2.0 storefronts or full redesigns built on a duplicate theme with zero downtime.',
    fullDesc: 'I design or modernize custom Shopify stores engineered around how your buyers actually browse, compare, and check out, without taking your live store offline.',
    category: 'Ecommerce',
    iconName: 'ShoppingCart',
    features: [
      'Custom Shopify 2.0 theme setup & Liquid refinement',
      'Mobile first product & collection layouts',
      'Zero downtime duplicate theme build for redesigns',
      'Clean navigation & slide out cart drawer',
      'Cross device QA testing before publishing',
    ],
    techStack: ['Shopify 2.0', 'Liquid', 'Tailwind CSS', 'UX Design'],
    timeline: '5 to 14 Days',
    startingPrice: '$150 to $400',
  },
  {
    id: 'product-page-cro',
    title: 'Product Page Optimization & Buy Now',
    shortDesc: 'Turn browsers into buyers with clearer benefits, mobile Buy Now controls, and friction free variants.',
    fullDesc: 'I restructure your product pages with persuasive visual hierarchy, scannable specs, sticky Buy Now / Add to Cart controls, and clear shipping info.',
    category: 'Conversion',
    iconName: 'LayoutTemplate',
    features: [
      'High converting above the fold product layout',
      'Sticky Add to Cart & instant Buy Now buttons',
      'Clear shipping, sizing & return callouts',
      'Mobile thumb zone button optimization',
      'Variant & bundle selector cleanup',
    ],
    techStack: ['Shopify 2.0', 'Liquid', 'CRO', 'Mobile UX'],
    timeline: '2 to 5 Days',
    startingPrice: '$50 to $150',
  },
  {
    id: 'speed-optimization',
    title: 'Website Speed Optimization',
    shortDesc: 'Trim heavy app scripts, compress media to WebP, and speed up mobile loading times.',
    fullDesc: 'I audit unused theme code and leftover app scripts, defer render blocking assets, and optimize product images to WebP so your store loads cleanly on mobile.',
    category: 'Performance',
    iconName: 'Zap',
    features: [
      'Theme code & leftover app script cleanup',
      'WebP image compression & lazy loading',
      'Critical CSS & font loading optimization',
      'Mobile speed & layout shift fixes',
      'Before and after speed benchmark check',
    ],
    techStack: ['Liquid', 'WebP', 'Core Web Vitals', 'JavaScript'],
    timeline: '2 to 5 Days',
    startingPrice: '$75 to $250',
  },
  {
    id: 'email-marketing-automation',
    title: 'Email Marketing & Automation',
    shortDesc: 'Klaviyo and Shopify lifecycle flows that recover abandoned carts and drive repeat orders.',
    fullDesc: 'I connect and configure Klaviyo or Shopify Email to capture subscribers cleanly and run automated welcome, browse abandonment, cart recovery, and post purchase flows.',
    category: 'Marketing',
    iconName: 'Mail',
    features: [
      'Klaviyo or Shopify Email integration',
      'Welcome series, browse & abandoned cart flows',
      'Post purchase & repeat buyer retention flows',
      'On brand responsive email templates',
      'Audience segmentation & clean deliverability setup',
    ],
    techStack: ['Klaviyo', 'Shopify Email', 'Lifecycle Flows', 'Segmentation'],
    timeline: '3 to 7 Days',
    startingPrice: '$100 to $300',
  },
  {
    id: 'reviews-trust-signals',
    title: 'Product Reviews & Trust Signals',
    shortDesc: 'Build instant shopper confidence with verified review widgets, trust badges, and clear store policies.',
    fullDesc: 'I integrate Judge.me or Loox review sections, transparent warranty and shipping guarantees, and clean trust signals that reduce buyer hesitation.',
    category: 'Conversion',
    iconName: 'ShieldCheck',
    features: [
      'Judge.me, Loox, or Shopify reviews setup',
      'Star rating badges on collection & product cards',
      'Shipping, return & guarantee trust blocks',
      'Verified checkout reassurance badges',
      'Review import & visual widget styling',
    ],
    techStack: ['Judge.me', 'Shopify', 'Trust UX', 'Liquid'],
    timeline: '2 to 4 Days',
    startingPrice: '$50 to $150',
  },
  {
    id: 'seo-product-visibility',
    title: 'SEO & Product Visibility',
    shortDesc: 'Technical Shopify SEO, structured schema, and search ready pages that bring organic buyers.',
    fullDesc: 'I optimize your Shopify store architecture, collection titles, product metadata, structured schema markup, and Google Search Console indexing.',
    category: 'Marketing',
    iconName: 'Search',
    features: [
      'Technical Shopify SEO & crawl health fixes',
      'Collection & product title/meta optimization',
      'Structured schema markup for rich snippets',
      'Image alt text & clean URL hierarchy',
      'Google Search Console & sitemap submission',
    ],
    techStack: ['Google Search Console', 'Schema.org', 'Shopify SEO', 'GA4'],
    timeline: '4 to 10 Days',
    startingPrice: '$100 to $350',
  },
  {
    id: 'paid-ads-setup',
    title: 'Paid Ads Setup (Multi Platform)',
    shortDesc: 'Clean pixel tracking, product feeds, and campaign setup across Meta, Google, TikTok, and Pinterest.',
    fullDesc: 'I configure conversion pixels, product catalogs, and initial targeted ad campaigns on Facebook, Instagram, Google, TikTok, or Pinterest so you can launch traffic with accurate tracking.',
    category: 'Marketing',
    iconName: 'Target',
    features: [
      'Meta Pixel & Conversion API (Facebook & Instagram)',
      'Google Ads, TikTok Pixel & Pinterest Tag setup',
      'Shopify product catalog feed synchronization',
      'Campaign structure & audience targeting setup',
      'Event & purchase conversion verification',
    ],
    techStack: ['Meta Ads', 'Google Ads', 'TikTok Ads', 'Pinterest Ads'],
    timeline: '3 to 7 Days',
    startingPrice: '$100 to $300',
    priceNote: 'Ad budget not included',
  },
  {
    id: 'payment-gateway-setup',
    title: 'Payment Gateway Setup & Checkout Fix',
    shortDesc: 'Configure Shopify Payments, Stripe, PayPal, or third party gateways and resolve checkout errors.',
    fullDesc: 'I set up and troubleshoot Shopify payment providers, multi currency checkout, and failed redirect issues so customers everywhere can pay without friction.',
    category: 'Ecommerce',
    iconName: 'CreditCard',
    features: [
      'Shopify Payments, Stripe & PayPal setup',
      'Third party gateway activation & troubleshooting',
      'Multi currency & checkout error fixes',
      'Shipping zone, tax & policy alignment',
      'Live test order verification before handoff',
    ],
    techStack: ['Shopify Payments', 'Stripe', 'PayPal', 'Checkout UX'],
    timeline: '1 to 4 Days',
    startingPrice: '$50 to $200',
  },
  {
    id: 'trending-product-research',
    title: 'Trending Product Research & Testing',
    shortDesc: 'Data backed winning product discovery, supplier vetting, and structured testing frameworks.',
    fullDesc: 'I research high demand, high margin products with proven buyer intent, vet reliable fulfillment options, and help structure clean product testing.',
    category: 'Growth',
    iconName: 'TrendingUp',
    features: [
      'Demand, margin & competition analysis',
      'Shortlist of vetted high potential products',
      'Supplier reliability & shipping time checks',
      'Positioning angles & offer hooks',
      'Structured launch testing recommendations',
    ],
    techStack: ['Product Research', 'Market Analysis', 'Shopify', 'Offer Strategy'],
    timeline: '3 to 6 Days',
    startingPrice: '$75 to $250',
  },
  {
    id: 'product-upload-dropshipping',
    title: 'Product Upload & Dropshipping Setup',
    shortDesc: 'Clean product imports, rewritten descriptions, collection mapping, and automated fulfillment setup.',
    fullDesc: 'I import and format your products with clean titles, persuasive descriptions, organized variants, high resolution images, and synced dropshipping supplier automation.',
    category: 'Ecommerce',
    iconName: 'Package',
    features: [
      'Product import via DSers, Zendrop, CJ, or CSV',
      'Clean product titles, bullets & descriptions',
      'Organized collections, tags & pricing rules',
      'Variant image mapping & SKU cleanup',
      'Automated order fulfillment sync testing',
    ],
    techStack: ['Shopify', 'DSers', 'Zendrop', 'Catalog Setup'],
    timeline: '2 to 6 Days',
    startingPrice: '$50 to $200',
  },
];

export const PACKAGES_DATA: PricingPackage[] = [
  {
    id: 'starter-fix',
    name: 'Starter Fix',
    price: '$100 to $150',
    description: 'One key fix: speed optimization, product page overhaul, or checkout/payment issue resolved fast.',
    highlights: [
      'Focused single bottleneck fix',
      'Speed cleanup, product page, or payment gateway fix',
      'Mobile & desktop QA verification',
      'Fast turnaround with direct communication',
    ],
    ctaLabel: 'Book Starter Fix',
  },
  {
    id: 'growth-optimization',
    name: 'Growth Optimization',
    price: '$250 to $450',
    description: 'Full store audit paired with product page + speed optimization, trust signals, and foundational SEO.',
    highlights: [
      'Comprehensive store & funnel audit',
      'Product page & Buy Now CRO updates',
      'Website speed & WebP media optimization',
      'Verified reviews, trust signals & basic SEO',
    ],
    popular: true,
    ctaLabel: 'Choose Growth Optimization',
  },
  {
    id: 'full-store-growth',
    name: 'Full Store Growth Setup',
    price: '$500 to $900',
    description: 'End to end store design or redesign, CRO architecture, Klaviyo automations, SEO, and payment setup.',
    highlights: [
      'Complete Shopify store design or redesign',
      'Conversion focused product & cart architecture',
      'Klaviyo/Shopify email lifecycle automations',
      'On page SEO & payment gateway setup',
    ],
    ctaLabel: 'Start Full Growth Setup',
  },
  {
    id: 'ongoing-management',
    name: 'Ongoing Growth Management',
    price: '$200 to $500 / month',
    description: 'Continuous monthly optimization, campaign management, performance reporting, and priority support.',
    highlights: [
      'Monthly CRO, speed & storefront updates',
      'Email & paid campaign optimization support',
      'Clear monthly growth & performance reports',
      'Priority WhatsApp & email support',
    ],
    ctaLabel: 'Apply for Monthly Growth',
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
      'I build and configure everything carefully, including custom Liquid sections, responsive mobile UX, payment gateways, tracking, and Klaviyo flows, with zero store downtime.',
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
    title: 'Shopfluence: Beauty & Cosmetics Shopify Store',
    category: 'Shopify Stores',
    imageUrl:
      'https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_portfolio_project_large,w_700/v1/attachments/project_item/attachment/e5d47fb2c5d62c19e73e394e947fd039-1773792935448/MOCKUP.png',
    summary:
      'A modern, sales focused Shopify store for a beauty and cosmetics brand, with an elegant layout, optimized product pages and on page SEO.',
    services: [
      'Store Design',
      'Product Page Optimization',
      'On page SEO',
      'Mobile Responsive',
    ],
    deliveredVia: 'Delivered via Fiverr',
    featured: true,
    fiverrUrl: 'https://www.fiverr.com/akinpelu_segunn',
  },
  {
    id: 'siaratech-smart-electronics',
    title: 'Siaratech: Smart Electronics Shopify Store',
    category: 'Shopify Stores',
    imageUrl:
      'https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_portfolio_project_large,w_700/v1/attachments/project_item/attachment/ba5a2d220374f9e0098b85ca59e88548-1773793477181/mockup.png',
    summary:
      'A sleek, tech inspired store for a smart electronics brand, built for easy product discovery, clear specs and a smooth path to checkout.',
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
    title: 'SlimFit Coffee Tea World: Premium Store Redesign',
    category: 'Shopify Stores',
    imageUrl:
      'https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_portfolio_project_large,w_700/v1/attachments/project_item/attachment/2c35deb1d3d5ddd36225662daa597d41-1780871701846/new%20design.png',
    summary:
      'Redesigned the store on a premium Shopify theme for a cleaner, faster, conversion focused experience with better navigation and mobile layout.',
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
    title: 'Fishrod Store: Shopify Marketing & Sales Growth',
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
    title: 'Threads and Trinkets: Fashion & Clothing Store',
    category: 'Shopify Stores',
    imageUrl:
      'https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_portfolio_project_large,w_700/v1/attachments/project_item/attachment/285cad8bcc754f90c9acd026f948cff6-1773793852289/mockup.png',
    summary:
      'A stylish, easy to navigate fashion store with organized collections, clear sizing info and a fast mobile shopping experience.',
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
    title: 'Business Growth Blueprint: Online Course (LearnWorlds)',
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
    title: 'Shopify Payment Gateway Setup: Secure Checkout',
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
    title: 'SOMI: Premium Skincare & Haircare Store',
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
  { name: 'Tailwind CSS', category: 'Frontend', icon: 'Palette', description: 'Responsive, high contrast UI systems' },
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
      'I offer clear, transparent starting prices before any work begins, with no hidden fees. Single services start from $50 to $400 depending on scope, Starter Fix is $100 to $150, Growth Optimization is $250 to $450, Full Store Growth Setup is $500 to $900, Ongoing Growth Management is $200 to $500/month, and hourly support is $15/hour. Final quotes are confirmed after a free store review based on scope.',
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
      'Yes. If your current theme already has a solid foundation, I can optimize, customize, and clean it up using custom Liquid sections and speed fixes, saving you from rebuilding unnecessarily. If your theme is holding back mobile UX or conversions, I will honestly recommend upgrading to a clean Shopify 2.0 build.',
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
      'Yes. Successful ecommerce growth goes beyond launch day. Depending on your project and agreement, I provide post launch monitoring, troubleshooting, guidance for your team, and ongoing CRO, SEO, or Klaviyo support as your store grows.',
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
      'Yes. Every business has different goals, customers, products, and challenges. We evaluate your specific situation and recommend solutions based on your business objectives rather than applying a one size fits all approach.',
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
      'Our approach is centered around strategy, customer experience, and practical business improvement. Instead of focusing only on decoration, we look at the bigger picture, from how customers discover a brand to how they interact, convert, and return.',
    category: 'Advantage',
    coreShopify: false,
  },
];

export const DELIVERY_STEPS = PROCESS_STEPS;
