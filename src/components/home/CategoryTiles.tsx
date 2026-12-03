import { useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductImage from '@/components/common/ProductImage';
import { CATEGORIES } from '@/data/categories';
import { useAutoSlider } from '@/hooks/useAutoSlider';
import { useAsync } from '@/hooks/useAsync';
import { getCategories } from '@/services/productService';

export default function CategoryTiles() {
  const { data } = useAsync(() => getCategories(), []);
  const categories = data && data.length > 0 ? data : CATEGORIES;
  const trackRef = useRef<HTMLDivElement>(null);

  const { step, handlers } = useAutoSlider({
    trackRef,
    itemCount: categories.length,
    intervalMs: 4300,
    stepWidth: 300,
  });

  return (
    <section
      aria-label="Men's Jeans Categories"
      className="rounded-2xl bg-white p-5 shadow-card ring-1 ring-slate-200/70 md:p-6"
      {...handlers}
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass-600">
            Exclusive Men&apos;s Denim Cuts
          </p>
          <h2 className="mt-1 section-title">Men&apos;s Jeans Categories</h2>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/products"
            className="inline-flex items-center gap-1 text-sm font-semibold text-sky-700 hover:text-sky-900 hover:underline"
          >
            Browse all fits <ArrowRight className="h-4 w-4" />
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => step(-1, true)}
              aria-label="Scroll Men's Jeans Categories left"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-slate-700 transition hover:bg-slate-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => step(1, true)}
              aria-label="Scroll Men's Jeans Categories right"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-slate-700 transition hover:bg-slate-100"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal auto-slider showcasing uncropped full-length male denim categories */}
      <div
        ref={trackRef}
        className="scrollbar-hide -mx-2 flex snap-x snap-mandatory gap-4 overflow-x-auto px-2 pb-2 touch-pan-y"
      >
        {categories.map((category) => (
          <Link
            key={category.key}
            to={`/category/${category.key}`}
            className="group flex w-[250px] flex-none snap-start flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:w-[270px]"
          >
            <div className="aspect-[3/4] w-full overflow-hidden bg-slate-100 p-2">
              <ProductImage
                src={category.cardImage}
                alt={category.label}
                fit="contain"
                className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between bg-navy-900 p-4 text-white">
              <div>
                <h3 className="font-serif text-lg font-bold leading-snug">{category.label}</h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-300">
                  {category.description}
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brass-400">
                Shop Fit <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
