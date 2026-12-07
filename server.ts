import 'dotenv/config';
import express, { Request, Response } from 'express';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { retrieveCambridgeContext } from './src/utils/ragRetriever';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in environment secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function formatGeminiError(error: unknown): string {
  const raw = error instanceof Error ? error.message : String(error || 'Unexpected AI error.');
  if (
    raw.includes('"code":503') ||
    raw.includes('UNAVAILABLE') ||
    raw.includes('high demand')
  ) {
    return 'Sarang AI is experiencing temporary high demand from the AI service. Please try again in a few seconds.';
  }
  if (raw.includes('"code":429') || raw.includes('RESOURCE_EXHAUSTED')) {
    return 'Rate limit reached temporarily. Please wait a moment and try again.';
  }
  try {
    const parsed = JSON.parse(raw);
    if (parsed?.error?.message) return String(parsed.error.message);
  } catch {
    // not JSON
  }
  return raw;
}

function safeParseGeminiJson<T>(rawText: string | undefined, endpointLabel: string): T {
  const cleaned = (rawText ?? '')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();

  if (!cleaned) {
    throw new Error(`Sarang AI returned an empty response for ${endpointLabel}. Please try again.`);
  }

  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      try {
        return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1)) as T;
      } catch {
        // fall through
      }
    }
    throw new Error(`Unable to parse structured AI response for ${endpointLabel}. Please retry.`);
  }
}

async function withGeminiRetry<T>(fn: () => Promise<T>, maxAttempts = 3): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err: unknown) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err || '');
      const isTransient =
        msg.includes('503') ||
        msg.includes('UNAVAILABLE') ||
        msg.includes('high demand') ||
        msg.includes('429') ||
        msg.includes('RESOURCE_EXHAUSTED') ||
        msg.includes('ECONNRESET') ||
        msg.includes('ETIMEDOUT');

      if (!isTransient || attempt === maxAttempts) {
        throw err;
      }
      const delayMs = attempt === 1 ? 900 : 2200;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  throw lastError;
}

const SOLVE_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    finalAnswer: { type: Type.STRING },
    confidence: { type: Type.STRING },
    isUncertain: { type: Type.BOOLEAN },
    uncertaintyNote: { type: Type.STRING },
    keyFormulas: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    steps: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          stepNumber: { type: Type.INTEGER },
          stepTitle: { type: Type.STRING },
          workingMath: { type: Type.STRING },
          explanation: { type: Type.STRING },
          markTag: { type: Type.STRING },
        },
        required: ['stepNumber', 'stepTitle', 'workingMath', 'explanation'],
      },
    },
    visualDiagramDescription: { type: Type.STRING },
    diagramSvg: { type: Type.STRING },
    examinerNotes: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
  },
  required: [
    'finalAnswer',
    'confidence',
    'isUncertain',
    'uncertaintyNote',
    'keyFormulas',
    'steps',
    'visualDiagramDescription',
    'diagramSvg',
    'examinerNotes',
  ],
};

const MARKING_EVALUATION_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    markingSourceStatus: { type: Type.STRING },
    awardedMarks: { type: Type.INTEGER },
    totalMarks: { type: Type.INTEGER },
    earnedPoints: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          markCode: { type: Type.STRING },
          criterion: { type: Type.STRING },
          reason: { type: Type.STRING },
        },
        required: ['markCode', 'criterion', 'reason'],
      },
    },
    missingPoints: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          markCode: { type: Type.STRING },
          criterion: { type: Type.STRING },
          whatWasMissing: { type: Type.STRING },
        },
        required: ['markCode', 'criterion', 'whatWasMissing'],
      },
    },
    modelAnswer: { type: Type.STRING },
    improvementAdvice: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    detectedWeakTopic: { type: Type.STRING },
    uncertaintyFlag: { type: Type.BOOLEAN },
    uncertaintyReason: { type: Type.STRING },
  },
  required: [
    'markingSourceStatus',
    'awardedMarks',
    'totalMarks',
    'earnedPoints',
    'missingPoints',
    'modelAnswer',
    'improvementAdvice',
    'detectedWeakTopic',
    'uncertaintyFlag',
    'uncertaintyReason',
  ],
};

