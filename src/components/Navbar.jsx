'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ChevronDown, Menu, X, Phone } from 'lucide-react';
import { facilities, healthcareUnits, iimsData } from '@/data/iimsData';

export default function Navbar() {
  const pathname = usePathname();
  const currentPath = (pathname || '/').replace(/\/+$/, '') || '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const [unitsOpen, setUnitsOpen] = useState(false);
  const [facilitiesOpen, setFacilitiesOpen] = useState(false);
  const [mobileUnitsOpen, setMobileUnitsOpen] = useState(false);
  const [mobileFacilitiesOpen, setMobileFacilitiesOpen] = useState(false);

  const handleNavClick = () => {
    setUnitsOpen(false);
    setFacilitiesOpen(false);
    setMobileUnitsOpen(false);
    setMobileFacilitiesOpen(false);
    setMenuOpen(false);
  };

  const isUnitActive =
    currentPath === '/units' ||
    currentPath.startsWith('/units/') ||
    healthcareUnits.some(
      (unit) =>
        currentPath === `/units/${unit.slug}` || currentPath === `/${unit.slug}`
    );

  const isFacilityActive =
    currentPath === '/facilities' ||
    currentPath.startsWith('/facilities/') ||
    facilities.some(
      (item) =>
        currentPath === `/facilities/${item.slug}` ||
        currentPath === `/${item.slug}`
    );

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-line">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          onClick={handleNavClick}
          className="flex items-center gap-3 shrink-0"
        >
          <img
            src={iimsData.logo}
            alt={iimsData.name}
            className="h-10 w-auto object-contain"
          />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 h-full"
        >
          <Link
            href="/"
            onClick={handleNavClick}
            className={`inline-flex items-center h-full text-xs font-bold uppercase tracking-[0.14em] border-b-2 transition-colors ${
              currentPath === '/'
                ? 'text-primary border-accent'
                : 'text-ink/85 border-transparent hover:text-primary'
            }`}
          >
            Home
          </Link>

          <Link
            href="/about"
            onClick={handleNavClick}
            className={`inline-flex items-center h-full text-xs font-bold uppercase tracking-[0.14em] border-b-2 transition-colors ${
              currentPath === '/about'
                ? 'text-primary border-accent'
                : 'text-ink/85 border-transparent hover:text-primary'
            }`}
          >
            About
          </Link>

          {/* "Units" Dropdown with 6 Separate Unit Pages */}
          <div
            className="relative h-full flex items-center"
            onMouseEnter={() => setUnitsOpen(true)}
            onMouseLeave={() => setUnitsOpen(false)}
          >
            <button
              type="button"
              aria-expanded={unitsOpen}
              onClick={() => {
                setUnitsOpen((prev) => !prev);
                setFacilitiesOpen(false);
              }}
              className={`inline-flex items-center gap-1.5 h-full text-xs font-bold uppercase tracking-[0.14em] border-b-2 transition-colors cursor-pointer ${
                isUnitActive || unitsOpen
                  ? 'text-primary border-accent'
                  : 'text-ink/85 border-transparent hover:text-primary'
              }`}
            >
              <span>Units</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  unitsOpen ? 'rotate-180 text-accent' : ''
                }`}
              />
            </button>

            {unitsOpen && (
              <div className="absolute left-0 top-full w-72 bg-surface border border-t-[3px] border-line border-t-accent shadow-[0_14px_30px_rgba(22,71,97,0.12)] z-50">
                <ul className="py-3 divide-y divide-line/40">
                  <li>
                    <Link
                      href="/units"
                      onClick={handleNavClick}
                      className={`block px-6 py-3 text-[13px] font-bold transition-colors ${
                        currentPath === '/units'
                          ? 'bg-surface-alt text-primary border-l-2 border-secondary'
                          : 'text-primary hover:bg-surface-alt'
                      }`}
                    >
                      All Units
                    </Link>
                  </li>
                  {healthcareUnits.map((unit) => {
                    const href = `/units/${unit.slug}`;
                    const active = currentPath === href;
                    return (
                      <li key={unit.slug}>
                        <Link
                          href={href}
                          onClick={handleNavClick}
                          className={`block px-6 py-3 text-[13px] font-semibold transition-colors ${
                            active
                              ? 'bg-surface-alt text-primary font-bold border-l-2 border-secondary'
                              : 'text-body hover:bg-surface-alt hover:text-primary'
                          }`}
                        >
                          {unit.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          {/* "Facilities" Dropdown with All Facilities + 10 Separate Facility Pages */}
          <div
            className="relative h-full flex items-center"
            onMouseEnter={() => setFacilitiesOpen(true)}
            onMouseLeave={() => setFacilitiesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={facilitiesOpen}
              onClick={() => {
                setFacilitiesOpen((prev) => !prev);
                setUnitsOpen(false);
              }}
              className={`inline-flex items-center gap-1.5 h-full text-xs font-bold uppercase tracking-[0.14em] border-b-2 transition-colors cursor-pointer ${
                isFacilityActive || facilitiesOpen
                  ? 'text-primary border-accent'
                  : 'text-ink/85 border-transparent hover:text-primary'
              }`}
            >
              <span>Facilities</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  facilitiesOpen ? 'rotate-180 text-accent' : ''
                }`}
              />
            </button>

            {facilitiesOpen && (
              <div className="absolute left-0 top-full w-80 bg-surface border border-t-[3px] border-line border-t-accent shadow-[0_14px_30px_rgba(22,71,97,0.12)] z-50">
                <ul className="py-2.5 divide-y divide-line/40">
                  <li>
                    <Link
                      href="/facilities"
                      onClick={handleNavClick}
                      className={`block px-6 py-2.5 text-[13px] font-bold transition-colors ${
                        currentPath === '/facilities'
                          ? 'bg-surface-alt text-primary border-l-2 border-secondary'
                          : 'text-primary hover:bg-surface-alt'
                      }`}
                    >
                      All Facilities
                    </Link>
                  </li>
                  {facilities.map((item) => {
                    const href = `/facilities/${item.slug}`;
                    const active = currentPath === href;
                    return (
                      <li key={item.slug}>
                        <Link
                          href={href}
                          onClick={handleNavClick}
                          className={`block px-6 py-2.5 text-[13px] font-semibold transition-colors ${
                            active
                              ? 'bg-surface-alt text-primary font-bold border-l-2 border-secondary'
                              : 'text-body hover:bg-surface-alt hover:text-primary'
                          }`}
                        >
                          {item.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          <Link
            href="/gallery"
            onClick={handleNavClick}
            className={`inline-flex items-center h-full text-xs font-bold uppercase tracking-[0.14em] border-b-2 transition-colors ${
              currentPath === '/gallery'
                ? 'text-primary border-accent'
                : 'text-ink/85 border-transparent hover:text-primary'
            }`}
          >
            Gallery
          </Link>

          <Link
            href="/team"
            onClick={handleNavClick}
            className={`inline-flex items-center h-full text-xs font-bold uppercase tracking-[0.14em] border-b-2 transition-colors ${
              currentPath === '/team'
                ? 'text-primary border-accent'
                : 'text-ink/85 border-transparent hover:text-primary'
            }`}
          >
            Team
          </Link>

          <Link
            href="/contact"
            onClick={handleNavClick}
            className={`inline-flex items-center h-full text-xs font-bold uppercase tracking-[0.14em] border-b-2 transition-colors ${
              currentPath === '/contact'
                ? 'text-primary border-accent'
                : 'text-ink/85 border-transparent hover:text-primary'
            }`}
          >
            Contact Us
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${iimsData.phone.replace(/[^0-9+]/g, '')}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-accent px-2"
          >
            <Phone className="h-3.5 w-3.5 text-secondary" />
            <span>{iimsData.phone}</span>
          </a>
          <Link
            href="/contact"
            onClick={handleNavClick}
            className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-accent-dark transition-colors"
          >
            Get in touch
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className="lg:hidden h-9 w-9 rounded-lg border border-line text-ink flex items-center justify-center"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-line bg-surface px-4 py-4 space-y-2">
          <Link
            href="/"
            onClick={handleNavClick}
            className={`block py-2.5 px-2 text-sm font-bold border-b border-line/70 ${
              currentPath === '/'
                ? 'text-primary border-l-2 border-l-accent pl-3'
                : 'text-ink'
            }`}
          >
            Home
          </Link>
          <Link
            href="/about"
            onClick={handleNavClick}
            className={`block py-2.5 px-2 text-sm font-bold border-b border-line/70 ${
              currentPath === '/about'
                ? 'text-primary border-l-2 border-l-accent pl-3'
                : 'text-ink'
            }`}
          >
            About
          </Link>

          <div className="border-b border-line/70">
            <button
              type="button"
              onClick={() => setMobileUnitsOpen((prev) => !prev)}
              className={`w-full flex items-center justify-between py-2.5 px-2 text-sm font-bold ${
                isUnitActive
                  ? 'text-primary border-l-2 border-l-accent pl-3'
                  : 'text-ink'
              }`}
            >
              <span>Units</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  mobileUnitsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileUnitsOpen && (
              <div className="pl-4 pb-3 space-y-1 border-t-2 border-accent bg-surface-alt/60 mt-1">
                <Link
                  href="/units"
                  onClick={handleNavClick}
                  className={`block py-2 px-2 text-xs font-bold hover:text-primary ${
                    currentPath === '/units'
                      ? 'text-primary border-l-2 border-l-accent pl-3'
                      : 'text-primary'
                  }`}
                >
                  All Units
                </Link>
                {healthcareUnits.map((unit) => {
                  const href = `/units/${unit.slug}`;
                  return (
                    <Link
                      key={unit.slug}
                      href={href}
                      onClick={handleNavClick}
                      className={`block py-2 px-2 text-xs font-semibold hover:text-primary ${
                        currentPath === href
                          ? 'text-primary border-l-2 border-l-accent pl-3'
                          : 'text-body'
                      }`}
                    >
                      {unit.title}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <div className="border-b border-line/70">
            <button
              type="button"
              onClick={() => setMobileFacilitiesOpen((prev) => !prev)}
              className={`w-full flex items-center justify-between py-2.5 px-2 text-sm font-bold ${
                isFacilityActive
                  ? 'text-primary border-l-2 border-l-accent pl-3'
                  : 'text-ink'
              }`}
            >
              <span>Facilities</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  mobileFacilitiesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileFacilitiesOpen && (
              <div className="pl-4 pb-3 space-y-1 border-t-2 border-accent bg-surface-alt/60 mt-1">
                <Link
                  href="/facilities"
                  onClick={handleNavClick}
                  className={`block py-2 px-2 text-xs font-bold hover:text-primary ${
                    currentPath === '/facilities'
                      ? 'text-primary border-l-2 border-l-accent pl-3'
                      : 'text-primary'
                  }`}
                >
                  All Facilities
                </Link>
                {facilities.map((item) => {
                  const href = `/facilities/${item.slug}`;
                  return (
                    <Link
                      key={item.slug}
                      href={href}
                      onClick={handleNavClick}
                      className={`block py-2 px-2 text-xs font-semibold hover:text-primary ${
                        currentPath === href
                          ? 'text-primary border-l-2 border-l-accent pl-3'
                          : 'text-body'
                      }`}
                    >
                      {item.title}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            href="/gallery"
            onClick={handleNavClick}
            className={`block py-2.5 px-2 text-sm font-bold border-b border-line/70 ${
              currentPath === '/gallery'
                ? 'text-primary border-l-2 border-l-accent pl-3'
                : 'text-ink'
            }`}
          >
            Gallery
          </Link>

          <Link
            href="/team"
            onClick={handleNavClick}
            className={`block py-2.5 px-2 text-sm font-bold border-b border-line/70 ${
              currentPath === '/team'
                ? 'text-primary border-l-2 border-l-accent pl-3'
                : 'text-ink'
            }`}
          >
            Team
          </Link>
          <Link
            href="/contact"
            onClick={handleNavClick}
            className={`block py-2.5 px-2 text-sm font-bold border-b border-line/70 ${
              currentPath === '/contact'
                ? 'text-primary border-l-2 border-l-accent pl-3'
                : 'text-ink'
            }`}
          >
            Contact Us
          </Link>
        </div>
      )}
    </header>
  );
}