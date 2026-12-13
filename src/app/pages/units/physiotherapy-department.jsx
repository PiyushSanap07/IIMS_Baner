import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import SectionLabel from '@/components/SectionLabel';
import { healthcareUnits } from '@/data/iimsData';

const unit = healthcareUnits.find((u) => u.slug === 'physiotherapy-department');

export default function PhysiotherapyDepartmentPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
        <SectionLabel>{unit.badge}</SectionLabel>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink">{unit.title}</h1>
        <p className="text-base font-semibold text-primary">{unit.summary}</p>
        <p className="text-sm sm:text-base text-body leading-relaxed">{unit.details}</p>

        <div className="rounded-2xl border border-line bg-surface-alt p-6 space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-ink">Key Services</h2>
          <ul className="space-y-2.5">
            {unit.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-body">
                <CheckCircle2 className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-accent-dark transition-colors"
        >
          <span>Book Physiotherapy Inquiry</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}