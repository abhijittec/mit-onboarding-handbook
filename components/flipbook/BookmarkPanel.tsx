'use client';

import { FLIPBOOK_PAGES } from '@/data/flipbookPages';
import { useFlipbookStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { Bookmark, X } from 'lucide-react';

export function BookmarkPanel() {
  const isOpen = useFlipbookStore((s) => s.isBookmarksOpen);
  const bookmarks = useFlipbookStore((s) => s.bookmarks);
  const setBookmarksOpen = useFlipbookStore((s) => s.setBookmarksOpen);
  const setPage = useFlipbookStore((s) => s.setPage);
  const toggleBookmark = useFlipbookStore((s) => s.toggleBookmark);
  const darkMode = useFlipbookStore((s) => s.darkMode);

  if (!isOpen) return null;

  const sorted = [...bookmarks].sort((a, b) => a - b);

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center sm:justify-end">
      <button
        type="button"
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setBookmarksOpen(false)}
        aria-label="Close bookmarks"
      />
      <div
        className={cn(
          'relative z-10 flex max-h-[85vh] w-full flex-col rounded-t-2xl sm:mr-4 sm:max-h-[70vh] sm:w-80 sm:rounded-2xl',
          darkMode ? 'bg-mit-charcoal text-white' : 'bg-white text-mit-charcoal',
        )}
        role="dialog"
        aria-label="Saved bookmarks"
      >
        <div className="flex items-center justify-between border-b border-mit-silver/20 p-4">
          <div className="flex items-center gap-2">
            <Bookmark className="h-5 w-5 text-mit-orange" aria-hidden />
            <h3 className="font-accent font-bold">Saved Pages</h3>
          </div>
          <button
            type="button"
            onClick={() => setBookmarksOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-mit-offwhite/10"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {sorted.length === 0 ? (
            <p className="text-center text-sm text-mit-silver">
              Tap the bookmark icon to save important pages.
            </p>
          ) : (
            <ul className="space-y-2">
              {sorted.map((pageNum) => {
                const page = FLIPBOOK_PAGES.find((p) => p.flipPage === pageNum);
                return (
                  <li key={pageNum} className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setPage(pageNum);
                        setBookmarksOpen(false);
                      }}
                      className={cn(
                        'flex-1 rounded-xl border p-3 text-left transition-colors',
                        darkMode
                          ? 'border-white/10 hover:border-mit-orange/50'
                          : 'border-mit-silver/20 hover:border-mit-orange/40',
                      )}
                    >
                      <p className="font-accent text-sm font-bold">
                        Page {pageNum}: {page?.title ?? 'Unknown'}
                      </p>
                      {page?.sectionName && (
                        <p className="text-xs text-mit-silver">{page.sectionName}</p>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(pageNum)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-mit-orange hover:bg-mit-orange/10"
                      aria-label={`Remove bookmark for page ${pageNum}`}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
