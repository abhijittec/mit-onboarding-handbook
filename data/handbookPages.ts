export interface HandbookChapter {
  id: string;
  title: string;
  subtitle: string;
  startPage: number;
  endPage: number;
  color: string;
  icon: string;
}

export const TOTAL_PAGES = 155;

export const HANDBOOK_META = {
  title: 'MIT Bengaluru UG Academic Handbook',
  edition: '2026–27',
  program: 'B.Tech.',
  subtitle:
    'Academic regulations, digital campus, school curricula, electives, exams & contacts',
  website: 'https://www.manipal.edu/mitblr',
  vision:
    'Excellence in Technical Education through Research, Innovation and Teamwork',
};

export const CHAPTERS: HandbookChapter[] = [
  {
    id: 'welcome',
    title: 'Welcome & Introduction',
    subtitle: 'MAHE Bengaluru leadership, campus overview & handbook guide',
    startPage: 1,
    endPage: 6,
    color: '#6B0F1A',
    icon: '🏛️',
  },
  {
    id: 'regulations',
    title: 'Academic Regulations',
    subtitle: '160 credits · grades · promotion · honours · minors · branch change',
    startPage: 7,
    endPage: 12,
    color: '#1E3A5F',
    icon: '📋',
  },
  {
    id: 'digital',
    title: 'Digital Learning Platforms',
    subtitle: 'SLCM · LMS Brightspace · Impartus · EPAD paperless exams',
    startPage: 13,
    endPage: 13,
    color: '#0F6E56',
    icon: '💻',
  },
  {
    id: 'sobshm',
    title: 'Basic Sciences & Humanities',
    subtitle: 'SOBSHM · first-year physics & chemistry cycles · common courses',
    startPage: 14,
    endPage: 21,
    color: '#5C4033',
    icon: '🔬',
  },
  {
    id: 'soce',
    title: 'Computer Science & Engineering',
    subtitle: 'CSE · FinTech · Math & Computing · 9 specializations',
    startPage: 22,
    endPage: 49,
    color: '#2563EB',
    icon: '⚡',
  },
  {
    id: 'soee',
    title: 'Electrical Engineering',
    subtitle: 'ECE · EE · Robotics & AI · VLSI & Instrumentation tracks',
    startPage: 50,
    endPage: 147,
    color: '#7C3AED',
    icon: '🔌',
  },
  {
    id: 'electives',
    title: 'Open Electives',
    subtitle: '25 institute open electives across engineering schools',
    startPage: 148,
    endPage: 148,
    color: '#B45309',
    icon: '🎯',
  },
  {
    id: 'exams',
    title: 'Exam Guidelines',
    subtitle: 'End-semester · midterm · malpractice & conduct rules',
    startPage: 149,
    endPage: 152,
    color: '#BE123C',
    icon: '📝',
  },
  {
    id: 'contacts',
    title: 'Key Contacts & Support',
    subtitle: '23 offices · hostel · admissions · parent helpline 9900034777',
    startPage: 153,
    endPage: 155,
    color: '#374151',
    icon: '📞',
  },
];

export function pageImageUrl(page: number): string {
  return `/handbook/${page}.jpg`;
}

export function getChapterForPage(page: number): HandbookChapter | undefined {
  return CHAPTERS.find((c) => page >= c.startPage && page <= c.endPage);
}

export function getChapterProgress(page: number): number {
  return Math.round((page / TOTAL_PAGES) * 100);
}
