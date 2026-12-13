'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Pooja Deshmukh',
    department: 'Metabolic & Endocrine Care',
    rating: 5,
    comment:
      'Structured evaluation and clear guidance helped stabilize my metabolic markers smoothly. Every step of the consultation felt thorough and supportive.',
  },
  {
    id: 2,
    name: 'Rahul Sonawane',
    department: 'Diagnostic & Pathology Lab',
    rating: 5,
    comment:
      'Timely laboratory investigations and well-organized care coordination. Reports were clear and helped our consulting physician plan treatment right away.',
  },
  {
    id: 3,
    name: 'Snehal Kulkarni',
    department: 'Physiotherapy Department',
    rating: 5,
    comment:
      'Guided mobility sessions and steady recovery support made a real difference after my procedure. The team checks progress carefully at every visit.',
  },
  {
    id: 4,
    name: 'Amit Patil',
    department: 'Medicine Department',
    rating: 5,
    comment:
      'Suffered from recurring health issues for over a year. The clinical assessment focused on root causes and long-term care rather than quick fixes.',
  },
  {
    id: 5,
    name: 'Ananya Joshi',
    department: '24x7 Pharmacy & Care',
    rating: 5,
    comment:
      'Having 24x7 pharmacy access alongside coordinated hospital departments gave our family peace of mind during late-evening clinical visits.',
  },
  {
    id: 6,
    name: 'Dr. Sandeep Bhalerao',
    department: 'Clinical & Surgical Care',
    rating: 5,
    comment:
      'Evidence-based clinical protocols, clean facilities, and strong coordination across emergency, diagnostics, and inpatient support.',
  },
];

const infiniteTestimonials = [...testimonials, ...testimonials];

export default function ReviewSlider() {
  return (
    <section
      id="reviews"
      className="py-8 sm:py-10 bg-surface border-t border-line overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex items-center gap-3 sm:gap-4 mb-5">
          <Quote className="w-4 h-4 shrink-0 text-accent" />
          <h2 className="shrink-0 text-[11px] sm:text-sm font-bold uppercase tracking-[0.22em] text-ink">
            Patient Testimonials &amp; Stories
          </h2>
          <span className="h-px flex-1 bg-line" />
        </div>
      </div>

      {/* Continuous Marquee Slider */}
      <div className="relative w-full py-1 overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-32 bg-gradient-to-r from-surface to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-32 bg-gradient-to-l from-surface to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-4 sm:gap-6 items-stretch w-max"
          animate={{ x: ['-50%', '0%'] }}
          transition={{ repeat: Infinity, repeatType: 'loop', duration: 60, ease: 'linear' }}
        >
          {infiniteTestimonials.map((item, index) => (
            <article
              key={`${item.id}-${index}`}
              className="w-[280px] sm:w-[400px] shrink-0 bg-surface-alt/50 p-5 sm:p-7 rounded-sm border border-line flex flex-col justify-between"
            >
              <div>
                {/* stars left, department right */}
                <div className="flex items-center justify-between gap-4 mb-4 sm:mb-5">
                  <div className="flex shrink-0 gap-0.5">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-accent stroke-accent" />
                    ))}
                  </div>
                  <span className="text-right text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] text-primary/70">
                    {item.department}
                  </span>
                </div>

                <p className="font-serif italic text-[0.95rem] sm:text-lg leading-[1.6] text-ink">
                  &ldquo;{item.comment}&rdquo;
                </p>
              </div>

              {/* divider, name left, label right */}
              <div className="pt-3.5 mt-5 sm:mt-6 border-t border-line flex items-center justify-between gap-3">
                <p className="font-serif text-sm font-semibold text-ink">
                  {item.name}
                </p>
                <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                  Patient Feedback
                </span>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}