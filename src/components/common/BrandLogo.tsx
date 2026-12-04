interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export default function BrandLogo({ variant = 'dark', compact = false }: BrandLogoProps) {
  const textColor = variant === 'light' ? 'text-[#FCFAF6]' : 'text-[#292722]';
  const accentColor = variant === 'light' ? 'text-[#C5B39B]' : 'text-[#777168]';
  const subColor = variant === 'light' ? 'text-[#C5B39B]' : 'text-[#777168]';

  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5">
      <svg
        width={compact ? 28 : 36}
        height={compact ? 28 : 36}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="12" fill="#39332D" />
        <rect
          x="4"
          y="4"
          width="56"
          height="56"
          rx="9"
          stroke="#E5DED2"
          strokeWidth="1.8"
          opacity="0.7"
        />
        <text
          x="32"
          y="40"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontWeight="700"
          fontSize="21"
          fill="#FCFAF6"
          letterSpacing="1"
        >
          KGN
        </text>
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-sm font-bold tracking-wide sm:text-lg ${textColor}`}>
          KGN <span className={accentColor}>GARMENTS</span>
        </span>
        {!compact && (
          <span className={`mt-0.5 text-[9px] font-semibold uppercase tracking-[0.22em] ${subColor}`}>
            Men&apos;s Denim Store
          </span>
        )}
      </span>
    </span>
  );
}
