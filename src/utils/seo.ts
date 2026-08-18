import { SeoMetaData } from '../types';

export const DEFAULT_SEO: SeoMetaData = {
  title: 'Akiplex Technologies | AI, Web, Mobile & Cloud Solutions Agency',
  description:
    'Akiplex Technologies is an elite software & AI engineering agency. We build scalable web apps, cross-platform mobile apps, cloud architecture, and autonomous AI automation systems.',
  keywords:
    'Akiplex Technologies, AI agency, web development, mobile app development, custom software, cloud solutions, React, Next.js, AI automation, enterprise software',
  ogTitle: 'Akiplex Technologies | Engineering Next-Gen Digital Products & AI Systems',
  ogDescription:
    'Transforming ambitious businesses with high-performance software, cloud infrastructure, and custom AI automation.',
  ogImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
  canonicalUrl: 'https://akiplextechnologies.lovable.app/',
  schemaType: 'Organization',
};

export function updateSeoTags(metadata: SeoMetaData) {
  if (typeof document === 'undefined') return;

  // 1. Title
  document.title = metadata.title;

  // 2. Meta Description
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', metadata.description);

  // 3. Meta Keywords
  let metaKeywords = document.querySelector('meta[name="keywords"]');
  if (!metaKeywords) {
    metaKeywords = document.createElement('meta');
    metaKeywords.setAttribute('name', 'keywords');
    document.head.appendChild(metaKeywords);
  }
  metaKeywords.setAttribute('content', metadata.keywords);

  // 4. Open Graph Tags
  const ogTags = [
    { property: 'og:title', content: metadata.ogTitle || metadata.title },
    { property: 'og:description', content: metadata.ogDescription || metadata.description },
    { property: 'og:image', content: metadata.ogImage },
    { property: 'og:url', content: metadata.canonicalUrl },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'Akiplex Technologies' },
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

  // 5. Canonical Link
  let canonicalLink = document.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', metadata.canonicalUrl);

  // 6. JSON-LD Structured Data Schema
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
    name: 'Akiplex Technologies',
    url: metadata.canonicalUrl,
    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80',
    description: metadata.description,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+2349036066672',
      contactType: 'customer service',
      email: 'akiplextechnologies@gmail.com',
      alternateEmail: 'samson@hotdeal.space',
      availableLanguage: ['English'],
    },
    sameAs: [
      'https://twitter.com/akiplextech',
      'https://linkedin.com/company/akiplex-technologies',
      'https://github.com/akiplex',
    ],
  };

  schemaScript.textContent = JSON.stringify(schemaData, null, 2);
}
