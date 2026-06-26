'use client';

import { FLIPBOOK_PAGES } from '@/data/flipbookPages';
import { SECTION_COLORS, SECTION_NAMES } from '@/data/posterData';
import { useFlipbookStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';

export function TableOfContentsDrawer() {
  const isOpen = useFlipbookStore((s) => s.isTocOpen);
  const setTocOpen = useFlipbookStore((s) => s.setTocOpen);
  const setPage = useFlipbookStore((s) => s.setPage);
  const currentPage = useFlipbookStore((s) => s.currentPage);
  const darkMode = useFlipbookStore((s) => s.darkMode);

  if (!isOpen) return null;

  const jump = (page: number) => {
    setPage(page);
    setTocOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[60] flex">
      <button
        type="button"
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setTocOpen(false)}
        aria-label="Close table of contents"
      />
      <aside
        className={cn(
          'relative z-10 flex h-full w-80 max-w-[85vw] flex-col shadow-2xl',
          darkMode ? 'bg-mit-charcoal text-white' : 'bg-white text-mit-charcoal',
        )}
        role="dialog"
        aria-label="Table of contents"
      >
        <div className="flex items-center justify-between border-b border-mit-silver/20 p-4">
          <h3 className="font-display text-lg font-bold">Contents</h3>
          <button
            type="button"
            onClick={() => setTocOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-mit-offwhite/10"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3">
          <ul className="space-y-1">
            {FLIPBOOK_PAGES.map((page) => {
              const isActive = page.flipPage === currentPage;
              const sectionColor =
                page.section && SECTION_COLORS[page.section]
                  ? SECTION_COLORS[page.section]
                  : '#750014';

              return (
                <li key={page.flipPage}>
                  <button
                    type="button"
                    onClick={() => jump(page.flipPage)}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors',
                      isActive
                        ? 'bg-mit-orange/15 font-bold text-mit-orange'
                        : darkMode
                          ? 'hover:bg-white/5'
                          : 'hover:bg-mit-offwhite',
                    )}
                  >
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-accent text-[10px] font-bold text-white"
                      style={{
                        backgroundColor:
                          page.type === 'divider' || page.type === 'poster'
                            ? sectionColor
                            : page.type === 'cover' || page.type === 'back'
                              ? '#750014'
                              : '#8B959E',
                      }}
                    >
                      {page.flipPage}
                    </span>
                    <span className="min-w-0 truncate">
                      {page.type === 'divider' && page.section
                        ? `§ ${SECTION_NAMES[page.section]}`
                        : page.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </div>
  );
}
