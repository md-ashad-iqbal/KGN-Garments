import { useEffect, useRef, useState } from 'react';
import type { MouseEvent as ReactMouseEvent, RefObject } from 'react';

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
 * Provides smooth right-to-left horizontal auto-scrolling alongside desktop click-and-drag
 * and natural mobile touch swiping without locking vertical page scrolling.
 */
export function useAutoSlider({
  trackRef,
  itemCount,
  intervalMs = 4200,
  stepWidth = 256,
}: AutoSliderOptions) {
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const dragState = useRef<{ active: boolean; startX: number; startScroll: number; moved: boolean }>({
    active: false,
    startX: 0,
    startScroll: 0,
    moved: false,
  });
  const resumeTimerRef = useRef<number | null>(null);

  const pauseTemporarily = (ms = 3500) => {
    setPaused(true);
    if (resumeTimerRef.current !== null) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      setPaused(false);
      resumeTimerRef.current = null;
    }, ms);
  };

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const state = dragState.current;
      const track = trackRef.current;
      if (!state.active || !track) return;
      const delta = event.clientX - state.startX;
      if (Math.abs(delta) > 6) state.moved = true;
      track.scrollLeft = state.startScroll - delta;
    };

    const handleMouseUp = () => {
      if (!dragState.current.active) return;
      dragState.current.active = false;
      setDragging(false);
      pauseTemporarily(3000);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      if (resumeTimerRef.current !== null) window.clearTimeout(resumeTimerRef.current);
    };
  }, [trackRef]);

  useEffect(() => {
    if (paused || dragging || itemCount <= 1 || prefersReducedMotion()) return;
    const timer = window.setInterval(() => {
      const track = trackRef.current;
      if (!track) return;
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 4) return;
      if (track.scrollLeft >= maxScroll - 12) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: stepWidth, behavior: 'smooth' });
      }
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [paused, dragging, itemCount, intervalMs, stepWidth, trackRef]);

  const trackHandlers = {
    onDragStart: (event: ReactMouseEvent<HTMLDivElement>) => {
      event.preventDefault();
    },
    onMouseDown: (event: ReactMouseEvent<HTMLDivElement>) => {
      if (event.button !== 0 || !trackRef.current) return;
      dragState.current = {
        active: true,
        startX: event.clientX,
        startScroll: trackRef.current.scrollLeft,
        moved: false,
      };
      setDragging(true);
      setPaused(true);
    },
    onClickCapture: (event: ReactMouseEvent<HTMLDivElement>) => {
      if (dragState.current.moved) {
        event.preventDefault();
        event.stopPropagation();
        dragState.current.moved = false;
      }
    },
  };

  return {
    dragging,
    trackHandlers,
    handlers: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => {
        if (!dragState.current.active) setPaused(false);
      },
      onTouchStart: () => setPaused(true),
      onTouchEnd: () => pauseTemporarily(3500),
    },
  };
}
