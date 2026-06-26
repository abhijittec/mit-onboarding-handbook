'use client';

import { POSTERS, SECTION_COLORS, SECTION_NAMES } from '@/data/posterData';
import { cn } from '@/lib/utils';

interface SectionDividerPageProps {
  section: number;
}

export function SectionDividerPage({ section }: SectionDividerPageProps) {
  const color = SECTION_COLORS[section];
  const name = SECTION_NAMES[section];
  const posters = POSTERS.filter((p) => p.section === section);

  const descriptions: Record<number, string> = {
    1: 'Campus introduction, legacy, leadership, and what makes MIT Bengaluru special.',
    2: 'Programmes, credits, assessment, promotion rules, and graduation requirements.',
    3: 'SLCM, Brightspace, Impartus, EPAD — your digital learning toolkit.',
    4: 'First-year cycles, semester roadmaps, and weekly study rhythm.',
    5: 'Mentorship, clubs, research, innovation, NCC/NSS, and support services.',
    6: 'Exams, honours, minors, branch change, and success tips for freshers.',
  };

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-8 text-white"
      style={{ backgroundColor: color }}
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-10 -left-10 h-60 w-60 rounded-full bg-black/20 blur-2xl" />
      </div>

      <div className="relative z-10">
        <p className="font-accent text-sm font-bold uppercase tracking-[0.25em] text-mit-gold">
          Section {section}
        </p>
        <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
          {name}
        </h2>
        <p className="mt-4 max-w-md text-base text-white/85 sm:text-lg">
          {descriptions[section]}
        </p>
      </div>

      <div className="relative z-10 mt-8">
        <p className="mb-3 font-accent text-xs font-bold uppercase tracking-wider text-mit-gold">
          {posters.length} posters in this section
        </p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {posters.slice(0, 8).map((p) => (
            <div
              key={p.id}
              className={cn(
                'rounded-lg bg-white/15 p-2 backdrop-blur-sm',
                'border border-white/20',
              )}
            >
              <p className="truncate font-accent text-[10px] font-bold text-white/90">
                {p.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-6 h-1 w-24 bg-mit-gold" />
    </div>
  );
}
