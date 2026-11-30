import { useState } from 'react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export function ClinicImage({
  src,
  alt,
  className = '',
  fallbackIcon,
  fallbackTitle,
  fallbackSubtitle,
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-low via-primary-fixed/40 to-surface-container-high text-primary p-4 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-[32px] mb-1.5 text-primary">
          {fallbackIcon}
        </span>
        <span className="text-xs font-bold text-on-surface">{fallbackTitle}</span>
        {fallbackSubtitle ? (
          <span className="text-[11px] text-on-surface-variant mt-0.5">{fallbackSubtitle}</span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
