import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import ProductImage from '@/components/common/ProductImage';
import { useCart } from '@/context/CartContext';
import { useStoreSettings } from '@/context/StoreSettingsContext';
import type { CartLine } from '@/types';
import { formatINR } from '@/utils/format';

const CUSTOMER_STORAGE_KEY = 'kgn_garments_customer_details';

interface SavedCustomerDetails {
  name: string;
  phone: string;
  address: string;
}

function loadSavedCustomer(): SavedCustomerDetails {
  if (typeof window === 'undefined') return { name: '', phone: '', address: '' };
  try {
    const raw = window.localStorage.getItem(CUSTOMER_STORAGE_KEY);
    if (!raw) return { name: '', phone: '', address: '' };
    const parsed = JSON.parse(raw) as Partial<SavedCustomerDetails>;
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      phone: typeof parsed.phone === 'string' ? parsed.phone : '',
      address: typeof parsed.address === 'string' ? parsed.address : '',
    };
  } catch {
    return { name: '', phone: '', address: '' };
  }
}

export default function Cart() {
  const {
    lines,
    itemCount,
    subtotal,
    savings,
    deliveryCharge,
    total,
    setQuantity,
    removeItem,
    clearCart,
    lineKeyFor,
  } = useCart();
  const { settings, openWhatsApp } = useStoreSettings();

  const [customer, setCustomer] = useState<SavedCustomerDetails>(loadSavedCustomer);
  const [whatsAppLaunched, setWhatsAppLaunched] = useState(false);

  const updateCustomer = (field: keyof SavedCustomerDetails, value: string) => {
    setCustomer((prev) => {
      const next = { ...prev, [field]: value };
      try {
        window.localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-[#E5DED2] bg-[#FCFAF6] p-10 text-center shadow-card">
        <ShoppingBag className="mx-auto h-12 w-12 text-[#777168]" />
        <h1 className="mt-4 font-serif text-2xl font-bold text-[#292722]">Your shopping bag is empty</h1>
        <p className="mt-2 text-sm text-[#777168]">
          Explore our five men&apos;s jeans fits and add your favourite pairs.
        </p>
        <Link to="/products" className="btn-primary mt-6">
          Browse Jeans Collection
        </Link>
      </div>
    );
  }

  const handlePlaceOrder = () => {
    const itemsBlock = lines
      .map((line, index) => {
        const unitLabel = line.quantity > 1 ? `${formatINR(line.product.price)} each` : formatINR(line.product.price);
        return [
          `${index + 1}. ${line.product.name}`,
          `Size: ${line.selectedSize}`,
          `Colour: ${line.selectedColor}`,
          `Quantity: ${line.quantity}`,
          `Price: ${unitLabel}`,
        ].join('\n');
      })
      .join('\n\n');

    const detailsLines: string[] = [];
    if (customer.name.trim()) detailsLines.push(`Name: ${customer.name.trim()}`);
    if (customer.phone.trim()) detailsLines.push(`Phone: ${customer.phone.trim()}`);
    if (customer.address.trim()) detailsLines.push(`Address: ${customer.address.trim()}`);

    const customerSection =
      detailsLines.length > 0 ? `\n\nCustomer Details:\n${detailsLines.join('\n')}` : '';

    const message = `${settings.shopName} – NEW ORDER${customerSection}\n\nOrder Items:\n${itemsBlock}\n\nTotal Amount: ${formatINR(total)}\n\nPlease confirm this order.`;

    openWhatsApp({ message });
    setWhatsAppLaunched(true);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <section className="rounded-2xl border border-[#E5DED2] bg-[#FCFAF6] p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DED2] pb-4">
          <h1 className="font-serif text-2xl font-bold text-[#292722]">
            Shopping Bag ({itemCount} {itemCount === 1 ? 'pair' : 'pairs'})
          </h1>
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-semibold text-[#777168] hover:text-[#292722] hover:underline"
          >
            Clear Bag
          </button>
        </div>

        <ul className="divide-y divide-[#E5DED2]">
          {lines.map((line) => {
            const key = lineKeyFor(line);
            return (
              <CartRow
                key={key}
                line={line}
                onQuantityChange={(quantity) => setQuantity(key, quantity)}
                onRemove={() => removeItem(key)}
              />
            );
          })}
        </ul>
      </section>

      <aside className="h-fit space-y-4 rounded-2xl border border-[#E5DED2] bg-[#FCFAF6] p-6 shadow-card lg:sticky lg:top-24">
        <h2 className="text-base font-bold text-[#292722]">Order Summary</h2>

        {/* Optional Customer Details included in WhatsApp message */}
        <div className="space-y-2.5 rounded-xl border border-[#E5DED2] bg-[#F7F3EB] p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#777168]">
            Delivery Details (Optional)
          </p>
          <input
            type="text"
            value={customer.name}
            onChange={(e) => updateCustomer('name', e.target.value)}
            placeholder="Your Name"
            aria-label="Customer Name"
            className="w-full rounded-lg border border-[#E5DED2] bg-[#FCFAF6] px-3 py-2 text-xs text-[#292722] placeholder:text-[#777168] focus:border-[#39332D] focus:outline-none"
          />
          <input
            type="tel"
            value={customer.phone}
            onChange={(e) => updateCustomer('phone', e.target.value)}
            placeholder="Phone / WhatsApp Number"
            aria-label="Customer Phone Number"
            className="w-full rounded-lg border border-[#E5DED2] bg-[#FCFAF6] px-3 py-2 text-xs text-[#292722] placeholder:text-[#777168] focus:border-[#39332D] focus:outline-none"
          />
          <textarea
            rows={2}
            value={customer.address}
            onChange={(e) => updateCustomer('address', e.target.value)}
            placeholder="Delivery Address (or mention Store Pickup)"
            aria-label="Delivery Address"
            className="w-full resize-none rounded-lg border border-[#E5DED2] bg-[#FCFAF6] px-3 py-2 text-xs text-[#292722] placeholder:text-[#777168] focus:border-[#39332D] focus:outline-none"
          />
        </div>

        <dl className="space-y-2.5 text-sm">
          <div className="flex justify-between text-[#777168]">
            <dt>Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</dt>
            <dd className="font-semibold text-[#292722]">{formatINR(subtotal)}</dd>
          </div>
          <div className="flex justify-between text-[#777168]">
            <dt>Delivery</dt>
            <dd className="font-semibold text-[#292722]">
              {deliveryCharge === 0 ? (
                <span className="font-bold text-[#39332D]">FREE</span>
              ) : (
                formatINR(deliveryCharge)
              )}
            </dd>
          </div>
          {savings > 0 && (
            <div className="flex justify-between text-[#6F5B43]">
              <dt>MRP Savings</dt>
              <dd className="font-semibold">-{formatINR(savings)}</dd>
            </div>
          )}
        </dl>

        <div className="flex justify-between border-t border-[#E5DED2] pt-4 text-base">
          <span className="font-bold text-[#292722]">Order Total</span>
          <span className="text-xl font-bold text-[#292722]">{formatINR(total)}</span>
        </div>

        <button
          type="button"
          onClick={handlePlaceOrder}
          className="btn-primary w-full py-3"
        >
          <MessageCircle className="h-4 w-4" />
          PLACE YOUR ORDER
        </button>

        {whatsAppLaunched && (
          <p className="rounded-xl border border-[#E5DED2] bg-[#F7F3EB] p-3 text-xs leading-relaxed text-[#292722]">
            WhatsApp opened with your complete bag details. Press <strong>Send</strong> inside WhatsApp to confirm your order with {settings.shopName}.
          </p>
        )}

        <p className="text-center text-[11px] leading-relaxed text-[#777168]">
          Opens WhatsApp ({settings.whatsappDisplay}) with your items — no account or login needed. Your bag stays saved here.
        </p>

        <Link to="/products" className="block text-center text-xs font-semibold text-[#39332D] hover:underline">
          Continue Shopping
        </Link>
      </aside>
    </div>
  );
}

interface CartRowProps {
  line: CartLine;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
}

function CartRow({ line, onQuantityChange, onRemove }: CartRowProps) {
  const { product, quantity, selectedColor, selectedSize, lineTotal } = line;
  const atLimit = quantity >= 20;

  return (
    <li className="flex gap-4 py-5">
      <Link
        to={`/products/${product.id}`}
        className="h-28 w-22 flex-none overflow-hidden rounded-xl border border-[#E5DED2] bg-[#F7F3EB] p-1"
      >
        <ProductImage src={product.images[0]} alt={product.name} fit="contain" className="h-full w-24" />
      </Link>

      <div className="min-w-0 flex-1 space-y-1.5">
        <Link
          to={`/products/${product.id}`}
          className="line-clamp-2 text-sm font-bold text-[#292722] hover:underline"
        >
          {product.name}
        </Link>
        <div className="flex flex-wrap gap-2 text-xs text-[#777168]">
          <span className="rounded border border-[#E5DED2] bg-[#F7F3EB] px-2 py-0.5 font-medium text-[#292722]">Colour: {selectedColor}</span>
          <span className="rounded border border-[#E5DED2] bg-[#F7F3EB] px-2 py-0.5 font-medium text-[#292722]">Size: {selectedSize}</span>
        </div>
        <p className="text-xs font-medium text-[#777168]">
          {formatINR(product.price)} per pair
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <div className="inline-flex items-center rounded-lg border border-[#E5DED2] bg-[#FCFAF6]">
            <button
              type="button"
              onClick={() => onQuantityChange(quantity - 1)}
              disabled={quantity <= 1}
              aria-label={`Decrease quantity of ${product.name}`}
              className="flex h-8 w-8 items-center justify-center rounded-l-lg text-[#292722] transition hover:bg-[#F7F3EB] disabled:opacity-40"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[2rem] text-center text-sm font-semibold text-[#292722]" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => onQuantityChange(quantity + 1)}
              disabled={atLimit}
              aria-label={`Increase quantity of ${product.name}`}
              className="flex h-8 w-8 items-center justify-center rounded-r-lg text-[#292722] transition hover:bg-[#F7F3EB] disabled:opacity-40"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onRemove}
            className="flex items-center gap-1 text-xs font-semibold text-[#777168] hover:text-[#292722] hover:underline"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Remove
          </button>
        </div>
      </div>

      <p className="flex-none text-sm font-bold text-[#292722]">{formatINR(lineTotal)}</p>
    </li>
  );
}
