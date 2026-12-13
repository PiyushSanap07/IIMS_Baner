import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import HeroSlider from '@/components/HeroSlider';
import SectionLabel from '@/components/SectionLabel';
import FacilityCard from '@/components/FacilityCard';
import ReviewSlider from '@/components/ReviewSlider';
import AnimatedStatsStrip from '@/components/AnimatedStatsStrip';
import { facilities, iimsData } from '@/data/iimsData';

export default function HomePage() {
  return (
    <>
      {/* Hero Slider */}
      <HeroSlider />

      {/* Short About Section Below Hero: Image on Left, Editorial Block on Right */}
      <section className="bg-surface py-14 sm:py-20 border-b border-line">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-square overflow-hidden rounded-2xl border border-line bg-surface-alt shadow-xs">
              <img
                src="/images/hero_imgs/image1.jpeg"
                alt={iimsData.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary/80">
              ABOUT {iimsData.shortName}
            </p>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-ink leading-[1.12] tracking-tight">
              {iimsData.shortName} is dedicated to providing the{' '}
              <span className="text-primary">best</span>{' '}
              <span className="text-secondary">metabolic</span>{' '}
              <span className="text-accent">care.</span>
            </h2>

            <p className="text-sm sm:text-base text-body leading-[1.8] max-w-2xl">
              {iimsData.name} combines evidence-based clinical science, accurate diagnostics, and compassionate care—identifying root causes and building tailored treatment plans across emergency, pathology, rehabilitation, pharmacy, surgery, and internal medicine.
            </p>

            <p className="text-sm sm:text-base text-body leading-[1.8] max-w-2xl">
              Our approach goes beyond treating symptoms. Every patient begins with a detailed clinical assessment and accurate diagnostics, so that our physicians can understand what is driving the condition and not just how it shows up. From there, a multidisciplinary team builds a personalised plan covering treatment, lifestyle guidance and regular follow-up, so patients have clear direction and consistent support at every stage of their care journey.
            </p>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-white hover:bg-primary-dark transition-colors shadow-xs"
              >
                <span>Learn More About {iimsData.shortName}</span>
                <ArrowRight className="h-4 w-4 text-secondary" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <AnimatedStatsStrip stats={iimsData.stats} />

      {/* Project Mamta */}
      <section className="py-14 sm:py-20 border-b border-line">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <SectionLabel>OUR UNIQUE PROJECT</SectionLabel>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-ink leading-[1.12] tracking-tight">
              Project Mamta
            </h2>
            <p className="text-sm sm:text-base text-body leading-[1.8] max-w-2xl">
              Millions of Indian women are being deprived of opportunities for no fault of their own.
              You can be a part of the life-changing solution! These job-seekers are wholly trained to
              be caregivers for homes with working mothers.
            </p>
            <p className="text-sm sm:text-base text-body leading-relaxed max-w-2xl">
              Our caregivers come equipped with important skills and resources to tackle any situation.
              The Mamta project thus empowers women from every background, leaving no stone unturned.
              Sounds like a win-win for all!
            </p>
            <p className="text-sm sm:text-base text-body leading-relaxed max-w-2xl">
              Each caregiver goes through structured training before she steps into a home, learning how
              to look after children and families with patience, hygiene and care. The aim is simple:
              working mothers can go to work with peace of mind, knowing their loved ones are in capable
              hands, while the women who care for them gain steady work, confidence and dignity.
            </p>
            <div className="pt-2">
              <a
                href="https://mamtaproject.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white hover:bg-accent-dark transition-colors shadow-xs"
              >
                <span>Explore Mamta</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-square w-full overflow-hidden rounded-2xl border border-line bg-surface-alt shadow-xs">
              <img
                src="/images/mamta.png"
                alt="Project Mamta caregiver training"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Facilities: 3 Cards + "All Facilities" Button */}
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
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-accent-dark transition-colors self-start sm:self-auto"
            >
              <span>All Facilities</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {facilities.slice(0, 3).map((facility) => (
              <FacilityCard key={facility.slug} facility={facility} />
            ))}
          </div>
        </div>
      </section>

      {/* Review Slider Above Footer */}
      <ReviewSlider />
    </>
  );
}