import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function FacilityCard({ facility }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-line bg-surface overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-alt border-b border-line">
        {facility.image ? (
          <img
            src={facility.image}
            alt={facility.title}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-surface-alt to-secondary-soft" />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-primary shadow-2xs">
          {facility.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-extrabold text-ink leading-snug group-hover:text-primary transition-colors">
          {facility.title}
        </h3>

        <p className="mt-2 text-xs sm:text-sm text-body leading-relaxed flex-1">
          {facility.description}
        </p>

        {facility.ctaLabel && facility.ctaHref && (
          <div className="mt-5 pt-4 border-t border-line">
            <Link
              href={facility.ctaHref}
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-accent-dark transition-colors"
            >
              <span>{facility.ctaLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}