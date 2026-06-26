'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface PageTurnAnimationProps {
  children: ReactNode;
  pageKey: number;
  direction: 1 | -1;
}

export function PageTurnAnimation({ children, pageKey, direction }: PageTurnAnimationProps) {
  return (
    <motion.div
      key={pageKey}
      initial={{
        rotateY: direction > 0 ? -90 : 90,
        opacity: 0,
        transformOrigin: direction > 0 ? 'left center' : 'right center',
      }}
      animate={{
        rotateY: 0,
        opacity: 1,
      }}
      exit={{
        rotateY: direction > 0 ? 90 : -90,
        opacity: 0,
        transformOrigin: direction > 0 ? 'right center' : 'left center',
      }}
      transition={{
        duration: 0.45,
        ease: [0.4, 0, 0.2, 1],
      }}
      className="h-full w-full"
      style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
    >
      {children}
    </motion.div>
  );
}
