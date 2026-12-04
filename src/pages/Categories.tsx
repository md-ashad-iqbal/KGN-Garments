import { ArrowRight, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductImage from '@/components/common/ProductImage';
import { CATEGORIES } from '@/data/categories';
import { useAsync } from '@/hooks/useAsync';
import { getCategories } from '@/services/productService';

export default function Categories() {
  const { data } = useAsync(() => getCategories(), []);
  const categories = data && data.length > 0 ? data : CATEGORIES;

  return (
    <div className="space-y-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-[#777168]">
        <Link to="/" className="hover:text-[#292722] hover:underline">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-[#292722]">Categories</span>
      </nav>

      <header className="rounded-2xl border border-[#E4DACA] bg-[#F8F4EC] p-6 shadow-card sm:p-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#777168]">
          KGN GARMENTS • MEN&apos;S DENIM
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#292722] sm:text-4xl">
          All Men&apos;s Jeans Categories
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#777168]">
          Choose from our five signature men&apos;s jeans cuts. Select any fit below to explore styles, colours, and waist sizes 28 to 38.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.key}
            to={`/category/${category.key}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4DACA] bg-[#FAF7F1] shadow-card transition duration-300 hover:-translate-y-0.5 hover:shadow-lift"
          >
            <div className="aspect-[3/4] w-full overflow-hidden bg-[#F3EBDD] p-3">
              <ProductImage
                src={category.cardImage}
                alt={category.label}
                fit="contain"
                eager
                className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between border-t border-[#E4DACA] p-5">
              <div>
                <h2 className="font-serif text-xl font-bold text-[#292722]">{category.label}</h2>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#777168]">
                  {category.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#40362E] group-hover:underline">
                View Collection <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