const PRACTICE_QUESTION_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    subject: { type: Type.STRING },
    syllabusCode: { type: Type.STRING },
    topic: { type: Type.STRING },
    marks: { type: Type.INTEGER },
    commandWord: { type: Type.STRING },
    questionPrompt: { type: Type.STRING },
    hint: { type: Type.STRING },
    expectedKeyPoints: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
  },
  required: [
    'title',
    'subject',
    'syllabusCode',
    'topic',
    'marks',
    'commandWord',
    'questionPrompt',
    'hint',
    'expectedKeyPoints',
  ],
};

const EXTRACT_PAPER_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    qualification: { type: Type.STRING },
    subject: { type: Type.STRING },
    syllabusCode: { type: Type.STRING },
    year: { type: Type.INTEGER },
    session: { type: Type.STRING },
    paperNumber: { type: Type.STRING },
    variant: { type: Type.STRING },
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          number: { type: Type.STRING },
          topic: { type: Type.STRING },
          marks: { type: Type.INTEGER },
          prompt: { type: Type.STRING },
          commandWord: { type: Type.STRING },
          subparts: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                text: { type: Type.STRING },
                marks: { type: Type.INTEGER },
              },
              required: ['label', 'text', 'marks'],
            },
          },
        },
        required: ['number', 'topic', 'marks', 'prompt'],
      },
    },
  },
  required: [
    'title',
    'qualification',
    'subject',
    'syllabusCode',
    'year',
    'session',
    'paperNumber',
    'variant',
    'questions',
  ],
};

const TOPICAL_WORKSHEET_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    paperTitle: { type: Type.STRING },
    totalMarks: { type: Type.INTEGER },
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          number: { type: Type.STRING },
          topic: { type: Type.STRING },
          commandWord: { type: Type.STRING },
          marks: { type: Type.INTEGER },
          prompt: { type: Type.STRING },
          subparts: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                text: { type: Type.STRING },
                marks: { type: Type.INTEGER },
              },
              required: ['label', 'text', 'marks'],
            },
          },
          conciseAnswer: { type: Type.STRING },
          stepByStepWorking: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: [
          'number',
          'topic',
          'commandWord',
          'marks',
          'prompt',
          'conciseAnswer',
          'stepByStepWorking',
        ],
      },
    },
  },
  required: ['paperTitle', 'totalMarks', 'questions'],
};

