import SectionLabel from '@/components/SectionLabel';
import { iimsData } from '@/data/iimsData';

export default function TeamPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-10">
          <SectionLabel>MEDICAL &amp; CLINICAL TEAM</SectionLabel>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-ink">
            Our <span className="text-accent">Team</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-body leading-relaxed">
            Placeholder introduction for doctors, specialists, and clinical staff at IIMS.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {iimsData.team.map((member) => (
            <article
              key={member.id}
              className="rounded-2xl border border-line bg-surface p-5 flex flex-col"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-xl border border-line bg-surface-alt">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <h2 className="mt-4 text-lg font-extrabold text-ink">{member.name}</h2>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-secondary">
                {member.role}
              </p>
              <p className="mt-2.5 text-xs sm:text-sm text-body leading-relaxed">
                {member.bio}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}