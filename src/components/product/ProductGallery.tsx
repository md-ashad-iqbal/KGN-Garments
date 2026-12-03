import { useCallback, useEffect, useRef, useState } from 'react';
import type { MouseEvent, TouchEvent, WheelEvent } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  MessageCircle,
  RotateCcw,
  RotateCw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import ProductImage from '@/components/common/ProductImage';
import { useStoreSettings } from '@/context/StoreSettingsContext';

interface ProductGalleryProps {
  images: string[];
  name: string;
}

const BACK_PLACEHOLDER = '__BACK_VIEW_PLACEHOLDER__';
const MIN_ZOOM = 1;
const MAX_ZOOM = 3;

export default function ProductGallery({ images, name }: ProductGalleryProps) {
  const { openWhatsApp } = useStoreSettings();
  const realImages = images.length > 0 ? images : ['/images/jeans/pexels-33651016.jpg'];
  // Append explicit Back View slot when only front / side photography exists for this product
  const galleryItems = [...realImages, BACK_PLACEHOLDER];

  const [activeIndex, setActiveIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const pinchStartDist = useRef<number | null>(null);
  const pinchStartZoom = useRef<number>(1);
  const lastTapTime = useRef<number>(0);

  useEffect(() => {
    setActiveIndex(0);
    setZoom(1);
    setPan({ x: 50, y: 50 });
  }, [images.length, name]);

  const currentSrc = galleryItems[activeIndex] ?? galleryItems[0];
  const isBackPlaceholder = currentSrc === BACK_PLACEHOLDER;

  const viewLabel = (idx: number) => {
    if (galleryItems[idx] === BACK_PLACEHOLDER) return 'Back View';
    if (idx === 0) return 'Front View';
    return `Angle ${idx + 1}`;
  };

  const go = useCallback(
    (delta: 1 | -1) => {
      setActiveIndex((curr) => (curr + delta + galleryItems.length) % galleryItems.length);
      setZoom(1);
      setPan({ x: 50, y: 50 });
    },
    [galleryItems.length],
  );

  const adjustZoom = useCallback((delta: number) => {
    setZoom((z) => {
      const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number((z + delta).toFixed(2))));
      if (next === 1) setPan({ x: 50, y: 50 });
      return next;
    });
  }, []);

  const resetZoom = useCallback(() => {
    setZoom(1);
    setPan({ x: 50, y: 50 });
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === '+' || e.key === '=') adjustZoom(0.5);
      if (e.key === '-') adjustZoom(-0.5);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxOpen, go, adjustZoom]);

  const updatePanFromPointer = (clientX: number, clientY: number, el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((clientY - rect.top) / rect.height) * 100));
    setPan({ x, y });
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (zoom > 1 && !isBackPlaceholder) {
      updatePanFromPointer(event.clientX, event.clientY, event.currentTarget);
    }
  };

  const handleWheel = (event: WheelEvent<HTMLDivElement>) => {
    if (isBackPlaceholder) return;
    if (lightboxOpen || zoom > 1 || event.ctrlKey || event.shiftKey) {
      event.preventDefault();
      adjustZoom(event.deltaY < 0 ? 0.35 : -0.35);
    }
  };

  const getTouchDistance = (touches: TouchEvent['touches']) => {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (isBackPlaceholder) return;
    if (event.touches.length === 2) {
      pinchStartDist.current = getTouchDistance(event.touches);
      pinchStartZoom.current = zoom;
    } else if (event.touches.length === 1) {
      const now = Date.now();
      if (now - lastTapTime.current < 280) {
        if (zoom > 1) resetZoom();
        else setZoom(2);
      }
      lastTapTime.current = now;
    }
  };

  const handleTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    if (isBackPlaceholder) return;
    if (event.touches.length === 2 && pinchStartDist.current) {
      const dist = getTouchDistance(event.touches);
      const scaleDelta = (dist - pinchStartDist.current) / 140;
      const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number((pinchStartZoom.current + scaleDelta).toFixed(2))));
      setZoom(next);
    } else if (event.touches.length === 1 && zoom > 1) {
      updatePanFromPointer(event.touches[0].clientX, event.touches[0].clientY, event.currentTarget);
    }
  };

  const handleTouchEnd = () => {
    pinchStartDist.current = null;
  };

  const renderBackPlaceholder = (dark = false) => (
    <div
      className={`flex h-full w-full flex-col items-center justify-center px-6 py-5 text-center ${
        dark ? 'bg-navy-950/90 text-white' : 'bg-gradient-to-b from-slate-50 to-slate-100 text-navy-900'
      }`}
    >
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
          dark ? 'bg-white/10 text-brass-400' : 'bg-denim-100 text-navy-900'
        }`}
      >
        <Camera className="h-6 w-6" />
      </div>
      <span className="mt-3 rounded-full bg-brass-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brass-600">
        Back View Placeholder
      </span>
      <h3 className="mt-2 font-serif text-lg font-bold">Back Pocket Photo Pending</h3>
      <p className={`mt-1.5 max-w-xs text-xs leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
        We only show verified photos from the same garment—no unrelated back photos are substituted. Request an instant live back-pocket &amp; stitching photo of {name} on WhatsApp.
      </p>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          openWhatsApp({
            message: `Hello KGN GARMENTS, please share a live Back View photo of ${name}.`,
            productName: name,
          });
        }}
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#1FB858]"
      >
        <MessageCircle className="h-4 w-4 fill-white" />
        Request Back Photo on WhatsApp
      </button>
    </div>
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 md:flex-row-reverse">
        {/* Main Image / View Stage */}
        <div
          onMouseMove={handleMouseMove}
          onWheel={handleWheel}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="group relative aspect-[3/4] flex-1 overflow-hidden rounded-2xl bg-slate-50 ring-1 ring-slate-200 select-none touch-pan-y md:aspect-auto md:h-[540px]"
        >
          {/* Current View Label Badge */}
          <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-navy-900/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brass-400 backdrop-blur-xs">
            {viewLabel(activeIndex)}
          </span>

          {isBackPlaceholder ? (
            renderBackPlaceholder(false)
          ) : (
            <div
              onClick={() => (zoom === 1 ? setLightboxOpen(true) : resetZoom())}
              className={`h-full w-full p-2 transition-transform duration-200 ease-out ${
                zoom > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
              }`}
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: `${pan.x}% ${pan.y}%`,
              }}
            >
              <ProductImage
                src={currentSrc}
                alt={`${name} — ${viewLabel(activeIndex)}`}
                fit="contain"
                eager
                className="h-full w-full"
              />
            </div>
          )}

          {/* Prev / Next Overlay Controls */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label="Previous product view"
            className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-md transition hover:bg-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label="Next product view"
            className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-md transition hover:bg-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Bottom Toolbar */}
          {!isBackPlaceholder && (
            <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1 rounded-full bg-navy-900/85 px-2.5 py-1.5 text-white backdrop-blur">
                <button
                  type="button"
                  onClick={() => adjustZoom(-0.5)}
                  disabled={zoom <= MIN_ZOOM}
                  aria-label="Zoom out"
                  className="rounded-full p-1 hover:bg-white/15 disabled:opacity-40"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <span className="min-w-[2.5rem] text-center text-[11px] font-bold">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => adjustZoom(0.5)}
                  disabled={zoom >= MAX_ZOOM}
                  aria-label="Zoom in"
                  className="rounded-full p-1 hover:bg-white/15 disabled:opacity-40"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                {zoom > 1 && (
                  <button
                    type="button"
                    onClick={resetZoom}
                    aria-label="Reset zoom"
                    className="rounded-full p-1 hover:bg-white/15"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-bold text-navy-900 shadow-sm backdrop-blur hover:bg-white"
                >
                  <RotateCw className="h-3.5 w-3.5 text-brass-600" />
                  Switch View
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Open full-screen image viewer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-bold text-navy-900 shadow-sm backdrop-blur hover:bg-white"
                >
                  <Expand className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Enlarge</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Front / Back View Thumbnails */}
        <div className="flex gap-2.5 overflow-x-auto pb-1 md:w-20 md:flex-col md:overflow-visible md:pb-0">
          {galleryItems.map((src, index) => {
            const isPlaceholder = src === BACK_PLACEHOLDER;
            const active = index === activeIndex;
            return (
              <button
                key={`${src}-${index}`}
                type="button"
                onClick={() => {
                  setActiveIndex(index);
                  resetZoom();
                }}
                aria-label={`Show ${viewLabel(index)}`}
                aria-current={active}
                className={`relative h-20 w-16 flex-none overflow-hidden rounded-xl bg-slate-100 ring-2 transition md:h-24 md:w-20 ${
                  active ? 'ring-navy-900 ring-offset-1' : 'ring-slate-200 hover:ring-slate-400'
                }`}
              >
                {isPlaceholder ? (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-slate-100 p-1 text-center">
                    <Camera className="h-4 w-4 text-navy-900" />
                    <span className="mt-1 text-[9px] font-bold leading-tight text-navy-900">
                      Back View
                    </span>
                  </div>
                ) : (
                  <>
                    <ProductImage src={src} alt="" fit="contain" className="h-full w-full bg-slate-50" />
                    <span className="absolute inset-x-0 bottom-0 bg-navy-900/75 py-0.5 text-center text-[9px] font-semibold text-white">
                      {index === 0 ? 'Front' : `View ${index + 1}`}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-[11px] text-slate-500">
        Tip: Click image to enlarge • Use +/-, mouse wheel, or pinch to inspect complete waist-to-shoes denim fit
      </p>

      {/* Full-Screen Image Viewer Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${name} full-screen gallery`}
          className="fixed inset-0 z-50 flex flex-col bg-navy-900/95 text-white backdrop-blur-sm"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">{name}</p>
              <p className="text-xs text-slate-400">
                {viewLabel(activeIndex)} ({activeIndex + 1} of {galleryItems.length}) • Scroll or pinch to zoom
              </p>
            </div>

            <div className="flex items-center gap-2">
              {!isBackPlaceholder && (
                <>
                  <button
                    type="button"
                    onClick={() => adjustZoom(-0.5)}
                    disabled={zoom <= MIN_ZOOM}
                    aria-label="Zoom out"
                    className="rounded-full bg-white/10 p-2 hover:bg-white/20 disabled:opacity-40"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <span className="min-w-[3rem] text-center text-xs font-bold">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustZoom(0.5)}
                    disabled={zoom >= MAX_ZOOM}
                    aria-label="Zoom in"
                    className="rounded-full bg-white/10 p-2 hover:bg-white/20 disabled:opacity-40"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={resetZoom}
                    aria-label="Reset zoom"
                    className="rounded-full bg-white/10 p-2 hover:bg-white/20"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => {
                  resetZoom();
                  setLightboxOpen(false);
                }}
                aria-label="Close full-screen viewer"
                className="ml-2 rounded-full bg-brass-500 p-2 text-white hover:bg-brass-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div
            onMouseMove={handleMouseMove}
            onWheel={handleWheel}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-8"
          >
            {isBackPlaceholder ? (
              <div className="h-full max-h-[70vh] w-full max-w-md overflow-hidden rounded-2xl ring-1 ring-white/15">
                {renderBackPlaceholder(true)}
              </div>
            ) : (
              <div
                onClick={() => (zoom === 1 ? setZoom(2) : resetZoom())}
                className={`max-h-full max-w-full transition-transform duration-200 ease-out ${
                  zoom > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: `${pan.x}% ${pan.y}%`,
                }}
              >
                <img
                  src={currentSrc}
                  alt={`${name} zoomed — ${viewLabel(activeIndex)}`}
                  className="max-h-[76vh] w-auto rounded-xl object-contain shadow-2xl"
                />
              </div>
            )}

            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          <div className="flex justify-center gap-2 border-t border-white/10 px-4 py-3 overflow-x-auto">
            {galleryItems.map((src, idx) => (
              <button
                key={`${src}-lb-${idx}`}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  resetZoom();
                }}
                className={`h-14 w-12 overflow-hidden rounded-lg ring-2 transition ${
                  idx === activeIndex ? 'ring-brass-400' : 'ring-transparent opacity-60 hover:opacity-100'
                }`}
              >
                {src === BACK_PLACEHOLDER ? (
                  <div className="flex h-full w-full items-center justify-center bg-navy-800 text-[9px] font-bold text-brass-400">
                    Back
                  </div>
                ) : (
                  <img src={src} alt="" className="h-full w-full object-contain bg-navy-950" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