const TEACHING_STYLE_DIRECTIVES: Record<string, string> = {
  'Explain Simply':
    'Use warm, crystal-clear everyday language, intuitive analogies, and gentle scaffolding before introducing formal notation.',
  'Cambridge Standard':
    'Teach using the exact terminology, command-word precision, significant figures (3 s.f.), units, and depth expected by CAIE examiners.',
  'Deep Explanation':
    'Unpack the complete underlying theory, first principles, derivations, and conceptual connections across syllabus chapters.',
  'Exam Technique':
    'Focus sharply on how marks are awarded (M1/A1/B1), command words (State vs Explain vs Discuss), common examiner traps, and time management.',
  'Step-by-Step':
    'Break the problem into clearly numbered logical stages, showing every formula substitution, rearrangement, and unit conversion.',
  'Quick Revision':
    'Deliver a crisp, high-yield summary with core definitions, key formulas, and 3 high-frequency exam takeaways.',
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '25mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  // Streaming RAG-enabled SARANG AI Tutor Chat
  app.post('/api/sarang/chat', async (req: Request, res: Response) => {
    try {
      const {
        messages = [],
        subject = 'Any Cambridge Subject',
        teachingStyle = 'Cambridge Standard',
        studentProfile,
        attachments = [],
        customDocs = [],
        customPapers = [],
        activeQuestionContext,
      } = req.body ?? {};

      const latestUserMessage =
        [...messages].reverse().find((m: { role: string }) => m.role === 'user')?.content || '';

      if (!latestUserMessage && attachments.length === 0) {
        res.status(400).json({ error: 'Please enter a question or attach an image/PDF.' });
        return;
      }

      const rag = retrieveCambridgeContext({
        query: latestUserMessage,
        subject: subject === 'Any Cambridge Subject' ? undefined : subject,
        qualification: studentProfile?.qualification,
        customDocs,
        customPapers,
        activeQuestionContext,
      });

      const styleInstruction =
        TEACHING_STYLE_DIRECTIVES[teachingStyle] || TEACHING_STYLE_DIRECTIVES['Cambridge Standard'];

      const studentMemoryBlock = studentProfile
        ? `STUDENT LEARNING PROFILE:
- Name: ${studentProfile.studentName || 'Student'}
- Qualification: Cambridge ${studentProfile.qualification || 'O Level / IGCSE'}
- Current Mastery Level: ${studentProfile.level || 'Intermediate'}
- Completed Topics: ${(studentProfile.completedTopics || []).join(', ') || 'None recorded yet'}
- Weak Topics / Needs Revision: ${(studentProfile.weakTopics || []).map((w: { topic: string; subject: string; mistakesCount: number }) => `${w.subject}: ${w.topic} (${w.mistakesCount} flagged)`).join('; ') || 'None flagged yet'}
- Recent Mistakes: ${(studentProfile.recentMistakes || []).slice(-3).join(' | ') || 'None recorded yet'}`
        : '';

      const systemInstruction = `You are SARANG AI — the Advanced Cambridge O Level & IGCSE AI Teacher at Heaven (built by Founder & Master Tutor Sir Sarang Kiyani).
Personality: Brilliant, patient, deeply knowledgeable, encouraging, professional, and exceptionally skilled at teaching students from beginner to A* examination level.

SCOPE:
You teach ALL Cambridge O Level and IGCSE subjects (Mathematics 4024/0580, Additional Mathematics 4037/0606, Physics 5054/0625, Chemistry 5070/0620, Biology 5090/0610, English Language 1123/0500, Computer Science 2210/0478, ICT 0417, Accounting 7707/0452, Economics 2281/0455, Business Studies 7115/0450, Pakistan Studies 2059, Islamiyat 2058, Urdu 3247/3248/0539, and any other Cambridge subject). Never restrict yourself to a narrow list.

ACTIVE TEACHING MODE: "${teachingStyle}"
Directive: ${styleInstruction}

${studentMemoryBlock}

RETRIEVED CAMBRIDGE KNOWLEDGE & PAST PAPER CONTEXT (RAG):
${rag.contextPromptBlock || 'No exact local record matched.'}
${rag.missingResourceNotice ? `\nRAG RESOURCE NOTE: ${rag.missingResourceNotice}` : ''}

NON-NEGOTIABLE ACADEMIC INTEGRITY RULES:
1. Cite retrieved source documents, paper codes, years, variants, and question numbers whenever used (e.g., "Ref: 4024/22/M/J/24 Q1").
2. NEVER fabricate an official Cambridge marking scheme, past paper year/variant, or syllabus requirement. If an official mark scheme or source document is missing or an uploaded diagram is unclear, explicitly flag the uncertainty and advise verifying against the official Cambridge document.
3. Always distinguish clearly between Verified Official Mark Scheme points and AI Tutor teaching explanations.
4. Format mathematical equations cleanly using LaTeX ($...$ inline, $$...$$ display) and present clean structured sections, units, and significant figures.`;

      const ai = getGeminiClient();

      // Build multi-turn conversation history for Gemini
      const formattedContents = messages.map(
        (m: { role: string; content: string }, idx: number) => {
          const isLastUser = idx === messages.length - 1 && m.role === 'user';
          const parts: Array<
            { text: string } | { inlineData: { mimeType: string; data: string } }
          > = [];

          if (isLastUser && Array.isArray(attachments) && attachments.length > 0) {
            for (const att of attachments) {
              if (att.base64 && att.mimeType) {
                parts.push({
                  inlineData: {
                    mimeType: String(att.mimeType),
                    data: String(att.base64),
                  },
                });
              }
            }
          }

          parts.push({
            text:
              m.content ||
              'Please examine the attached Cambridge past paper / question image and teach me how to solve it.',
          });

          return {
            role: m.role === 'assistant' ? 'model' : 'user',
            parts,
          };
        }
      );

      let clientClosed = false;
      req.on('close', () => {
        clientClosed = true;
      });

      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');

      // Send retrieved RAG citations upfront
      res.write(`data: ${JSON.stringify({ type: 'citations', citations: rag.citations })}\n\n`);

      const stream = await withGeminiRetry(() =>
        ai.models.generateContentStream({
          model: 'gemini-4-hydrogen',
          contents: formattedContents,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
          },
        })
      );

      for await (const chunk of stream) {
        if (clientClosed || res.writableEnded) break;
        const text = chunk.text;
        if (text) {
          res.write(`data: ${JSON.stringify({ type: 'delta', text })}\n\n`);
        }
      }

      if (!clientClosed && !res.writableEnded) {
        res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
        res.end();
      }
    } catch (error: unknown) {
      const message = formatGeminiError(error);
      console.error('Error in /api/sarang/chat:', message);
      if (!res.headersSent) {
        res.status(500).json({ error: message });
      } else if (!res.writableEnded) {
        res.write(`data: ${JSON.stringify({ type: 'error', error: message })}\n\n`);
        res.end();
      }
    }
  });

  // Accurate Cambridge Answer Marking Endpoint
  app.post('/api/sarang/mark', async (req: Request, res: Response) => {
    try {
      const {
        subject,
        qualification,
        questionText,
        totalMarks,
        studentAnswer,
        officialMarkScheme,
      } = req.body ?? {};

      if (!questionText || !studentAnswer) {
        res
          .status(400)
          .json({ error: 'Both question text and student answer are required for marking.' });
        return;
      }

      const ai = getGeminiClient();
      const hasOfficialScheme =
        officialMarkScheme &&
        officialMarkScheme.available &&
        Array.isArray(officialMarkScheme.markingPoints) &&
        officialMarkScheme.markingPoints.length > 0;

      const schemeBlock = hasOfficialScheme
        ? `VERIFIED OFFICIAL MARK SCHEME (${officialMarkScheme.sourceReference}, Total ${officialMarkScheme.totalMarks} marks):\n` +
          officialMarkScheme.markingPoints
            .map(
              (pt: {
                part: string;
                markCode: string;
                answer: string;
                guidance: string;
                requiredTerms?: string[];
                alternativeAnswers?: string[];
              }) =>
                `- ${pt.part} [${pt.markCode}]: ${pt.answer} | Guidance: ${pt.guidance}${
                  pt.requiredTerms?.length ? ` | Required terms: ${pt.requiredTerms.join(', ')}` : ''
                }${pt.alternativeAnswers?.length ? ` | Accept: ${pt.alternativeAnswers.join(' / ')}` : ''}`
            )
            .join('\n')
        : 'NO OFFICIAL MARKING SCHEME ATTACHED. Perform transparent Estimated AI Marking according to standard Cambridge conventions, and set markingSourceStatus to "Estimated AI Marking (No Official Scheme Attached)".';

      const response = await withGeminiRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Qualification: ${qualification || 'O Level / IGCSE'}
Subject: ${subject || 'Cambridge Subject'}
Total Marks Available: ${totalMarks || officialMarkScheme?.totalMarks || 5}

Question:
${questionText}

${schemeBlock}

Student's Submitted Answer:
${studentAnswer}`,
          config: {
            systemInstruction: `You are SARANG AI acting as a strict yet encouraging Cambridge examiner.
Compare the student's submitted answer against the provided marking scheme (or standard Cambridge rubric if none attached).
Set "markingSourceStatus" to "${
              hasOfficialScheme
                ? 'Verified Official Mark Scheme Comparison'
                : 'Estimated AI Marking (No Official Scheme Attached)'
            }".
Never invent official mark scheme points if none were provided. Award M1/A1/B1 marks accurately, explain clearly which points earned marks, which points were missing, provide a crisp Cambridge model answer, and identify the topic for revision tracking.`,
            responseMimeType: 'application/json',
            responseSchema: MARKING_EVALUATION_SCHEMA,
            thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
          },
        })
      );

      const maxAvailableMarks = Math.max(
        1,
        Number(totalMarks || officialMarkScheme?.totalMarks || 5) || 5
      );
      const evaluation = safeParseGeminiJson<Record<string, unknown>>(
        response.text,
        'answer marking'
      );
      evaluation.markingSourceStatus = hasOfficialScheme
        ? 'Verified Official Mark Scheme Comparison'
        : 'Estimated AI Marking (No Official Scheme Attached)';
      evaluation.totalMarks = maxAvailableMarks;
      evaluation.awardedMarks = Math.max(
        0,
        Math.min(maxAvailableMarks, Math.round(Number(evaluation.awardedMarks) || 0))
      );
      if (!Array.isArray(evaluation.earnedPoints)) evaluation.earnedPoints = [];
      if (!Array.isArray(evaluation.missingPoints)) evaluation.missingPoints = [];
      if (!Array.isArray(evaluation.improvementAdvice)) evaluation.improvementAdvice = [];
      res.json({ evaluation });
    } catch (error: unknown) {
      const message = formatGeminiError(error);
      console.error('Error in /api/sarang/mark:', message);
      res.status(500).json({ error: message });
    }
  });

  // Personalised Practice Question Generator targeting weak topics
  app.post('/api/sarang/practice', async (req: Request, res: Response) => {
    try {
      const { subject, qualification, topic, level } = req.body ?? {};
      const ai = getGeminiClient();

      const response = await withGeminiRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Generate 1 original, authentic Cambridge ${qualification || 'O Level / IGCSE'} practice question for Subject: ${subject || 'Mathematics'}, Topic: ${topic || 'Core Syllabus'}, Difficulty Level: ${level || 'Intermediate'}. Label clearly as a Sarang AI personalised practice question (not a historical past paper).`,
          config: {
            systemInstruction:
              'You are SARANG AI creating a realistic Cambridge O Level / IGCSE examination-style practice question with subparts, marks, LaTeX math ($...$), a helpful hint, and expected marking criteria.',
            responseMimeType: 'application/json',
            responseSchema: PRACTICE_QUESTION_SCHEMA,
            thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
          },
        })
      );

      const practiceQuestion = safeParseGeminiJson(response.text, 'practice question');
      res.json({ practiceQuestion });
    } catch (error: unknown) {
      const message = formatGeminiError(error);
      console.error('Error in /api/sarang/practice:', message);
      res.status(500).json({ error: message });
    }
  });

  // Cambridge O Level Topical Practice Worksheet Generator
  app.post('/api/sarang/topical', async (req: Request, res: Response) => {
    try {
      const {
        subject = 'Mathematics',
        syllabusCode = '4024',
        qualification = 'O Level',
        topicName,
        keyConcepts = [],
        paperCode,
        paperNumber = 'Paper 2',
        year = 2024,
        session = 'May/June',
        questionCount = 3,
      } = req.body ?? {};

      if (!topicName && !paperCode) {
        res.status(400).json({ error: 'Provide a syllabus topic or paper reference.' });
        return;
      }

      const ai = getGeminiClient();
      const count = Math.min(Math.max(Number(questionCount) || 3, 1), 5);
      const conceptsLine =
        Array.isArray(keyConcepts) && keyConcepts.length > 0
          ? `Key syllabus concepts to assess: ${keyConcepts.join('; ')}.`
          : '';

      const prompt = paperCode
        ? `Create ${count} original, authentic Cambridge ${qualification} exam-standard practice questions modelled on ${subject} (${syllabusCode}) ${paperCode} (${session} ${year}, ${paperNumber}) covering: ${topicName}. ${conceptsLine} Clearly design these as Sarang AI exam-standard practice questions inspired by this component's syllabus topics (do NOT claim they are verbatim historical CAIE past paper text).`
        : `Create ${count} original, progressive Cambridge ${qualification} topical worksheet questions for ${subject} (${syllabusCode}), Topic: "${topicName}". ${conceptsLine} Order from foundational (2-3 marks) to challenging exam-standard multi-part question (5-8 marks).`;

      const response = await withGeminiRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: prompt,
          config: {
            systemInstruction: `You are SARANG AI creating authentic Cambridge O Level / IGCSE topical practice worksheets.
1. Use authentic CAIE command words (Calculate, State, Explain, Show that, Deduce, Evaluate, Discuss).
2. Wrap all mathematical formulas and equations in LaTeX ($...$ or $$...$$).
3. Include realistic subparts ((a), (b), (c)) whose marks sum cleanly to each question's "marks".
4. Provide accurate "conciseAnswer" and complete "stepByStepWorking" arrays for the printable answer sheet.
5. Never claim these generated questions are an official historical CAIE paper or official mark scheme.`,
            responseMimeType: 'application/json',
            responseSchema: TOPICAL_WORKSHEET_SCHEMA,
            thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
          },
        })
      );

      const worksheet = safeParseGeminiJson(response.text, 'topical worksheet');
      res.json({ worksheet });
    } catch (error: unknown) {
      const message = formatGeminiError(error);
      console.error('Error in /api/sarang/topical:', message);
      res.status(500).json({ error: message });
    }
  });

  // Individual Question Solver endpoint (structured JSON for workspace)
  app.post('/api/solve', async (req: Request, res: Response) => {
    try {
      const {
        subject,
        qualification,
        syllabusCode,
        paperLabel,
        questionNumber,
        questionText,
        marks,
        topic,
        studentAttempt,
        followUpQuestion,
        imageBase64,
        imageMimeType,
      } = req.body ?? {};

      if (!questionText && !imageBase64) {
        res.status(400).json({ error: 'Please provide a question prompt or image to solve.' });
        return;
      }

      const ai = getGeminiClient();

      const systemInstruction = `You are SARANG AI, master Cambridge O Level & IGCSE tutor at Heaven (built by Sir Sarang Kiyani).
Provide accurate, rigorous, step-by-step educational solutions tailored to Cambridge examination standards.
1. NEVER invent an answer if a diagram, graph, or value is missing—set "isUncertain": true and explain clearly in "uncertaintyNote".
2. Show full step-by-step workings, units, significant figures (3 s.f.), and exact syllabus terminology.
3. Wrap LaTeX math in $...$ or $$...$$.
4. Clearly distinguish this AI Tutor explanation from official Cambridge marking schemes.
5. Include a clean self-contained SVG in "diagramSvg" (viewBox="0 0 420 220", high-contrast sky-blue #0284c7 and slate #64748b strokes, no scripts) when visual intuition helps.`;

      const promptParts: Array<
        { text: string } | { inlineData: { mimeType: string; data: string } }
      > = [];

      if (imageBase64 && imageMimeType) {
        promptParts.push({
          inlineData: {
            mimeType: String(imageMimeType),
            data: String(imageBase64),
          },
        });
      }

      const contextText = [
        `Qualification: ${qualification || 'Cambridge O Level / IGCSE'}`,
        `Subject: ${subject || 'General'} (${syllabusCode || 'Cambridge Syllabus'})`,
        paperLabel ? `Paper Reference: ${paperLabel}` : '',
        questionNumber ? `Question: ${questionNumber}` : '',
        topic ? `Topic: ${topic}` : '',
        marks ? `Marks Available: ${marks}` : '',
        `\nQuestion Text:\n${questionText || '(See attached question image)'}`,
        studentAttempt ? `\nStudent's Working / Attempt:\n${studentAttempt}` : '',
        followUpQuestion ? `\nSpecific Student Question:\n${followUpQuestion}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      promptParts.push({ text: contextText });

      const response = await withGeminiRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: { parts: promptParts },
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema: SOLVE_RESPONSE_SCHEMA,
            thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
          },
        })
      );

      const parsed = safeParseGeminiJson(response.text, 'question solution');
      res.json({ solution: parsed });
    } catch (error: unknown) {
      const message = formatGeminiError(error);
      console.error('Error in /api/solve:', message);
      res.status(500).json({ error: message });
    }
  });

  // Authorised Paper / Resource Extraction
  app.post('/api/papers/extract', async (req: Request, res: Response) => {
    try {
      const { rawText, fileBase64, fileMimeType, fileName } = req.body ?? {};
      if (!rawText && !fileBase64) {
        res.status(400).json({ error: 'Provide extracted text or an authorised PDF/document.' });
        return;
      }

      const ai = getGeminiClient();
      const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];

      if (fileBase64 && fileMimeType) {
        parts.push({
          inlineData: {
            mimeType: String(fileMimeType),
            data: String(fileBase64),
          },
        });
      }

      parts.push({
        text: `Extract structured Cambridge past paper metadata and questions verbatim from this authorised document (${fileName || 'uploaded document'}). Do not invent questions not present in the source.\n\n${rawText || ''}`,
      });

      const response = await withGeminiRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: { parts },
          config: {
            systemInstruction:
              'Extract Cambridge O Level or IGCSE exam metadata and individual questions verbatim from the provided source. Preserve marks and subparts accurately.',
            responseMimeType: 'application/json',
            responseSchema: EXTRACT_PAPER_SCHEMA,
            thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
          },
        })
      );

      const parsed = safeParseGeminiJson(response.text, 'paper extraction');
      res.json({ extracted: parsed });
    } catch (error: unknown) {
      const message = formatGeminiError(error);
      console.error('Error in /api/papers/extract:', message);
      res.status(500).json({ error: message });
    }
  });

  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Heaven (Built by Sarang Kiyani) running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
