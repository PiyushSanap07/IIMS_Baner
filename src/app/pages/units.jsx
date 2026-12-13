import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionLabel from '@/components/SectionLabel';
import { healthcareUnits, iimsData } from '@/data/iimsData';

export default function UnitsPage() {
  return (
    <section className="py-12 sm:py-16 bg-surface">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <SectionLabel>HEALTHCARE UNITS &amp; DEPARTMENTS</SectionLabel>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
              All Units
            </h1>
            <p className="text-sm sm:text-base text-body max-w-2xl leading-relaxed">
              Explore the specialized medical units and support departments at {iimsData.name}.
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {healthcareUnits.map((unit) => (
            <Link
              key={unit.slug}
              href={`/units/${unit.slug}`}
              className="group rounded-2xl border border-line bg-surface p-6 hover:border-primary/40 hover:bg-surface-alt/60 transition-colors space-y-2.5"
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                {unit.badge}
              </p>
              <h2 className="text-base sm:text-lg font-bold text-ink group-hover:text-primary transition-colors">
                {unit.title}
              </h2>
              <p className="text-sm text-body leading-relaxed">{unit.summary}</p>
              <span className="inline-flex items-center gap-1.5 pt-1 text-xs font-bold uppercase tracking-[0.13em] text-primary group-hover:text-accent">
                View Unit
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
