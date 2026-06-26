import { POSTERS, SECTION_NAMES, TOTAL_FLIPBOOK_PAGES } from './posterData';

export type PageType = 'cover' | 'toc' | 'divider' | 'poster' | 'back';

export interface FlipbookPage {
  flipPage: number;
  type: PageType;
  section?: number;
  posterId?: number;
  title: string;
  sectionName?: string;
}

const sectionPosterRanges: Record<number, { start: number; count: number }> = {
  1: { start: 1, count: 6 },
  2: { start: 7, count: 14 },
  3: { start: 21, count: 5 },
  4: { start: 26, count: 5 },
  5: { start: 31, count: 6 },
  6: { start: 37, count: 9 },
};

export function buildFlipbookPages(): FlipbookPage[] {
  const pages: FlipbookPage[] = [];
  let flip = 1;

  pages.push({ flipPage: flip++, type: 'cover', title: 'Welcome to MIT Bengaluru 2026–27' });
  pages.push({ flipPage: flip++, type: 'toc', title: 'Table of Contents' });

  for (let sec = 1; sec <= 6; sec++) {
    pages.push({
      flipPage: flip++,
      type: 'divider',
      section: sec,
      sectionName: SECTION_NAMES[sec],
      title: SECTION_NAMES[sec],
    });
    const range = sectionPosterRanges[sec];
    for (let i = 0; i < range.count; i++) {
      const poster = POSTERS.find((p) => p.id === range.start + i);
      if (poster) {
        pages.push({
          flipPage: flip++,
          type: 'poster',
          posterId: poster.id,
          section: sec,
          sectionName: poster.sectionName,
          title: poster.title,
        });
      }
    }
  }

  pages.push({ flipPage: flip++, type: 'back', title: 'Your Journey Starts Here' });
  return pages;
}

export const FLIPBOOK_PAGES = buildFlipbookPages();

export function getPageByFlipNumber(n: number): FlipbookPage | undefined {
  return FLIPBOOK_PAGES.find((p) => p.flipPage === n);
}

export function getPosterForPage(page: FlipbookPage) {
  if (page.type !== 'poster' || !page.posterId) return undefined;
  return POSTERS.find((p) => p.id === page.posterId);
}

export { TOTAL_FLIPBOOK_PAGES, POSTERS, SECTION_NAMES };
