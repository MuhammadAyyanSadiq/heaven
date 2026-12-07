import { PastPaper } from '../types/cambridge';
import { CataloguePaperEntry } from './completeCatalogue';
import { buildSubjectQuestionsForPaper, detectComponentKind } from './subjectQuestionBank';

const MATERIALIZED_CACHE = new Map<string, PastPaper>();

export function materializeCataloguePaper(entry: CataloguePaperEntry): PastPaper {
  if (entry.curatedPaper) {
    return entry.curatedPaper;
  }

  const cacheKey = entry.paperCode.toUpperCase();
  const cached = MATERIALIZED_CACHE.get(cacheKey);
  if (cached) {
    return cached;
  }

  const kind = detectComponentKind(entry.subject, entry.paperNumber);
  const questionCount =
    kind === 'mcq' ? 6 : kind === 'case_essay' ? 4 : kind === 'practical_atp' ? 5 : 5;

  const questions = buildSubjectQuestionsForPaper({
    idPrefix: entry.id,
    paperCode: entry.paperCode,
    subject: entry.subject,
    syllabusCode: entry.syllabusCode,
    qualification: entry.qualification,
    paperNumber: entry.paperNumber,
    topicsCovered: entry.topicsCovered,
    questionCount,
  });

  const computedMarks = questions.reduce((sum, q) => sum + (q.marks || 0), 0);

  const materialized: PastPaper = {
    id: entry.id,
    title: entry.title,
    qualification: entry.qualification,
    board: entry.board,
    subject: entry.subject,
    syllabusCode: entry.syllabusCode,
    year: entry.year,
    session: entry.session,
    paperNumber: entry.paperNumber,
    variant: entry.variant,
    paperCode: entry.paperCode,
    durationMinutes: entry.durationMinutes,
    totalMarks: computedMarks > 0 ? computedMarks : entry.totalMarks,
    sourceStatus: 'Exam-Standard Catalogue Paper',
    questions,
  };

  MATERIALIZED_CACHE.set(cacheKey, materialized);
  return materialized;
}
