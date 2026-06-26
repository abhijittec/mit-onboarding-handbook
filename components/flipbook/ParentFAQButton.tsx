'use client';

import { useFlipbookStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { HelpCircle, X } from 'lucide-react';
import { useState } from 'react';

const PARENT_FAQ = [
  {
    q: 'What is the minimum attendance required?',
    a: 'Students need at least 75% attendance in each course to appear for end-semester exams. Track attendance on the SLCM portal.',
  },
  {
    q: 'How is my child assessed?',
    a: 'Theory courses: 50 marks in-semester + 50 end-semester. Labs: 60 in-semester + 40 end-semester. Minimum 35% in end-semester is required.',
  },
  {
    q: 'What happens if credits are insufficient for promotion?',
    a: 'The student is placed on academic probation for one year with faculty mentoring. Failure to recover may lead to programme termination.',
  },
  {
    q: 'How many credits are needed to graduate?',
    a: '160 total credits with minimum CGPA of 5.0. 148 credits count toward CGPA computation.',
  },
  {
    q: 'Can parents access student information?',
    a: 'Yes. SLCM provides separate parent login credentials after admission. Parents can view attendance and academic updates (some features are student-only).',
  },
  {
    q: 'Who do I contact for emergencies?',
    a: 'Parents Helpline (24/7): 9900034777. Help Desk: 080-24494141. Medical: mahe.bengaluru@manipalhospitals.com',
  },
  {
    q: 'How does branch change work?',
    a: 'Allowed before Semester 3 based on Semester 2 CGPA. Student must pass all Year 1 subjects. Subject to seat availability.',
  },
  {
    q: 'What digital platforms should we know?',
    a: 'SLCM (portal), Brightspace LMS (courses), Impartus (lecture recordings for Year 1–2), and EPAD (digital exams).',
  },
];

export function ParentFAQButton() {
  const mode = useFlipbookStore((s) => s.mode);
  const darkMode = useFlipbookStore((s) => s.darkMode);
  const [open, setOpen] = useState(false);

  if (mode !== 'parent') return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          'hidden items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-accent text-xs font-bold sm:flex',
          darkMode
            ? 'border-mit-gold/40 text-mit-gold hover:bg-mit-gold/10'
            : 'border-mit-maroon/30 text-mit-maroon hover:bg-mit-maroon/5',
        )}
        aria-label="Open parent FAQ"
      >
        <HelpCircle className="h-3.5 w-3.5" aria-hidden />
        Parent FAQ
      </button>

      {open && (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center sm:justify-center">
          <button
            type="button"
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-label="Close parent FAQ"
          />
          <div
            className={cn(
              'relative z-10 flex max-h-[85vh] w-full flex-col rounded-t-2xl sm:max-w-lg sm:rounded-2xl',
              darkMode ? 'bg-mit-charcoal text-white' : 'bg-white text-mit-charcoal',
            )}
            role="dialog"
            aria-label="Parent FAQ"
          >
            <div className="flex items-center justify-between border-b border-mit-silver/20 p-4">
              <h3 className="font-display text-lg font-bold text-mit-maroon">Parent FAQ</h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-mit-offwhite/10"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {PARENT_FAQ.map((item) => (
                <details
                  key={item.q}
                  className={cn(
                    'rounded-xl border p-4',
                    darkMode ? 'border-white/10' : 'border-mit-silver/20 bg-mit-offwhite',
                  )}
                >
                  <summary className="cursor-pointer font-accent text-sm font-bold">
                    {item.q}
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-mit-silver">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
