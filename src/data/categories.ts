import type { Category, CategoryKey } from '@/types';

export const CATEGORIES: Category[] = [
  {
    key: 'wide-leg-jeans',
    label: 'Wide Leg Jeans',
    description:
      "Full-length men's wide-leg denim tailored with clean room from hip to hem for modern streetwear drape and comfort.",
    bannerImage: '/images/jeans/pexels-11095445.jpg',
    cardImage: '/images/jeans/pexels-29191559.jpg',
  },
  {
    key: 'bootcut-jeans',
    label: 'Bootcut Jeans',
    description:
      "Men's bootcut jeans balanced through the thigh with a clean lower-leg flare designed to sit effortlessly over boots and sneakers.",
    bannerImage: '/images/jeans/pexels-8991023.jpg',
    cardImage: '/images/jeans/pexels-8991023.jpg',
  },
  {
    key: 'straight-fit-jeans',
    label: 'Straight Fit Jeans',
    description:
      "Classic men's straight-cut cotton denim with consistent waist-to-ankle leg width and durable everyday construction.",
    bannerImage: '/images/jeans/pexels-16069736.jpg',
    cardImage: '/images/jeans/pexels-5163797.jpg',
  },
  {
    key: 'slim-fit-jeans',
    label: 'Slim Fit Jeans',
    description:
      "Tailored men's slim fit jeans with smart contoured leg shaping and stretch recovery from waist to footwear.",
    bannerImage: '/images/jeans/pexels-33651016.jpg',
    cardImage: '/images/jeans/pexels-4749709.jpg',
  },
  {
    key: 'baggy-jeans',
    label: 'Baggy Jeans',
    description:
      "Men's baggy denim built with generous leg volume, enzyme washes, and crisp street proportions from belt loop to cuff.",
    bannerImage: '/images/jeans/pexels-30510958.jpg',
    cardImage: '/images/jeans/pexels-12293398.jpg',
  },
  {
    key: 'skinny-fit-jeans',
    label: 'Skinny Fit Jeans',
    description:
      "Close-tailored men's skinny fit jeans in stretch-weave cotton denim with a sharp ankle profile for daily street wear.",
    bannerImage: '/images/jeans/pexels-7755262.jpg',
    cardImage: '/images/jeans/pexels-3551487.jpg',
  },
];

export const CATEGORY_LABELS = Object.fromEntries(
  CATEGORIES.map((category) => [category.key, category.label]),
) as Record<CategoryKey, string>;

export const JEANS_COLORS = [
  'Sky Blue',
  'Light Blue',
  'Classic Blue',
  'Dark Blue',
  'Black',
  'Faded Black',
  'Dusty Black',
  'Grey',
  'Washed Blue',
] as const;

export const JEANS_SIZES = ['28', '30', '32', '34', '36', '38'] as const;

export const COLOR_SWATCH_MAP: Record<string, string> = {
  'Sky Blue': '#7DD3FC',
  'Light Blue': '#93C5FD',
  'Classic Blue': '#2563EB',
  'Dark Blue': '#1E3A8A',
  Black: '#111827',
  'Faded Black': '#374151',
  'Dusty Black': '#4B5563',
  Grey: '#9CA3AF',
  'Washed Blue': '#60A5FA',
};
