'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { iimsData } from '@/data/iimsData';

const SLIDES = [
  {
    image: '/images/hero_imgs/image1.jpeg',
    alt: `${iimsData.name} clinical care and precision`,
    eyebrow: 'Clinical Excellence',
    bold: ['Comprehensive Care &', 'Clinical Precision'],
    light: [`At ${iimsData.shortName}`],
    text: 'Integrated diagnosis, treatment and follow-up, delivered by specialists who treat the whole patient.',
  },
  {
    image: '/images/hero_imgs/image2.jpeg',
    alt: `${iimsData.name} medical specialists and care team`,
    eyebrow: 'Our Care Team',
    bold: ['Compassionate Care,', 'World-Class Facilities -'],
    light: ['Your Health, Our Priority'],
    text: 'Experienced physicians, nurses and educators working together around one plan for you.',
  },
  {
    image: '/images/hero_imgs/image3.jpeg',
    alt: `${iimsData.name} metabolic care and diagnostics`,
    eyebrow: 'Metabolic Health',
    bold: ['Evidence-Driven', 'Metabolic Care:'],
    light: ['Where Expertise Meets', 'Excellence'],
    text: 'Personalised diabetes and metabolic care, grounded in clinical evidence and modern diagnostics.',
  },
];

const INTERVAL = 5000; // ms per slide
const TOUCH_HIDE_MS = 3500; // how long the arrows stay after a tap on mobile

