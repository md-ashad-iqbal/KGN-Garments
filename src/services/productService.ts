import { CATEGORIES } from '@/data/categories';
import { INITIAL_PRODUCTS } from '@/data/initialProductsData';
import { apiClient } from '@/services/api';
import type { Category, Product, ProductListQuery, ProductListResult } from '@/types';
import { searchAndRankProducts } from '@/utils/searchEngine';

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  daysAgo: number;
}

const FALLBACK_PRODUCTS: Product[] = INITIAL_PRODUCTS as Product[];

function fallbackListProducts(query: ProductListQuery = {}): ProductListResult {
  const pageNum = Math.max(1, query.page ?? 1);
  const limit = Math.max(1, Math.min(100, query.pageSize ?? 12));
  let filtered = FALLBACK_PRODUCTS.filter((p) => p.published !== false);

  const term = query.query?.trim();
  if (term) filtered = searchAndRankProducts(filtered, term);
  if (query.category) filtered = filtered.filter((p) => p.category === query.category);
  if (query.color) {
    const target = query.color.toLowerCase().trim();
    filtered = filtered.filter((p) => p.colors.some((c) => c.toLowerCase() === target));
  }
  if (query.size) {
    const targetSize = query.size.trim();
    filtered = filtered.filter((p) => p.sizes.includes(targetSize));
  }
  if (query.minPrice !== undefined) filtered = filtered.filter((p) => p.price >= query.minPrice!);
  if (query.maxPrice !== undefined) filtered = filtered.filter((p) => p.price <= query.maxPrice!);
  if (query.minRating !== undefined) filtered = filtered.filter((p) => p.rating >= query.minRating!);
  if (query.minDiscount !== undefined) {
    filtered = filtered.filter((p) => {
      const pct = p.originalPrice > p.price ? ((p.originalPrice - p.price) / p.originalPrice) * 100 : 0;
      return pct >= query.minDiscount!;
    });
  }
  if (query.brands?.length) {
    const set = new Set(query.brands.map((b) => b.toLowerCase()));
    filtered = filtered.filter((p) => set.has(p.brand.toLowerCase()));
  }
  if (query.dealsOnly) filtered = filtered.filter((p) => p.originalPrice > p.price);
  if (query.featured) filtered = filtered.filter((p) => p.featured);
  if (query.bestSeller) filtered = filtered.filter((p) => p.bestSeller);
  if (query.newArrival) filtered = filtered.filter((p) => p.newArrival);
  if (query.trending) filtered = filtered.filter((p) => p.trending);

  switch (query.sort) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      break;
    case 'newest':
      filtered.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
      break;
    case 'bestseller':
      filtered.sort((a, b) => Number(b.bestSeller) - Number(a.bestSeller) || b.reviewCount - a.reviewCount);
      break;
    default:
      if (!term) {
        filtered.sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating);
      }
      break;
  }

  const total = filtered.length;
  const pageCount = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(pageNum, pageCount);
  const start = (safePage - 1) * limit;

  return {
    items: filtered.slice(start, start + limit),
    total,
    page: safePage,
    pageCount,
  };
}

export async function listProducts(query: ProductListQuery = {}): Promise<ProductListResult> {
  const params: Record<string, string | number> = {};
  if (query.query?.trim()) params.q = query.query.trim();
  if (query.category) params.category = query.category;
  if (query.color) params.color = query.color;
  if (query.size) params.size = query.size;
  if (query.minPrice !== undefined) params.minPrice = query.minPrice;
  if (query.maxPrice !== undefined) params.maxPrice = query.maxPrice;
  if (query.minRating !== undefined) params.minRating = query.minRating;
  if (query.minDiscount !== undefined) params.minDiscount = query.minDiscount;
  if (query.brands?.length) params.brands = query.brands.join(',');
  if (query.inStockOnly) params.inStockOnly = '1';
  if (query.dealsOnly) params.dealsOnly = '1';
  if (query.featured) params.featured = '1';
  if (query.bestSeller) params.bestSeller = '1';
  if (query.newArrival) params.newArrival = '1';
  if (query.trending) params.trending = '1';
  if (query.sort) params.sort = query.sort;
  if (query.page) params.page = query.page;
  if (query.pageSize) params.pageSize = query.pageSize;

  try {
    const res = await apiClient.get('/products', { params });
    const items: Product[] = res.data.items || [];
    if (items.length === 0 && FALLBACK_PRODUCTS.length > 0 && !query.query && !query.color && !query.size) {
      // Fall back to bundled catalogue only if API returned unexpected empty category payload
      const local = fallbackListProducts(query);
      if (local.total > 0 && res.data.total === undefined) return local;
    }
    return {
      items,
      total: res.data.total ?? items.length,
      page: res.data.page ?? 1,
      pageCount: res.data.pageCount ?? 1,
    };
  } catch {
    return fallbackListProducts(query);
  }
}

