import React, { useState } from 'react';
import { X, Globe, Share2, Code2, Check, Search } from 'lucide-react';
import { SeoMetaData } from '../types';

interface SeoInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSeo: SeoMetaData;
}

export const SeoInspectorModal: React.FC<SeoInspectorModalProps> = ({
  isOpen,
  onClose,
  currentSeo,
}) => {
  const [activeTab, setActiveTab] = useState<'serp' | 'social' | 'schema' | 'raw'>('serp');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopySchema = () => {
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': currentSeo.schemaType || 'Organization',
      name: 'AKIPLEX Technologies',
      url: currentSeo.canonicalUrl,
      description: currentSeo.description,
    };
    navigator.clipboard.writeText(JSON.stringify(jsonLd, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0F17]/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="SEO and Meta Tag Inspector"
    >
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-2xl bg-[#121826] text-[#F8FAFC] border border-white/[0.1] shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#A3E635]/10 text-[#A3E635]">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-lg text-[#F8FAFC]">
                SEO &amp; Meta Tag Inspector
              </h3>
              <p className="text-xs text-[#CBD5E1]">
                Live search engine indexing &amp; social card preview
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#CBD5E1] hover:text-[#F8FAFC] rounded-lg hover:bg-white/[0.06] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 pt-3 border-b border-white/[0.08] bg-[#0F1420] overflow-x-auto">
          {[
            { id: 'serp', label: 'Google SERP Preview', icon: Search },
            { id: 'social', label: 'Social Cards (OG)', icon: Share2 },
            { id: 'schema', label: 'JSON-LD Schema', icon: Code2 },
            { id: 'raw', label: 'HTML Head Tags', icon: Globe },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-t-lg transition-colors border-b-2 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-[#A3E635] text-[#A3E635] bg-[#121826]'
                    : 'border-transparent text-[#CBD5E1] hover:text-[#F8FAFC]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {activeTab === 'serp' && (
            <div className="space-y-4">
              <h4 className="text-xs uppercase font-semibold text-[#CBD5E1] tracking-wider">
                Google Search Result Preview
              </h4>
              <div className="p-5 rounded-xl bg-[#0B0F17] border border-white/[0.08] max-w-2xl">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-4 h-4 rounded-full bg-[#A3E635] flex items-center justify-center text-[10px] text-[#0B0F17] font-bold">
                    A
                  </div>
                  <div className="text-xs text-[#CBD5E1] truncate">
                    https://akiplextechnologies.com
                  </div>
                </div>
                <h3 className="text-lg text-[#A3E635] font-medium leading-snug mb-1">
                  {currentSeo.title}
                </h3>
                <p className="text-xs text-[#CBD5E1] leading-relaxed line-clamp-2">
                  {currentSeo.description}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#0B0F17] border border-white/[0.08] text-xs space-y-2">
                <div className="flex justify-between text-[#CBD5E1]">
                  <span>Title Length:</span>
                  <span className={currentSeo.title.length > 65 ? 'text-amber-400 font-semibold' : 'text-[#34D399] font-semibold'}>
                    {currentSeo.title.length} chars
                  </span>
                </div>
                <div className="flex justify-between text-[#CBD5E1]">
                  <span>Description Length:</span>
                  <span className={currentSeo.description.length > 165 ? 'text-amber-400 font-semibold' : 'text-[#34D399] font-semibold'}>
                    {currentSeo.description.length} chars
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'social' && (
            <div className="space-y-4">
              <h4 className="text-xs uppercase font-semibold text-[#CBD5E1] tracking-wider">
                Open Graph Card Preview
              </h4>
              <div className="max-w-md rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0B0F17]">
                <img
                  src={currentSeo.ogImage}
                  alt="OG Card Preview"
                  width={448}
                  height={192}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 space-y-1">
                  <div className="text-[10px] uppercase font-bold text-[#CBD5E1] tracking-wide">
                    akiplextechnologies.com
                  </div>
                  <h4 className="font-bold text-sm text-[#F8FAFC] line-clamp-1">
                    {currentSeo.ogTitle}
                  </h4>
                  <p className="text-xs text-[#CBD5E1] line-clamp-2">
                    {currentSeo.ogDescription}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'schema' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs uppercase font-semibold text-[#CBD5E1] tracking-wider">
                  JSON-LD Structured Schema
                </h4>
                <button
                  onClick={handleCopySchema}
                  className="flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-[#A3E635] hover:bg-white/[0.06] rounded-lg transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#34D399]" /> : <Code2 className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy JSON'}
                </button>
              </div>
              <pre className="p-4 rounded-xl bg-[#0B0F17] text-[#34D399] font-mono text-xs overflow-x-auto border border-white/[0.08] max-h-64 leading-relaxed">
{JSON.stringify(
  {
    '@context': 'https://schema.org',
    '@type': currentSeo.schemaType || 'Organization',
    name: 'AKIPLEX Technologies',
    url: currentSeo.canonicalUrl,
    description: currentSeo.description,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+15793029215',
      email: 'akiplextechnologies@gmail.com',
      secondaryEmail: 'samson@hotdeal.space',
    },
  },
  null,
  2
)}
              </pre>
            </div>
          )}

          {activeTab === 'raw' && (
            <div className="space-y-4">
              <h4 className="text-xs uppercase font-semibold text-[#CBD5E1] tracking-wider">
                Injected Head Meta Tags
              </h4>
              <div className="p-4 rounded-xl bg-[#0B0F17] font-mono text-xs text-[#A3E635] space-y-2 border border-white/[0.08] overflow-x-auto">
                <div>&lt;title&gt;{currentSeo.title}&lt;/title&gt;</div>
                <div>&lt;meta name="description" content="{currentSeo.description}" /&gt;</div>
                <div>&lt;meta name="keywords" content="{currentSeo.keywords}" /&gt;</div>
                <div>&lt;meta property="og:title" content="{currentSeo.ogTitle}" /&gt;</div>
                <div>&lt;meta property="og:description" content="{currentSeo.ogDescription}" /&gt;</div>
                <div>&lt;meta property="og:image" content="{currentSeo.ogImage}" /&gt;</div>
                <div>&lt;link rel="canonical" href="{currentSeo.canonicalUrl}" /&gt;</div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-[#0F1420] border-t border-white/[0.08] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#A3E635] text-[#0B0F17] hover:bg-[#BEF264] transition-colors"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
