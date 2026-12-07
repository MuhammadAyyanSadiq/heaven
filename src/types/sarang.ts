export type TeachingStyle =
  | 'Explain Simply'
  | 'Cambridge Standard'
  | 'Deep Explanation'
  | 'Exam Technique'
  | 'Step-by-Step'
  | 'Quick Revision';

export type StudentLevel = 'Foundation' | 'Intermediate' | 'A* Distinction';

export interface StudentLearningProfile {
  studentName: string;
  qualification: 'O Level' | 'IGCSE';
  level: StudentLevel;
  targetSubjects: string[];
  completedTopics: string[];
  weakTopics: Array<{
    topic: string;
    subject: string;
    mistakesCount: number;
    lastMistakeNote: string;
  }>;
  recentMistakes: string[];
  questionsSolvedCount: number;
}

export interface SarangAttachment {
  name: string;
  mimeType: string;
  base64: string;
  sizeBytes: number;
}

export interface SarangCitation {
  id: string;
  title: string;
  source: string;
  subject: string;
  syllabusCode: string;
  type: string;
}

export interface SarangChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  teachingStyle?: TeachingStyle;
  subject?: string;
  attachments?: Array<{ name: string; mimeType: string }>;
  citations?: SarangCitation[];
  contextLabel?: string;
}

export interface SarangConversation {
  id: string;
  title: string;
  subject: string;
  teachingStyle: TeachingStyle;
  updatedAt: string;
  messages: SarangChatMessage[];
}

export interface SarangMarkingEvaluation {
  markingSourceStatus:
    | 'Verified Official Mark Scheme Comparison'
    | 'Estimated AI Marking (No Official Scheme Attached)';
  awardedMarks: number;
  totalMarks: number;
  earnedPoints: Array<{
    markCode: string;
    criterion: string;
    reason: string;
  }>;
  missingPoints: Array<{
    markCode: string;
    criterion: string;
    whatWasMissing: string;
  }>;
  modelAnswer: string;
  improvementAdvice: string[];
  detectedWeakTopic: string;
  uncertaintyFlag: boolean;
  uncertaintyReason: string;
}

export interface PersonalisedPracticeQuestion {
  title: string;
  subject: string;
  syllabusCode: string;
  topic: string;
  marks: number;
  commandWord: string;
  questionPrompt: string;
  hint: string;
  expectedKeyPoints: string[];
}
