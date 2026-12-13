'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Search, ChevronDown, X } from 'lucide-react';
import SectionLabel from '@/components/SectionLabel';
import { iimsData } from '@/data/iimsData';

/* ---------- DEV PLACEHOLDERS (remove when real data is ready) ---------- */
const DUMMY_TOTAL = 32;
const PLACEHOLDER_IMAGE = '/images/hero_imgs/image1.jpeg'; // same image for every doctor

const buildTeam = () => {
  const base = iimsData.team;
  return Array.from({ length: Math.max(DUMMY_TOTAL, base.length) }, (_, i) => {
    const m = base[i % base.length];
    return { ...m, uid: `${m.id}-${i}`, image: PLACEHOLDER_IMAGE };
  });
};
// Real data later: const buildTeam = () => iimsData.team.map((m) => ({ ...m, uid: m.id }));
/* ---------------------------------------------------------------------- */

const PAGE_SIZE = 12;

/* ------------------------------ Card ------------------------------ */
function DoctorCard({ member, index, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(member)}
      aria-label={`View profile of ${member.name}`}
      style={{ animationDelay: `${(index % PAGE_SIZE) * 50}ms` }}
      className="team-card-in group relative block w-full overflow-hidden rounded-2xl bg-surface-alt
                 text-left aspect-[3/4] shadow-[0_1px_2px_rgba(0,0,0,0.06)]
                 transition-all duration-500 hover:-translate-y-1.5
                 hover:shadow-[0_30px_60px_-24px_rgba(0,0,0,0.45)]
                 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {member.image ? (
        <img
          src={member.image}
          alt={member.name}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-surface-alt to-secondary-soft" />
      )}

      {/* Gradient for legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

      {/* Top row: index + arrow */}
      <div className="absolute inset-x-3 top-3 sm:inset-x-4 sm:top-4 flex items-start justify-between">
        <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] text-white backdrop-blur-md ring-1 ring-white/25">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-ink opacity-100 sm:opacity-0 sm:translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      {/* Bottom content */}
      <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5">
        {member.department && (
          <span className="mb-2 inline-block h-px w-8 bg-accent transition-all duration-500 group-hover:w-14" />
        )}
        {member.department && (
          <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">
            {member.department}
          </p>
        )}
        <h2 className="mt-1 text-[15px] sm:text-lg font-bold leading-tight text-white">
          {member.name}
        </h2>
        <p className="mt-0.5 text-[11px] sm:text-xs text-white/80 line-clamp-1">{member.role}</p>
      </div>
    </button>
  );
}

