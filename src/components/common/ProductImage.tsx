import { useState } from 'react';
import { Camera } from 'lucide-react';

interface ProductImageProps {
  src: string | undefined;
  alt: string;
  className?: string;
  eager?: boolean;
  fit?: 'contain' | 'cover';
}

export default function ProductImage({
  src,
  alt,
  className = '',
  eager = false,
  fit = 'contain',
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={`${alt} — Reference image pending`}
        className={`flex flex-col items-center justify-center gap-1.5 bg-[#F7F3EB] p-4 text-center text-[#777168] ${className}`}
      >
        <Camera className="h-7 w-7 text-[#777168]" />
        <span className="max-w-[14rem] text-[11px] font-semibold leading-snug text-[#777168]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`${fit === 'cover' ? 'object-cover' : 'object-contain'} ${className}`}
    />
  );
}
