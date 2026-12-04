import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductImage from '@/components/common/ProductImage';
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
    id: 'mens-wide-leg',
    eyebrow: "KGN GARMENTS • MEN'S JEANS HOUSE",
    title: "Men's Wide Leg Jeans.",
    description:
      'Architectural wide-leg menswear denim with clean drape from waistband to footwear across everyday washes.',
    image: '/images/jeans/wide-leg.jpg',
    badge: '1. Wide Leg',
    ctaLabel: 'Shop Wide Leg',
    href: '/category/wide-leg-jeans',
  },
  {
    id: 'mens-bootcut',
    eyebrow: 'HERITAGE CUTS • WAIST 28–38',
    title: "Men's Bootcut Jeans.",
    description:
      'Balanced through the thigh with a clean lower-knee flare built to sit smoothly over boots and sneakers.',
    image: '/images/jeans/bootcut.jpg',
    badge: '2. Bootcut',
    ctaLabel: 'Shop Bootcut',
    href: '/category/bootcut-jeans',
  },
  {
    id: 'mens-straight-fit',
    eyebrow: 'TAILORED EVERYDAY DENIM',
    title: "Men's Straight & Slim Fit.",
    description:
      "Crisp everyday straight cuts and tailored slim fit men's jeans crafted for comfort and lasting indigo washes.",
    image: '/images/jeans/straight-fit.jpg',
    badge: '3. Straight Fit',
    ctaLabel: 'Shop Straight Fit',
    href: '/category/straight-fit-jeans',
  },
  {
    id: 'mens-baggy',
    eyebrow: 'CONTEMPORARY STREETWEAR',
    title: "Men's Baggy Editions.",
    description:
      'Relaxed hip-to-ankle street volume across washed blue, black, and grey tones in sizes 28 to 38.',
    image: '/images/jeans/baggy.jpg',
    badge: '5. Baggy',
    ctaLabel: 'Explore Baggy Jeans',
    href: '/category/baggy-jeans',
  },
];

// Clone first slide at the end for seamless continuous right-to-left wrap
const TRACK_SLIDES = [...SLIDES, SLIDES[0]];
const AUTOPLAY_MS = 4500;
const TRANSITION_CSS = 'transform 1250ms cubic-bezier(0.4, 0, 0.2, 1)';

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const resumeTimerRef = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const { openWhatsApp } = useStoreSettings();

  const activeDot = index % SLIDES.length;

  const pauseBriefly = (ms = 5000) => {
    setPaused(true);
    if (resumeTimerRef.current !== null) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      setPaused(false);
      resumeTimerRef.current = null;
    }, ms);
  };

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current !== null) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const timer = window.setInterval(() => {
      setAnimate(true);
      setIndex((curr) => (curr >= SLIDES.length ? 1 : curr + 1));
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  const handleTransitionEnd = () => {
    if (index === SLIDES.length) {
      setAnimate(false);
      setIndex(0);
    }
  };

  const go = (direction: 1 | -1) => {
    pauseBriefly(5000);
    setAnimate(true);
    if (direction === 1) {
      setIndex((curr) => (curr >= SLIDES.length ? 1 : curr + 1));
    } else if (index === 0) {
      setIndex(SLIDES.length - 1);
    } else {
      setIndex((curr) => curr - 1);
    }
  };

  const selectDot = (dotIdx: number) => {
    pauseBriefly(5000);
    setAnimate(true);
    setIndex(dotIdx);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="KGN GARMENTS Featured Men's Jeans"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        setPaused(true);
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const startX = touchStartX.current;
        const endX = e.changedTouches[0]?.clientX ?? null;
        if (startX !== null && endX !== null) {
          const delta = endX - startX;
          if (Math.abs(delta) > 40) go(delta < 0 ? 1 : -1);
        }
        touchStartX.current = null;
        pauseBriefly(4000);
      }}
      className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-[#14213D] to-[#1D3557] shadow-lift touch-pan-y"
    >
      {/* Smooth continuous right-to-left sliding track */}
      <div
        onTransitionEnd={handleTransitionEnd}
        className="flex motion-reduce:transition-none"
        style={{
          transform: `translateX(-${index * 100}%)`,
          transition: animate && !prefersReducedMotion() ? TRANSITION_CSS : 'none',
        }}
      >
        {TRACK_SLIDES.map((slide, slideIndex) => (
          <div
            key={`${slide.id}-${slideIndex}`}
            aria-hidden={slideIndex !== index}
            className="grid w-full flex-none grid-cols-1 items-center gap-6 overflow-hidden px-6 py-8 sm:px-12 sm:py-10 md:grid-cols-[1.2fr_0.9fr] md:gap-10 md:px-14 md:py-12"
          >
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
                  WhatsApp Store
                </button>
              </div>
            </div>

            <div className="relative mx-auto flex h-[300px] w-full max-w-[320px] items-center justify-center overflow-hidden rounded-2xl bg-navy-950/60 p-2 ring-1 ring-white/15 sm:h-[360px] md:h-[400px]">
              <ProductImage
                src={slide.image}
                alt={slide.title}
                fit="contain"
                eager={slideIndex === 0}
                className="h-full w-full rounded-xl"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-navy-900/85 px-3 py-1 text-[11px] font-semibold text-brass-400 ring-1 ring-white/15 backdrop-blur-xs">
                {slide.badge}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Hero Prev / Next Arrows */}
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

      {/* Navigation Dots */}
      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {SLIDES.map((slide, dotIndex) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => selectDot(dotIndex)}
            aria-label={`Show slide ${dotIndex + 1}: ${slide.title}`}
            className={`h-2 rounded-full transition-all ${
              dotIndex === activeDot ? 'w-7 bg-brass-400' : 'w-2 bg-white/45 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
