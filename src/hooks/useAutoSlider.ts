import { useEffect, useRef, useState } from 'react';
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent, RefObject } from 'react';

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
 * Combines gentle automatic advancement (when idle) with desktop mouse click-and-drag,
 * leaving native mobile touch swiping and vertical scrolling completely unobstructed.
 */
export function useAutoSlider({
  trackRef,
  itemCount,
  intervalMs = 4500,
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

  const pauseTemporarily = (ms = 6000) => {
    setPaused(true);
    if (resumeTimerRef.current !== null) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      setPaused(false);
      resumeTimerRef.current = null;
    }, ms);
  };

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const state = dragState.current;
      const track = trackRef.current;
      if (!state.active || !track) return;
      const delta = event.clientX - state.startX;
      if (Math.abs(delta) > 6) state.moved = true;
      track.scrollLeft = state.startScroll - delta;
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !dragState.current.active) return;
      dragState.current.active = false;
      setDragging(false);
      pauseTemporarily(4000);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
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
    // Mouse-only custom drag so touch & pen events use 100% native OS momentum scrolling
    onPointerDown: (event: ReactPointerEvent<HTMLDivElement>) => {
      if (event.pointerType !== 'mouse' || event.button !== 0 || !trackRef.current) return;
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
      onTouchStart: () => {
        if (resumeTimerRef.current !== null) window.clearTimeout(resumeTimerRef.current);
        setPaused(true);
      },
      onTouchEnd: () => pauseTemporarily(7000),
      onTouchCancel: () => pauseTemporarily(7000),
    },
  };
}
