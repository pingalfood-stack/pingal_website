import { useState } from 'react';

interface BrandImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function BrandImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}: BrandImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#EFE8DB] text-[#344735] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="w-10 h-10 mb-3 text-[#85866A]"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
        >
          <rect x="12" y="13" width="24" height="27" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M14 9h20v4H14V9z" fill="currentColor" opacity="0.85" />
          <rect x="16" y="20" width="16" height="12" rx="1" stroke="currentColor" strokeWidth="1.25" />
        </svg>
        <span className="font-serif text-lg tracking-wider text-[#344735]">PINGAL</span>
        <span className="mt-1 text-xs text-[#654735]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFE8DB] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
