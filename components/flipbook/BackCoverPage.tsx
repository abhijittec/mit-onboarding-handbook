'use client';

import { MaheLogo } from '@/components/flipbook/MaheLogo';
import { Globe, Mail, Phone, MapPin } from 'lucide-react';

const CONTACTS = [
  { label: 'Admissions', value: 'admissions.maheblr@manipal.edu', phone: '7411747070' },
  { label: 'Parents Helpline (24/7)', value: '9900034777', phone: null },
  { label: 'Academic Office', value: 'academics.mitblr@manipal.edu', phone: '080-24497121' },
  { label: 'Examination', value: 'exams.mitblr@manipal.edu', phone: '080-24497268' },
  { label: 'SLCM Portal', value: 'slcm.mitblr@manipal.edu', phone: '080-2444113' },
  { label: 'Help Desk', value: 'AB4 Block Reception', phone: '080-24494141' },
];

export function BackCoverPage() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-mit-charcoal to-mit-maroon p-8 text-white">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute left-1/2 top-1/3 h-40 w-40 -translate-x-1/2 rounded-full bg-mit-orange blur-3xl" />
      </div>

      <div className="relative z-10 mt-4 text-center">
        <MaheLogo variant="on-dark" className="mx-auto mb-3 h-11 sm:h-14" />
        <p className="font-accent text-xs uppercase tracking-widest text-mit-gold">
          Manipal Institute of Technology Bengaluru
        </p>
      </div>

      <div className="relative z-10 w-full max-w-sm space-y-3">
        <h2 className="text-center font-display text-2xl font-bold text-mit-gold">
          Your Journey Starts Here
        </h2>
        <p className="text-center text-sm text-white/75">
          Bookmark pages, search topics, and revisit this guide anytime.
        </p>

        <div className="mt-6 space-y-2">
          {CONTACTS.map((c) => (
            <div
              key={c.label}
              className="flex items-start gap-3 rounded-lg bg-white/10 p-3 backdrop-blur-sm"
            >
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-mit-orange" aria-hidden />
              <div className="min-w-0">
                <p className="font-accent text-xs font-bold">{c.label}</p>
                <p className="truncate text-xs text-white/80">{c.value}</p>
                {c.phone && (
                  <p className="flex items-center gap-1 text-xs text-mit-gold">
                    <Phone className="h-3 w-3" aria-hidden />
                    {c.phone}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 mb-4 text-center">
        <a
          href="https://www.manipal.edu/mitblr"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-mit-orange hover:underline"
        >
          <Globe className="h-4 w-4" aria-hidden />
          www.manipal.edu/mitblr
        </a>
        <p className="mt-2 flex items-center justify-center gap-1 text-xs text-white/50">
          <MapPin className="h-3 w-3" aria-hidden />
          Bengaluru, Karnataka · MAHE
        </p>
        <p className="mt-4 font-accent text-[10px] uppercase tracking-widest text-white/40">
          Academic Year 2026–27
        </p>
      </div>
    </div>
  );
}
