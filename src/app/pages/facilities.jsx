'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionLabel from '@/components/SectionLabel';
import FacilityCard from '@/components/FacilityCard';
import { facilityCategories, facilities, iimsData } from '@/data/iimsData';

export default function FacilitiesPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredFacilities =
    activeCategory === 'all'
      ? facilities
      : facilities.filter((item) => item.categoryId === activeCategory);

  return (
    <section className="py-12 sm:py-16 bg-surface">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <SectionLabel>CORE INFRASTRUCTURE</SectionLabel>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
              All Facilities
            </h1>
            <p className="text-sm sm:text-base text-body max-w-2xl leading-relaxed">
              Explore all 10 diagnostic, clinical support, and campus facilities at {iimsData.name}.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-accent-dark transition-colors self-start md:self-auto"
          >
            <span>Get in touch</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="flex flex-wrap gap-2.5 border-b border-line pb-5">
          {facilityCategories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-primary text-white'
                    : 'bg-surface-alt text-primary border border-line hover:bg-secondary-soft'
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFacilities.map((facility) => (
            <FacilityCard key={facility.slug} facility={facility} />
          ))}
        </div>
      </div>
    </section>
  );
}