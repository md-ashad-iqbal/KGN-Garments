import { MapPin, Navigation, ShieldCheck, Sparkles, Truck } from 'lucide-react';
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
    <div className="flex flex-col gap-8 md:gap-10">
      {/* Automatic Right-to-Left Hero Slider */}
      <HeroCarousel />

      {/* Minimal Store Highlights */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-3.5 rounded-xl border border-[#E5DED2] bg-[#FCFAF6] p-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F7F3EB] text-[#39332D]">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-[#292722]">Tailored Men&apos;s Fits</p>
            <p className="text-xs text-[#777168]">5 curated silhouettes • Waist sizes 28–38</p>
          </div>
        </div>
        <div className="flex items-center gap-3.5 rounded-xl border border-[#E5DED2] bg-[#FCFAF6] p-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F7F3EB] text-[#39332D]">
            <Truck className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-[#292722]">Delivery &amp; Store Pickup</p>
            <p className="text-xs text-[#777168]">Free shipping on orders ₹{settings.freeDeliveryThreshold}+</p>
          </div>
        </div>
        <div className="flex items-center gap-3.5 rounded-xl border border-[#E5DED2] bg-[#FCFAF6] p-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F7F3EB] text-[#39332D]">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-[#292722]">WhatsApp Assistance</p>
            <p className="text-xs text-[#777168]">Direct fit help on {settings.whatsappDisplay}</p>
          </div>
        </div>
      </section>

      {/* Clean SEE ALL CATEGORIES Call-to-Action */}
      <CategoryTiles />

      {/* Featured Men's Jeans */}
      <ProductCarouselSection
        title="Featured Men's Jeans"
        subtitle="Selected everyday washes tailored for comfort and durability"
        seeAllHref="/products?featured=1"
        load={byList({ featured: true, sort: 'featured' })}
        deps={[]}
      />

      {/* Best Selling Jeans */}
      <ProductCarouselSection
        title="Best Selling Jeans"
        subtitle="Most popular men's cuts from our Batla House store"
        seeAllHref="/products?bestseller=1&sort=bestseller"
        load={byList({ bestSeller: true, sort: 'bestseller' })}
        deps={[]}
      />

      {/* New Arrivals */}
      <ProductCarouselSection
        title="New Arrivals"
        subtitle="Latest menswear washes added to our collection"
        seeAllHref="/products?new=1&sort=newest"
        load={byList({ newArrival: true, sort: 'newest' })}
        deps={[]}
      />

      {/* Popular Jeans Styles */}
      <ProductCarouselSection
        title="Popular Jeans Styles"
        subtitle="Versatile denim finishes across all waist sizes"
        seeAllHref="/products?trending=1"
        load={byList({ trending: true, sort: 'rating' })}
        deps={[]}
      />

      {/* Clean Store Location & Directions Section */}
      <section className="overflow-hidden rounded-2xl border border-[#E5DED2] bg-[#FCFAF6] shadow-card">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center p-7 sm:p-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#777168]">
              Visit Our Flagship Store
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold leading-tight text-[#292722] sm:text-3xl">
              Try Your Fit In Person at {settings.shopName}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#777168]">
              Compare washes, check fabric weights, and confirm waist sizes 28–38 with direct in-store pickup in Okhla, New Delhi.
            </p>

            <div className="mt-5 flex items-start gap-2 text-sm text-[#292722]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#777168]" />
              <span>{settings.mapsAddress}</span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={getGoogleMapsDirectionsUrl(settings.mapsAddress)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>
              <a
                href={getGoogleMapsSearchUrl(settings.mapsAddress)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs"
              >
                Open Maps
              </a>
              <button
                type="button"
                onClick={() =>
                  openWhatsApp({
                    message:
                      "Hello KGN GARMENTS, I would like to visit your Batla House Chowk, Okhla store to try men's jeans.",
                  })
                }
                className="text-xs font-semibold text-[#39332D] underline-offset-4 hover:underline"
              >
                Message on WhatsApp
              </button>
            </div>
          </div>

          <div className="min-h-[280px] border-t border-[#E5DED2] bg-[#F7F3EB] lg:min-h-[340px] lg:border-l lg:border-t-0">
            <iframe
              title="KGN GARMENTS Store Location Map"
              src={getGoogleMapsEmbedUrl(settings.mapsAddress)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[280px] w-full border-0 lg:min-h-[340px]"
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
