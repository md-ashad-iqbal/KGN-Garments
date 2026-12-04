import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { CATEGORIES, COLOR_SWATCH_MAP, JEANS_COLORS, JEANS_SIZES } from '@/data/categories';
import type { CategoryKey } from '@/types';

interface FilterPanelProps {
  category: CategoryKey | undefined;
  selectedColor?: string;
  selectedSize?: string;
  brands: string[];
  selectedBrands: string[];
  minPrice: number | undefined;
  maxPrice: number | undefined;
  minDiscount: number | undefined;
  onPatch: (patch: Record<string, string | null>) => void;
  onClearAll: () => void;
}

const DISCOUNT_OPTIONS = [
  { value: 15, label: '15% off or more' },
  { value: 25, label: '25% off or more' },
  { value: 35, label: '35% off or more' },
];

const radioClass = 'h-4 w-4 accent-[#40362E]';

export default function FilterPanel({
  category,
  selectedColor,
  selectedSize,
  brands,
  selectedBrands,
  minPrice,
  maxPrice,
  minDiscount,
  onPatch,
  onClearAll,
}: FilterPanelProps) {
  const [minInput, setMinInput] = useState(minPrice?.toString() ?? '');
  const [maxInput, setMaxInput] = useState(maxPrice?.toString() ?? '');

  useEffect(() => {
    setMinInput(minPrice?.toString() ?? '');
    setMaxInput(maxPrice?.toString() ?? '');
  }, [minPrice, maxPrice]);

  const applyPrice = (event: FormEvent) => {
    event.preventDefault();
    const min = Number(minInput);
    const max = Number(maxInput);
    const validMin = minInput !== '' && Number.isFinite(min) && min >= 0 ? String(min) : null;
    const validMax = maxInput !== '' && Number.isFinite(max) && max >= 0 ? String(max) : null;
    const lowerBound = validMin !== null && validMax !== null ? Math.min(min, max) : null;
    const upperBound = validMin !== null && validMax !== null ? Math.max(min, max) : null;
    onPatch({
      min: lowerBound !== null ? String(lowerBound) : validMin,
      max: upperBound !== null ? String(upperBound) : validMax,
    });
  };

  const toggleBrand = (brand: string) => {
    const next = selectedBrands.includes(brand)
      ? selectedBrands.filter((item) => item !== brand)
      : [...selectedBrands, brand];
    onPatch({ brand: next.length ? next.join(',') : null });
  };

  return (
    <div className="space-y-6 text-sm">
      <div className="flex items-center justify-between border-b border-[#E4DACA] pb-3">
        <h2 className="text-base font-bold text-[#292722]">Filter Jeans</h2>
        <button
          type="button"
          onClick={onClearAll}
          className="text-xs font-bold text-[#40362E] hover:underline"
        >
          Reset all
        </button>
      </div>

      {/* Category (5 Jeans Fits) */}
      <fieldset className="space-y-2">
        <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-[#777168]">
          Jeans Fit
        </legend>
        <label className="flex cursor-pointer items-center gap-2 text-[#292722]">
          <input
            type="radio"
            name="category"
            className={radioClass}
            checked={!category}
            onChange={() => onPatch({ category: null })}
          />
          All 5 Fits
        </label>
        {CATEGORIES.map((item) => (
          <label key={item.key} className="flex cursor-pointer items-center gap-2 text-[#292722]">
            <input
              type="radio"
              name="category"
              className={radioClass}
              checked={category === item.key}
              onChange={() => onPatch({ category: item.key })}
            />
            {item.label}
          </label>
        ))}
      </fieldset>

      {/* Colour Filter */}
      <fieldset>
        <legend className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#777168]">
          Denim Colour
        </legend>
        <div className="flex flex-wrap gap-1.5">
          {JEANS_COLORS.map((color) => {
            const active = selectedColor?.toLowerCase() === color.toLowerCase();
            return (
              <button
                key={color}
                type="button"
                onClick={() => onPatch({ color: active ? null : color })}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition ${
                  active
                    ? 'border-[#40362E] bg-[#40362E] text-[#FAF7F1]'
                    : 'border-[#E4DACA] bg-[#F3EBDD] text-[#292722] hover:border-[#777168]'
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
      </fieldset>

      {/* Waist Size Filter */}
      <fieldset>
        <legend className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#777168]">
          Waist Size
        </legend>
        <div className="grid grid-cols-3 gap-1.5">
          {JEANS_SIZES.map((size) => {
            const active = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => onPatch({ size: active ? null : size })}
                className={`rounded-lg border py-1.5 text-xs font-bold transition ${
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
      </fieldset>

      {/* Price */}
      <fieldset>
        <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-[#777168]">
          Price (INR)
        </legend>
        <form onSubmit={applyPrice} className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            inputMode="numeric"
            placeholder="Min"
            aria-label="Minimum price"
            value={minInput}
            onChange={(event) => setMinInput(event.target.value)}
            className="w-full rounded-lg border border-[#E4DACA] bg-[#FAF7F1] px-2.5 py-1.5 text-xs focus:border-[#40362E] focus:outline-none"
          />
          <span className="text-[#777168]">to</span>
          <input
            type="number"
            min={0}
            inputMode="numeric"
            placeholder="Max"
            aria-label="Maximum price"
            value={maxInput}
            onChange={(event) => setMaxInput(event.target.value)}
            className="w-full rounded-lg border border-[#E4DACA] bg-[#FAF7F1] px-2.5 py-1.5 text-xs focus:border-[#40362E] focus:outline-none"
          />
          <button type="submit" className="btn-secondary rounded-lg px-3 py-1.5 text-xs">
            Go
          </button>
        </form>
      </fieldset>

      {/* Discount */}
      <fieldset className="space-y-1.5">
        <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-[#777168]">
          Discount
        </legend>
        <label className="flex cursor-pointer items-center gap-2 text-[#292722]">
          <input
            type="radio"
            name="discount"
            className={radioClass}
            checked={!minDiscount}
            onChange={() => onPatch({ discount: null, deals: null })}
          />
          Any discount
        </label>
        {DISCOUNT_OPTIONS.map((option) => (
          <label key={option.value} className="flex cursor-pointer items-center gap-2 text-[#292722]">
            <input
              type="radio"
              name="discount"
              className={radioClass}
              checked={minDiscount === option.value}
              onChange={() => onPatch({ discount: String(option.value) })}
            />
            {option.label}
          </label>
        ))}
      </fieldset>

      {/* Brand / Line */}
      {brands.length > 0 && (
        <fieldset className="space-y-1.5">
          <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-[#777168]">
            Denim Line
          </legend>
          <div className="max-h-48 space-y-1.5 overflow-y-auto pr-1">
            {brands.map((brand) => (
              <label key={brand} className="flex cursor-pointer items-center gap-2 text-[#292722]">
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-[#40362E]"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => toggleBrand(brand)}
                />
                {brand}
              </label>
            ))}
          </div>
        </fieldset>
      )}
    </div>
  );
}
