import { useEffect, useState } from 'react';
import { BedDouble } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  title,
  className = '',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#13233C] to-[#0B1628] text-[#FAF8F4] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BedDouble className="w-8 h-8 text-[#C6A464] mb-2.5" strokeWidth={1.5} />
        <span className="font-serif text-lg tracking-wide text-[#FAF8F4]">
          {title || 'Hotel Aaram Kalupur'}
        </span>
        <span className="text-xs text-[#E5DDD0]/80 mt-1">Ahmedabad, Gujarat</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
