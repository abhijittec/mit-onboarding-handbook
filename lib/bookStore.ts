'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { TOTAL_PAGES } from '@/data/handbookPages';

export type AppView = 'home' | 'reader';

interface BookState {
  view: AppView;
  currentPage: number;
  direction: 1 | -1;
  bookmarks: number[];
  sidebarOpen: boolean;
  thumbnailsOpen: boolean;
  zoom: number;
  setView: (view: AppView) => void;
  setPage: (page: number) => void;
  nextPage: () => void;
  prevPage: () => void;
  toggleBookmark: () => void;
  setSidebarOpen: (open: boolean) => void;
  setThumbnailsOpen: (open: boolean) => void;
  setZoom: (zoom: number) => void;
  zoomIn: () => void;
  zoomOut: () => void;
}

export const useBookStore = create<BookState>()(
  persist(
    (set, get) => ({
      view: 'home',
      currentPage: 1,
      direction: 1,
      bookmarks: [],
      sidebarOpen: false,
      thumbnailsOpen: false,
      zoom: 1,

      setView: (view) => set({ view }),

      setPage: (page) => {
        const p = Math.max(1, Math.min(TOTAL_PAGES, page));
        set({ currentPage: p, direction: p >= get().currentPage ? 1 : -1 });
      },

      nextPage: () => {
        const { currentPage } = get();
        const step = typeof window !== 'undefined' && window.innerWidth >= 1024 ? 2 : 1;
        const next = currentPage === 1 ? 2 : Math.min(currentPage + step, TOTAL_PAGES);
        if (next !== currentPage) set({ currentPage: next, direction: 1 });
      },

      prevPage: () => {
        const { currentPage } = get();
        const step = typeof window !== 'undefined' && window.innerWidth >= 1024 ? 2 : 1;
        let prev = currentPage === 2 ? 1 : currentPage - step;
        prev = Math.max(1, prev);
        if (prev !== currentPage) set({ currentPage: prev, direction: -1 });
      },

      toggleBookmark: () => {
        const { currentPage, bookmarks } = get();
        set({
          bookmarks: bookmarks.includes(currentPage)
            ? bookmarks.filter((b) => b !== currentPage)
            : [...bookmarks, currentPage],
        });
      },

      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      setThumbnailsOpen: (open) => set({ thumbnailsOpen: open }),
      setZoom: (zoom) => set({ zoom: Math.max(0.6, Math.min(1.6, zoom)) }),
      zoomIn: () => set((s) => ({ zoom: Math.min(1.6, s.zoom + 0.1) })),
      zoomOut: () => set((s) => ({ zoom: Math.max(0.6, s.zoom - 0.1) })),
    }),
    {
      name: 'mit-handbook-v3',
      partialize: (s) => ({ currentPage: s.currentPage, bookmarks: s.bookmarks }),
    },
  ),
);
