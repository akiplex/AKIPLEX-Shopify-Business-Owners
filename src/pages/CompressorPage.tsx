import React, { Suspense, lazy } from 'react';
import { SeoHead } from '../components/SeoHead';

const ImageCompressorTool = lazy(() =>
  import('../components/ImageCompressorTool').then((m) => ({
    default: m.ImageCompressorTool,
  }))
);

export const CompressorPage: React.FC = () => {
  return (
    <div className="pt-28 sm:pt-32 pb-20 max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <SeoHead
        metadata={{
          title: 'Shopify WebP Image Compressor | AKIPLEX Technologies',
          description:
            'Client side Canvas image compressor converting product photos to lightweight WebP files for faster Shopify store load speed.',
          canonicalUrl: 'https://akiplextechnologies.com/compressor',
        }}
      />

      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A3E635]">
          Store Speed Utility
        </p>
        <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
          Shopify WebP Image Compressor
        </h1>
        <p className="text-sm text-[#CBD5E1] leading-relaxed">
          Upload any PNG, JPEG, or WebP product photo to resize dimensions, compress file weight in your browser, and download an optimized WebP image for faster storefront loading.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="rounded-2xl bg-[#121826] border border-white/[0.08] p-12 text-center text-sm text-[#CBD5E1]">
            Loading WebP image compressor...
          </div>
        }
      >
        <ImageCompressorTool />
      </Suspense>
    </div>
  );
};
