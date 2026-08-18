import React from 'react';
import { ImageCompressorTool } from '../components/ImageCompressorTool';
import { SeoHead } from '../components/SeoHead';

export const CompressorPage: React.FC = () => {
  return (
    <div className="pt-10 sm:pt-14 pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <SeoHead
        metadata={{
          title: 'Automated Image Compression Engine | Akiplex Technologies',
          description:
            'Client-side Canvas image compressor tool converting images to optimized WebP format for 80%+ faster web asset load times.',
          canonicalUrl: 'https://akiplextechnologies.lovable.app/compressor',
        }}
      />

      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
          Performance Utility
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Client-Side WebP Asset Compressor
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          Upload any PNG, JPEG, or WebP image to automatically rescale canvas dimensions, compress quality, and download an optimized WebP file for maximum website loading performance.
        </p>
      </div>

      <ImageCompressorTool />
    </div>
  );
};
