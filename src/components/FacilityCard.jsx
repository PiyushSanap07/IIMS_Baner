import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function FacilityCard({ facility }) {
  const detailHref = `/facilities/${facility.slug}`;

  return (
    <article className="group rounded-2xl border border-line bg-surface overflow-hidden flex flex-col justify-between hover:border-primary/40 hover:bg-surface-alt/40 transition-all shadow-2xs">
      <div>
        <div className="aspect-[16/8] bg-surface-alt border-b border-line overflow-hidden">
          {facility.image ? (
            <img
              src={facility.image}
              alt={facility.title}
              className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-surface-alt to-secondary-soft" />
          )}
        </div>

        <div className="p-4 sm:p-5 space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-secondary">
            {facility.category}
          </p>
          <h3 className="text-base sm:text-lg font-bold text-ink group-hover:text-primary transition-colors">
            <Link href={detailHref}>{facility.title}</Link>
          </h3>
          <p className="text-sm text-body leading-relaxed">
            {facility.description}
          </p>
        </div>
      </div>

      <div className="px-4 sm:px-5 pb-4 pt-1 flex items-center justify-between gap-3">
        <Link
          href={detailHref}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.13em] text-primary hover:text-accent transition-colors"
        >
          <span>View Facility</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>

        <Link
          href={facility.ctaHref || `/contact?facility=${facility.slug}`}
          className="text-xs font-bold uppercase tracking-[0.12em] text-accent hover:text-accent-dark transition-colors"
        >
          {facility.ctaLabel || 'Get in touch'}
        </Link>
      </div>
    </article>
  );
}