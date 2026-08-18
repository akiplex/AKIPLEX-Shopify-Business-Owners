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
      name: 'Akiplex Technologies',
      url: currentSeo.canonicalUrl,
      description: currentSeo.description,
    };
    navigator.clipboard.writeText(JSON.stringify(jsonLd, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-slate-900 dark:text-white">
                SEO & Meta Tag Inspector
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Live search engine indexing & social card preview
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 pt-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
          <button
            onClick={() => setActiveTab('serp')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-t-lg transition-colors border-b-2 ${
              activeTab === 'serp'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400'
            }`}
          >
            <Search className="w-4 h-4" />
            Google SERP Preview
          </button>
          <button
            onClick={() => setActiveTab('social')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-t-lg transition-colors border-b-2 ${
              activeTab === 'social'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400'
            }`}
          >
            <Share2 className="w-4 h-4" />
            Social Cards (OG)
          </button>
          <button
            onClick={() => setActiveTab('schema')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-t-lg transition-colors border-b-2 ${
              activeTab === 'schema'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400'
            }`}
          >
            <Code2 className="w-4 h-4" />
            JSON-LD Schema
          </button>
          <button
            onClick={() => setActiveTab('raw')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-t-lg transition-colors border-b-2 ${
              activeTab === 'raw'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400'
            }`}
          >
            <Globe className="w-4 h-4" />
            HTML Head Tags
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {activeTab === 'serp' && (
            <div className="space-y-4">
              <h4 className="text-xs uppercase font-semibold text-slate-400 tracking-wider">
                Google Search Result Preview
              </h4>
              <div className="p-5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-sm max-w-2xl font-sans">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center text-[10px] text-white font-bold">
                    A
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 truncate">
                    https://akiplextechnologies.lovable.app
                  </div>
                </div>
                <h3 className="text-lg text-[18px] text-blue-700 dark:text-blue-400 hover:underline cursor-pointer font-medium leading-snug mb-1">
                  {currentSeo.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                  {currentSeo.description}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-xs space-y-2">
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Title Length:</span>
                  <span className={currentSeo.title.length > 60 ? 'text-amber-500 font-semibold' : 'text-emerald-500 font-semibold'}>
                    {currentSeo.title.length} / 60 chars (Optimal)
                  </span>
                </div>
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Description Length:</span>
                  <span className={currentSeo.description.length > 160 ? 'text-amber-500 font-semibold' : 'text-emerald-500 font-semibold'}>
                    {currentSeo.description.length} / 160 chars (Optimal)
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'social' && (
            <div className="space-y-4">
              <h4 className="text-xs uppercase font-semibold text-slate-400 tracking-wider">
                LinkedIn & Twitter Open Graph Card Preview
              </h4>
              <div className="max-w-md rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-md">
                <img
                  src={currentSeo.ogImage}
                  alt="OG Card Preview"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 space-y-1">
                  <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wide">
                    akiplextechnologies.lovable.app
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                    {currentSeo.ogTitle}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                    {currentSeo.ogDescription}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'schema' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs uppercase font-semibold text-slate-400 tracking-wider">
                  JSON-LD Structured Schema (Organization & Service)
                </h4>
                <button
                  onClick={handleCopySchema}
                  className="flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50 rounded-lg transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Code2 className="w-3.5 h-3.5" />}
                  {copied ? 'Copied!' : 'Copy JSON'}
                </button>
              </div>
              <pre className="p-4 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto border border-slate-800 max-h-64 leading-relaxed">
{JSON.stringify(
  {
    '@context': 'https://schema.org',
    '@type': currentSeo.schemaType || 'Organization',
    name: 'Akiplex Technologies',
    url: currentSeo.canonicalUrl,
    description: currentSeo.description,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+2349036066672',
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
              <h4 className="text-xs uppercase font-semibold text-slate-400 tracking-wider">
                Injected Head Meta Tags
              </h4>
              <div className="p-4 rounded-xl bg-slate-950 font-mono text-xs text-sky-300 space-y-2 border border-slate-800 overflow-x-auto">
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
        <div className="px-6 py-3 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:opacity-90 transition-opacity"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
