import React from 'react';
import { LOGO_URL_1X, LOGO_URL_2X } from '../constants/site';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'header' }) => {
  const isFooter = variant === 'footer';

  return (
    <div className="flex items-center gap-2.5 shrink-0">
      <img
        src={LOGO_URL_1X}
        srcSet={`${LOGO_URL_1X} 1x, ${LOGO_URL_2X} 2x`}
        alt="AKIPLEX Technologies Logo"
        width={isFooter ? 40 : 32}
        height={isFooter ? 40 : 32}
        loading="eager"
        decoding="async"
        fetchPriority={isFooter ? 'auto' : 'high'}
        className={`${isFooter ? 'w-10 h-10 rounded-xl' : 'w-8 h-8 rounded-lg'} object-contain shrink-0`}
      />
      {isFooter ? (
        <div className="text-left">
          <div className="font-heading font-bold text-xl text-[#F8FAFC] tracking-tight">
            AKIPLEX <span className="text-[#A3E635]">Technologies</span>
          </div>
          <div className="text-xs font-medium text-[#34D399]">
            Digital Solutions Without Borders
          </div>
        </div>
      ) : (
        <span className="font-heading font-bold text-base sm:text-lg tracking-tight text-[#F8FAFC] whitespace-nowrap">
          AKIPLEX
        </span>
      )}
    </div>
  );
};