/* ----------------------------- Modal ------------------------------ */
function DoctorModal({ member, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={member.name}
    >
      <div
        className="team-fade absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Same side-by-side layout on phone and desktop */}
      <div className="team-sheet relative grid h-[85vh] max-h-[640px] w-full max-w-4xl grid-cols-5 grid-rows-[minmax(0,1fr)] overflow-hidden rounded-2xl sm:rounded-3xl bg-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-2 top-2 sm:right-3 sm:top-3 z-10 grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-full bg-white/90 text-ink shadow backdrop-blur hover:bg-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image (left) */}
        <div className="relative col-span-2 h-full min-h-0 bg-surface-alt">
          {member.image && (
            <img
              src={member.image}
              alt={member.name}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          )}
        </div>

        {/* Details (right) */}
        <div className="col-span-3 flex h-full min-h-0 flex-col overflow-y-auto p-4 pt-12 sm:p-10">
          {member.department && (
            <p className="text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
              {member.department}
            </p>
          )}
          <h3 className="mt-1.5 sm:mt-2 text-lg sm:text-3xl font-extrabold text-ink leading-tight">
            {member.name}
          </h3>
          <p className="mt-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-primary">
            {member.role}
          </p>

          <div className="my-3 sm:my-6 h-px w-full bg-line" />

          {/* Optional fields: shown only if present in your data */}
          {(member.qualification || member.experience) && (
            <dl className="mb-3 sm:mb-6 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
              {member.qualification && (
                <div>
                  <dt className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.16em] text-body/70">Qualification</dt>
                  <dd className="mt-0.5 sm:mt-1 font-semibold text-ink">{member.qualification}</dd>
                </div>
              )}
              {member.experience && (
                <div>
                  <dt className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.16em] text-body/70">Experience</dt>
                  <dd className="mt-0.5 sm:mt-1 font-semibold text-ink">{member.experience}</dd>
                </div>
              )}
            </dl>
          )}

          <p className="text-xs sm:text-base leading-relaxed text-body">{member.bio}</p>

          <div className="mt-5 sm:mt-8 flex flex-col sm:flex-row gap-2 sm:gap-3 pt-1 sm:pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 sm:px-6 sm:py-3.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-accent-dark transition-colors"
            >
              Book Appointment
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-line px-4 py-3 sm:px-6 sm:py-3.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.14em] text-ink hover:border-ink transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Page ------------------------------ */
export default function TeamPage() {
  const team = useMemo(buildTeam, []);
  const [query, setQuery] = useState('');
  const [dept, setDept] = useState('All');
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [active, setActive] = useState(null);

  const departments = useMemo(() => {
    const set = new Set(team.map((m) => m.department).filter(Boolean));
    return ['All', ...set];
  }, [team]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return team.filter((m) => {
      const okDept = dept === 'All' || m.department === dept;
      const okQuery = !q || [m.name, m.role, m.department].some((v) => v?.toLowerCase().includes(q));
      return okDept && okQuery;
    });
  }, [team, query, dept]);

  const shown = filtered.slice(0, visible);
  const remaining = filtered.length - shown.length;

  const onQuery = (v) => { setQuery(v); setVisible(PAGE_SIZE); };
  const onDept = (v) => { setDept(v); setVisible(PAGE_SIZE); };

  return (
    <section className="py-12 sm:py-20">
      <style>{`
        @keyframes teamFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        @keyframes teamFade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes teamSheet { from { opacity: 0; transform: translateY(24px) scale(.98); } to { opacity: 1; transform: none; } }
        .team-card-in { animation: teamFadeUp .6s cubic-bezier(.2,.7,.2,1) both; }
        .team-fade { animation: teamFade .25s ease-out both; }
        .team-sheet { animation: teamSheet .4s cubic-bezier(.2,.8,.2,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .team-card-in, .team-fade, .team-sheet { animation: none; }
        }
      `}</style>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <SectionLabel>CLINICAL LEADERSHIP</SectionLabel>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-ink">
              Medical &amp; Care Team
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-body">
              Experienced clinicians, diagnosticians, and care specialists supporting patients at {iimsData.shortName}.
            </p>
          </div>

          <div className="flex items-center gap-6 sm:gap-8">
            <div className="flex items-baseline gap-3">
              <span className="text-5xl sm:text-6xl font-extrabold tracking-tight text-ink">{team.length}</span>
              <span className="text-[11px] font-bold uppercase leading-tight tracking-[0.18em] text-body">
                Specialists<br />on call
              </span>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-accent-dark transition-colors"
            >
              <span>Book Appointment</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Sticky filter bar (adjust top-16 to your navbar height) */}
        <div className="sticky top-16 z-30 -mx-4 sm:-mx-8 lg:-mx-12 px-4 sm:px-8 lg:px-12 py-3 bg-white/80 backdrop-blur-xl border-y border-line">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6">
            <div className="relative lg:w-80 shrink-0">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-body" />
              <input
                value={query}
                onChange={(e) => onQuery(e.target.value)}
                placeholder="Search doctor or specialty"
                className="w-full rounded-full border border-line bg-surface py-2.5 pl-10 pr-10 text-sm text-ink outline-none transition-colors focus:border-accent"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => onQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-body hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {departments.length > 1 && (
              <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {departments.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => onDept(d)}
                    className={`shrink-0 rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-all ${
                      dept === d
                        ? 'bg-ink text-white'
                        : 'bg-surface text-body ring-1 ring-line hover:ring-accent hover:text-accent'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            )}

            <p className="lg:ml-auto text-xs text-body whitespace-nowrap">
              <span className="font-bold text-ink">{shown.length}</span> of {filtered.length} shown
            </p>
          </div>
        </div>

        {/* Grid */}
        {shown.length ? (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
            {shown.map((member, i) => (
              <DoctorCard key={member.uid} member={member} index={i} onOpen={setActive} />
            ))}
          </div>
        ) : (
          <p className="py-24 text-center text-body">No doctors match your search.</p>
        )}

        {/* Load more */}
        {remaining > 0 && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="group inline-flex items-center gap-3 rounded-full border border-line bg-surface px-8 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-ink transition-all hover:border-ink hover:bg-ink hover:text-white"
            >
              Show {Math.min(PAGE_SIZE, remaining)} more
              <ChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </button>
          </div>
        )}
      </div>

      {active && <DoctorModal member={active} onClose={() => setActive(null)} />}
    </section>
  );
}