import { useRef } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import ProductCard, { ProductCardSkeleton } from '@/components/product/ProductCard';
import { useAutoSlider } from '@/hooks/useAutoSlider';
import type { Product } from '@/types';

interface ProductCarouselProps {
  title: string;
  subtitle?: string;
  products: Product[] | null;
  seeAllHref?: string;
  emptyMessage?: ReactNode;
  autoIntervalMs?: number;
}

export default function ProductCarousel({
  title,
  subtitle,
  products,
  seeAllHref,
  emptyMessage = 'No products to show yet.',
  autoIntervalMs = 4500,
}: ProductCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { dragging, trackHandlers, handlers } = useAutoSlider({
    trackRef,
    itemCount: products?.length ?? 0,
    intervalMs: autoIntervalMs,
    stepWidth: 256,
  });

  return (
    <section
      className="rounded-2xl border border-[#E4DACA] bg-[#F8F4EC] p-5 shadow-card md:p-7"
      {...handlers}
    >
      <header className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h2 className="section-title">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-[#777168]">{subtitle}</p>}
        </div>
        {seeAllHref && (
          <Link
            to={seeAllHref}
            className="whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-[#40362E] hover:underline"
          >
            See all
          </Link>
        )}
      </header>

      {products === null && (
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className="w-[210px] flex-none sm:w-[240px]">
              <ProductCardSkeleton />
            </div>
          ))}
        </div>
      )}

      {products !== null && products.length === 0 && (
        <p className="rounded-xl bg-[#F3EBDD] p-6 text-center text-sm text-[#777168]">{emptyMessage}</p>
      )}

      {products !== null && products.length > 0 && (
        <div
          ref={trackRef}
          {...trackHandlers}
          style={{ touchAction: 'pan-x pan-y', WebkitOverflowScrolling: 'touch' }}
          className={`scrollbar-hide -mx-2 flex snap-x snap-proximity gap-4 overflow-x-auto px-2 pb-2 touch-pan-x touch-pan-y select-none ${
            dragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {products.map((product) => (
            <div key={product.id} className="w-[210px] flex-none snap-start sm:w-[240px]">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
