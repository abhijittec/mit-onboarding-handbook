'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Audience } from '@/data/posterData';
import { TOTAL_FLIPBOOK_PAGES } from '@/data/posterData';

export type ViewMode = 'student' | 'parent';

interface FlipbookState {
  currentPage: number;
  direction: 1 | -1;
  mode: ViewMode;
  bookmarks: number[];
  isTocOpen: boolean;
  isSearchOpen: boolean;
  isBookmarksOpen: boolean;
  isFullscreen: boolean;
  darkMode: boolean;
  setPage: (page: number) => void;
  nextPage: () => void;
  prevPage: () => void;
  toggleBookmark: (page: number) => void;
  setMode: (mode: ViewMode) => void;
  setTocOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setBookmarksOpen: (open: boolean) => void;
  setFullscreen: (open: boolean) => void;
  toggleDarkMode: () => void;
}

export const useFlipbookStore = create<FlipbookState>()(
  persist(
    (set, get) => ({
      currentPage: 1,
      direction: 1,
      mode: 'student',
      bookmarks: [],
      isTocOpen: false,
      isSearchOpen: false,
      isBookmarksOpen: false,
      isFullscreen: false,
      darkMode: false,

      setPage: (page) => {
        const clamped = Math.max(1, Math.min(TOTAL_FLIPBOOK_PAGES, page));
        const dir = clamped >= get().currentPage ? 1 : -1;
        set({ currentPage: clamped, direction: dir as 1 | -1 });
      },

      nextPage: () => {
        const { currentPage } = get();
        if (currentPage < TOTAL_FLIPBOOK_PAGES) {
          set({ currentPage: currentPage + 1, direction: 1 });
        }
      },

      prevPage: () => {
        const { currentPage } = get();
        if (currentPage > 1) {
          set({ currentPage: currentPage - 1, direction: -1 });
        }
      },

      toggleBookmark: (page) => {
        const { bookmarks } = get();
        set({
          bookmarks: bookmarks.includes(page)
            ? bookmarks.filter((b) => b !== page)
            : [...bookmarks, page],
        });
      },

      setMode: (mode) => set({ mode }),
      setTocOpen: (open) => set({ isTocOpen: open }),
      setSearchOpen: (open) => set({ isSearchOpen: open }),
      setBookmarksOpen: (open) => set({ isBookmarksOpen: open }),
      setFullscreen: (open) => set({ isFullscreen: open }),
      toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
    }),
    {
      name: 'mit-flipbook-storage',
      partialize: (s) => ({
        bookmarks: s.bookmarks,
        mode: s.mode,
        darkMode: s.darkMode,
        currentPage: s.currentPage,
      }),
    },
  ),
);

export function filterByMode(audience: Audience, mode: ViewMode): boolean {
  if (audience === 'both') return true;
  return audience === mode;
}
