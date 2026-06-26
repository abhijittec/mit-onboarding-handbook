/** MIT Bengaluru UG Academic Handbook 2026-27 — Type definitions */

export interface HandbookMetadata {
  title: string;
  program: string;
  academicYear: string;
  institution: {
    name: string;
    parent: string;
    website: string;
    vision: string;
  };
  publishedDate: string;
  totalPages: number;
}

export interface TableOfContentsEntry {
  id: string;
  title: string;
  page?: number;
  children?: TableOfContentsEntry[];
}

export interface LeadershipPerson {
  name: string;
  role: string;
  email?: string;
  phone?: string;
}

export interface Leadership {
  mahe: LeadershipPerson[];
  mitBengaluru: LeadershipPerson[];
}

export interface GradeScaleEntry {
  grade: string;
  gradePoints: number;
  description?: string;
}

export interface SchoolCode {
  code: string;
  name: string;
}

export interface PromotionCredit {
  semester: number;
  minCredits: number;
  afterSemester: number;
}

export interface AcademicRegulations {
  sections: { number: string; title: string; content: string }[];
  gradeScale: GradeScaleEntry[];
  schoolCodes: SchoolCode[];
  programs: {
    btech: string[];
    dualDegree: string[];
  };
  specializations: {
    computerScience: {
      optInSemester: number;
      allotmentBasis: string;
      options: string[];
    };
    electronicsEngineering: {
      optInSemester: number;
      allotmentBasis: string;
      options: string[];
    };
  };
  degreeRequirements: {
    totalCredits: number;
    cgpaComputationCredits: number;
    minCgpaForGraduation: number;
    maxCgpa: number;
    excludedFromCgpa: string[];
    cgpaToMarksFormula: string;
  };
  promotionCredits: PromotionCredit[];
  attendance: { minimumPercent: number };
  assessment: {
    theory: { inSemester: number; endSemester: number };
    laboratory: { inSemester: number; endSemester: number };
    endSemesterMinimumPercent: number;
  };
  honours: {
    optInCgpa: number;
    maintainCgpa: number;
    totalCredits: number;
    additionalCredits: number;
  };
  minorSpecialization: {
    creditsRequired: number;
    mentionedOnTranscript: boolean;
  };
  branchChange: {
    allowedFromSemester: number;
    basis: string;
    requiresPassAllFirstYear: boolean;
    mutualChangeAllowed: boolean;
  };
  rawTextPages: number[];
}

export interface DigitalPlatform {
  id: string;
  name: string;
  url?: string;
  description: string;
  since?: string;
}

export interface SlcmFeature {
  number: number;
  feature: string;
  studentOnly?: boolean;
}

export interface DigitalLearning {
  platforms: DigitalPlatform[];
  slcmFeatures: SlcmFeature[];
}

export interface Course {
  code: string;
  name: string;
  lecture: number;
  tutorial: number;
  practical: number;
  credits: number;
  syllabus?: string | null;
}

export interface CurriculumSemester {
  label: string;
  courses: Course[];
}

export interface Curriculum {
  program: string;
  branchGroup?: string;
  semesters: Record<string, CurriculumSemester>;
}

export interface School {
  id: string;
  code: string;
  name: string;
  shortName: string;
  pageStart: number;
  description?: string;
  programs?: string[];
  firstYearCurricula?: {
    name: string;
    year: number;
    semesters: Record<string, string>;
  }[];
  courses: Course[];
}

export interface OpenElective {
  name: string;
  code: string;
  offeredTo: string[];
}

export interface MinorSpecializationTrack {
  name: string;
  courses: string[];
}

export interface MinorSpecializations {
  requirements: {
    credits: number;
    mentionedOnTranscript: boolean;
    miniProjectCode: string;
    miniProjectCredits: number;
  };
  schoolLevel: {
    school: string;
    minors: MinorSpecializationTrack[];
  }[];
  cseSpecializations: MinorSpecializationTrack[];
  programElectives: {
    cse: string[];
    ee: string[];
  };
}

export interface ExamGuidelines {
  endSemester: {
    title: string;
    rules: string[];
  };
  midterm: {
    title: string;
    duration: string;
    maxMarks: number;
    device: string;
    rules: string[];
  };
  malpractice: {
    title: string;
    acts: string[];
    tables: string[];
  };
  rawTextPages: number[];
}

export interface KeyContact {
  slNo: number;
  office: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
}

export interface Handbook {
  metadata: HandbookMetadata;
  tableOfContents: TableOfContentsEntry[];
  leadership: Leadership;
  academicRegulations: AcademicRegulations;
  digitalLearning: DigitalLearning;
  schools: School[];
  curricula: Curriculum[];
  openElectives: OpenElective[];
  minorSpecializations: MinorSpecializations;
  examGuidelines: ExamGuidelines;
  keyContacts: KeyContact[];
}
