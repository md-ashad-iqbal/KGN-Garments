import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

interface AutoSliderOptions {
  trackRef: RefObject<HTMLDivElement>;
  itemCount: number;
  intervalMs?: number;
  stepWidth?: number;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Automatically advances a horizontal scroll container from right to left on an interval,
 * pausing cleanly while hovered, focused, or touched without hijacking vertical scroll.
 */
export function useAutoSlider({
  trackRef,
  itemCount,
  intervalMs = 3800,
  stepWidth = 260,
}: AutoSliderOptions) {
  const [paused, setPaused] = useState(false);
  const resumeTimerRef = useRef<number | null>(null);

  const pauseTemporarily = (ms = 4500) => {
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

  const step = (direction: 1 | -1, manual = false) => {
    const track = trackRef.current;
    if (!track) return;
    if (manual) pauseTemporarily(5000);

    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 4) return;

    const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
    if (direction === 1) {
      if (track.scrollLeft >= maxScroll - 12) {
        track.scrollTo({ left: 0, behavior });
      } else {
        track.scrollBy({ left: stepWidth, behavior });
      }
    } else if (track.scrollLeft <= 12) {
      track.scrollTo({ left: maxScroll, behavior });
    } else {
      track.scrollBy({ left: -stepWidth, behavior });
    }
  };

  useEffect(() => {
    if (paused || itemCount <= 1 || prefersReducedMotion()) return;
    const timer = window.setInterval(() => {
      step(1, false);
    }, intervalMs);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, itemCount, intervalMs, stepWidth]);

  return {
    step,
    handlers: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onTouchStart: () => setPaused(true),
      onTouchEnd: () => pauseTemporarily(3500),
    },
  };
}
