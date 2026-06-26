'use client';

import { AnimatePresence } from 'framer-motion';
import { useCallback, useEffect, useRef } from 'react';
import html2canvas from 'html2canvas';

import { BackCoverPage } from '@/components/flipbook/BackCoverPage';
import { BookmarkPanel } from '@/components/flipbook/BookmarkPanel';
import { BottomToolbar } from '@/components/flipbook/BottomToolbar';
import { CoverPage } from '@/components/flipbook/CoverPage';
import { PageTurnAnimation } from '@/components/flipbook/PageTurnAnimation';
import { PosterPage } from '@/components/flipbook/PosterPage';
import { SearchDrawer } from '@/components/flipbook/SearchDrawer';
import { SectionDividerPage } from '@/components/flipbook/SectionDividerPage';
import { TableOfContentsDrawer } from '@/components/flipbook/TableOfContentsDrawer';
import { TableOfContentsPage } from '@/components/flipbook/TableOfContentsPage';
import { TopHeader } from '@/components/flipbook/TopHeader';
import { getPageByFlipNumber, getPosterForPage } from '@/data/flipbookPages';
import { TOTAL_FLIPBOOK_PAGES } from '@/data/posterData';
import { useFlipbookStore } from '@/lib/store';
import { cn } from '@/lib/utils';

export function FlipbookShell() {
  const currentPage = useFlipbookStore((s) => s.currentPage);
  const direction = useFlipbookStore((s) => s.direction);
  const nextPage = useFlipbookStore((s) => s.nextPage);
  const prevPage = useFlipbookStore((s) => s.prevPage);
  const darkMode = useFlipbookStore((s) => s.darkMode);
  const pageRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);

  const page = getPageByFlipNumber(currentPage);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextPage();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevPage();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [nextPage, prevPage]);

  // Swipe support
  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart.current === null) return;
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextPage();
      else prevPage();
    }
    touchStart.current = null;
  };

  // Click edges to turn
  const onPageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const ratio = x / rect.width;
    if (ratio < 0.2) prevPage();
    else if (ratio > 0.8) nextPage();
  };

  const handleDownload = useCallback(async () => {
    if (!pageRef.current) return;
    try {
      const canvas = await html2canvas(pageRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
      });
      const link = document.createElement('a');
      link.download = `mit-orientation-page-${currentPage}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch {
      // silently fail
    }
  }, [currentPage]);

  const renderPage = () => {
    if (!page) return <CoverPage />;

    switch (page.type) {
      case 'cover':
        return <CoverPage />;
      case 'toc':
        return <TableOfContentsPage />;
      case 'divider':
        return <SectionDividerPage section={page.section!} />;
      case 'poster': {
        const poster = getPosterForPage(page);
        return poster ? <PosterPage poster={poster} /> : null;
      }
      case 'back':
        return <BackCoverPage />;
      default:
        return <CoverPage />;
    }
  };

  return (
    <div
      className={cn(
        'min-h-screen transition-colors',
        darkMode ? 'bg-mit-charcoal' : 'bg-mit-offwhite',
      )}
    >
      <TopHeader />

      <main className="flex min-h-screen flex-col items-center justify-center px-3 pb-24 pt-16 sm:px-6 sm:pb-28 sm:pt-20">
        <div
          className="relative w-full max-w-md sm:max-w-lg md:max-w-xl"
          style={{ perspective: '2000px' }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* Book shadow */}
          <div className="absolute -inset-2 rounded-2xl bg-black/5 blur-xl sm:-inset-4" />

          <div
            ref={pageRef}
            onClick={onPageClick}
            className={cn(
              'relative aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-xl shadow-book sm:rounded-2xl',
              'ring-1 ring-black/5',
            )}
            role="region"
            aria-label={`Flipbook page ${currentPage} of ${TOTAL_FLIPBOOK_PAGES}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <PageTurnAnimation pageKey={currentPage} direction={direction}>
                {renderPage()}
              </PageTurnAnimation>
            </AnimatePresence>
          </div>

          {/* Edge turn hints */}
          <div
            className="pointer-events-none absolute left-0 top-0 h-full w-[15%] bg-gradient-to-r from-black/5 to-transparent opacity-0 transition-opacity hover:opacity-100"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute right-0 top-0 h-full w-[15%] bg-gradient-to-l from-black/5 to-transparent opacity-0 transition-opacity hover:opacity-100"
            aria-hidden
          />
        </div>

        <p className="mt-4 text-center text-xs text-mit-silver">
          Swipe · Arrow keys · Tap edges to turn pages
        </p>
      </main>

      <BottomToolbar onDownload={handleDownload} />
      <TableOfContentsDrawer />
      <SearchDrawer />
      <BookmarkPanel />
    </div>
  );
}
