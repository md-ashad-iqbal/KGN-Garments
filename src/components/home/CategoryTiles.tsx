import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CategoryTiles() {
  return (
    <section
      aria-label="Shop Men's Jeans by Category and Collection"
      className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#E4DACA] bg-[#F8F4EC] p-6 shadow-card lg:flex-row lg:items-center md:p-8"
    >
      <div className="max-w-xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#777168]">
          CURATED MEN&apos;S SILHOUETTES
        </p>
        <h2 className="mt-1.5 section-title">Shop By Fit</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#777168]">
          Explore our five signature men&apos;s denim fits — crafted for clean structure, balanced drape, and everyday comfort across sizes 28 to 38.
        </p>
      </div>

      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
        <Link
          to="/categories"
          className="btn-primary shrink-0 px-6 py-3 text-sm tracking-wide"
        >
          <span>SEE ALL CATEGORIES</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/products"
          className="btn-secondary shrink-0 px-6 py-3 text-sm tracking-wide"
        >
          <span>SEE COLLECTION</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
