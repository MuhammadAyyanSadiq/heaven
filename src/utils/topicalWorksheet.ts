import { ExamSession, PastPaper, Qualification } from '../types/cambridge';

export interface GenerateTopicalWorksheetParams {
  subject: string;
  syllabusCode: string;
  qualification: Qualification;
  topicName: string;
  keyConcepts?: string[];
  paperCode?: string;
  paperNumber?: string;
  variant?: string;
  year?: number;
  session?: ExamSession;
  durationMinutes?: number;
  questionCount?: number;
}

interface TopicalWorksheetQuestionPayload {
  number?: string;
  topic?: string;
  commandWord?: string;
  marks?: number;
  prompt: string;
  subparts?: Array<{ label: string; text: string; marks: number }>;
  conciseAnswer?: string;
  stepByStepWorking?: string[];
}

export async function generateTopicalPracticePaper(
  params: GenerateTopicalWorksheetParams
): Promise<PastPaper> {
  const res = await fetch('/api/sarang/topical', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      subject: params.subject,
      syllabusCode: params.syllabusCode,
      qualification: params.qualification,
      topicName: params.topicName,
      keyConcepts: params.keyConcepts || [],
      paperCode: params.paperCode,
      paperNumber: params.paperNumber || 'Topical Practice',
      year: params.year || 2025,
      session: params.session || 'May/June',
      questionCount: params.questionCount || 3,
    }),
  });

  const rawText = await res.text();
  let data: {
    error?: string;
    worksheet?: {
      paperTitle?: string;
      totalMarks?: number;
      questions?: TopicalWorksheetQuestionPayload[];
    };
  } = {};
  if (rawText) {
    try {
      data = JSON.parse(rawText);
    } catch {
      if (!res.ok) {
        throw new Error('Could not generate topical worksheet.');
      }
      throw new Error('Invalid worksheet response received from Sarang AI.');
    }
  }
  if (!res.ok) {
    throw new Error(data.error || 'Could not generate topical worksheet.');
  }

  const ws = data.worksheet || {};
  const questionsRaw: TopicalWorksheetQuestionPayload[] =
    Array.isArray(ws.questions) && ws.questions.length > 0
      ? ws.questions
      : [
          {
            number: '1',
            topic: params.topicName,
            commandWord: 'Solve',
            marks: 6,
            prompt: `Explain and apply the key principles of ${params.topicName} (${params.subject} ${params.syllabusCode}${
              params.keyConcepts?.length ? `: ${params.keyConcepts.slice(0, 3).join(', ')}` : ''
            }) to a Cambridge examination scenario.`,
          },
        ];

  const questions = questionsRaw.map((q, idx) => {
    const qMarks = Number(q.marks) || 5;
    return {
      id: `topical-${Date.now()}-${idx}`,
      number: q.number || String(idx + 1),
      topic: q.topic || params.topicName,
      commandWord: q.commandWord || 'Solve',
      marks: qMarks,
      prompt:
        typeof q.prompt === 'string' && q.prompt.trim()
          ? q.prompt
          : `Answer Question ${idx + 1} on ${params.topicName}.`,
      subparts: Array.isArray(q.subparts) ? q.subparts : [],
      officialMarkScheme: {
        available: false,
        sourceReference:
          'Sarang AI Topical Practice Rubric (Not an Official CAIE Mark Scheme)',
        totalMarks: qMarks,
        markingPoints: [],
      },
      answerSheetEntry: {
        conciseAnswer:
          q.conciseAnswer || 'Click "Solve Step-by-Step" to view detailed working.',
        stepByStepWorking:
          Array.isArray(q.stepByStepWorking) && q.stepByStepWorking.length > 0
            ? q.stepByStepWorking
            : ['Solve inside the Question Workspace for complete working.'],
      },
    };
  });

  const totalMarks =
    Number(ws.totalMarks) ||
    questions.reduce((acc, item) => acc + item.marks, 0) ||
    15;

  const year = params.year || 2025;
  const session: ExamSession = params.session || 'May/June';
  const paperCode =
    params.paperCode ||
    `${params.syllabusCode}/TOP/${session === 'May/June' ? 'M/J' : 'O/N'}/${String(year).slice(-2)}`;

  return {
    id: `sarang-topical-${Date.now()}`,
    title:
      ws.paperTitle ||
      `${params.subject} (${params.syllabusCode}) — ${params.topicName}`,
    qualification: params.qualification,
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: params.subject,
    syllabusCode: params.syllabusCode,
    year,
    session,
    paperNumber: params.paperNumber || 'Topical Worksheet',
    variant: params.variant || 'Practice',
    paperCode,
    durationMinutes: params.durationMinutes || Math.max(25, totalMarks * 2),
    totalMarks,
    sourceStatus: 'Sarang AI Exam-Standard Topical Practice',
    questions,
  };
}
