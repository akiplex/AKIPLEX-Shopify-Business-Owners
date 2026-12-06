import { SeoMetaData } from '../types';

export const DEFAULT_SEO: SeoMetaData = {
  title: 'AKIPLEX Technologies | Shopify Developer & Ecommerce Growth Agency',
  description:
    'AKIPLEX Technologies by Samson A. — Founder & CEO, AKIPLEX Technologies, building fast, conversion-focused Shopify stores, technical SEO, and email automation for ecommerce brands worldwide.',
  keywords:
    'AKIPLEX Technologies, Samson A., Founder & CEO, Shopify Developer, Shopify Partner, Shopify Store Design, Conversion Rate Optimization, Shopify SEO, Klaviyo Automation, Ecommerce Growth',
  ogTitle: 'AKIPLEX Technologies | Shopify Developer & Ecommerce Growth Agency',
  ogDescription:
    'Shopify stores that turn clicks into revenue. Conversion, speed, SEO, and automation for ecommerce brands worldwide.',
  ogImage: 'https://res.cloudinary.com/fcxahwnk/image/upload/f_auto,q_auto,w_600/v1785937575/NEW_LOGO_mdbkmo.png',
  canonicalUrl: 'https://akiplextechnologies.com/',
  schemaType: 'Organization',
};

export function updateSeoTags(metadata: SeoMetaData) {
  if (typeof document === 'undefined') return;

  document.title = metadata.title;

  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', metadata.description);

  let metaKeywords = document.querySelector('meta[name="keywords"]');
  if (!metaKeywords) {
    metaKeywords = document.createElement('meta');
    metaKeywords.setAttribute('name', 'keywords');
    document.head.appendChild(metaKeywords);
  }
  metaKeywords.setAttribute('content', metadata.keywords);

  const ogTags = [
    { property: 'og:title', content: metadata.ogTitle || metadata.title },
    { property: 'og:description', content: metadata.ogDescription || metadata.description },
    { property: 'og:image', content: metadata.ogImage },
    { property: 'og:url', content: metadata.canonicalUrl },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'AKIPLEX Technologies' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: metadata.ogTitle || metadata.title },
    { name: 'twitter:description', content: metadata.ogDescription || metadata.description },
    { name: 'twitter:image', content: metadata.ogImage },
  ];

  ogTags.forEach((tag) => {
    const selector = tag.property
      ? `meta[property="${tag.property}"]`
      : `meta[name="${tag.name}"]`;
    let el = document.querySelector(selector);
    if (!el) {
      el = document.createElement('meta');
      if (tag.property) el.setAttribute('property', tag.property);
      if (tag.name) el.setAttribute('name', tag.name);
      document.head.appendChild(el);
    }
    el.setAttribute('content', tag.content);
  });

  let canonicalLink = document.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', metadata.canonicalUrl);

  let schemaScript = document.getElementById('json-ld-schema');
  if (!schemaScript) {
    schemaScript = document.createElement('script');
    schemaScript.setAttribute('id', 'json-ld-schema');
    schemaScript.setAttribute('type', 'application/ld+json');
    document.head.appendChild(schemaScript);
  }

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': metadata.schemaType || 'Organization',
    name: 'AKIPLEX Technologies',
    founder: {
      '@type': 'Person',
      name: 'Samson A.',
      jobTitle: 'Founder & CEO, AKIPLEX Technologies',
    },
    url: metadata.canonicalUrl,
    logo: 'https://res.cloudinary.com/fcxahwnk/image/upload/f_auto,q_auto,w_160/v1785937575/NEW_LOGO_mdbkmo.png',
    description: metadata.description,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+15793029215',
      contactType: 'customer service',
      email: 'akiplextechnologies@gmail.com',
      alternateEmail: 'samson@hotdeal.space',
      availableLanguage: ['English'],
    },
    sameAs: [
      'https://www.instagram.com/akiplex',
      'https://www.behance.net/akiplex',
      'https://www.fiverr.com/akinpelu_segunn',
      'https://x.com/akiplex',
    ],
  };

  schemaScript.textContent = JSON.stringify(schemaData, null, 2);
}
