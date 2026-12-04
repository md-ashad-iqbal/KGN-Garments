import { useState, useEffect, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Info, MessageCircle, Plus, ShieldCheck, ShoppingBag, Store, Truck } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { useStoreSettings } from '@/context/StoreSettingsContext';
import { apiClient } from '@/services/api';
import { formatINR } from '@/utils/format';
import ProductImage from '@/components/common/ProductImage';
import toast from 'react-hot-toast';

export default function Checkout() {
  const { user, isAuthenticated, addAddress } = useAuth();
  const { lines, subtotal, savings, deliveryCharge, itemCount, clearCart, lineKeyFor } = useCart();
  const { settings, openWhatsApp } = useStoreSettings();
  const navigate = useNavigate();

  const [dbConnected, setDbConnected] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState<string>('');
  const [isAddingAddress, setIsAddingAddress] = useState(false);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [postalCode, setPostalCode] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'STORE_PICKUP'>('COD');
  const [placingOrder, setPlacingOrder] = useState(false);

  useEffect(() => {
    apiClient
      .get('/health')
      .then((res) => setDbConnected(Boolean(res.data?.databaseConnected)))
      .catch(() => setDbConnected(false));
  }, []);

  useEffect(() => {
    if (user?.addresses && user.addresses.length > 0) {
      const defaultAddr = user.addresses.find((a) => a.isDefault) || user.addresses[0];
      setSelectedAddressId(defaultAddr.id);
    } else {
      setIsAddingAddress(true);
    }
  }, [user]);

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl bg-white p-10 text-center shadow-sm ring-1 ring-slate-200">
        <ShoppingBag className="mx-auto h-12 w-12 text-slate-400" />
        <h1 className="mt-4 font-serif text-2xl font-bold text-navy-900">Your shopping bag is empty</h1>
        <p className="mt-2 text-sm text-slate-600">
          Add men&apos;s jeans to your bag before preparing an order request.
        </p>
        <Link to="/products" className="btn-primary mt-6 inline-flex">
          Browse Jeans Collection
        </Link>
      </div>
    );
  }

  const selectedAddress = user?.addresses?.find((a) => a.id === selectedAddressId);
  const effectiveDeliveryCharge = paymentMethod === 'STORE_PICKUP' ? 0 : deliveryCharge;
  const effectiveTotal = subtotal + effectiveDeliveryCharge;

  const handleSaveAddress = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !street || !city || !state || !postalCode) {
      toast.error('Please fill in all delivery & contact fields.');
      return;
    }
    if (!isAuthenticated) {
      toast.success('Contact details ready for WhatsApp order.');
      return;
    }
    try {
      await addAddress({ fullName, phone, street, city, state, postalCode, isDefault: true });
      setIsAddingAddress(false);
      toast.success('Delivery address saved!');
    } catch {
      toast.error('Could not save address to account; you can still send via WhatsApp.');
    }
  };

  const handleSendWhatsAppOrder = () => {
    const contactName = (selectedAddress?.fullName || fullName).trim();
    const contactPhone = (selectedAddress?.phone || phone).trim();
    const contactAddress = selectedAddress
      ? `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state} ${selectedAddress.postalCode}`
      : [street, city, state, postalCode].filter(Boolean).join(', ');

    const itemsSummary = lines
      .map(
        (l) =>
          `• ${l.product.name} (${l.selectedColor}, Size ${l.selectedSize}) × ${l.quantity} = ${formatINR(l.lineTotal)}`,
      )
      .join('\n');

    const methodLabel =
      paymentMethod === 'STORE_PICKUP'
        ? `Store Pickup (${settings.address})`
        : 'Cash on Delivery (COD)';

    const customerBlock =
      contactName || contactPhone || contactAddress
        ? `\n\nCustomer Details:\nName: ${contactName || '—'}\nPhone: ${contactPhone || '—'}\nAddress: ${contactAddress || '—'}`
        : '';

    openWhatsApp({
      message: `Hello KGN GARMENTS, I would like to request the following men's jeans order:\n\n${itemsSummary}\n\nFulfilment: ${methodLabel}\nEstimated Total: ${formatINR(effectiveTotal)}${customerBlock}`,
    });
  };

  const handleSaveDatabaseOrder = async () => {
    if (!selectedAddress) {
      toast.error('Please select or save a delivery address first.');
      setIsAddingAddress(true);
      return;
    }

    setPlacingOrder(true);
    try {
      const orderPayload = {
        items: lines.map((l) => ({
          productId: l.product.id,
          quantity: l.quantity,
          selectedSize: l.selectedSize,
          selectedColor: l.selectedColor,
        })),
        shippingAddress: {
          fullName: selectedAddress.fullName,
          phone: selectedAddress.phone,
          street: selectedAddress.street,
          city: selectedAddress.city,
          state: selectedAddress.state,
          postalCode: selectedAddress.postalCode,
        },
        paymentMethod,
      };

      const res = await apiClient.post('/orders', orderPayload);
      if (res.data.success && res.data.order) {
        clearCart();
        toast.success('Order request saved!');
        navigate(`/order-success/${res.data.order.orderId}`);
        return;
      }
      toast.error(res.data.message || 'Could not save order request.');
    } catch {
      toast.error('Order database is currently unavailable. Please send your order on WhatsApp.');
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1300px] py-4">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-navy-900">Prepare Order &amp; WhatsApp Enquiry</h1>
          <p className="text-xs text-slate-500">
            {settings.shopName} ({itemCount} {itemCount === 1 ? 'pair' : 'pairs'})
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
          <ShieldCheck className="h-4 w-4" />
          <span>No Online Payment Charged • Confirm Directly With Our Store</span>
        </div>
      </div>

      {!dbConnected && (
        <div className="mb-6 flex items-start gap-3 rounded-2xl bg-denim-50 p-4 text-xs text-navy-900 ring-1 ring-slate-200">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-brass-600" />
          <p className="leading-relaxed">
            <strong>WhatsApp Order Mode Active:</strong> Online database order storage is not enabled in this preview, so submit your bag directly via <strong>Send Order on WhatsApp ({settings.whatsappDisplay})</strong> for instant waist confirmation, COD dispatch, or pickup at {settings.address}
          </p>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          {/* Step 1: Delivery / Contact Details */}
          <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">
                  1
                </span>
                <h2 className="text-lg font-bold text-navy-900">Customer &amp; Delivery Details</h2>
              </div>
              {isAuthenticated && !isAddingAddress && (
                <button
                  type="button"
                  onClick={() => setIsAddingAddress(true)}
                  className="flex items-center gap-1 text-xs font-bold text-brass-600 hover:underline"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Address
                </button>
              )}
            </div>

            {isAuthenticated && !isAddingAddress && user?.addresses && user.addresses.length > 0 ? (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {user.addresses.map((addr) => (
                  <label
                    key={addr.id}
                    className={`cursor-pointer rounded-xl p-4 text-xs transition ring-1 ${
                      selectedAddressId === addr.id
                        ? 'bg-brass-100/30 ring-2 ring-navy-900'
                        : 'bg-slate-50 ring-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <input
                      type="radio"
                      name="selectedAddress"
                      checked={selectedAddressId === addr.id}
                      onChange={() => setSelectedAddressId(addr.id)}
                      className="sr-only"
                    />
                    <p className="font-bold text-navy-900">{addr.fullName}</p>
                    <p className="mt-1 text-slate-600">{addr.street}</p>
                    <p className="text-slate-600">
                      {addr.city}, {addr.state} {addr.postalCode}
                    </p>
                    <p className="mt-1 font-medium text-navy-800">Phone: {addr.phone}</p>
                  </label>
                ))}
              </div>
            ) : (
              <form onSubmit={handleSaveAddress} className="mt-4 space-y-3 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <p className="text-xs text-slate-600">
                  Optional: add your name, mobile number, and delivery address to include them automatically in your WhatsApp message.
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Full Name</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Mobile Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">House No., Street, Locality</label>
                  <input
                    type="text"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    placeholder="Street address"
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">City</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="New Delhi"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">State</label>
                    <input
                      type="text"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="Delhi"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">PIN Code</label>
                    <input
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="110025"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
                    />
                  </div>
                </div>

                {isAuthenticated && (
                  <div className="flex gap-2 pt-2">
                    <button type="submit" className="btn-primary px-4 py-2 text-xs">
                      Save Address
                    </button>
                    {user?.addresses && user.addresses.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setIsAddingAddress(false)}
                        className="btn-secondary px-4 py-2 text-xs"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                )}
              </form>
            )}
          </section>

          {/* Step 2: Fulfilment Preference */}
          <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">
                2
              </span>
              <h2 className="text-lg font-bold text-navy-900">Preferred Fulfilment Option</h2>
            </div>

            <div className="mt-4 space-y-3">
              <label
                className={`flex cursor-pointer items-start gap-3 rounded-xl p-4 transition ring-1 ${
                  paymentMethod === 'COD' ? 'bg-brass-100/30 ring-2 ring-navy-900' : 'ring-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'COD'}
                  onChange={() => setPaymentMethod('COD')}
                  className="mt-0.5 accent-navy-900"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-brass-600" />
                    <span className="text-sm font-bold text-navy-900">Cash on Delivery (COD)</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Confirm delivery availability &amp; waist fit with KGN GARMENTS on WhatsApp before dispatch.
                  </p>
                </div>
              </label>

              <label
                className={`flex cursor-pointer items-start gap-3 rounded-xl p-4 transition ring-1 ${
                  paymentMethod === 'STORE_PICKUP' ? 'bg-brass-100/30 ring-2 ring-navy-900' : 'ring-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'STORE_PICKUP'}
                  onChange={() => setPaymentMethod('STORE_PICKUP')}
                  className="mt-0.5 accent-navy-900"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Store className="h-4 w-4 text-navy-900" />
                    <span className="text-sm font-bold text-navy-900">In-Store Pickup (FREE)</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Try your size and collect directly at {settings.address}
                  </p>
                </div>
              </label>
            </div>
          </section>

          {/* Step 3: Review */}
          <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">
                3
              </span>
              <h2 className="text-lg font-bold text-navy-900">Review Selected Men&apos;s Jeans</h2>
            </div>

            <ul className="mt-4 divide-y divide-slate-100">
              {lines.map((line) => (
                <li key={lineKeyFor(line)} className="flex gap-4 py-3">
                  <div className="h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-50 p-0.5 ring-1 ring-slate-200">
                    <ProductImage src={line.product.images[0]} alt={line.product.name} fit="contain" className="h-full w-full" />
                  </div>
                  <div className="flex-1 text-xs">
                    <p className="font-bold text-navy-900 line-clamp-1">{line.product.name}</p>
                    <p className="text-slate-500">
                      {line.selectedColor} • Size {line.selectedSize} • Qty: {line.quantity}
                    </p>
                    <p className="mt-1 font-bold text-navy-900">{formatINR(line.lineTotal)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="h-fit space-y-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 lg:sticky lg:top-36">
          <button
            type="button"
            onClick={handleSendWhatsAppOrder}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#1FB858]"
          >
            <MessageCircle className="h-4 w-4 fill-white" />
            Send Order on WhatsApp ({formatINR(effectiveTotal)})
          </button>

          {dbConnected && isAuthenticated && (
            <button
              type="button"
              onClick={handleSaveDatabaseOrder}
              disabled={placingOrder}
              className="btn-primary w-full py-2.5 text-xs"
            >
              {placingOrder ? 'Saving Request...' : 'Save Request to Account History'}
            </button>
          )}

          <p className="text-center text-[11px] leading-relaxed text-slate-500">
            No online payment is processed here. Your itemized bag opens in WhatsApp ({settings.whatsappDisplay}) for direct store confirmation.
          </p>

          <div className="border-t border-slate-200 pt-4">
            <h3 className="text-sm font-bold text-navy-900">Order Summary</h3>
            <dl className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <dt>Items ({itemCount}):</dt>
                <dd className="font-semibold text-navy-900">{formatINR(subtotal)}</dd>
              </div>
              <div className="flex justify-between text-slate-600">
                <dt>Delivery:</dt>
                <dd className="font-semibold text-navy-900">
                  {effectiveDeliveryCharge === 0 ? (
                    <span className="font-bold text-emerald-700">FREE</span>
                  ) : (
                    formatINR(effectiveDeliveryCharge)
                  )}
                </dd>
              </div>
              {savings > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <dt>Savings:</dt>
                  <dd className="font-bold">-{formatINR(savings)}</dd>
                </div>
              )}
              <div className="flex justify-between border-t border-slate-200 pt-3 text-sm font-bold text-navy-900">
                <dt>Estimated Total:</dt>
                <dd className="text-base">{formatINR(effectiveTotal)}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
