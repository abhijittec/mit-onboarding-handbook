'use client';

import Image from 'next/image';
import { TOTAL_PAGES, getChapterProgress } from '@/data/handbookPages';
import { useBookStore } from '@/lib/bookStore';
import {
  Bookmark,
  Grid3X3,
  Home,
  List,
  Maximize,
  Minimize,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useState, useEffect } from 'react';

export function ReaderChrome() {
  const currentPage = useBookStore((s) => s.currentPage);
  const bookmarks = useBookStore((s) => s.bookmarks);
  const zoom = useBookStore((s) => s.zoom);
  const setView = useBookStore((s) => s.setView);
  const setPage = useBookStore((s) => s.setPage);
  const nextPage = useBookStore((s) => s.nextPage);
  const prevPage = useBookStore((s) => s.prevPage);
  const toggleBookmark = useBookStore((s) => s.toggleBookmark);
  const setSidebarOpen = useBookStore((s) => s.setSidebarOpen);
  const thumbnailsOpen = useBookStore((s) => s.thumbnailsOpen);
  const setThumbnailsOpen = useBookStore((s) => s.setThumbnailsOpen);
  const zoomIn = useBookStore((s) => s.zoomIn);
  const zoomOut = useBookStore((s) => s.zoomOut);
  const progress = getChapterProgress(currentPage);
  const isBookmarked = bookmarks.includes(currentPage);
  const [fs, setFs] = useState(false);

  useEffect(() => {
    const onFs = () => setFs(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggleFs = async () => {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
    else await document.exitFullscreen();
  };

  return (
    <>
      {/* Top bar — minimal Heyzine style */}
      <header className="relative z-30 flex shrink-0 items-center justify-between px-4 py-2.5 sm:px-6">
        <button
          type="button"
          onClick={() => setView('home')}
          className="flex items-center gap-2 rounded-lg bg-black/25 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-black/40"
        >
          <Home className="h-4 w-4" />
          <span className="hidden sm:inline">Exit</span>
        </button>

        <Image
          src="/images/mahe-logo.png"
          alt="MAHE"
          width={120}
          height={36}
          className="h-7 w-auto opacity-90"
        />

        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="flex items-center gap-2 rounded-lg bg-black/25 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-black/40"
        >
          <List className="h-4 w-4" />
          <span className="hidden sm:inline">Contents</span>
        </button>
      </header>

      {/* Progress bar */}
      <div className="relative z-30 h-0.5 bg-black/30">
        <div
          className="h-full bg-brand-orange transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Floating toolbar — Heyzine pill at bottom center */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 flex justify-center pb-5 sm:pb-6">
        <div className="toolbar-pill pointer-events-auto">
          <button type="button" onClick={prevPage} disabled={currentPage <= 1} className="toolbar-btn disabled:opacity-30" aria-label="Previous">
            <ChevronLeft className="h-5 w-5" />
          </button>

          <span className="min-w-[4.5rem] px-1 text-center text-sm font-semibold text-flip-navy">
            {currentPage} / {TOTAL_PAGES}
          </span>

          <button type="button" onClick={nextPage} disabled={currentPage >= TOTAL_PAGES} className="toolbar-btn disabled:opacity-30" aria-label="Next">
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="mx-1 h-6 w-px bg-brand-mist" />

          <button
            type="button"
            onClick={() => setThumbnailsOpen(!thumbnailsOpen)}
            className={`toolbar-btn ${thumbnailsOpen ? 'toolbar-btn-active' : ''}`}
            aria-label="Thumbnails"
          >
            <Grid3X3 className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleBookmark}
            className={`toolbar-btn ${isBookmarked ? 'toolbar-btn-active' : ''}`}
            aria-label="Bookmark"
          >
            <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>

          <button type="button" onClick={zoomOut} className="toolbar-btn hidden sm:flex" aria-label="Zoom out">
            <ZoomOut className="h-4 w-4" />
          </button>
          <span className="hidden text-xs text-brand-slate sm:inline">{Math.round(zoom * 100)}%</span>
          <button type="button" onClick={zoomIn} className="toolbar-btn hidden sm:flex" aria-label="Zoom in">
            <ZoomIn className="h-4 w-4" />
          </button>

          <div className="mx-1 hidden h-6 w-px bg-brand-mist sm:block" />

          <button type="button" onClick={toggleFs} className="toolbar-btn hidden sm:flex" aria-label="Fullscreen">
            {fs ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
          </button>

          <input
            type="number"
            min={1}
            max={TOTAL_PAGES}
            value={currentPage}
            onChange={(e) => setPage(Number(e.target.value))}
            className="hidden w-12 rounded-md border border-brand-mist px-1 py-1 text-center text-xs sm:block"
            aria-label="Go to page"
          />
        </div>
      </div>
    </>
  );
}
