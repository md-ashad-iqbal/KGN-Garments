import { useCallback, useEffect, useRef, useState } from 'react';
import type { MouseEvent, TouchEvent, WheelEvent } from 'react';
import { Expand, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import ProductImage from '@/components/common/ProductImage';

interface ProductGalleryProps {
  images: string[];
  name: string;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;

export default function ProductGallery({ images, name }: ProductGalleryProps) {
  const imageSrc = images[0] || '';
  const hasImage = Boolean(imageSrc);

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const pinchStartDist = useRef<number | null>(null);
  const pinchStartZoom = useRef<number>(1);
  const lastTapTime = useRef<number>(0);

  useEffect(() => {
    setZoom(1);
    setPan({ x: 50, y: 50 });
  }, [imageSrc, name]);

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
      if (e.key === '+' || e.key === '=') adjustZoom(0.5);
      if (e.key === '-') adjustZoom(-0.5);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxOpen, adjustZoom]);

  const updatePanFromPointer = (clientX: number, clientY: number, el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((clientY - rect.top) / rect.height) * 100));
    setPan({ x, y });
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (zoom > 1 && hasImage) {
      updatePanFromPointer(event.clientX, event.clientY, event.currentTarget);
    }
  };

  const handleWheel = (event: WheelEvent<HTMLDivElement>) => {
    if (!hasImage) return;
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
    if (!hasImage) return;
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
    if (!hasImage) return;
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

  return (
    <div className="space-y-3">
      {/* Single product image viewer preserving original aspect ratio */}
      <div
        onMouseMove={handleMouseMove}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="group relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#E5DED2] bg-[#FCFAF6] select-none touch-pan-y md:aspect-auto md:h-[540px]"
      >
        <div
          onClick={() => hasImage && (zoom === 1 ? setLightboxOpen(true) : resetZoom())}
          className={`h-full w-full bg-[#F7F3EB] p-2 transition-transform duration-200 ease-out ${
            !hasImage ? '' : zoom > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
          }`}
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: `${pan.x}% ${pan.y}%`,
          }}
        >
          <ProductImage
            src={imageSrc}
            alt={name}
            fit="contain"
            eager
            className="h-full w-full"
          />
        </div>

        {hasImage && (
          <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1 rounded-full bg-[#292722]/90 px-2.5 py-1.5 text-[#FCFAF6] backdrop-blur">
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

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open full-screen image viewer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DED2] bg-[#FCFAF6]/95 px-3 py-1.5 text-[11px] font-semibold text-[#292722] shadow-sm backdrop-blur hover:bg-[#F7F3EB]"
            >
              <Expand className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Enlarge</span>
            </button>
          </div>
        )}
      </div>

      {hasImage && (
        <p className="text-[11px] text-[#777168]">
          Tip: Click image to enlarge • Use +/-, mouse wheel, or pinch to inspect denim details
        </p>
      )}

      {/* Full-Screen Lightbox */}
      {lightboxOpen && hasImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${name} full-screen viewer`}
          className="fixed inset-0 z-50 flex flex-col bg-[#292722]/95 text-[#FCFAF6] backdrop-blur-sm"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">{name}</p>
              <p className="text-xs text-slate-400">Scroll or pinch to zoom</p>
            </div>

            <div className="flex items-center gap-2">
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
                src={imageSrc}
                alt={`${name} zoomed`}
                className="max-h-[80vh] w-auto rounded-xl object-contain shadow-2xl"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
