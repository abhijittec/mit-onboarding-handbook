/**
 * MIT Bengaluru UG Academic Handbook 2026-27
 * Structured data extracted from the official PDF handbook.
 */

import type { Handbook } from '../types/handbook';

import handbookData from './handbook.json';
import academicRegulations from './academicRegulations.json';
import schools from './schools.json';
import openElectives from './openElectives.json';
import minorSpecializations from './minorSpecializations.json';
import keyContacts from './keyContacts.json';
import curricula from './curricula.json';

/** Full handbook document */
export const handbook = handbookData as unknown as Handbook;

/** Section-level exports for tree-shaking */
export const metadata = handbook.metadata;
export const tableOfContents = handbook.tableOfContents;
export const leadership = handbook.leadership;
export { academicRegulations };
export const digitalLearning = handbook.digitalLearning;
export { schools };
export { curricula };
export { openElectives };
export { minorSpecializations };
export const examGuidelines = handbook.examGuidelines;
export { keyContacts };

/** Lookup helpers */
export function getSchoolById(id: string) {
  return schools.find((s) => s.id === id);
}

export function getCourseByCode(code: string) {
  const normalized = code.replace(/\s/g, '').toUpperCase();
  for (const school of schools) {
    const course = school.courses.find((c) => c.code === normalized);
    if (course) return { school: school.id, course };
  }
  return undefined;
}

export function getContactByOffice(query: string) {
  const q = query.toLowerCase();
  return keyContacts.filter(
    (c) =>
      c.office.toLowerCase().includes(q) ||
      c.contactPerson?.toLowerCase().includes(q),
  );
}

export type {
  Handbook,
  Course,
  School,
  OpenElective,
  KeyContact,
  AcademicRegulations,
  MinorSpecializations,
  Curriculum,
} from '../types/handbook';
