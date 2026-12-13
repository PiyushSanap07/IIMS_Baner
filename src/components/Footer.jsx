import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';
import { iimsData } from '@/data/iimsData';

export default function Footer() {
  return (
    <footer className="bg-primary text-white border-t-4 border-secondary pt-12 pb-6">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          <div className="md:col-span-6 space-y-3">
            <h3 className="text-xl font-extrabold">{iimsData.name}</h3>
            <div className="h-[2px] w-12 bg-accent" />
            <p className="text-sm text-white/85 max-w-md leading-relaxed">
              {iimsData.tagline}
            </p>
            <ul className="space-y-2 pt-2 text-sm text-white/90">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-secondary shrink-0" />
                <span>{iimsData.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-secondary shrink-0" />
                <span>{iimsData.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                <span>{iimsData.address}</span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-6 space-y-3">
            <h3 className="text-xl font-extrabold">Quick Links</h3>
            <div className="h-[2px] w-12 bg-accent" />
            <nav className="flex flex-col space-y-2 text-sm">
              <Link href="/" className="text-white/85 hover:text-accent transition-colors">
                Home
              </Link>
              <Link href="/about" className="text-white/85 hover:text-accent transition-colors">
                About
              </Link>
              <Link href="/facilities" className="text-white/85 hover:text-accent transition-colors">
                Facilities
              </Link>
              <Link href="/units" className="text-white/85 hover:text-accent transition-colors">
                Units
              </Link>
              <Link href="/gallery" className="text-white/85 hover:text-accent transition-colors">
                Gallery
              </Link>
              <Link href="/team" className="text-white/85 hover:text-accent transition-colors">
                Team
              </Link>
              <Link href="/contact" className="text-white/85 hover:text-accent transition-colors">
                Contact Us
              </Link>
            </nav>
          </div>
        </div>

        <div className="pt-5 text-center text-xs sm:text-sm text-white/80">
          <p>© {new Date().getFullYear()} {iimsData.name}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}