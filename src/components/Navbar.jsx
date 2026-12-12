'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone } from 'lucide-react';
import { iimsData } from '@/data/iimsData';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Facilities', href: '/facilities' },
  { name: 'Team', href: '/team' },
  { name: 'Contact Us', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-line">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <img
            src={iimsData.logo}
            alt={iimsData.name}
            className="h-10 w-auto object-contain"
          />
        </Link>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => {
            const active =
              link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'text-accent border-b-2 border-accent pb-1'
                    : 'text-ink/80 hover:text-primary'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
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
            className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-accent-dark transition-colors"
          >
            Get in touch
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className="lg:hidden h-9 w-9 rounded-lg border border-line text-ink flex items-center justify-center"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-line bg-surface px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 px-2 text-sm font-bold text-ink border-b border-line/70 hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-2">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="block w-full text-center rounded-lg bg-accent py-3 text-xs font-bold uppercase tracking-[0.15em] text-white"
            >
              Get in touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}