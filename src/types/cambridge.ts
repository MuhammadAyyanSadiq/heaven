export type Qualification = 'O Level' | 'IGCSE';

export type SubjectName = string;

export type ExamSession = 'May/June' | 'Oct/Nov' | 'Feb/March';

export interface QuestionSubpart {
  label: string;
  text: string;
  marks: number;
}

export interface MarkingPoint {
  part: string;
  markCode: string; // e.g., M1, A1, B1, C1
  answer: string;
  guidance: string;
  requiredTerms?: string[];
  alternativeAnswers?: string[];
}

export interface OfficialMarkScheme {
  available: boolean;
  sourceReference: string;
  totalMarks: number;
  examinerReportNote?: string;
  markingPoints: MarkingPoint[];
}

export interface AnswerSheetEntry {
  conciseAnswer: string;
  stepByStepWorking: string[];
}

export interface CambridgeQuestion {
  id: string;
  number: string;
  topic: string;
  commandWord: string;
  marks: number;
  prompt: string;
  diagramSvg?: string;
  diagramCaption?: string;
  subparts?: QuestionSubpart[];
  officialMarkScheme: OfficialMarkScheme;
  answerSheetEntry: AnswerSheetEntry;
}

export interface PastPaper {
  id: string;
  title: string;
  qualification: Qualification;
  board: string;
  subject: SubjectName;
  syllabusCode: string;
  year: number;
  session: ExamSession;
  paperNumber: string;
  variant: string;
  paperCode: string;
  durationMinutes: number;
  totalMarks: number;
  sourceStatus:
    | 'Curated Official-Format Specimen'
    | 'Authorised Upload'
    | 'Sarang AI Exam-Standard Topical Practice'
    | 'Exam-Standard Catalogue Paper';
  uploadedFileName?: string;
  pdfDataUrl?: string;
  markSchemePdfDataUrl?: string;
  questions: CambridgeQuestion[];
}

export interface AISolutionStep {
  stepNumber: number;
  stepTitle: string;
  workingMath: string;
  explanation: string;
  markTag?: string;
}

export interface AISolutionResponse {
  finalAnswer: string;
  confidence: 'high' | 'moderate' | 'uncertain' | string;
  isUncertain: boolean;
  uncertaintyNote: string;
  keyFormulas: string[];
  steps: AISolutionStep[];
  visualDiagramDescription: string;
  diagramSvg: string;
  examinerNotes: string[];
}

export interface SubjectInfo {
  name: SubjectName;
  oLevelCode: string;
  igcseCode: string;
  tagline: string;
  imagePath: string;
  topicsCount: number;
  accentHex: string;
}
