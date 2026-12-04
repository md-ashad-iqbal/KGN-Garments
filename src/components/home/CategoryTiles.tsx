import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CategoryTiles() {
  return (
    <section
      aria-label="Shop Men's Jeans by Category"
      className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#E5DED2] bg-[#FCFAF6] p-6 shadow-card sm:flex-row sm:items-center md:p-8"
    >
      <div className="max-w-xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#777168]">
          CURATED MEN&apos;S SILHOUETTES
        </p>
        <h2 className="mt-1.5 section-title">Shop By Fit</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#777168]">
          Browse our five dedicated men&apos;s denim cuts engineered for comfort, structure, and clean everyday wear.
        </p>
      </div>

      <Link
        to="/categories"
        className="btn-primary shrink-0 px-6 py-3 text-sm tracking-wide"
      >
        <span>SEE ALL CATEGORIES</span>
        <ArrowRight className="h-4 w-4" />
      </Link>
    </section>
  );
}
