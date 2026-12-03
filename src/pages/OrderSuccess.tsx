import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, MessageCircle, Truck } from 'lucide-react';
import { useStoreSettings } from '@/context/StoreSettingsContext';

export default function OrderSuccess() {
  const { orderId } = useParams();
  const { openWhatsApp } = useStoreSettings();

  return (
    <div className="mx-auto max-w-2xl py-8">
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-10 w-10" />
        </div>

        <h1 className="mt-4 font-serif text-2xl font-bold text-navy-900">
          Order Request Prepared!
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Thank you for choosing KGN GARMENTS. Please confirm your waist sizes and dispatch / store pickup details with us on WhatsApp.
        </p>

        <div className="mt-6 rounded-xl bg-slate-50 p-4 text-left text-xs ring-1 ring-slate-200">
          <div className="flex flex-wrap justify-between gap-2 border-b border-slate-200 pb-3">
            <div>
              <span className="font-semibold text-slate-500">Request Reference:</span>
              <p className="text-sm font-bold text-navy-900">{orderId}</p>
            </div>
            <div>
              <span className="font-semibold text-slate-500">Confirmation &amp; Dispatch:</span>
              <p className="text-sm font-bold text-navy-900">
                Confirmed via WhatsApp after waist size check
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2 text-slate-700">
            <Truck className="h-4 w-4 text-brass-600" />
            <span>For immediate confirmation or store pickup at Batla House Chowk, message us on WhatsApp.</span>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link to={`/orders/${orderId}`} className="btn-primary">
            View Order Details
          </Link>
          <button
            type="button"
            onClick={() =>
              openWhatsApp({
                message: `Hello KGN GARMENTS, I just placed Order #${orderId}. Please confirm dispatch details.`,
              })
            }
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1FB858]"
          >
            <MessageCircle className="h-4 w-4" />
            Confirm on WhatsApp
          </button>
          <Link to="/" className="btn-secondary">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
