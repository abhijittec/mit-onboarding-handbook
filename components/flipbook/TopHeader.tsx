'use client';

import { MaheLogo } from '@/components/flipbook/MaheLogo';
import { ModeToggle } from '@/components/flipbook/ModeToggle';
import { ParentFAQButton } from '@/components/flipbook/ParentFAQButton';
import { useFlipbookStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { Moon, Sun } from 'lucide-react';

export function TopHeader() {
  const darkMode = useFlipbookStore((s) => s.darkMode);
  const toggleDarkMode = useFlipbookStore((s) => s.toggleDarkMode);

  return (
    <header
      className={cn(
        'fixed left-0 right-0 top-0 z-50 border-b backdrop-blur-md',
        darkMode
          ? 'border-white/10 bg-mit-charcoal/95 text-white'
          : 'border-mit-silver/20 bg-white/95 text-mit-charcoal',
      )}
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <MaheLogo variant="header" priority className="h-9 sm:h-10" />
          <div className="hidden min-w-0 sm:block">
            <p className="font-accent text-[10px] font-bold uppercase tracking-wider text-mit-orange">
              MIT Bengaluru
            </p>
            <p className="truncate text-xs font-semibold leading-tight">Orientation 2026–27</p>
          </div>
        </div>

        {/* Title center */}
        <p className="absolute left-1/2 hidden -translate-x-1/2 font-display text-sm font-semibold text-mit-maroon sm:block md:text-base">
          Student Onboarding Flipbook
        </p>

        {/* Right controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleDarkMode}
            className={cn(
              'flex h-9 w-9 items-center justify-center rounded-lg border transition-colors',
              darkMode
                ? 'border-white/20 hover:bg-white/10'
                : 'border-mit-silver/30 hover:bg-mit-offwhite',
            )}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? (
              <Sun className="h-4 w-4 text-mit-gold" />
            ) : (
              <Moon className="h-4 w-4 text-mit-silver" />
            )}
          </button>
          <ParentFAQButton />
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
