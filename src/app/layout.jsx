import { Raleway, Roboto } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingCTA from '@/components/FloatingCTA';

const roboto = Roboto({
  subsets: ['latin'],
  variable: '--font-roboto',
});

const raleway = Raleway({
  subsets: ['latin'],
  variable: '--font-raleway',
});

export const metadata = {
  title: {
    default: 'IIMS | Indian Institute of Metabolic Sciences',
    template: '%s | IIMS Healthcare',
  },
  description:
    'Indian Institute of Metabolic Sciences (IIMS) — diagnostics, pathology and histopathology, radiology, telemedicine, CSSD, 24/7 ambulance, biomedical department, pharmacy, cafeteria, and library.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${roboto.variable} ${raleway.variable}`}>
      <body className="min-h-screen flex flex-col bg-surface text-body font-sans antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  );
}