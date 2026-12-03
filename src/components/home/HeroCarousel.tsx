import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStoreSettings } from '@/context/StoreSettingsContext';
import { prefersReducedMotion } from '@/hooks/useAutoSlider';

interface Slide {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  badge: string;
  ctaLabel: string;
  href: string;
}

const SLIDES: Slide[] = [
  {
    id: 'mens-slim-fit',
    eyebrow: "KGN GARMENTS • MEN'S JEANS HOUSE",
    title: "Men's Jeans. Built To Fit Right.",
    description:
      'Discover full-length tailored menswear denim across 6 signature cuts—Wide Leg, Bootcut, Straight Fit, Slim Fit, Baggy, and Skinny Fit.',
    image: '/images/jeans/pexels-33651016.jpg',
    badge: 'Classic Blue • Slim Fit',
    ctaLabel: 'Shop All Jeans',
    href: '/products',
  },
  {
    id: 'mens-wide-leg',
    eyebrow: 'CONTEMPORARY STREETWEAR',
    title: "Men's Wide Leg & Baggy Jeans.",
    description:
      'Clean hip-to-shoe drape in deep indigo, washed blue, and charcoal washes built for modern sneakers.',
    image: '/images/jeans/pexels-11095445.jpg',
    badge: 'Dark Blue • Wide Leg',
    ctaLabel: 'Explore Wide Leg',
    href: '/category/wide-leg-jeans',
  },
  {
    id: 'mens-bootcut-straight',
    eyebrow: 'HERITAGE CUTS • WAIST 28–38',
    title: "Men's Bootcut & Straight Cuts.",
    description:
      'Full-length everyday denim balanced cleanly from waistband to ankle for boots, loafers, and trainers.',
    image: '/images/jeans/pexels-8991023.jpg',
    badge: 'Dark Blue • Bootcut',
    ctaLabel: 'Shop Bootcut Jeans',
    href: '/category/bootcut-jeans',
  },
  {
    id: 'mens-skinny-black',
    eyebrow: 'PRECISION STRETCH TAILORING',
    title: "Men's Skinny & Stay-Black.",
    description:
      'Reactive-dyed black and washed stretch jeans with crisp ankle recovery from belt loop to sole.',
    image: '/images/jeans/pexels-7755262.jpg',
    badge: 'Black • Skinny Fit',
    ctaLabel: 'Shop Skinny Fit',
    href: '/category/skinny-fit-jeans',
  },
];

const AUTOPLAY_MS = 5200;

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const resumeTimerRef = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const { openWhatsApp } = useStoreSettings();

  const pauseBriefly = () => {
    setPaused(true);
    if (resumeTimerRef.current !== null) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      setPaused(false);
      resumeTimerRef.current = null;
    }, 5000);
  };

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current !== null) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  const go = (direction: 1 | -1) => {
    pauseBriefly();
    setIndex((current) => (current + direction + SLIDES.length) % SLIDES.length);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="KGN GARMENTS Featured Men's Jeans"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(e) => {
        setPaused(true);
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const startX = touchStartX.current;
        const endX = e.changedTouches[0]?.clientX ?? null;
        if (startX !== null && endX !== null) {
          const delta = endX - startX;
          if (Math.abs(delta) > 40) {
            go(delta < 0 ? 1 : -1);
          }
        }
        touchStartX.current = null;
        pauseBriefly();
      }}
      className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-[#14213D] to-[#1D3557] shadow-lift touch-pan-y"
    >
      {/* Right-to-left sliding track */}
      <div
        className="flex transition-transform duration-700 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {SLIDES.map((slide, slideIndex) => (
          <div
            key={slide.id}
            aria-hidden={slideIndex !== index}
            className="grid w-full flex-none grid-cols-1 items-center gap-6 overflow-hidden px-6 py-8 sm:px-12 sm:py-10 md:grid-cols-[1.2fr_0.9fr] md:gap-10 md:px-14 md:py-12"
          >
            {/* Copy column */}
            <div className="z-10 min-w-0 max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brass-400 sm:text-xs">
                {slide.eyebrow}
              </p>
              <h1 className="mt-3 font-serif text-3xl font-bold leading-[1.1] text-white sm:text-5xl">
                {slide.title}
              </h1>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-200 md:text-base">
                {slide.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link to={slide.href} className="btn-accent shadow-md">
                  {slide.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    openWhatsApp({
                      message:
                        "Hello KGN GARMENTS, I would like to explore your men's jeans fits & sizes.",
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4 text-[#4ADE80]" />
                  Order on WhatsApp
                </button>
              </div>
            </div>

            {/* Full-length waist-to-shoes uncropped frame */}
            <div className="relative mx-auto flex h-[300px] w-full max-w-[320px] items-center justify-center overflow-hidden rounded-2xl bg-navy-950/60 p-2 ring-1 ring-white/15 sm:h-[360px] md:h-[400px]">
              <img
                src={slide.image}
                alt={slide.title}
                loading={slideIndex === 0 ? 'eager' : 'lazy'}
                className="h-full w-full rounded-xl object-contain object-center"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-navy-900/85 px-3 py-1 text-[11px] font-semibold text-brass-400 ring-1 ring-white/15 backdrop-blur-xs">
                {slide.badge}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Left / Right Controls */}
      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Previous featured slide"
        className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-xs transition hover:bg-white/35 md:opacity-0 md:group-hover:opacity-100"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Next featured slide"
        className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-xs transition hover:bg-white/35 md:opacity-0 md:group-hover:opacity-100"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {SLIDES.map((slide, dotIndex) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => {
              pauseBriefly();
              setIndex(dotIndex);
            }}
            aria-label={`Show slide ${dotIndex + 1}: ${slide.title}`}
            className={`h-2 rounded-full transition-all ${
              dotIndex === index ? 'w-7 bg-brass-400' : 'w-2 bg-white/45 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
