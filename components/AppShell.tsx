'use client';

import { LandingPage } from '@/components/home/LandingPage';
import { BookReader } from '@/components/book/BookReader';
import { useBookStore } from '@/lib/bookStore';

export function AppShell() {
  const view = useBookStore((s) => s.view);

  if (view === 'reader') {
    return <BookReader />;
  }

  return <LandingPage />;
}
