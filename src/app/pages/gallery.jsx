'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, ArrowDown } from 'lucide-react';
import SectionLabel from '@/components/SectionLabel';
import { iimsData } from '@/data/iimsData';

// ---------------------------------------------------------------------------
// Gallery is under development: the same photo is repeated.
// To go live, give each item its own `src` (keep the total a multiple of 3
// so the last row is complete).
// ---------------------------------------------------------------------------
const PLACEHOLDER = '/images/hero_imgs/image1.jpeg';
const TOTAL = 18;
const FIRST_BATCH = 9;

const galleryItems = Array.from({ length: TOTAL }, (_, i) => ({
  id: i,
  src: PLACEHOLDER,
  alt: `${iimsData.shortName} gallery image ${i + 1}`,
}));

export default function GalleryPage() {
  const [visible, setVisible] = useState(FIRST_BATCH);
  const [index, setIndex] = useState(null); // null = lightbox closed
  const touchX = useRef(null);

  const items = galleryItems.slice(0, visible);
  const total = items.length;

  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);

  // keyboard + scroll lock while the lightbox is open
  useEffect(() => {
    if (index === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [index, close, next, prev]);

  // keep the active thumbnail in view in the filmstrip
  useEffect(() => {
    if (index === null) return;
    document
      .getElementById(`gal-thumb-${index}`)
      ?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }, [index]);

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
  };

  const current = index !== null ? items[index] : null;

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-10">
        <div className="space-y-2">
          <SectionLabel>OUR CAMPUS &amp; SERVICES</SectionLabel>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
            Gallery
          </h1>
          <p className="text-sm sm:text-base text-body max-w-2xl leading-relaxed">
            Explore a visual overview of {iimsData.shortName} facilities, services, and care environment.
          </p>
        </div>

        {/* Uniform grid: one consistent frame for every photo */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Open image ${i + 1} of ${total}`}
              style={{ '--i': i % 3 }}
              className="gal-item group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-line bg-surface-alt shadow-xs cursor-pointer"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading={i < 3 ? 'eager' : 'lazy'}
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              {/* subtle hover state */}
              <div className="pointer-events-none absolute inset-0 bg-primary-dark/0 transition-colors duration-500 group-hover:bg-primary-dark/30" />
              <span className="pointer-events-none absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 scale-90 items-center justify-center rounded-full bg-white text-accent opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" strokeWidth={2.5} />
              </span>
            </button>
          ))}
        </div>

        {visible < TOTAL && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setVisible(TOTAL)}
              className="group inline-flex items-center gap-2.5 rounded-lg border border-line bg-surface px-7 py-3.5 text-sm font-semibold text-primary transition-colors hover:border-accent hover:text-accent cursor-pointer"
            >
              View more photos
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {current && (
        <div
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-primary-dark/95 px-4 pt-16 pb-28 sm:px-10"
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery image ${index + 1} of ${total}`}
          onClick={close}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button
            type="button"
            onClick={close}
            autoFocus
            className="absolute right-4 top-4 sm:right-8 sm:top-8 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-accent shadow-[0_8px_28px_rgba(0,0,0,0.3)] transition-transform hover:scale-105"
            aria-label="Close gallery image"
          >
            <X className="h-5 w-5" strokeWidth={2.5} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-3 sm:left-8 top-1/2 z-10 flex h-11 w-11 sm:h-14 sm:w-14 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-accent shadow-[0_8px_28px_rgba(0,0,0,0.3)] transition-transform hover:scale-105"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.75} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-3 sm:right-8 top-1/2 z-10 flex h-11 w-11 sm:h-14 sm:w-14 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-accent shadow-[0_8px_28px_rgba(0,0,0,0.3)] transition-transform hover:scale-105"
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.75} />
          </button>

          <img
            key={current.id}
            src={current.src}
            alt={current.alt}
            onClick={(e) => e.stopPropagation()}
            className="gal-lightbox-img max-h-full max-w-full rounded-lg object-contain shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
          />

          {/* Filmstrip */}
          <div
            className="absolute inset-x-0 bottom-4 sm:bottom-6 flex justify-center px-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="gal-strip flex max-w-full gap-2 overflow-x-auto">
              {items.map((t, i) => (
                <button
                  key={t.id}
                  id={`gal-thumb-${i}`}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to image ${i + 1}`}
                  className={`h-12 w-[4.5rem] sm:h-14 sm:w-20 shrink-0 cursor-pointer overflow-hidden rounded-md transition-all duration-300 ${
                    i === index
                      ? 'opacity-100 ring-2 ring-white'
                      : 'opacity-45 hover:opacity-80'
                  }`}
                >
                  <img src={t.src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .gal-item {
          animation: gal-in 0.6s ease-out both;
          animation-delay: calc(var(--i) * 80ms);
        }
        .gal-lightbox-img {
          animation: gal-zoom 0.35s ease-out both;
        }
        .gal-strip {
          scrollbar-width: none;
        }
        .gal-strip::-webkit-scrollbar {
          display: none;
        }
        @keyframes gal-in {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes gal-zoom {
          from { opacity: 0; transform: scale(0.97); }
          to   { opacity: 1; transform: scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .gal-item,
          .gal-lightbox-img {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}