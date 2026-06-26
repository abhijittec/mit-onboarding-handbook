/**
 * UI copy and stats derived from extracted handbook JSON.
 * Uses slim meta file + small JSON slices to avoid bundling full handbook.
 */
import handbookMeta from '@/src/data/handbookMeta.json';

const { metadata, stats, programs, degreeRequirements, attendance, specializations, digitalLearning, counts } =
  handbookMeta;

export const INSTITUTION = metadata.institution;

export const HANDBOOK_STATS = {
  totalPages: metadata.totalPages,
  btechPrograms: programs.btech.length,
  dualDegreePrograms: programs.dualDegree.length,
  totalPrograms: programs.btech.length + programs.dualDegree.length,
  totalCredits: degreeRequirements.totalCredits,
  minCgpa: degreeRequirements.minCgpaForGraduation,
  minAttendance: attendance.minimumPercent,
  openElectives: counts.openElectives,
  keyContacts: counts.keyContacts,
  totalCourses: stats.totalCourses,
  schools: stats.schools,
  curriculumTracks: stats.curriculumTracks,
  cseSpecializations: specializations.computerScience,
  eeSpecializations: specializations.electronicsEngineering,
  minorTracks: stats.minorTracks,
  digitalPlatforms: digitalLearning.platforms.length,
  publishedDate: metadata.publishedDate,
};

export const BTECH_PROGRAMS = programs.btech;
export const DUAL_DEGREE_PROGRAMS = programs.dualDegree;
export const DIGITAL_PLATFORMS = digitalLearning.platforms;

export const LANDING_COPY = {
  badge: `${metadata.program} · Academic Year ${metadata.academicYear}`,
  title: 'MIT Bengaluru',
  titleAccent: 'UG Academic Handbook',
  tagline: metadata.institution.vision,
  description: `The official ${metadata.academicYear} handbook for undergraduate students at ${metadata.institution.name}. Browse all ${metadata.totalPages} pages — academic regulations, digital campus tools, school-wise curricula, open electives, exam guidelines, and key contacts.`,
  footnote: `${metadata.institution.name} · ${metadata.institution.parent} · ${metadata.academicYear}`,
  ctaPrimary: 'Open Handbook',
  ctaSecondary: 'Academic Regulations',
};

export const STAT_HIGHLIGHTS = [
  { value: String(HANDBOOK_STATS.btechPrograms), label: 'B.Tech. programs' },
  { value: String(HANDBOOK_STATS.dualDegreePrograms), label: 'Dual-degree tracks' },
  { value: String(HANDBOOK_STATS.totalCourses), label: 'Courses listed' },
  { value: String(HANDBOOK_STATS.openElectives), label: 'Open electives' },
  { value: String(HANDBOOK_STATS.totalPages), label: 'Handbook pages' },
] as const;

export const FEATURE_HIGHLIGHTS = [
  {
    title: 'Academic Regulations',
    description: `${HANDBOOK_STATS.totalCredits} credits to graduate · ${HANDBOOK_STATS.minAttendance}% minimum attendance · CGPA ${HANDBOOK_STATS.minCgpa} required · branch change, honours & minor rules`,
  },
  {
    title: 'Digital Campus',
    description: `${DIGITAL_PLATFORMS.map((p) => p.shortName).join(', ')} — timetables, marks, lecture recordings, and paperless exams`,
  },
  {
    title: 'School Curricula',
    description: `${HANDBOOK_STATS.schools} schools · ${HANDBOOK_STATS.curriculumTracks} curriculum tracks · ${HANDBOOK_STATS.cseSpecializations} CSE & ${HANDBOOK_STATS.eeSpecializations} EE specializations · ${HANDBOOK_STATS.minorTracks} minor tracks`,
  },
  {
    title: 'Student Support',
    description: `${HANDBOOK_STATS.keyContacts} key offices including admissions, hostel, academic office, and 24/7 parent helpline`,
  },
] as const;

export const READER_FEATURES = [
  {
    title: 'Official Pages',
    description: `Every page of the ${metadata.academicYear} handbook, scanned from the published PDF`,
  },
  {
    title: 'Magazine Spread',
    description: 'Two-page desktop view for comfortable reading of course tables and regulations',
  },
  {
    title: 'Chapter Navigation',
    description: 'Jump to regulations, schools, electives, exams, or contacts in one click',
  },
  {
    title: 'Mobile Ready',
    description: 'Swipe to turn pages on phone or tablet — no app install required',
  },
] as const;

export { metadata as handbookMetadata };
