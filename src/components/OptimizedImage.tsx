import React, { useState } from 'react';

interface OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
  imgClassName?: string;
  aspectRatio?: string;
  priority?: boolean;
  width?: number | string;
  height?: number | string;
}

export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  srcSet,
  sizes,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = '',
  aspectRatio,
  priority = false,
  width,
  height,
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const objectClasses = className
    .split(' ')
    .filter((c) => c.startsWith('object-'))
    .join(' ');

  return (
    <div
      className={`relative overflow-hidden bg-[#121826] ${className}`}
      style={{ aspectRatio }}
    >
      {!isLoaded && !hasError && (
        <div
          className="absolute inset-0 bg-[#121826]"
          aria-hidden="true"
        />
      )}

      {hasError ? (
        <div
          className="w-full h-full flex items-center justify-center p-6 text-center bg-gradient-to-br from-[#162033] via-[#121826] to-[#0B0F17] relative"
          role="img"
          aria-label={fallbackTitle || alt}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 40%, rgba(163, 230, 53, 0.14), transparent 70%)',
            }}
            aria-hidden="true"
          />
          <span className="relative z-10 font-heading text-sm sm:text-base font-bold text-[#F8FAFC] leading-snug max-w-[260px]">
            {fallbackTitle || alt}
          </span>
        </div>
      ) : (
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          referrerPolicy="no-referrer"
          onLoad={() => setIsLoaded(true)}
          onError={() => {
            setHasError(true);
            setIsLoaded(true);
          }}
          className={`w-full h-full object-cover ${objectClasses} ${imgClassName} transition-opacity duration-300 ease-out ${
            isLoaded || priority ? 'opacity-100' : 'opacity-0'
          }`}
          {...props}
        />
      )}
    </div>
  );
};
