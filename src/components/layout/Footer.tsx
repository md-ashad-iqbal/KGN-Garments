import { Link } from 'react-router-dom';
import { ArrowUp, ExternalLink, Mail, MapPin, Navigation, Phone, ShieldCheck } from 'lucide-react';
import { CATEGORIES } from '@/data/categories';
import { getGoogleMapsDirectionsUrl, getGoogleMapsSearchUrl } from '@/config/business';
import { useStoreSettings } from '@/context/StoreSettingsContext';
import BrandLogo from '@/components/common/BrandLogo';

export default function Footer() {
  const { settings, openWhatsApp } = useStoreSettings();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-16 border-t border-[#E4DACA] bg-[#292722] text-[#E4DACA]">
      <button
        type="button"
        onClick={scrollToTop}
        className="flex w-full items-center justify-center gap-2 border-b border-[#40362E] bg-[#40362E] py-3 text-xs font-semibold uppercase tracking-wider text-[#FAF7F1] transition hover:bg-[#292722]"
      >
        <ArrowUp className="h-3.5 w-3.5 text-[#C5B39B]" />
        Back to top
      </button>

      <div className="mx-auto max-w-[1400px] px-6 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/">
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-[#C5B39B]">
              {settings.shopName} offers curated men&apos;s denim tailored for everyday wear across five classic fits.
            </p>
            <button
              type="button"
              onClick={() =>
                openWhatsApp({
                  message: 'Hello KGN GARMENTS, I would like to connect with your store team.',
                })
              }
              className="inline-flex items-center gap-2 rounded-lg border border-[#777168] bg-[#40362E] px-4 py-2 text-xs font-semibold text-[#FAF7F1] transition hover:border-[#C5B39B]"
            >
              WhatsApp {settings.whatsappDisplay}
            </button>
          </div>

          {/* 5 Jeans Categories */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#C5B39B]">
              Jeans Categories
            </h3>
            <ul className="space-y-2 text-sm">
              {CATEGORIES.map((category) => (
                <li key={category.key}>
                  <Link
                    to={`/category/${category.key}`}
                    className="text-[#E5DED2] transition hover:text-[#FCFAF6] hover:underline"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#C5B39B]">
              Store Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/categories" className="text-[#E5DED2] hover:text-[#FCFAF6] hover:underline">
                  All Categories
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-[#E5DED2] hover:text-[#FCFAF6] hover:underline">
                  All Denim Collection
                </Link>
              </li>
              <li>
                <Link to="/support" className="text-[#E5DED2] hover:text-[#FCFAF6] hover:underline">
                  Contact Us &amp; Store Enquiry
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-[#E5DED2] hover:text-[#FCFAF6] hover:underline">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="inline-flex items-center gap-1.5 text-[#C5B39B] hover:text-[#FCFAF6]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Admin Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Store Location */}
          <div className="space-y-3">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#C5B39B]">
              Visit Our Store
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-[#E5DED2]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5B39B]" />
              <p>{settings.address}</p>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[#E5DED2]">
              <Phone className="h-4 w-4 shrink-0 text-[#C5B39B]" />
              <span>{settings.whatsappDisplay}</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[#E5DED2]">
              <Mail className="h-4 w-4 shrink-0 text-[#C5B39B]" />
              <span>{settings.email}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={getGoogleMapsDirectionsUrl(settings.mapsAddress)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#FAF7F1] px-3.5 py-1.5 text-xs font-semibold text-[#292722] transition hover:bg-[#EBE1D0]"
              >
                <Navigation className="h-3.5 w-3.5" />
                Get Directions
              </a>
              <a
                href={getGoogleMapsSearchUrl(settings.mapsAddress)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#C5B39B] hover:text-[#FCFAF6] hover:underline"
              >
                Google Maps
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#40362E] pt-6 text-xs text-[#C5B39B] sm:flex-row">
          <p>© {new Date().getFullYear()} {settings.shopName}. All rights reserved.</p>
          <p>Muradi Road, Batla House Chowk, Okhla, New Delhi 110025 • Exclusive Men&apos;s Jeans Store</p>
        </div>
      </div>
    </footer>
  );
}
