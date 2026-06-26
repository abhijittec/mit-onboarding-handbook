import type { Metadata, Viewport } from 'next';
import { DM_Sans, Playfair_Display } from 'next/font/google';
import { handbookMetadata } from '@/data/handbookContent';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${handbookMetadata.title} ${handbookMetadata.academicYear} | MIT Bengaluru`,
  description: `${handbookMetadata.institution.vision} Browse all ${handbookMetadata.totalPages} pages — academic regulations, ${handbookMetadata.program} curricula, open electives, exam guidelines, and key contacts.`,
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#6B0F1A',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
