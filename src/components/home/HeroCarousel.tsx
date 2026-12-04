import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductImage from '@/components/common/ProductImage';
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
    eyebrow: "KGN GARMENTS • MEN'S JEANS",
    title: 'Wide Leg Silhouettes.',
    description:
      'Clean architectural fall from waistband to footwear in breathable medium-weight cotton denim.',
    image: '/images/jeans/wide-leg.jpg',
    badge: 'Wide Leg',
    ctaLabel: 'Shop Wide Leg',
    href: '/category/wide-leg-jeans',
  },
  {
    id: 'mens-bootcut',
    eyebrow: 'HERITAGE TAILORING • WAIST 28–38',
    title: 'Classic Bootcut Denim.',
    description:
      'Balanced through the thigh with a refined lower-knee flare built for boots and everyday trainers.',
    image: '/images/jeans/bootcut.jpg',
    badge: 'Bootcut',
    ctaLabel: 'Shop Bootcut',
    href: '/category/bootcut-jeans',
  },
  {
    id: 'mens-straight-fit',
    eyebrow: 'EVERYDAY ESSENTIALS',
    title: 'Straight & Slim Fits.',
    description:
      'Dependable straight cuts and sharp tailored lines across classic indigo and washed charcoal tones.',
    image: '/images/jeans/straight-fit.jpg',
    badge: 'Straight Fit',
    ctaLabel: 'Shop Straight Fit',
    href: '/category/straight-fit-jeans',
  },
  {
    id: 'mens-baggy',
    eyebrow: 'CONTEMPORARY STREETWEAR',
    title: 'Relaxed Baggy Fits.',
    description:
      'Generous volume with soft enzyme washes designed for effortless daily comfort and urban proportion.',
    image: '/images/jeans/baggy.jpg',
    badge: 'Baggy Jeans',
    ctaLabel: 'Explore Baggy',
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
      className="group relative overflow-hidden rounded-2xl border border-[#E4DACA] bg-[#F8F4EC] shadow-card touch-pan-y"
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
            className="grid w-full flex-none grid-cols-1 items-center gap-6 overflow-hidden px-6 py-8 sm:px-12 sm:py-10 md:grid-cols-[1.15fr_0.85fr] md:gap-10 md:px-14 md:py-12"
          >
            <div className="z-10 min-w-0 max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#777168]">
                {slide.eyebrow}
              </p>
              <h1 className="mt-2.5 font-serif text-3xl font-bold leading-[1.12] text-[#292722] sm:text-5xl">
                {slide.title}
              </h1>
              <p className="mt-3.5 max-w-md text-sm leading-relaxed text-[#777168] md:text-base">
                {slide.description}
              </p>
              <div className="mt-6">
                <Link to={slide.href} className="btn-primary">
                  {slide.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="relative mx-auto flex h-[300px] w-full max-w-[300px] items-center justify-center overflow-hidden rounded-xl border border-[#E4DACA] bg-[#F3EBDD] p-2 sm:h-[340px] md:h-[380px]">
              <ProductImage
                src={slide.image}
                alt={slide.title}
                fit="contain"
                eager={slideIndex === 0}
                className="h-full w-full"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Subtle Prev / Next Arrows */}
      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Previous featured slide"
        className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E4DACA] bg-[#FAF7F1]/90 text-[#292722] shadow-sm transition hover:bg-[#F3EBDD] md:opacity-0 md:group-hover:opacity-100"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Next featured slide"
        className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E4DACA] bg-[#FAF7F1]/90 text-[#292722] shadow-sm transition hover:bg-[#F3EBDD] md:opacity-0 md:group-hover:opacity-100"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      {/* Navigation Dots */}
      <div className="absolute bottom-3.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5">
        {SLIDES.map((slide, dotIndex) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => selectDot(dotIndex)}
            aria-label={`Show slide ${dotIndex + 1}: ${slide.title}`}
            className={`h-2 rounded-full transition-all ${
              dotIndex === activeDot ? 'w-6 bg-[#40362E]' : 'w-2 bg-[#E4DACA] hover:bg-[#777168]'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
