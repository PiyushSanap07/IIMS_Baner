import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SectionLabel from '@/components/SectionLabel';
import { healthcareUnits, iimsData } from '@/data/iimsData';

const pillars = [
  'Evidence-based clinical protocols focused on root-cause metabolic and general care',
  'Coordinated diagnostics, pathology, pharmacy, and rehabilitation under one roof',
  'Dedicated 24x7 emergency readiness and structured inpatient/outpatient follow-up',
  'Transparent communication and compassionate patient support',
];

export default function AboutPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionLabel>ABOUT {iimsData.shortName}</SectionLabel>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-ink leading-tight">
              {iimsData.name}
            </h1>
            <p className="text-sm sm:text-base text-body leading-relaxed">
              {iimsData.tagline} We bring together dedicated clinical teams, modern diagnostic support, and accessible healthcare departments designed around patient safety and recovery.
            </p>

            <ul className="space-y-2.5 pt-1">
              {pillars.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-body">
                  <CheckCircle2 className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-accent-dark transition-colors"
              >
                <span>Get in touch</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface-alt">
              {iimsData.aboutImage ? (
                <img
                  src={iimsData.aboutImage}
                  alt={iimsData.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-surface-alt to-secondary-soft" />
              )}
            </div>
          </div>
        </div>

        {/* Healthcare Units Overview */}
        <div className="space-y-6">
          <div>
            <SectionLabel>HEALTHCARE UNITS &amp; DEPARTMENTS</SectionLabel>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-ink">
              Our Specialized Units
            </h2>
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
                <h3 className="text-lg font-bold text-ink group-hover:text-primary transition-colors">
                  {unit.title}
                </h3>
                <p className="text-sm text-body leading-relaxed">{unit.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}