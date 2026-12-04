import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import ProductImage from '@/components/common/ProductImage';
import Rating from '@/components/common/Rating';
import WishlistButton from '@/components/product/WishlistButton';
import { COLOR_SWATCH_MAP } from '@/data/categories';
import { useAddToCart } from '@/hooks/useAddToCart';
import type { Product } from '@/types';
import { formatINR, getDiscountPercent } from '@/utils/format';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addToCart = useAddToCart();
  const discount = getDiscountPercent(product);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E5DED2] bg-[#FCFAF6] transition duration-200 hover:-translate-y-0.5 hover:shadow-card">
      <div className="relative">
        <Link
          to={`/products/${product.id}`}
          draggable={false}
          className="relative block aspect-[3/4] overflow-hidden bg-[#F7F3EB] p-2"
        >
          <ProductImage
            src={product.images[0]}
            alt={product.name}
            fit="contain"
            className="pointer-events-none h-full w-full transition duration-500 group-hover:scale-[1.02]"
          />
        </Link>

        <div className="absolute right-2.5 top-2.5 z-10">
          <WishlistButton product={product} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 border-t border-[#E5DED2]/70 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#777168]">
            {product.fit}
          </p>
          <div className="flex items-center gap-1" aria-label="Available colours">
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color}
                title={color}
                className="h-2.5 w-2.5 rounded-full border border-[#E5DED2]"
                style={{ backgroundColor: COLOR_SWATCH_MAP[color] || '#39332D' }}
              />
            ))}
          </div>
        </div>

        <Link
          to={`/products/${product.id}`}
          className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-snug text-[#292722] hover:underline"
        >
          {product.name}
        </Link>

        <Rating value={product.rating} count={product.reviewCount} />

        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 pt-0.5">
          <span className="text-base font-bold text-[#292722]">{formatINR(product.price)}</span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-[#777168] line-through">
              {formatINR(product.originalPrice)}
            </span>
          )}
          {discount > 0 && (
            <span className="text-[11px] font-semibold text-[#6F5B43]">{discount}% off</span>
          )}
        </div>

        <p className="text-[11px] text-[#777168]">
          Sizes: {product.sizes.slice(0, 6).join(', ')}
        </p>

        <button
          type="button"
          onClick={() =>
            addToCart(product, 1, {
              size: product.sizes[0] || '32',
              color: product.colors[0] || 'Classic Blue',
            })
          }
          className="btn-primary mt-auto w-full py-2 text-xs"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          Add to Bag
        </button>
      </div>
    </article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="flex h-full animate-pulse flex-col overflow-hidden rounded-xl border border-[#E5DED2] bg-[#FCFAF6]">
      <div className="aspect-[3/4] bg-[#EFE9DD]" />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="h-3 w-1/3 rounded bg-[#EFE9DD]" />
        <div className="h-4 w-5/6 rounded bg-[#EFE9DD]" />
        <div className="h-4 w-1/2 rounded bg-[#EFE9DD]" />
        <div className="mt-auto h-9 w-full rounded-lg bg-[#EFE9DD]" />
      </div>
    </div>
  );
}
