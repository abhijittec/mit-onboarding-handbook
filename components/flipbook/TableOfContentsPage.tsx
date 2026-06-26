'use client';

import { SECTION_COLORS, SECTION_NAMES } from '@/data/posterData';
import { FLIPBOOK_PAGES } from '@/data/flipbookPages';
import { useFlipbookStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';

const TOC_SECTIONS = [
  { section: 1, pages: '4–9', posters: 6 },
  { section: 2, pages: '11–24', posters: 14 },
  { section: 3, pages: '26–30', posters: 5 },
  { section: 4, pages: '32–36', posters: 5 },
  { section: 5, pages: '38–43', posters: 6 },
  { section: 6, pages: '45–53', posters: 9 },
];

export function TableOfContentsPage() {
  const setPage = useFlipbookStore((s) => s.setPage);
  const setTocOpen = useFlipbookStore((s) => s.setTocOpen);

  const jumpToSection = (section: number) => {
    const divider = FLIPBOOK_PAGES.find((p) => p.type === 'divider' && p.section === section);
    if (divider) {
      setPage(divider.flipPage);
      setTocOpen(false);
    }
  };

  return (
    <div className="flex h-full w-full flex-col bg-mit-offwhite p-6 sm:p-8">
      <div className="mb-6 border-b border-mit-silver/30 pb-4">
        <p className="font-accent text-xs font-bold uppercase tracking-widest text-mit-orange">
          Navigate
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-mit-charcoal sm:text-3xl">
          Table of Contents
        </h2>
        <p className="mt-1 text-sm text-mit-silver">Tap a section to jump directly</p>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto">
        {TOC_SECTIONS.map(({ section, pages, posters }) => (
          <button
            key={section}
            type="button"
            onClick={() => jumpToSection(section)}
            className={cn(
              'group flex w-full items-center gap-4 rounded-xl border border-mit-silver/20 bg-white p-4 text-left shadow-sm transition-all',
              'hover:border-mit-orange/40 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-mit-orange',
            )}
            aria-label={`Go to section ${section}: ${SECTION_NAMES[section]}`}
          >
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg font-accent text-lg font-bold text-white"
              style={{ backgroundColor: SECTION_COLORS[section] }}
            >
              {section}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-accent text-sm font-bold text-mit-charcoal">
                {SECTION_NAMES[section]}
              </p>
              <p className="text-xs text-mit-silver">
                Pages {pages} · {posters} posters
              </p>
            </div>
            <ChevronRight
              className="h-5 w-5 shrink-0 text-mit-silver transition-transform group-hover:translate-x-1 group-hover:text-mit-orange"
              aria-hidden
            />
          </button>
        ))}
      </div>

      <p className="mt-4 text-center text-xs text-mit-silver">
        45 orientation posters · 6 sections · Academic Year 2026–27
      </p>
    </div>
  );
}