export async function getProductById(id: string): Promise<Product | null> {
  try {
    const res = await apiClient.get(`/products/${encodeURIComponent(id)}`);
    return res.data.product ?? FALLBACK_PRODUCTS.find((p) => p.id === id) ?? null;
  } catch {
    return FALLBACK_PRODUCTS.find((p) => p.id === id) ?? null;
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const res = await apiClient.get('/products/categories');
    const cats: Category[] = res.data.categories || [];
    return cats.length > 0 ? cats : CATEGORIES;
  } catch {
    return CATEGORIES;
  }
}

export async function getSearchSuggestions(query: string): Promise<Product[]> {
  const term = query.trim();
  if (!term) return [];
  try {
    const res = await apiClient.get('/products/suggestions', { params: { q: term } });
    return res.data.suggestions || [];
  } catch {
    return searchAndRankProducts(FALLBACK_PRODUCTS, term).slice(0, 6);
  }
}

export async function getRelatedProducts(product: Product, limit = 8): Promise<Product[]> {
  try {
    const res = await apiClient.get(`/products/${encodeURIComponent(product.id)}/related`);
    const list: Product[] = res.data.related || [];
    if (list.length > 0) return list.slice(0, limit);
  } catch {
    // Use local catalogue below
  }
  return FALLBACK_PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, limit);
}

export async function getBrands(category?: Product['category']): Promise<string[]> {
  try {
    const res = await apiClient.get('/products/brands', {
      params: category ? { category } : undefined,
    });
    return res.data.brands || [];
  } catch {
    const source = category ? FALLBACK_PRODUCTS.filter((p) => p.category === category) : FALLBACK_PRODUCTS;
    return Array.from(new Set(source.map((p) => p.brand))).sort();
  }
}

export async function getColors(category?: Product['category']): Promise<string[]> {
  try {
    const res = await apiClient.get('/products/colors', {
      params: category ? { category } : undefined,
    });
    return res.data.colors || [];
  } catch {
    const source = category ? FALLBACK_PRODUCTS.filter((p) => p.category === category) : FALLBACK_PRODUCTS;
    return Array.from(new Set(source.flatMap((p) => p.colors)));
  }
}

export async function getProductsByIds(ids: string[]): Promise<Product[]> {
  if (!ids.length) return [];
  const results = await Promise.all(ids.map((id) => getProductById(id)));
  return results.filter((p): p is Product => Boolean(p));
}

const SAMPLE_REVIEWS: Omit<ProductReview, 'id' | 'rating'>[] = [
  {
    author: 'Faisal A.',
    title: 'Great denim weight and clean stitching',
    body: 'The fit feels tailored right out of the bag and the fabric holds its shape well after washing.',
    daysAgo: 5,
  },
  {
    author: 'Imran R.',
    title: 'Comfortable all-day wear',
    body: 'Really happy with the wash tone and waist comfort. Quick response from KGN GARMENTS on WhatsApp too.',
    daysAgo: 14,
  },
  {
    author: 'Salman M.',
    title: 'Worth every rupee',
    body: 'Picked up a pair from the Batla House Chowk store—solid copper rivets and true-to-size waist fit.',
    daysAgo: 29,
  },
];

export function getSampleReviews(product: Product): Promise<ProductReview[]> {
  const offsets = [0.5, 0, -0.5];
  return Promise.resolve(
    SAMPLE_REVIEWS.map((review, index) => ({
      ...review,
      id: `${product.id}-review-${index}`,
      rating: Math.min(5, Math.max(1, Math.round((product.rating || 4.5) + offsets[index]))),
    })),
  );
}
