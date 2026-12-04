import { Star } from 'lucide-react';

interface RatingProps {
  value: number;
  count?: number;
  className?: string;
}

export default function Rating({ value, count, className = '' }: RatingProps) {
  const filled = Math.round(value);
  return (
    <div className={`flex items-center gap-1.5 text-xs text-[#777168] ${className}`}>
      <div className="flex" role="img" aria-label={`Rated ${value} out of 5`}>
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            className={`h-3.5 w-3.5 ${index < filled ? 'fill-[#8A7052] text-[#8A7052]' : 'text-[#E5DED2]'}`}
          />
        ))}
      </div>
      {count !== undefined && (
        <span className="text-[#777168]">{count.toLocaleString('en-IN')}</span>
      )}
    </div>
  );
}
