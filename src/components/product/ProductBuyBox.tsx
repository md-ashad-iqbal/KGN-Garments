import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, MessageCircle, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import WishlistButton from '@/components/product/WishlistButton';
import Rating from '@/components/common/Rating';
import { buildProductWhatsAppMessage } from '@/config/business';
import { CATEGORY_LABELS, COLOR_SWATCH_MAP } from '@/data/categories';
import { useStoreSettings } from '@/context/StoreSettingsContext';
import { useAddToCart } from '@/hooks/useAddToCart';
import type { Product } from '@/types';
import { formatINR, getDiscountPercent } from '@/utils/format';

const MAX_QUANTITY_SELECT = 10;

interface ProductBuyBoxProps {
  product: Product;
}

export default function ProductBuyBox({ product }: ProductBuyBoxProps) {
  const navigate = useNavigate();
  const addToCart = useAddToCart();
  const { settings, openWhatsApp } = useStoreSettings();

  const colors = product.colors?.length ? product.colors : ['Classic Blue'];
  const sizes = product.sizes?.length ? product.sizes : ['28', '30', '32', '34', '36'];

  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedColor(colors[0]);
    setSelectedSize(sizes[0]);
    setQuantity(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  const discount = getDiscountPercent(product);
  const maxQuantity = MAX_QUANTITY_SELECT;

  const handleBuyNow = () => {
    if (addToCart(product, quantity, { size: selectedSize, color: selectedColor }) === 'added') {
      navigate('/cart');
    }
  };

  const handleWhatsAppEnquiry = () => {
    const message = buildProductWhatsAppMessage({
      productName: product.name,
      categoryLabel: CATEGORY_LABELS[product.category] || product.fit,
      color: selectedColor,
      size: selectedSize,
      price: product.price,
    });
    openWhatsApp({
      message,
      productId: product.id,
      productName: product.name,
      category: CATEGORY_LABELS[product.category] || product.fit,
      color: selectedColor,
      size: selectedSize,
    });
  };

  return (
    <div className="space-y-5 rounded-2xl border border-[#E5DED2] bg-[#FCFAF6] p-6 shadow-card">
      {/* Price & Discount */}
      <div>
        <div className="flex flex-wrap items-baseline gap-x-2.5">
          <span className="text-3xl font-bold text-[#292722]">{formatINR(product.price)}</span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-[#777168] line-through">
              {formatINR(product.originalPrice)}
            </span>
          )}
          {discount > 0 && (
            <span className="rounded-md bg-[#EFE9DD] px-2 py-0.5 text-xs font-semibold text-[#39332D]">
              {discount}% OFF
            </span>
          )}
        </div>
        <p className="mt-1.5 text-[11px] text-[#777168]">
          Men&apos;s {CATEGORY_LABELS[product.category] || product.fit} • Sizes {sizes.join('–')}
        </p>
      </div>

      {/* Colour Selection */}
      <div>
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold uppercase tracking-wider text-[#777168]">Colour</span>
          <span className="font-semibold text-[#292722]">{selectedColor}</span>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {colors.map((color) => {
            const active = selectedColor === color;
            return (
              <button
                key={color}
                type="button"
                onClick={() => setSelectedColor(color)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-[#39332D] bg-[#39332D] text-[#FCFAF6]'
                    : 'border-[#E5DED2] bg-[#F7F3EB] text-[#292722] hover:border-[#777168]'
                }`}
              >
                <span
                  className="h-3 w-3 rounded-full border border-black/15"
                  style={{ backgroundColor: COLOR_SWATCH_MAP[color] || '#39332D' }}
                />
                <span>{color}</span>
                {active && <Check className="h-3 w-3" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Waist Size Selection */}
      <div>
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold uppercase tracking-wider text-[#777168]">Waist Size</span>
          <span className="font-semibold text-[#292722]">Size {selectedSize}</span>
        </div>
        <div className="mt-2.5 grid grid-cols-6 gap-2">
          {sizes.map((size) => {
            const active = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`rounded-lg border py-2 text-xs font-semibold transition ${
                  active
                    ? 'border-[#39332D] bg-[#39332D] text-[#FCFAF6]'
                    : 'border-[#E5DED2] bg-[#F7F3EB] text-[#292722] hover:border-[#777168]'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quantity */}
      <label className="flex items-center justify-between rounded-lg border border-[#E5DED2] bg-[#F7F3EB] px-3.5 py-2 text-sm text-[#292722]">
        <span className="text-xs font-bold uppercase tracking-wider text-[#777168]">Quantity</span>
        <select
          value={Math.min(quantity, maxQuantity)}
          onChange={(event) => setQuantity(Number(event.target.value))}
          className="rounded-md border border-[#E5DED2] bg-[#FCFAF6] px-3 py-1 text-sm font-semibold text-[#292722] focus:border-[#39332D] focus:outline-none"
        >
          {Array.from({ length: maxQuantity }, (_, index) => index + 1).map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>

      {/* Primary Action + Clean Compact Secondary Pair */}
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={() =>
            addToCart(product, quantity, { size: selectedSize, color: selectedColor })
          }
          className="btn-primary w-full py-3"
        >
          <ShoppingBag className="h-4 w-4" />
          Add to Shopping Bag
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleBuyNow}
            className="btn-secondary w-full py-2.5 text-xs"
          >
            Buy Now
          </button>

          <button
            type="button"
            onClick={handleWhatsAppEnquiry}
            className="btn-secondary w-full py-2.5 text-xs"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp Ask
          </button>
        </div>

        <WishlistButton product={product} variant="button" />
      </div>

      {/* Store & Delivery Info */}
      <div className="space-y-2 border-t border-[#E5DED2] pt-4 text-xs text-[#777168]">
        <p className="flex items-start gap-2">
          <Truck className="mt-0.5 h-4 w-4 flex-none text-[#777168]" />
          <span>
            Dispatch &amp; Store Pickup confirmed via WhatsApp • Free shipping ₹{settings.freeDeliveryThreshold}+
          </span>
        </p>
        <div className="flex items-start gap-2">
          <ShieldCheck className="mt-0.5 h-4 w-4 flex-none text-[#777168]" />
          <div>
            <p className="font-medium text-[#292722]">
              Sold by {settings.shopName} • Okhla, New Delhi
            </p>
            <div className="mt-1">
              <Rating value={product.rating} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
