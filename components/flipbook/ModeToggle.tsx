'use client';

import { useFlipbookStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { GraduationCap, Users } from 'lucide-react';

export function ModeToggle() {
  const mode = useFlipbookStore((s) => s.mode);
  const setMode = useFlipbookStore((s) => s.setMode);

  return (
    <div
      className="flex rounded-lg border border-mit-silver/30 bg-mit-offwhite p-0.5"
      role="group"
      aria-label="View mode"
    >
      <button
        type="button"
        onClick={() => setMode('student')}
        className={cn(
          'flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-accent text-xs font-bold transition-all sm:px-3',
          mode === 'student'
            ? 'bg-mit-orange text-white shadow-sm'
            : 'text-mit-silver hover:text-mit-charcoal',
        )}
        aria-pressed={mode === 'student'}
      >
        <GraduationCap className="h-3.5 w-3.5" aria-hidden />
        <span className="hidden xs:inline sm:inline">Student</span>
      </button>
      <button
        type="button"
        onClick={() => setMode('parent')}
        className={cn(
          'flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-accent text-xs font-bold transition-all sm:px-3',
          mode === 'parent'
            ? 'bg-mit-maroon text-white shadow-sm'
            : 'text-mit-silver hover:text-mit-charcoal',
        )}
        aria-pressed={mode === 'parent'}
      >
        <Users className="h-3.5 w-3.5" aria-hidden />
        <span className="hidden xs:inline sm:inline">Parent</span>
      </button>
    </div>
  );
}
