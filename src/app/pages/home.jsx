import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionLabel from '@/components/SectionLabel';
import FacilityCard from '@/components/FacilityCard';
import { facilities, iimsData } from '@/data/iimsData';

export default function HomePage() {
  return (
    <>
      <section className="bg-surface-alt border-b border-line py-12 sm:py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <SectionLabel>INDIAN INSTITUTE OF METABOLIC SCIENCES</SectionLabel>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-ink leading-tight tracking-tight">
              Comprehensive Care &amp;{' '}
              <span className="text-accent">Clinical Precision</span>
            </h1>
            <p className="text-sm sm:text-base text-body leading-relaxed max-w-2xl">
              {iimsData.tagline} Explore our diagnostic units, specialized support departments, and dedicated medical team.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/facilities"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-accent-dark transition-colors"
              >
                <span>Explore Facilities</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg border border-primary bg-surface px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-primary hover:bg-secondary-soft transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface">
              <img
                src={iimsData.heroImage}
                alt={iimsData.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary text-white py-8">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {iimsData.stats.map((stat) => (
            <div key={stat.label} className="border-r last:border-r-0 border-white/15 px-2">
              <p className="text-3xl sm:text-4xl font-extrabold text-secondary">{stat.value}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-white/85">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <SectionLabel>CORE INFRASTRUCTURE</SectionLabel>
              <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-ink">
                Key Facilities
              </h2>
            </div>
            <Link
              href="/facilities"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-primary hover:text-accent"
            >
              <span>View All Facilities</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {facilities.slice(0, 6).map((facility) => (
              <FacilityCard key={facility.slug} facility={facility} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}