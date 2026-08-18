import React, { useEffect } from 'react';
import { SeoMetaData } from '../types';
import { updateSeoTags, DEFAULT_SEO } from '../utils/seo';

interface SeoHeadProps {
  metadata?: Partial<SeoMetaData>;
}

export const SeoHead: React.FC<SeoHeadProps> = ({ metadata = {} }) => {
  const fullMetadata: SeoMetaData = {
    ...DEFAULT_SEO,
    ...metadata,
  };

  useEffect(() => {
    updateSeoTags(fullMetadata);
  }, [fullMetadata.title, fullMetadata.description, fullMetadata.canonicalUrl]);

  return null;
};
