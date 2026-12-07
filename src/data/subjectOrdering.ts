import { ALL_CAMBRIDGE_SUBJECTS } from './knowledgeBase';

// Core featured subjects requested by students, ordered cleanly first
export const PRIORITY_SUBJECT_NAMES = [
  'Mathematics',
  'Chemistry',
  'Physics',
  'Biology',
  'Urdu',
  'Pakistan Studies',
  'Islamiyat',
  'Business Studies',
  'Accounting',
  'Economics',
] as const;

export function getOrderedCambridgeSubjects() {
  const prioritySet = new Set<string>(PRIORITY_SUBJECT_NAMES);
  const priorityList = PRIORITY_SUBJECT_NAMES.map((name) =>
    ALL_CAMBRIDGE_SUBJECTS.find((s) => s.name === name)
  ).filter((item): item is (typeof ALL_CAMBRIDGE_SUBJECTS)[number] => Boolean(item));

  const remainingList = ALL_CAMBRIDGE_SUBJECTS.filter((s) => !prioritySet.has(s.name));

  return {
    prioritySubjects: priorityList,
    additionalSubjects: remainingList,
    allOrdered: [...priorityList, ...remainingList],
  };
}

const SUBJECT_PHOTO_MAP: Record<string, string> = {
  Mathematics: '/src/assets/images/subject_mathematics_visual_1796403345689.jpg',
  Physics: '/src/assets/images/subject_physics_visual_1796403345799.jpg',
  Chemistry: '/src/assets/images/subject_chemistry_visual_1796403346064.jpg',
  Biology: '/src/assets/images/subject_biology_visual_1796403347042.jpg',
  Urdu: '/src/assets/images/subject_urdu_calligraphy_1796474265551.jpg',
  'Pakistan Studies': '/src/assets/images/subject_pakistan_studies_1796474264767.jpg',
  Islamiyat: '/src/assets/images/subject_islamiyat_manuscript_1796474266139.jpg',
  'Business Studies': '/src/assets/images/subject_business_strategy_1796474265236.jpg',
  Accounting: '/src/assets/images/subject_accounting_ledger_1796474266989.jpg',
  Economics: '/src/assets/images/subject_economics_markets_1796474266702.jpg',
  'Computer Science': '/src/assets/images/subject_computing_modern_1796416437867.jpg',
  History: '/src/assets/images/subject_commerce_humanities_1796416437958.jpg',
};

export function getSubjectPhotoPath(subjectName: string): string | null {
  return SUBJECT_PHOTO_MAP[subjectName] || null;
}

export function getSubjectVisualPath(subjectName: string, category: string): string {
  if (SUBJECT_PHOTO_MAP[subjectName]) {
    return SUBJECT_PHOTO_MAP[subjectName];
  }
  const lower = subjectName.toLowerCase();
  if (lower.includes('physics')) {
    return '/src/assets/images/subject_physics_visual_1796403345799.jpg';
  }
  if (lower.includes('chemistry')) {
    return '/src/assets/images/subject_chemistry_visual_1796403346064.jpg';
  }
  if (lower.includes('biology') || category === 'Sciences') {
    return '/src/assets/images/subject_biology_visual_1796403347042.jpg';
  }
  if (category === 'Mathematics') {
    return '/src/assets/images/subject_mathematics_visual_1796403345689.jpg';
  }
  if (category === 'Computing') {
    return '/src/assets/images/subject_computing_modern_1796416437867.jpg';
  }
  return '/src/assets/images/subject_commerce_humanities_1796416437958.jpg';
}
