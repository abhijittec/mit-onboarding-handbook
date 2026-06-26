'use client';

import { POSTERS } from '@/data/posterData';
import { FLIPBOOK_PAGES } from '@/data/flipbookPages';
import { filterByMode, useFlipbookStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';

export function SearchDrawer() {
  const isOpen = useFlipbookStore((s) => s.isSearchOpen);
  const mode = useFlipbookStore((s) => s.mode);
  const setSearchOpen = useFlipbookStore((s) => s.setSearchOpen);
  const setPage = useFlipbookStore((s) => s.setPage);
  const darkMode = useFlipbookStore((s) => s.darkMode);
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return POSTERS.filter((p) => {
      if (!filterByMode(p.audience, mode)) return false;
      return (
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q)) ||
        p.points.some(
          (pt) =>
            pt.label.toLowerCase().includes(q) || pt.description.toLowerCase().includes(q),
        )
      );
    });
  }, [query, mode]);

  const jumpToPoster = (posterId: number) => {
    const page = FLIPBOOK_PAGES.find((p) => p.posterId === posterId);
    if (page) {
      setPage(page.flipPage);
      setSearchOpen(false);
      setQuery('');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center sm:justify-center">
      <button
        type="button"
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setSearchOpen(false)}
        aria-label="Close search"
      />
      <div
        className={cn(
          'relative z-10 flex max-h-[85vh] w-full flex-col rounded-t-2xl sm:max-w-lg sm:rounded-2xl',
          darkMode ? 'bg-mit-charcoal text-white' : 'bg-white text-mit-charcoal',
        )}
        role="dialog"
        aria-label="Search posters"
      >
        <div className="flex items-center gap-3 border-b border-mit-silver/20 p-4">
          <Search className="h-5 w-5 shrink-0 text-mit-orange" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search orientation topics..."
            className={cn(
              'flex-1 bg-transparent text-base outline-none placeholder:text-mit-silver',
              darkMode ? 'text-white' : 'text-mit-charcoal',
            )}
            autoFocus
            aria-label="Search query"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-mit-offwhite/10"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {query && results.length === 0 && (
            <p className="text-center text-sm text-mit-silver">No results for &ldquo;{query}&rdquo;</p>
          )}
          {!query && (
            <p className="text-center text-sm text-mit-silver">
              Try &ldquo;attendance&rdquo;, &ldquo;SLCM&rdquo;, &ldquo;CGPA&rdquo;, or &ldquo;exams&rdquo;
            </p>
          )}
          <ul className="space-y-2">
            {results.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => jumpToPoster(p.id)}
                  className={cn(
                    'w-full rounded-xl border p-3 text-left transition-colors',
                    darkMode
                      ? 'border-white/10 hover:border-mit-orange/50 hover:bg-white/5'
                      : 'border-mit-silver/20 hover:border-mit-orange/40 hover:bg-mit-offwhite',
                  )}
                >
                  <p className="font-accent text-sm font-bold">{p.title}</p>
                  <p className="text-xs text-mit-silver">{p.sectionName} · Poster {p.id}</p>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
