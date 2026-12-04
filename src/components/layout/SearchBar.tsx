import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { CATEGORIES } from '@/data/categories';
import { getSearchSuggestions } from '@/services/productService';
import type { Product } from '@/types';
import { formatINR } from '@/utils/format';
import ProductImage from '@/components/common/ProductImage';

export default function SearchBar() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') ?? '';
  const urlCategory = searchParams.get('category') ?? '';

  const [query, setQuery] = useState(urlQuery);
  const [category, setCategory] = useState(urlCategory);
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    setCategory(urlCategory);
  }, [urlCategory]);

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      if (!query.trim()) {
        setSuggestions([]);
        return;
      }
      getSearchSuggestions(query).then((results) => {
        if (active) setSuggestions(results.slice(0, 6));
      });
    }, 200);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [query]);

  const submit = (event?: FormEvent) => {
    event?.preventDefault();
    const params = new URLSearchParams();
    const term = query.trim();
    if (term) params.set('q', term);
    if (category) params.set('category', category);
    setOpen(false);
    navigate(`/products${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const showSuggestions = open && query.trim().length > 0 && suggestions.length > 0;

  return (
    <form
      ref={containerRef}
      onSubmit={submit}
      role="search"
      className="relative flex w-full items-stretch overflow-visible rounded-lg border border-[#E4DACA] bg-[#F3EBDD] transition focus-within:border-[#40362E] focus-within:bg-[#FAF7F1]"
      onBlur={(event) => {
        if (!containerRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <label className="sr-only" htmlFor="search-category">
        Jeans fit category
      </label>
      <select
        id="search-category"
        value={category}
        onChange={(event) => setCategory(event.target.value)}
        className="hidden max-w-[9.5rem] cursor-pointer rounded-l-lg border-r border-[#E4DACA] bg-transparent pl-3 pr-2 text-xs font-semibold text-[#292722] focus:outline-none md:block"
      >
        <option value="">All Jeans</option>
        {CATEGORIES.map((item) => (
          <option key={item.key} value={item.key}>
            {item.label}
          </option>
        ))}
      </select>

      <div className="relative flex flex-1 items-center">
        <input
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setOpen(false);
          }}
          placeholder="Search wide leg, bootcut, baggy, black..."
          aria-label="Search jeans"
          aria-autocomplete="list"
          className="h-9 w-full bg-transparent px-3 text-sm text-[#292722] placeholder:text-[#777168] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSuggestions([]);
            }}
            aria-label="Clear search"
            className="mr-1 rounded-md p-1 text-[#777168] transition hover:bg-[#E4DACA]/60 hover:text-[#292722]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <button
        type="submit"
        aria-label="Search"
        className="m-1 flex h-7 w-8 items-center justify-center rounded-md bg-[#40362E] text-[#FAF7F1] transition hover:bg-[#292722]"
      >
        <Search className="h-3.5 w-3.5" />
      </button>

      {showSuggestions && (
        <ul className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-[#E4DACA] bg-[#FAF7F1] py-1.5 shadow-lift">
          {suggestions.map((product) => (
            <li key={product.id}>
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  setOpen(false);
                  navigate(`/products/${product.id}`);
                }}
                className="flex w-full items-center gap-3 px-4 py-2 text-left transition hover:bg-[#F3EBDD]"
              >
                <ProductImage
                  src={product.images[0]}
                  alt=""
                  className="h-11 w-11 flex-none rounded-lg bg-[#EBE1D0]"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-[#292722]">{product.name}</span>
                  <span className="text-xs text-[#777168]">
                    {product.fit} • {formatINR(product.price)}
                  </span>
                </span>
              </button>
            </li>
          ))}
          <li>
            <button
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => submit()}
              className="w-full border-t border-[#E4DACA] px-4 py-2.5 text-left text-xs font-bold uppercase tracking-wider text-[#292722] hover:bg-[#F3EBDD]"
            >
              View all results for &ldquo;{query.trim()}&rdquo;
            </button>
          </li>
        </ul>
      )}
    </form>
  );
}
