'use client';

import Image from 'next/image';
import { useRef, useEffect } from 'react';
import { pageImageUrl, TOTAL_PAGES } from '@/data/handbookPages';
import { useBookStore } from '@/lib/bookStore';

export function ThumbnailStrip() {
  const open = useBookStore((s) => s.thumbnailsOpen);
  const currentPage = useBookStore((s) => s.currentPage);
  const setPage = useBookStore((s) => s.setPage);
  const setThumbnailsOpen = useBookStore((s) => s.setThumbnailsOpen);
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && stripRef.current) {
      const active = stripRef.current.querySelector('[data-active="true"]');
      active?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [open, currentPage]);

  if (!open) return null;

  return (
    <div className="absolute inset-x-0 bottom-20 z-30 px-4 sm:bottom-24">
      <div className="mx-auto max-w-4xl rounded-xl bg-black/75 p-3 shadow-2xl backdrop-blur-md">
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="text-xs font-medium text-white/70">All pages</span>
          <button
            type="button"
            onClick={() => setThumbnailsOpen(false)}
            className="text-xs text-white/50 hover:text-white"
          >
            Close
          </button>
        </div>
        <div
          ref={stripRef}
          className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin"
          style={{ scrollbarWidth: 'thin' }}
        >
          {Array.from({ length: TOTAL_PAGES }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              type="button"
              data-active={p === currentPage}
              onClick={() => {
                setPage(p);
                setThumbnailsOpen(false);
              }}
              className={`relative shrink-0 overflow-hidden rounded-md transition-all ${
                p === currentPage
                  ? 'ring-2 ring-brand-orange ring-offset-2 ring-offset-black/75'
                  : 'opacity-70 hover:opacity-100'
              }`}
            >
              <Image
                src={pageImageUrl(p)}
                alt={`Page ${p}`}
                width={48}
                height={68}
                className="h-16 w-auto object-cover sm:h-[4.5rem]"
              />
              <span className="absolute bottom-0.5 right-0.5 rounded bg-black/60 px-1 text-[9px] text-white">
                {p}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
