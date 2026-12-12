'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, X, ArrowRight } from 'lucide-react';
import SectionLabel from '@/components/SectionLabel';
import FacilityCard from '@/components/FacilityCard';
import { facilities, facilityCategories } from '@/data/iimsData';

export default function FacilitiesPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [query, setQuery] = useState('');

  const filteredFacilities = useMemo(() => {
    const term = query.trim().toLowerCase();
    return facilities.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.categoryId === activeCategory;
      const haystack = `${item.title} ${item.category} ${item.description}`.toLowerCase();
      return matchesCategory && (!term || haystack.includes(term));
    });
  }, [activeCategory, query]);

  const showGrouped = activeCategory === 'all' && !query.trim();

  return (
    <>
      <section className="border-b border-line bg-surface-alt py-10 sm:py-14">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <SectionLabel>HOSPITAL INFRASTRUCTURE</SectionLabel>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
              Clinical &amp; Support <span className="text-accent">Facilities</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-body max-w-2xl leading-relaxed">
              Browse diagnostic units, emergency and clinical support services, pharmacy, and academic spaces at IIMS.
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-line bg-surface p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary">
                Facilities Directory
              </p>
              <p className="mt-1 text-3xl font-extrabold text-ink">{facilities.length}</p>
              <p className="mt-1 text-xs text-muted">
                Across {facilityCategories.length - 1} core functional groups
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sticky top-16 z-30 border-b border-line bg-surface/95 backdrop-blur-sm">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {facilityCategories.map((cat) => {
              const active = activeCategory === cat.id;
              const count =
                cat.id === 'all'
                  ? facilities.length
                  : facilities.filter((f) => f.categoryId === cat.id).length;

              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'border-primary bg-primary text-white'
                      : 'border-line bg-surface text-body hover:border-primary hover:text-primary'
                  }`}
                >
                  {cat.title} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search facilities..."
              aria-label="Search facilities"
              className="h-10 w-full rounded-full border border-line bg-surface-alt pl-9 pr-9 text-xs text-ink outline-none focus:border-primary focus:bg-surface"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-primary"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          {filteredFacilities.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-line bg-surface-alt p-12 text-center">
              <h2 className="text-lg font-extrabold text-ink">No facilities found</h2>
              <p className="mt-2 text-xs sm:text-sm text-muted">
                Try clearing your search or switching categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setQuery('');
                }}
                className="mt-5 rounded-lg bg-accent px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white"
              >
                Reset filters
              </button>
            </div>
          ) : showGrouped ? (
            <div className="space-y-12">
              {facilityCategories
                .filter((c) => c.id !== 'all')
                .map((category, idx) => {
                  const items = filteredFacilities.filter(
                    (f) => f.categoryId === category.id
                  );
                  if (!items.length) return null;

                  return (
                    <div key={category.id}>
                      <div className="flex items-end justify-between border-b border-line pb-3 mb-6">
                        <div className="flex items-center gap-3">
                          <span className="text-xl font-extrabold text-accent">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <h2 className="text-xl sm:text-2xl font-extrabold text-ink">
                            {category.title}
                          </h2>
                        </div>
                        <span className="text-xs font-semibold text-muted">
                          {items.length} facilities
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                        {items.map((facility) => (
                          <FacilityCard key={facility.slug} facility={facility} />
                        ))}
                      </div>
                    </div>
                  );
                })}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredFacilities.map((facility) => (
                <FacilityCard key={facility.slug} facility={facility} />
              ))}
            </div>
          )}

          <div className="mt-12 rounded-2xl border border-line bg-secondary-soft p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-ink">
                Need assistance with a specific facility or department?
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-body">
                Reach out to our team for appointments, diagnostic inquiries, or support.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-accent-dark shrink-0"
            >
              <span>Get in touch</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}