export default function HeroSlider() {
  // `prev` is the slide that is currently leaving; it exits upward while the
  // new one rises in, so the text reads as one continuous upward flow.
  const [{ active, prev }, setPos] = useState({ active: 0, prev: -1 });
  // `active controls` = mouse is over the hero, or the user just touched it.
  // While true, the arrows are shown and autoplay is paused.
  const [showControls, setShowControls] = useState(false);
  const hideTimer = useRef(null);

  useEffect(() => () => clearTimeout(hideTimer.current), []);

  const onPointerEnter = (e) => {
    if (e.pointerType === 'mouse') setShowControls(true);
  };
  const onPointerLeave = (e) => {
    if (e.pointerType === 'mouse') setShowControls(false);
  };
  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse') return;
    setShowControls(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setShowControls(false), TOUCH_HIDE_MS);
  };

  const next = useCallback(
    () =>
      setPos((s) => ({ active: (s.active + 1) % SLIDES.length, prev: s.active })),
    []
  );
  const prevSlide = useCallback(
    () =>
      setPos((s) => ({
        active: (s.active - 1 + SLIDES.length) % SLIDES.length,
        prev: s.active,
      })),
    []
  );

  // autoplay (paused while the arrows are showing)
  useEffect(() => {
    if (showControls) return;
    const id = setTimeout(next, INTERVAL);
    return () => clearTimeout(id);
  }, [active, showControls, next]);

  return (
    <section
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onPointerDown={onPointerDown}
      aria-roledescription="carousel"
      className="iims-hero relative w-full h-[600px] sm:h-[660px] md:h-[clamp(560px,78vh,860px)] bg-surface-alt border-b border-line overflow-hidden"
    >
      {/* Soft light behind the copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_75%_at_18%_50%,rgba(255,255,255,0.95),transparent_70%)]"
      />

      {/* Images */}
      <div className="iims-hero__media absolute left-0 right-0 bottom-0 h-[58%] md:top-0 md:left-auto md:bottom-0 md:h-full md:w-[64%]">
        {SLIDES.map((s, i) => {
          const state = i === active ? 'is-active' : i === prev ? 'is-exit' : '';
          return (
            <img
              key={s.image}
              src={s.image}
              alt={s.alt}
              loading={i === 0 ? 'eager' : 'lazy'}
              className={`iims-hero__img absolute inset-0 h-full w-full object-cover object-top ${state}`}
            />
          );
        })}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-primary/25 to-transparent" />
      </div>

      {/* Copy */}
      <div className="relative z-[2] h-full max-w-[1400px] mx-auto px-8 sm:px-14 md:px-[clamp(52px,7vw,108px)]">
        <div className="absolute top-[8%] left-8 right-8 sm:left-14 sm:right-14 md:top-1/2 md:right-auto md:left-[clamp(52px,7vw,108px)] md:-translate-y-1/2 md:max-w-[48%]">
          {/* All slides share one grid cell, so this block is as tall as the
              tallest slide and the buttons below never move. */}
          <div className="grid">
            {SLIDES.map((s, i) => {
              const lines = [
                ...s.bold.map((t) => ({ t, cls: 'bold' })),
                ...s.light.map((t) => ({ t, cls: 'light' })),
              ];
              const state = i === active ? 'is-active' : i === prev ? 'is-exit' : '';
              return (
                <div
                  key={i}
                  aria-hidden={i !== active}
                  className={`iims-hero__slide col-start-1 row-start-1 ${state} ${
                    i === active ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                >
                  {/* eyebrow */}
                  <p
                    style={{ '--d': '0ms' }}
                    className="iims-hero__fade relative mb-4 md:mb-5 flex items-center gap-3 text-[0.72rem] sm:text-xs font-semibold uppercase tracking-[0.24em] text-accent"
                  >
                    <span className="h-px w-8 sm:w-10 bg-accent" />
                    {s.eyebrow}
                  </p>

                  {/* headline */}
                  <h1 className="relative m-0 text-[1.75rem] sm:text-[2.15rem] md:text-[clamp(1.9rem,3vw,3.1rem)] leading-[1.15] tracking-[-0.02em]">
                    {lines.map((l, n) => (
                      <span key={n} className="block overflow-hidden pb-[0.12em]">
                        <span
                          style={{ '--d': `${60 + n * 90}ms` }}
                          className={`iims-hero__line block ${
                            l.cls === 'bold'
                              ? 'font-extrabold text-primary'
                              : 'font-semibold bg-gradient-to-r from-accent to-accent/70 bg-clip-text text-transparent'
                          }`}
                        >
                          {l.t}
                        </span>
                      </span>
                    ))}
                  </h1>

                  {/* sub copy (desktop only) */}
                  <p
                    style={{ '--d': '380ms' }}
                    className="iims-hero__fade relative hidden md:block mt-6 max-w-[34rem] text-base lg:text-lg leading-relaxed text-primary/70"
                  >
                    {s.text}
                  </p>
                </div>
              );
            })}
          </div>

          {/* CTAs: static, they do not animate with the slides */}
          <div className="relative mt-5 md:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 sm:px-7 py-2.5 sm:py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_-10px] shadow-accent/70 transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-10px] hover:shadow-accent/80"
            >
              Book an Appointment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center rounded-full border border-primary/20 bg-surface/60 backdrop-blur px-5 sm:px-7 py-2.5 sm:py-3.5 text-sm font-semibold text-primary transition-colors hover:border-accent hover:text-accent"
            >
              Learn more
            </Link>
          </div>
        </div>
      </div>

      {/* Round arrows: only visible on hover (desktop) or after a tap (mobile) */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className={`absolute z-[4] left-3 sm:left-6 top-[72%] md:top-1/2 -translate-y-1/2 flex h-11 w-11 sm:h-14 sm:w-14 cursor-pointer items-center justify-center rounded-full bg-white text-accent shadow-[0_8px_28px_rgba(0,0,0,0.18)] transition-all duration-300 ease-out hover:scale-105 focus-visible:opacity-100 focus-visible:translate-x-0 focus-visible:pointer-events-auto ${
          showControls
            ? 'opacity-100 translate-x-0'
            : 'opacity-0 -translate-x-3 pointer-events-none'
        }`}
      >
        <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.75} />
      </button>

      <button
        type="button"
        onClick={next}
        aria-label="Next slide"
        className={`absolute z-[4] right-3 sm:right-6 top-[72%] md:top-1/2 -translate-y-1/2 flex h-11 w-11 sm:h-14 sm:w-14 cursor-pointer items-center justify-center rounded-full bg-white text-accent shadow-[0_8px_28px_rgba(0,0,0,0.18)] transition-all duration-300 ease-out hover:scale-105 focus-visible:opacity-100 focus-visible:translate-x-0 focus-visible:pointer-events-auto ${
          showControls
            ? 'opacity-100 translate-x-0'
            : 'opacity-0 translate-x-3 pointer-events-none'
        }`}
      >
        <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.75} />
      </button>

      <style jsx>{`
        /* ---------- image side ---------- */
        .iims-hero__media {
          -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 35%);
          mask-image: linear-gradient(to bottom, transparent 0%, #000 35%);
        }

        @media (min-width: 768px) {
          .iims-hero__media {
            -webkit-mask-image: linear-gradient(
              to right,
              transparent 0%,
              rgba(0, 0, 0, 0.25) 14%,
              rgba(0, 0, 0, 0.7) 28%,
              #000 45%
            );
            mask-image: linear-gradient(
              to right,
              transparent 0%,
              rgba(0, 0, 0, 0.25) 14%,
              rgba(0, 0, 0, 0.7) 28%,
              #000 45%
            );
          }
        }

        .iims-hero__img {
          opacity: 0;
          transform: scale(1.08);
          transition: opacity 1.4s ease;
        }
        /* the slow drift keeps running while the image fades out, so motion
           never restarts or snaps */
        .iims-hero__img.is-active,
        .iims-hero__img.is-exit {
          animation: iims-hero-drift ${INTERVAL + 2500}ms linear forwards;
        }
        .iims-hero__img.is-active {
          opacity: 1;
        }
        @keyframes iims-hero-drift {
          from { transform: scale(1.08); }
          to   { transform: scale(1); }
        }

        /* ---------- text side: one continuous upward flow ---------- */
        /* idle: parked below, jumps back instantly (no visible travel) */
        .iims-hero__line {
          transform: translateY(115%);
          opacity: 0;
          transition: none;
        }
        .iims-hero__fade {
          transform: translateY(26px);
          opacity: 0;
          transition: none;
        }

        /* entering: rises while the old copy is still leaving */
        .is-active .iims-hero__line {
          transform: translateY(0);
          opacity: 1;
          transition:
            transform 1.05s cubic-bezier(0.65, 0, 0.35, 1)
              calc(var(--d) + 180ms),
            opacity 0.7s ease calc(var(--d) + 180ms);
        }
        .is-active .iims-hero__fade {
          transform: translateY(0);
          opacity: 1;
          transition:
            transform 1s cubic-bezier(0.65, 0, 0.35, 1) calc(var(--d) + 180ms),
            opacity 0.8s ease calc(var(--d) + 180ms);
        }

        /* leaving: continues in the SAME direction (up and out) */
        .is-exit .iims-hero__line {
          transform: translateY(-115%);
          opacity: 0;
          transition:
            transform 0.95s cubic-bezier(0.65, 0, 0.35, 1) var(--d),
            opacity 0.7s ease calc(var(--d) + 0.2s);
        }
        .is-exit .iims-hero__fade {
          transform: translateY(-26px);
          opacity: 0;
          transition:
            transform 0.9s cubic-bezier(0.65, 0, 0.35, 1) var(--d),
            opacity 0.5s ease var(--d);
        }

        @media (prefers-reduced-motion: reduce) {
          .iims-hero__img.is-active,
          .iims-hero__img.is-exit {
            animation: none !important;
          }
          .iims-hero__line,
          .iims-hero__fade {
            transition-duration: 0.01ms !important;
            transition-delay: 0ms !important;
          }
        }
      `}</style>
    </section>
  );
}