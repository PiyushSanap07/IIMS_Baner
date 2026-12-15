import { Phone } from 'lucide-react';
import { iimsData } from '@/data/iimsData';

function InstagramIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function FacebookIcon({ className = 'h-6 w-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.099 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.037 1.792-4.713 4.533-4.713 1.313 0 2.686.236 2.686.236v2.986h-1.513c-1.49 0-1.956.934-1.956 1.892v2.259h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.099 24 12.073z" />
    </svg>
  );
}

export default function FloatingCTA() {
  return (
    <aside
      aria-label="Quick contact options"
      className="fixed right-2.5 sm:right-5 bottom-4 sm:bottom-6 z-40 flex flex-col items-center gap-2 sm:gap-3 select-none"
    >
      <a
        href={iimsData.social.youtube}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#FF0000] text-white flex items-center justify-center shadow-md sm:shadow-lg hover:scale-110 active:scale-95 transition-transform cursor-pointer"
      >
        <YoutubeIcon className="h-4.5 w-4.5 sm:h-6 sm:w-6" />
      </a>

      <a
        href={iimsData.social.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#E1306C] text-white flex items-center justify-center shadow-md sm:shadow-lg hover:scale-110 active:scale-95 transition-transform cursor-pointer"
      >
        <InstagramIcon className="h-4.5 w-4.5 sm:h-6 sm:w-6" />
      </a>

      <a
        href={iimsData.social.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-md sm:shadow-lg hover:scale-110 active:scale-95 transition-transform cursor-pointer"
      >
        <FacebookIcon className="h-5 w-5 sm:h-6 sm:w-6" />
      </a>

      <div
        aria-label="Phone"
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#3B5998] text-white flex items-center justify-center shadow-md sm:shadow-lg select-none"
      >
        <Phone className="h-4.5 w-4.5 sm:h-6 sm:w-6" />
      </div>
    </aside>
  );
}
