import { MessageSquare } from 'lucide-react';
import { useAsync } from '@/hooks/useAsync';
import { getProductReviews } from '@/services/productService';
import type { Product } from '@/types';

interface ProductReviewsProps {
  product: Product;
}

export default function ProductReviews({ product }: ProductReviewsProps) {
  const { data, error, loading } = useAsync(
    () => getProductReviews(),
    [product.id],
  );

  const reviews = data ?? [];
  const reviewCount = reviews.length;

  return (
    <section
      id="customer-reviews"
      aria-labelledby="customer-reviews-heading"
      className="rounded-2xl border border-[#E4DACA] bg-[#F8F4EC] p-6 shadow-card"
    >
      <div className="flex flex-col gap-4 border-b border-[#E4DACA] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="customer-reviews-heading" className="section-title">
            Customer Reviews
          </h2>
          <p className="mt-1 text-sm text-[#777168]">
            {reviewCount === 0
              ? 'No reviews yet (0 reviews)'
              : `${reviewCount} ${reviewCount === 1 ? 'review' : 'reviews'}`}
          </p>
        </div>

        <button
          type="button"
          disabled
          title="Verified customer review submission will be enabled after order review storage is added."
          className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-[#E4DACA] bg-[#FAF7F1] px-4 py-2 text-xs font-semibold text-[#777168] opacity-75"
        >
          <MessageSquare className="h-4 w-4" />
          Write a Review (Coming Soon)
        </button>
      </div>

      <div className="pt-5">
        {loading && <p className="text-sm text-[#777168]">Checking customer reviews...</p>}
        {error && <p className="text-sm text-rose-700">Reviews could not be loaded right now.</p>}

        {!loading && !error && reviewCount === 0 && (
          <div className="rounded-xl border border-[#E4DACA] bg-[#FAF7F1] p-6 text-center">
            <p className="font-serif text-lg font-semibold text-[#292722]">No reviews yet</p>
            <p className="mt-1.5 text-sm text-[#777168]">
              No reviews yet. Be the first to share your experience.
            </p>
            <p className="mt-3 text-xs text-[#777168]">
              Verified customer review submissions will open once our backend review storage is connected.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
