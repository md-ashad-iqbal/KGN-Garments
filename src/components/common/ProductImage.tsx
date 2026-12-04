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
        className={`flex flex-col items-center justify-center gap-1.5 bg-slate-100 p-4 text-center text-slate-500 ${className}`}
      >
        <Camera className="h-7 w-7 text-slate-400" />
        <span className="max-w-[14rem] text-[11px] font-semibold leading-snug text-slate-500">
          {alt}
        </span>
        <span className="rounded-full bg-slate-200/80 px-2.5 py-0.5 text-[10px] font-medium text-slate-600">
          Reference image pending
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
