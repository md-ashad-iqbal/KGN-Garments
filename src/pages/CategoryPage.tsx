import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import ProductCard, { ProductCardSkeleton } from '@/components/product/ProductCard';
import ProductImage from '@/components/common/ProductImage';
import Pagination from '@/components/products/Pagination';
import { CATEGORIES, COLOR_SWATCH_MAP, JEANS_COLORS, JEANS_SIZES } from '@/data/categories';
import { useAsync } from '@/hooks/useAsync';
import { getCategories, listProducts } from '@/services/productService';
import type { CategoryKey, SortKey } from '@/types';
import { SORT_OPTIONS, parseProductQuery, patchParams } from '@/utils/productQuery';

export default function CategoryPage() {
  const { categoryKey = '' } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const { data: apiCategories } = useAsync(() => getCategories(), []);
  const categories = apiCategories && apiCategories.length > 0 ? apiCategories : CATEGORIES;
  const activeCategory = categories.find((c) => c.key === categoryKey);

  const parsed = useMemo(() => parseProductQuery(searchParams), [searchParams]);
  const paramsKey = searchParams.toString();

  // Strictly isolate products to the selected category
  const results = useAsync(
    () =>
      activeCategory
        ? listProducts({
            ...parsed,
            category: activeCategory.key as CategoryKey,
            pageSize: 12,
          })
        : Promise.resolve({ items: [], total: 0, page: 1, pageCount: 1 }),
    [activeCategory?.key, paramsKey],
  );

  const patch = (changes: Record<string, string | null>) =>
    setSearchParams(patchParams(searchParams, changes));

  if (!activeCategory) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-[#E4DACA] bg-[#F8F4EC] p-10 text-center shadow-card">
        <h1 className="font-serif text-2xl font-bold text-navy-900">Category Not Found</h1>
        <p className="mt-2 text-sm text-[#777168]">
          Choose one of our five signature denim fits below.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <Link key={cat.key} to={`/category/${cat.key}`} className="btn-secondary text-xs">
              {cat.label}
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const data = results.data;

  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-[#777168]">
        <Link to="/" className="hover:text-navy-900 hover:underline">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to="/products" className="hover:text-navy-900 hover:underline">Jeans</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-bold text-navy-900">{activeCategory.label}</span>
      </nav>

      {/* Dedicated Category Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-[#E4DACA] bg-[#F8F4EC] shadow-card">
        <div className="grid md:grid-cols-[1.2fr_1fr]">
          <div className="relative z-10 flex flex-col justify-center p-7 sm:p-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#777168]">
              KGN GARMENTS • Exclusive Category Collection
            </p>
            <h1 className="mt-2 font-serif text-3xl font-bold text-[#292722] sm:text-4xl">
              {activeCategory.label}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#777168]">
              {activeCategory.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs">
              <span className="rounded-md border border-[#E4DACA] bg-[#FAF7F1] px-3 py-1 font-semibold text-[#292722]">
                {data ? `${data.total} styles in ${activeCategory.label}` : 'Loading styles...'}
              </span>
              <span className="rounded-md border border-[#E4DACA] bg-[#FAF7F1] px-3 py-1 text-[#777168]">
                Sizes 28 – 38
              </span>
            </div>
          </div>

          <div className="relative flex h-64 items-center justify-center border-t border-[#E4DACA] bg-[#F3EBDD] p-3 md:h-auto md:min-h-[300px] md:border-l md:border-t-0">
            <ProductImage
              src={activeCategory.bannerImage}
              alt={activeCategory.label}
              fit="contain"
              eager
              className="h-full w-full"
            />
          </div>
        </div>
      </section>

      {/* Category Filter Toolbar */}
      <section className="rounded-2xl border border-[#E4DACA] bg-[#F8F4EC] p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileFilterOpen((o) => !o)}
              className="btn-secondary py-2 text-xs md:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filter Colour &amp; Size
            </button>

            <div className="hidden flex-wrap items-center gap-1.5 md:flex">
              <span className="mr-1 text-xs font-bold uppercase tracking-wider text-[#777168]">
                Colour:
              </span>
              {JEANS_COLORS.map((color) => {
                const active = parsed.color?.toLowerCase() === color.toLowerCase();
                return (
                  <button
                    key={color}
                    type="button"
                    onClick={() => patch({ color: active ? null : color })}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition ${
                      active
                        ? 'border-[#40362E] bg-[#40362E] text-[#FAF7F1]'
                        : 'border-[#E4DACA] bg-[#FAF7F1] text-[#292722] hover:border-[#777168]'
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-black/20"
                      style={{ backgroundColor: COLOR_SWATCH_MAP[color] || '#40362E' }}
                    />
                    {color}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={parsed.sort}
              onChange={(e) =>
                patch({ sort: (e.target.value as SortKey) === 'featured' ? null : e.target.value })
              }
              aria-label="Sort products"
              className="rounded-full border border-[#E4DACA] bg-[#FAF7F1] px-3.5 py-2 text-xs font-semibold text-[#292722] focus:border-[#40362E] focus:outline-none"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Size bar + mobile colours */}
        <div
          className={`mt-4 flex-wrap items-center gap-3 border-t border-[#E4DACA] pt-4 ${
            mobileFilterOpen ? 'flex' : 'hidden md:flex'
          }`}
        >
          <div className="flex flex-wrap items-center gap-1.5 md:hidden">
            <span className="w-full text-[11px] font-bold uppercase tracking-wider text-[#777168]">
              Colour:
            </span>
            {JEANS_COLORS.map((color) => {
              const active = parsed.color?.toLowerCase() === color.toLowerCase();
              return (
                <button
                  key={color}
                  type="button"
                  onClick={() => patch({ color: active ? null : color })}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${
                    active ? 'border-[#40362E] bg-[#40362E] text-[#FAF7F1]' : 'border-[#E4DACA] bg-[#FAF7F1] text-[#292722]'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/20"
                    style={{ backgroundColor: COLOR_SWATCH_MAP[color] || '#40362E' }}
                  />
                  {color}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-bold uppercase tracking-wider text-[#777168]">
              Size:
            </span>
            {JEANS_SIZES.map((size) => {
              const active = parsed.size === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => patch({ size: active ? null : size })}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-bold transition ${
                    active
                      ? 'border-[#40362E] bg-[#40362E] text-[#FAF7F1]'
                      : 'border-[#E4DACA] bg-[#FAF7F1] text-[#292722] hover:border-[#40362E]'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>

          {(parsed.color || parsed.size || parsed.inStockOnly) && (
            <button
              type="button"
              onClick={() => patch({ color: null, size: null, stock: null })}
              className="ml-auto inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:underline"
            >
              <X className="h-3.5 w-3.5" />
              Clear filters
            </button>
          )}
        </div>
      </section>

      {/* Product Grid */}
      {results.loading && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 6 }, (_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      )}

      {data && data.items.length === 0 && (
        <div className="rounded-2xl border border-[#E4DACA] bg-[#F8F4EC] p-10 text-center shadow-card">
          <h2 className="text-lg font-bold text-navy-900">
            No {activeCategory.label} match these filters
          </h2>
          <p className="mt-1 text-sm text-[#777168]">
            Try clearing your colour or size filter to see all {activeCategory.label}.
          </p>
          <button
            type="button"
            onClick={() => patch({ color: null, size: null, stock: null })}
            className="btn-primary mt-5"
          >
            Show All {activeCategory.label}
          </button>
        </div>
      )}

      {data && data.items.length > 0 && (
        <>
          <div className="grid grid-cols-2 gap-4 md:gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {data.items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <Pagination
            page={data.page}
            pageCount={data.pageCount}
            onChange={(nextPage) => setSearchParams(patchParams(searchParams, { page: String(nextPage) }))}
          />
        </>
      )}
    </div>
  );
}
