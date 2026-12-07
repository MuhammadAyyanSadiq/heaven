import { CAMBRIDGE_KNOWLEDGE_BASE, KnowledgeDocument } from '../data/knowledgeBase';
import { INITIAL_PAST_PAPERS } from '../data/pastPapers';
import { PastPaper } from '../types/cambridge';
import { SarangCitation } from '../types/sarang';

export interface RetrievedContext {
  citations: SarangCitation[];
  contextPromptBlock: string;
  missingResourceNotice: string;
}

const STOP_WORDS = new Set([
  'the',
  'and',
  'for',
  'with',
  'that',
  'this',
  'from',
  'what',
  'how',
  'why',
  'when',
  'where',
  'which',
  'about',
  'into',
  'briefly',
  'explain',
  'define',
  'state',
  'describe',
  'calculate',
  'find',
  'show',
  'cambridge',
  'level',
  'igcse',
  'paper',
  'question',
  'questions',
  'syllabus',
  'topic',
  'please',
  'help',
  'teach',
]);

function tokenize(text: string): string[] {
  return Array.from(
    new Set(
      text
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length >= 3 && !STOP_WORDS.has(w))
    )
  );
}

export function retrieveCambridgeContext(params: {
  query: string;
  subject?: string;
  qualification?: string;
  customDocs?: KnowledgeDocument[];
  customPapers?: PastPaper[];
  activeQuestionContext?: {
    paperCode?: string;
    questionNumber?: string;
    prompt?: string;
    markSchemeText?: string;
  };
}): RetrievedContext {
  const {
    query,
    subject,
    customDocs = [],
    customPapers = [],
    activeQuestionContext,
  } = params;

  const queryTokens = tokenize(`${query} ${subject || ''}`);
  const allDocs = [...customDocs, ...CAMBRIDGE_KNOWLEDGE_BASE];
  const allPapers = [...customPapers, ...INITIAL_PAST_PAPERS];
  const normalizedSubject = subject?.trim().toLowerCase();

  // Score Knowledge Documents
  const scoredDocs = allDocs
    .map((doc) => {
      const haystack = `${doc.subject} ${doc.syllabusCode} ${doc.topic} ${doc.title} ${doc.summary} ${doc.content} ${doc.keyDefinitions.join(' ')}`.toLowerCase();
      let score = 0;
      if (normalizedSubject && doc.subject.toLowerCase() === normalizedSubject) {
        score += 40;
      }
      for (const tok of queryTokens) {
        if (haystack.includes(tok)) score += 4;
      }
      return { doc, score };
    })
    .filter((item) => item.score >= 8)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  // Score Past Paper Questions
  const scoredQuestions: Array<{
    paper: PastPaper;
    qIndex: number;
    score: number;
  }> = [];

  for (const paper of allPapers) {
    for (let i = 0; i < paper.questions.length; i++) {
      const q = paper.questions[i];
      const haystack = `${paper.subject} ${paper.syllabusCode} ${paper.paperCode} ${paper.year} ${paper.session} ${paper.variant} ${q.topic} ${q.prompt}`.toLowerCase();
      let score = 0;
      if (normalizedSubject && paper.subject.toLowerCase() === normalizedSubject) {
        score += 30;
      }
      if (
        activeQuestionContext?.paperCode === paper.paperCode &&
        activeQuestionContext?.questionNumber === q.number
      ) {
        score += 80;
      }
      for (const tok of queryTokens) {
        if (haystack.includes(tok)) score += 3;
      }
      if (score >= 8) {
        scoredQuestions.push({ paper, qIndex: i, score });
      }
    }
  }

  scoredQuestions.sort((a, b) => b.score - a.score);
  const topQuestions = scoredQuestions.slice(0, 2);

  const citations: SarangCitation[] = [];
  const blocks: string[] = [];

  if (activeQuestionContext?.prompt) {
    blocks.push(
      `[ACTIVE WORKSPACE QUESTION]\nPaper: ${activeQuestionContext.paperCode || 'Custom/Uploaded'}\nQuestion: ${activeQuestionContext.questionNumber || 'N/A'}\nPrompt:\n${activeQuestionContext.prompt}\n${
        activeQuestionContext.markSchemeText
          ? `Verified Official Mark Scheme Points:\n${activeQuestionContext.markSchemeText}`
          : 'Official Mark Scheme Status: Not attached for this custom item (do NOT fabricate an official scheme).'
      }`
    );
  }

  for (const { doc } of scoredDocs) {
    citations.push({
      id: doc.id,
      title: doc.title,
      source: doc.verifiedSource,
      subject: doc.subject,
      syllabusCode: doc.syllabusCode,
      type: doc.resourceType,
    });

    blocks.push(
      `[KNOWLEDGE BASE RECORD: ${doc.id}]\nBoard: ${doc.board} | Qualification: ${doc.qualification} | Subject: ${doc.subject} (${doc.syllabusCode}, Syllabus ${doc.syllabusYear})\nTopic: ${doc.topic} | Type: ${doc.resourceType}\nSource: ${doc.verifiedSource}\nContent: ${doc.content}\nKey Definitions: ${doc.keyDefinitions.join(' ; ')}\nFormulas: ${doc.formulas.join(' ; ')}\nCommon Mistakes: ${doc.commonMistakes.join(' ; ')}`
    );
  }

  for (const { paper, qIndex } of topQuestions) {
    const q = paper.questions[qIndex];
    citations.push({
      id: q.id,
      title: `${paper.paperCode} Q${q.number} (${q.topic})`,
      source: `${paper.board} · ${paper.session} ${paper.year} · Variant ${paper.variant}`,
      subject: paper.subject,
      syllabusCode: paper.syllabusCode,
      type: paper.sourceStatus,
    });

    const msSummary = q.officialMarkScheme.available
      ? q.officialMarkScheme.markingPoints
          .map((p) => `${p.part} [${p.markCode}]: ${p.answer} (${p.guidance})`)
          .join(' | ')
      : 'Official mark scheme not attached.';

    blocks.push(
      `[PAST PAPER RECORD: ${paper.paperCode} Q${q.number}]\nSubject: ${paper.subject} (${paper.syllabusCode}) | ${paper.qualification} | ${paper.session} ${paper.year} | Paper ${paper.paperNumber} Variant ${paper.variant}\nTopic: ${q.topic} | Marks: ${q.marks}\nQuestion: ${q.prompt}\nOfficial Mark Scheme (${q.officialMarkScheme.sourceReference}): ${msSummary}`
    );
  }

  const missingResourceNotice =
    blocks.length === 0
      ? 'No exact matching document was found in the local verified Knowledge Base for this specific paper/query. Rely on established Cambridge syllabus principles, clearly cite syllabus boundaries if uncertain, and NEVER fabricate a specific past-paper code, year, variant, or official mark scheme.'
      : '';

  return {
    citations,
    contextPromptBlock: blocks.join('\n\n'),
    missingResourceNotice,
  };
}
