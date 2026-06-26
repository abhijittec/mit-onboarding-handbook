'use client';

import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useCallback, useRef, useState } from 'react';
import { pageImageUrl, TOTAL_PAGES } from '@/data/handbookPages';
import { useBookStore } from '@/lib/bookStore';
import { ChapterSidebar } from '@/components/book/ChapterSidebar';
import { ReaderChrome } from '@/components/book/ReaderChrome';
import { ThumbnailStrip } from '@/components/book/ThumbnailStrip';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function BookPage({ page, className }: { page: number; className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden bg-white ${className ?? ''}`}>
      <Image
        src={pageImageUrl(page)}
        alt={`Page ${page}`}
        fill
        className="object-contain"
        sizes="(max-width: 1024px) 90vw, 45vw"
        priority={page <= 2}
      />
    </div>
  );
}

export function BookReader() {
  const currentPage = useBookStore((s) => s.currentPage);
  const direction = useBookStore((s) => s.direction);
  const zoom = useBookStore((s) => s.zoom);
  const nextPage = useBookStore((s) => s.nextPage);
  const prevPage = useBookStore((s) => s.prevPage);
  const sidebarOpen = useBookStore((s) => s.sidebarOpen);
  const touchStart = useRef<number | null>(null);
  const [isWide, setIsWide] = useState(false);

  useEffect(() => {
    const check = () => setIsWide(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const rightPage =
    isWide && currentPage > 1 && currentPage < TOTAL_PAGES ? currentPage + 1 : null;
  const isCover = currentPage === 1;
  const isSpread = isWide && !isCover && rightPage !== null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextPage();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevPage();
      } else if (e.key === 'Escape') {
        useBookStore.getState().setView('home');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [nextPage, prevPage]);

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

  const onClick = useCallback(
    (e: React.MouseEvent) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      if (x < 0.3) prevPage();
      else if (x > 0.7) nextPage();
    },
    [nextPage, prevPage],
  );

  return (
    <div className="reader-desk fixed inset-0 z-50 flex flex-col">
      <ReaderChrome />

      {/* Main reading area — Heyzine-style centered book on desk */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden px-12 py-4 sm:px-16"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* Side nav arrows — Heyzine/FlipHTML5 style */}
        <button
          type="button"
          onClick={prevPage}
          disabled={currentPage <= 1}
          className="absolute left-2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition hover:bg-black/50 disabled:opacity-20 sm:left-4 sm:h-14 sm:w-14"
          aria-label="Previous page"
        >
          <ChevronLeft className="h-7 w-7" />
        </button>
        <button
          type="button"
          onClick={nextPage}
          disabled={currentPage >= TOTAL_PAGES}
          className="absolute right-2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition hover:bg-black/50 disabled:opacity-20 sm:right-4 sm:h-14 sm:w-14"
          aria-label="Next page"
        >
          <ChevronRight className="h-7 w-7" />
        </button>

        {/* Book */}
        <div
          className="relative transition-transform duration-200"
          style={{ transform: `scale(${zoom})`, perspective: '2400px' }}
        >
          <div
            className={`book-spread relative cursor-pointer overflow-hidden rounded-sm bg-white ${
              isSpread ? 'flex' : ''
            }`}
            onClick={onClick}
            role="region"
            aria-label={`Page ${currentPage} of ${TOTAL_PAGES}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={isSpread ? `${currentPage}-${rightPage}` : currentPage}
                initial={{
                  rotateY: direction > 0 ? -12 : 12,
                  opacity: 0.7,
                }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{
                  rotateY: direction > 0 ? 12 : -12,
                  opacity: 0.7,
                }}
                transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{ transformStyle: 'preserve-3d' }}
                className={isSpread ? 'flex' : 'block'}
              >
                {isSpread ? (
                  <>
                    <div className="book-page-left relative aspect-[707/1000] w-[min(42vw,320px)]">
                      <BookPage page={currentPage} />
                    </div>
                    <div className="w-px shrink-0 bg-black/20" />
                    <div className="book-page-right relative aspect-[707/1000] w-[min(42vw,320px)]">
                      <BookPage page={rightPage!} />
                    </div>
                  </>
                ) : (
                  <div className="relative aspect-[707/1000] w-[min(85vw,420px)] sm:w-[min(70vw,480px)]">
                    <BookPage page={currentPage} />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <ThumbnailStrip />
      <ChapterSidebar open={sidebarOpen} />
    </div>
  );
}
