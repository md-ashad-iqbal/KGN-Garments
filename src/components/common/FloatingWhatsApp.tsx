import { MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useStoreSettings } from '@/context/StoreSettingsContext';

export default function FloatingWhatsApp() {
  const { openWhatsApp } = useStoreSettings();
  const { pathname } = useLocation();

  if (pathname.startsWith('/admin')) return null;

  const handleClick = () => {
    openWhatsApp({
      message:
        'Hello KGN GARMENTS, I would like to explore your jeans collection and check available sizes and prices.',
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Chat on WhatsApp with KGN GARMENTS"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-[#E4DACA] bg-[#40362E] px-4 py-2.5 text-xs font-semibold text-[#FAF7F1] shadow-lift transition hover:bg-[#292722] sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-4 w-4 text-[#FAF7F1]" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </button>
  );
}
