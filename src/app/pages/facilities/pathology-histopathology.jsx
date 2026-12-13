import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import SectionLabel from '@/components/SectionLabel';
import { facilities } from '@/data/iimsData';

const facility = facilities.find((f) => f.slug === 'pathology-histopathology');

export default function PathologyHistopathologyPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
        <SectionLabel>{facility.badge}</SectionLabel>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink">{facility.title}</h1>
        <p className="text-sm sm:text-base text-body leading-relaxed">{facility.description}</p>
        <div className="rounded-2xl border border-line bg-surface-alt p-6 space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-ink">Highlights</h2>
          <ul className="space-y-2.5">
            {facility.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-body">
                <CheckCircle2 className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <Link
          href={facility.ctaHref}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-accent-dark transition-colors"
        >
          <span>{facility.ctaLabel}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}