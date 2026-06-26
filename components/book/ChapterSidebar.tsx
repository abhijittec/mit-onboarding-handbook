'use client';

import Image from 'next/image';
import { CHAPTERS, pageImageUrl } from '@/data/handbookPages';
import { useBookStore } from '@/lib/bookStore';
import { X, Bookmark } from 'lucide-react';

interface ChapterSidebarProps {
  open: boolean;
}

export function ChapterSidebar({ open }: ChapterSidebarProps) {
  const setPage = useBookStore((s) => s.setPage);
  const setSidebarOpen = useBookStore((s) => s.setSidebarOpen);
  const currentPage = useBookStore((s) => s.currentPage);
  const bookmarks = useBookStore((s) => s.bookmarks);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex">
      <button
        type="button"
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setSidebarOpen(false)}
        aria-label="Close sidebar"
      />
      <aside className="relative z-10 flex h-full w-80 max-w-[90vw] flex-col bg-brand-paper shadow-2xl">
        <div className="flex items-center justify-between border-b border-brand-mist px-5 py-4">
          <h2 className="font-display text-lg font-bold text-brand-maroon">Chapters</h2>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-brand-slate hover:bg-brand-mist"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3">
          <ul className="space-y-2">
            {CHAPTERS.map((ch) => {
              const active =
                currentPage >= ch.startPage && currentPage <= ch.endPage;
              return (
                <li key={ch.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setPage(ch.startPage);
                      setSidebarOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${
                      active
                        ? 'bg-brand-maroon/10 ring-1 ring-brand-maroon/20'
                        : 'hover:bg-brand-mist/50'
                    }`}
                  >
                    <div className="relative h-14 w-10 shrink-0 overflow-hidden rounded-md shadow-sm">
                      <Image
                        src={pageImageUrl(ch.startPage)}
                        alt=""
                        fill
                        className="object-cover object-top"
                        sizes="40px"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-brand-ink">
                        {ch.icon} {ch.title}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-xs text-brand-slate">
                        {ch.subtitle}
                      </p>
                      <p className="mt-1 text-xs text-brand-slate/70">
                        pp. {ch.startPage}–{ch.endPage}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>

          {bookmarks.length > 0 && (
            <div className="mt-6 border-t border-brand-mist pt-4">
              <p className="mb-2 flex items-center gap-1.5 px-1 text-xs font-semibold uppercase tracking-wider text-brand-slate">
                <Bookmark className="h-3.5 w-3.5" />
                Saved Pages
              </p>
              <div className="flex flex-wrap gap-2">
                {[...bookmarks].sort((a, b) => a - b).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      setPage(p);
                      setSidebarOpen(false);
                    }}
                    className="rounded-lg bg-brand-orange/10 px-3 py-1.5 text-sm font-medium text-brand-orange hover:bg-brand-orange/20"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
