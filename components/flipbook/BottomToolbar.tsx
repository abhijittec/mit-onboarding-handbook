'use client';

import { TOTAL_FLIPBOOK_PAGES } from '@/data/posterData';
import { useFlipbookStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Download,
  List,
  Maximize,
  Minimize,
  Search,
} from 'lucide-react';

interface BottomToolbarProps {
  onDownload: () => void;
}

export function BottomToolbar({ onDownload }: BottomToolbarProps) {
  const currentPage = useFlipbookStore((s) => s.currentPage);
  const bookmarks = useFlipbookStore((s) => s.bookmarks);
  const isFullscreen = useFlipbookStore((s) => s.isFullscreen);
  const nextPage = useFlipbookStore((s) => s.nextPage);
  const prevPage = useFlipbookStore((s) => s.prevPage);
  const toggleBookmark = useFlipbookStore((s) => s.toggleBookmark);
  const setTocOpen = useFlipbookStore((s) => s.setTocOpen);
  const setSearchOpen = useFlipbookStore((s) => s.setSearchOpen);
  const setBookmarksOpen = useFlipbookStore((s) => s.setBookmarksOpen);
  const setFullscreen = useFlipbookStore((s) => s.setFullscreen);
  const darkMode = useFlipbookStore((s) => s.darkMode);

  const isBookmarked = bookmarks.includes(currentPage);

  const toggleFs = async () => {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
      setFullscreen(true);
    } else {
      await document.exitFullscreen();
      setFullscreen(false);
    }
  };

  return (
    <nav
      className={cn(
        'fixed bottom-0 left-0 right-0 z-50 border-t backdrop-blur-md',
        darkMode
          ? 'border-white/10 bg-mit-charcoal/95'
          : 'border-mit-silver/20 bg-white/95',
      )}
      aria-label="Flipbook navigation"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-1 px-2 py-2 sm:gap-2 sm:px-4 sm:py-3">
        {/* Prev */}
        <button
          type="button"
          onClick={prevPage}
          disabled={currentPage <= 1}
          className={cn(
            'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors',
            'bg-mit-maroon text-white hover:bg-mit-maroon/90 disabled:opacity-30',
            'focus:outline-none focus:ring-2 focus:ring-mit-orange',
          )}
          aria-label="Previous page"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Center controls */}
        <div className="flex flex-1 items-center justify-center gap-1 sm:gap-2">
          <ToolbarBtn icon={List} label="Contents" onClick={() => setTocOpen(true)} dark={darkMode} />
          <span
            className={cn(
              'min-w-[5.5rem] text-center font-accent text-xs font-bold sm:min-w-[7rem] sm:text-sm',
              darkMode ? 'text-white' : 'text-mit-charcoal',
            )}
            aria-live="polite"
          >
            Page {currentPage} of {TOTAL_FLIPBOOK_PAGES}
          </span>
          <ToolbarBtn icon={Search} label="Search" onClick={() => setSearchOpen(true)} dark={darkMode} />
          <ToolbarBtn
            icon={Bookmark}
            label="Bookmark"
            onClick={() => toggleBookmark(currentPage)}
            active={isBookmarked}
            dark={darkMode}
          />
          <ToolbarBtn icon={Download} label="Download" onClick={onDownload} dark={darkMode} className="hidden sm:flex" />
          <ToolbarBtn
            icon={isFullscreen ? Minimize : Maximize}
            label="Fullscreen"
            onClick={toggleFs}
            dark={darkMode}
            className="hidden md:flex"
          />
          {bookmarks.length > 0 && (
            <button
              type="button"
              onClick={() => setBookmarksOpen(true)}
              className={cn(
                'hidden rounded-lg px-2 py-1 font-accent text-[10px] font-bold sm:block',
                darkMode ? 'bg-mit-orange/20 text-mit-orange' : 'bg-mit-orange/10 text-mit-orange',
              )}
            >
              {bookmarks.length} saved
            </button>
          )}
        </div>

        {/* Next */}
        <button
          type="button"
          onClick={nextPage}
          disabled={currentPage >= TOTAL_FLIPBOOK_PAGES}
          className={cn(
            'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors',
            'bg-mit-orange text-white hover:bg-mit-orange/90 disabled:opacity-30',
            'focus:outline-none focus:ring-2 focus:ring-mit-maroon',
          )}
          aria-label="Next page"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </nav>
  );
}

function ToolbarBtn({
  icon: Icon,
  label,
  onClick,
  active,
  dark,
  className,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  onClick: () => void;
  active?: boolean;
  dark?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex h-9 w-9 items-center justify-center rounded-lg transition-colors',
        active
          ? 'bg-mit-orange text-white'
          : dark
            ? 'text-white/70 hover:bg-white/10 hover:text-white'
            : 'text-mit-silver hover:bg-mit-offwhite hover:text-mit-charcoal',
        'focus:outline-none focus:ring-2 focus:ring-mit-orange',
        className,
      )}
      aria-label={label}
      title={label}
    >
      <Icon className="h-4 w-4" />
    </button>
  );
}
