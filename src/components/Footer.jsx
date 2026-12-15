import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import { iimsData } from '@/data/iimsData';

const footerNavLinks = [
  { name: 'Home', href: '/' },
  { name: 'About us', href: '/about' },
  { name: 'Facilities', href: '/facilities' },
  { name: 'Team', href: '/team' },
  { name: 'Contact us', href: '/contact' },
];

const IIMS_MAP_LINK =
  'https://www.google.com/maps/place/IIMS+Indian+Institute+of+Metabolic+Sciences+%26+Dr.+Todkars+multispeciality+Hospital/@18.5573809,73.7764846,17z/data=!3m1!4b1!4m6!3m5!1s0x3bc2bfbf42f0c90d:0x287c909024fbb73d!8m2!3d18.5573809!4d73.7764846!16s%2Fg%2F11y84ckj50?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D';

const IIMS_MAP_EMBED =
  'https://maps.google.com/maps?q=18.5573809,73.7764846+(IIMS%20Indian%20Institute%20of%20Metabolic%20Sciences%20%26%20Dr.%20Todkars%20Multispeciality%20Hospital)&t=&z=16&ie=UTF8&iwloc=&output=embed';

const Footer = () => {
  return (
    <footer className="bg-surface-alt border-t border-line pt-10 sm:pt-12 pb-6 text-ink">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* 3 Columns Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 pb-8 sm:pb-10 items-start">
          {/* Col 1: Institute Brand & Contact Details */}
          <div className="md:col-span-5 lg:col-span-5 space-y-3.5 sm:space-y-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-primary tracking-tight">
                {iimsData.name}
              </h3>
              <div className="w-12 h-[2.5px] bg-accent mt-1.5 mb-2.5 sm:mb-3" />
              <p className="text-[13px] sm:text-[14px] text-body leading-relaxed max-w-md font-medium">
                {iimsData.tagline}
              </p>
            </div>

            <ul className="space-y-2.5 pt-0.5 text-[13px] sm:text-[14px] text-body">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <a
                  href={`tel:${iimsData.phone.replace(/[^0-9+]/g, '')}`}
                  className="hover:text-primary transition-colors font-semibold text-ink"
                >
                  {iimsData.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <a
                  href={`mailto:${iimsData.email}`}
                  className="hover:text-primary transition-colors break-all font-semibold text-ink"
                >
                  {iimsData.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-1" />
                <span className="leading-relaxed text-body font-medium">
                  {iimsData.address}
                </span>
              </li>
            </ul>
          </div>

          {/* Col 2: Quick Links */}
          <div className="md:col-span-3 lg:col-span-3 space-y-3.5 sm:space-y-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-primary tracking-tight">
                Quick Links
              </h3>
              <div className="w-12 h-[2.5px] bg-accent mt-1.5 mb-2.5 sm:mb-3" />
            </div>

            <nav
              aria-label="Footer Quick Links"
              className="flex flex-col space-y-1 sm:space-y-2.5 text-[13px] sm:text-[14px]"
            >
              {footerNavLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-body font-semibold hover:text-primary hover:translate-x-0.5 transition-all py-1.5 sm:py-0.5 inline-block"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Col 3: Small Squarish Map Box on the Right */}
          <div className="md:col-span-4 lg:col-span-4 flex flex-col md:items-end space-y-2">
            <div className="w-full max-w-[250px] space-y-2">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-line bg-surface shadow-2xs">
                <iframe
                  title="IIMS Indian Institute of Metabolic Sciences & Dr. Todkars Multispeciality Hospital Location"
                  src={IIMS_MAP_EMBED}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={IIMS_MAP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-primary font-bold hover:text-accent transition-colors"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-secondary" />
              </a>
            </div>
          </div>
        </div>

        {/* Social Links */}
        {iimsData.socials && (iimsData.socials.youtube || iimsData.socials.instagram) && (
          <div className="pt-4 border-t border-line flex items-center justify-center gap-4">
            {iimsData.socials.youtube && (
              <a
                href={iimsData.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${iimsData.shortName} YouTube Channel`}
                className="w-8 h-8 rounded-full bg-surface border border-line text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-2xs"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            )}
            {iimsData.socials.instagram && (
              <a
                href={iimsData.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${iimsData.shortName} Instagram Profile`}
                className="w-8 h-8 rounded-full bg-surface border border-line text-primary flex items-center justify-center hover:bg-accent hover:text-white transition-all shadow-2xs"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            )}
          </div>
        )}

        {/* Bottom Copyright & Credit */}
        <div className="pt-4 mt-2 border-t border-line/60 text-center text-sm sm:text-base text-ink font-bold tracking-normal space-y-1">
          <p>
            &copy; 2026 {iimsData.name} &bull; All Rights Reserved
          </p>
          <p className="font-semibold text-body text-xs sm:text-sm">
            Developed by{' '}
            <a
              href="https://www.blendigitals.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-extrabold text-primary underline underline-offset-4 decoration-accent decoration-2 hover:text-accent transition-colors inline-block"
            >
              Blen Digital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;