import SectionLabel from '@/components/SectionLabel';
import { iimsData } from '@/data/iimsData';

export default function AboutPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface-alt">
              <img
                src={iimsData.aboutImage}
                alt={iimsData.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <SectionLabel>ABOUT IIMS</SectionLabel>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-ink">
              {iimsData.name}
            </h1>
            <p className="text-sm sm:text-base text-body leading-relaxed">
              Placeholder overview content for IIMS describing clinical departments, patient-centered care, diagnostic accuracy, and continuous medical advancement.
            </p>
            <p className="text-sm sm:text-base text-body leading-relaxed">
              Placeholder secondary paragraph covering safety protocols, multidisciplinary coordination, and community healthcare support.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {iimsData.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-line bg-surface-alt p-5"
            >
              <p className="text-2xl sm:text-3xl font-extrabold text-primary">{stat.value}</p>
              <p className="mt-1 text-xs sm:text-sm font-bold text-ink">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}