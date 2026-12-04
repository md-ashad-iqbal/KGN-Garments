import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Navigation, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import HeroCarousel from '@/components/home/HeroCarousel';
import CategoryTiles from '@/components/home/CategoryTiles';
import ProductCarouselSection from '@/components/home/ProductCarouselSection';
import {
  getGoogleMapsDirectionsUrl,
  getGoogleMapsEmbedUrl,
  getGoogleMapsSearchUrl,
} from '@/config/business';
import { useStoreSettings } from '@/context/StoreSettingsContext';
import { useRecentlyViewed } from '@/hooks/useRecentlyViewed';
import { getProductsByIds, listProducts } from '@/services/productService';

const byList = (query: Parameters<typeof listProducts>[0]) => () =>
  listProducts({ pageSize: 12, ...query }).then((result) => result.items);

export default function Home() {
  const { productIds } = useRecentlyViewed();
  const { settings, openWhatsApp } = useStoreSettings();

  return (
    <div className="flex flex-col gap-10">
      {/* Automatic Right-to-Left Hero Slider */}
      <HeroCarousel />

      {/* Brand Pillars Strip */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-3.5 rounded-2xl bg-white p-4 shadow-card ring-1 ring-slate-200/70">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-denim-100 text-navy-900">
            <Sparkles className="h-5 w-5 text-brass-600" />
          </span>
          <div>
            <p className="text-sm font-bold text-navy-900">5 Men&apos;s Jeans Categories</p>
            <p className="text-xs text-slate-600">Wide Leg, Bootcut, Straight Fit, Slim Fit &amp; Baggy</p>
          </div>
        </div>
        <div className="flex items-center gap-3.5 rounded-2xl bg-white p-4 shadow-card ring-1 ring-slate-200/70">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-denim-100 text-navy-900">
            <Truck className="h-5 w-5 text-brass-600" />
          </span>
          <div>
            <p className="text-sm font-bold text-navy-900">Okhla Store Pickup &amp; Delivery</p>
            <p className="text-xs text-slate-600">Free shipping on orders ₹{settings.freeDeliveryThreshold}+</p>
          </div>
        </div>
        <div className="flex items-center gap-3.5 rounded-2xl bg-white p-4 shadow-card ring-1 ring-slate-200/70">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-denim-100 text-navy-900">
            <ShieldCheck className="h-5 w-5 text-brass-600" />
          </span>
          <div>
            <p className="text-sm font-bold text-navy-900">Direct WhatsApp Ordering</p>
            <p className="text-xs text-slate-600">Instant fit &amp; colour help on {settings.whatsappDisplay}</p>
          </div>
        </div>
      </section>

      {/* Auto Horizontal Slider 1: Men's Jeans Categories */}
      <CategoryTiles />

      {/* Auto Horizontal Slider 2: Featured Men's Jeans */}
      <ProductCarouselSection
        title="Featured Men's Jeans"
        subtitle="Handpicked silhouettes across our signature men's washes"
        seeAllHref="/products?featured=1"
        load={byList({ featured: true, sort: 'featured' })}
        deps={[]}
      />

      {/* Auto Horizontal Slider 3: Best Selling Jeans */}
      <ProductCarouselSection
        title="Best Selling Jeans"
        subtitle="Customer-favourite men's fits tailored for everyday wear"
        seeAllHref="/products?bestseller=1&sort=bestseller"
        load={byList({ bestSeller: true, sort: 'bestseller' })}
        deps={[]}
      />

      {/* Auto Horizontal Slider 4: New Arrivals */}
      <ProductCarouselSection
        title="New Arrivals"
        subtitle="Fresh full-length washes just added to KGN GARMENTS"
        seeAllHref="/products?new=1&sort=newest"
        load={byList({ newArrival: true, sort: 'newest' })}
        deps={[]}
      />

      {/* Auto Horizontal Slider 5: Popular Jeans Styles */}
      <ProductCarouselSection
        title="Popular Jeans Styles"
        subtitle="Trending baggy, wide leg, bootcut, straight & slim men's fits"
        seeAllHref="/products?trending=1"
        load={byList({ trending: true, sort: 'rating' })}
        deps={[]}
      />

      {/* Storefront Location & Google Maps Section */}
      <section className="overflow-hidden rounded-3xl bg-navy-900 text-white shadow-lift">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center p-8 sm:p-10 md:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass-400">
              Visit Our Men&apos;s Denim Store
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-tight">
              Try Your Fit In Person at {settings.shopName}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Explore all 5 men&apos;s jeans cuts first-hand—compare washes, check waist sizing 28–38, and pick up directly at Batla House Chowk, Okhla.
            </p>

            <div className="mt-5 flex items-start gap-2.5 text-sm text-slate-200">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brass-400" />
              <span>{settings.mapsAddress}</span>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={getGoogleMapsDirectionsUrl(settings.mapsAddress)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>
              <a
                href={getGoogleMapsSearchUrl(settings.mapsAddress)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <MapPin className="h-4 w-4 text-brass-400" />
                Open Google Maps
              </a>
              <button
                type="button"
                onClick={() =>
                  openWhatsApp({
                    message:
                      "Hello KGN GARMENTS, I would like to visit your Batla House Chowk, Okhla store to try men's jeans.",
                  })
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#1FB858]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Store
              </button>
              <Link
                to="/support"
                className="inline-flex items-center rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Store Info
              </Link>
            </div>
          </div>

          <div className="min-h-[280px] bg-navy-800 lg:min-h-[360px]">
            <iframe
              title="KGN GARMENTS Store Location Map"
              src={getGoogleMapsEmbedUrl(settings.mapsAddress)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[280px] w-full border-0 lg:min-h-[360px]"
            />
          </div>
        </div>
      </section>

      {/* Recently Viewed Products */}
      <ProductCarouselSection
        title="Recently Viewed Jeans"
        subtitle="Pick up where you left off"
        load={() => getProductsByIds(productIds)}
        deps={[productIds.join(',')]}
        hideIfEmpty
      />
    </div>
  );
}
