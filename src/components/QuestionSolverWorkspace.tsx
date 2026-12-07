import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  ImagePlus,
  Loader2,
  MessageSquare,
  PenTool,
  Save,
  Send,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { SolvingModePreference, useAuth } from '../contexts/AuthContext';
import { useSarangBuddy } from '../contexts/SarangBuddyContext';
import {
  AISolutionResponse,
  CambridgeQuestion,
  PastPaper,
} from '../types/cambridge';
import { SarangMarkingEvaluation } from '../types/sarang';
import { MathText } from './MathText';
import { SarangDrawerContext } from './SarangAIDrawer';
import { ThemeToggle } from './ThemeToggle';

interface QuestionSolverWorkspaceProps {
  paper: PastPaper;
  initialQuestionIndex?: number;
  initialTimedMode?: boolean;
  initialSolvingMode?: SolvingModePreference;
  theme: 'light' | 'dark';
  onToggleTheme: (next: 'light' | 'dark') => void;
  onBackToLibrary: () => void;
  onOpenAnswerSheet: (paper: PastPaper) => void;
  onAskSarang: (context: SarangDrawerContext) => void;
  onOpenSignIn: () => void;
  onRecordMarkingResult?: (params: {
    subject: string;
    topic: string;
    awarded: number;
    total: number;
    missingSummary: string;
  }) => void;
}

function sanitizeSvg(rawSvg: string): string {
  if (!rawSvg) return '';
  return rawSvg
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?>[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|xlink:href)\s*=\s*["']\s*javascript:[^"']*["']/gi, '');
}

async function parseJsonResponse<T>(
  response: Response,
  fallbackError: string
): Promise<T> {
  const rawText = await response.text();
  let parsed: unknown = null;
  if (rawText) {
    try {
      parsed = JSON.parse(rawText);
    } catch {
      if (!response.ok) {
        throw new Error(fallbackError);
      }
      throw new Error('Received an invalid response format from the server.');
    }
  }
  if (!response.ok) {
    const errMsg =
      parsed && typeof parsed === 'object' && 'error' in parsed
        ? String((parsed as { error?: unknown }).error || fallbackError)
        : fallbackError;
    throw new Error(errMsg);
  }
  return (parsed ?? {}) as T;
}

export const QuestionSolverWorkspace: React.FC<QuestionSolverWorkspaceProps> = ({
  paper,
  initialQuestionIndex = 0,
  initialTimedMode = false,
  initialSolvingMode = 'single',
  theme,
  onToggleTheme,
  onBackToLibrary,
  onOpenAnswerSheet,
  onAskSarang,
  onOpenSignIn,
  onRecordMarkingResult,
}) => {
  const {
    user,
    emailVerified,
    profileReady,
    signingIn,
    loadPaperAttempt,
    savePaperAttempt,
  } = useAuth();
  const { notifyMarkingResult, notifySheetSaved, notifySpecialOccasion } = useSarangBuddy();
  const questionStartedAtRef = useRef<Record<string, number>>({});

  const [solvingMode, setSolvingMode] = useState<SolvingModePreference>(initialSolvingMode);
  const [currentIndex, setCurrentIndex] = useState(
    Math.min(initialQuestionIndex, Math.max(0, paper.questions.length - 1))
  );
  const [examMode, setExamMode] = useState<'practice' | 'timed'>(
    initialTimedMode ? 'timed' : 'practice'
  );
  const [secondsRemaining, setSecondsRemaining] = useState(
    paper.durationMinutes * 60
  );
  const [timerRunning, setTimerRunning] = useState(initialTimedMode);
  const [paperSubmitted, setPaperSubmitted] = useState(false);

  // Student attempts & marks keyed by question id (shared across One-by-One & Full Sheet modes)
  const [studentAttempts, setStudentAttempts] = useState<Record<string, string>>({});
  const [selfMarks, setSelfMarks] = useState<Record<string, number>>({});

  // Firestore sync status
  const [syncState, setSyncState] = useState<'idle' | 'loading' | 'saving' | 'saved'>('idle');
  const hydratedPaperRef = useRef<string | null>(null);
  const dirtyRef = useRef(false);

  // Official mark scheme reveal state keyed by question id
  const [revealedMarkSchemes, setRevealedMarkSchemes] = useState<Record<string, boolean>>({});

  // AI solutions & Sarang Marking evaluations keyed by question id
  const [aiSolutions, setAiSolutions] = useState<Record<string, AISolutionResponse>>({});
  const [markingEvaluations, setMarkingEvaluations] = useState<
    Record<string, SarangMarkingEvaluation>
  >({});
  const [solvingId, setSolvingId] = useState<string | null>(null);
  const [markingId, setMarkingId] = useState<string | null>(null);
  const [solveErrors, setSolveErrors] = useState<Record<string, string>>({});
  const [followUpInput, setFollowUpInput] = useState('');

  // Custom image upload for visual question solving
  const [customImagePreview, setCustomImagePreview] = useState<{
    base64: string;
    mimeType: string;
    name: string;
  } | null>(null);

  // Embedded PDF toggle & safe Blob URL for uploaded PDFs
  const [showSourcePdf, setShowSourcePdf] = useState(false);
  const [pdfObjectUrl, setPdfObjectUrl] = useState<string | null>(null);

  const currentQuestion: CambridgeQuestion | undefined = paper.questions[currentIndex];

  useEffect(() => {
    const raw = paper.pdfDataUrl;
    if (!raw) {
      setPdfObjectUrl(null);
      return;
    }
    if (!raw.startsWith('data:')) {
      const trimmed = raw.trim();
      const safe =
        trimmed.startsWith('blob:') ||
        trimmed.startsWith('https://') ||
        trimmed.startsWith('http://') ||
        trimmed.startsWith('/');
      setPdfObjectUrl(safe ? trimmed : null);
      return;
    }
    try {
      const [header, base64Body] = raw.split(',');
      const mimeMatch = header.match(/data:([^;]+)/);
      const mimeType = mimeMatch?.[1] || 'application/pdf';
      const binaryStr = window.atob(base64Body || '');
      const len = binaryStr.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryStr.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: mimeType });
      const blobUrl = URL.createObjectURL(blob);
      setPdfObjectUrl(blobUrl);
      return () => {
        URL.revokeObjectURL(blobUrl);
      };
    } catch {
      setPdfObjectUrl(null);
    }
  }, [paper.pdfDataUrl]);

  // Reset local view state when paper changes
  useEffect(() => {
    setCurrentIndex(
      Math.min(initialQuestionIndex, Math.max(0, paper.questions.length - 1))
    );
    setSolvingMode(initialSolvingMode);
    setExamMode(initialTimedMode ? 'timed' : 'practice');
    setTimerRunning(initialTimedMode);
    setSecondsRemaining(paper.durationMinutes * 60);
    setPaperSubmitted(false);
    setStudentAttempts({});
    setSelfMarks({});
    setRevealedMarkSchemes({});
    setAiSolutions({});
    setMarkingEvaluations({});
    setSolveErrors({});
    setFollowUpInput('');
    setCustomImagePreview(null);
    setShowSourcePdf(false);
    setSyncState('idle');
    questionStartedAtRef.current = {};
    hydratedPaperRef.current = null;
    dirtyRef.current = false;
  }, [
    paper.id,
    initialQuestionIndex,
    initialTimedMode,
    initialSolvingMode,
    paper.durationMinutes,
    paper.questions.length,
  ]);

  // Hydrate saved attempt from Firestore when authenticated user opens this paper
  useEffect(() => {
    if (!user || !profileReady) return;
    if (hydratedPaperRef.current === paper.id) return;

    let cancelled = false;
    setSyncState('loading');

    loadPaperAttempt(paper.id)
      .then((saved) => {
        if (cancelled) return;
        hydratedPaperRef.current = paper.id;
        if (saved && saved.exists) {
          if (dirtyRef.current) {
            setStudentAttempts((prev) => ({ ...saved.answers, ...prev }));
            setSelfMarks((prev) => ({ ...saved.marks, ...prev }));
            setSyncState('idle');
          } else {
            setStudentAttempts(saved.answers);
            setSelfMarks(saved.marks);
            setSyncState('saved');
            dirtyRef.current = false;
          }
        } else {
          if (!dirtyRef.current) {
            setStudentAttempts({});
            setSelfMarks({});
          }
          setSyncState('idle');
        }
      })
      .catch(() => {
        if (!cancelled) {
          hydratedPaperRef.current = paper.id;
          setSyncState('idle');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [user, profileReady, paper.id, loadPaperAttempt]);

  const persistToFirestore = useCallback(
    async (
      nextAttempts: Record<string, string>,
      nextMarks: Record<string, number>,
      nextMode: SolvingModePreference
    ) => {
      if (!user || !profileReady) return;
      setSyncState('saving');
      try {
        await savePaperAttempt({
          paperId: paper.id,
          paperCode: paper.paperCode,
          subject: paper.subject,
          preferredMode: nextMode,
          answers: nextAttempts,
          marks: nextMarks,
        });
        dirtyRef.current = false;
        setSyncState('saved');
      } catch {
        setSyncState('idle');
      }
    },
    [user, profileReady, paper.id, paper.paperCode, paper.subject, savePaperAttempt]
  );

  // Debounced background save (never fires on every keystroke)
  useEffect(() => {
    if (!user || !profileReady) return;
    if (!dirtyRef.current) return;

    const timer = window.setTimeout(() => {
      void persistToFirestore(studentAttempts, selfMarks, solvingMode);
    }, 1500);

    return () => window.clearTimeout(timer);
  }, [
    studentAttempts,
    selfMarks,
    solvingMode,
    user,
    profileReady,
    persistToFirestore,
  ]);

  useEffect(() => {
    if (!timerRunning || secondsRemaining <= 0) return;
    const interval = window.setInterval(() => {
      setSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning, secondsRemaining]);

  useEffect(() => {
    if (examMode === 'timed' && timerRunning && secondsRemaining === 0) {
      setTimerRunning(false);
      setPaperSubmitted(true);
      const totalEarned = Object.values(selfMarks).reduce((sum, v) => sum + v, 0);
      notifySpecialOccasion('timed_finish', {
        awarded: totalEarned,
        total: paper.totalMarks,
      });
      void persistToFirestore(studentAttempts, selfMarks, solvingMode);
    }
  }, [
    examMode,
    timerRunning,
    secondsRemaining,
    selfMarks,
    paper.totalMarks,
    notifySpecialOccasion,
    persistToFirestore,
    studentAttempts,
    solvingMode,
  ]);

  const formatTimer = (totalSeconds: number) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(
      secs
    ).padStart(2, '0')}`;
  };

  const buildMarkSchemeSummary = (q: CambridgeQuestion) => {
    if (!q.officialMarkScheme?.available) return '';
    return (q.officialMarkScheme.markingPoints || [])
      .map((p) => `${p.part} [${p.markCode}]: ${p.answer} (${p.guidance})`)
      .join('\n');
  };

  const handleAttemptChange = (questionId: string, value: string) => {
    if (!questionStartedAtRef.current[questionId]) {
      questionStartedAtRef.current[questionId] = Date.now();
    }
    dirtyRef.current = true;
    setStudentAttempts((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleSolveQuestionWithAI = async (
    q: CambridgeQuestion,
    customFollowUp?: string
  ) => {
    setSolvingId(q.id);
    setSolveErrors((prev) => {
      const copy = { ...prev };
      delete copy[q.id];
      return copy;
    });

    try {
      const response = await fetch('/api/solve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: paper.subject,
          qualification: paper.qualification,
          syllabusCode: paper.syllabusCode,
          paperLabel: `${paper.paperCode} (${paper.session} ${paper.year})`,
          questionNumber: `Question ${q.number}`,
          questionText: q.prompt,
          marks: q.marks,
          topic: q.topic,
          studentAttempt: studentAttempts[q.id] || '',
          followUpQuestion: customFollowUp || '',
          imageBase64: customImagePreview?.base64 || undefined,
          imageMimeType: customImagePreview?.mimeType || undefined,
        }),
      });

      const data = await parseJsonResponse<{ solution?: AISolutionResponse }>(
        response,
        'Unable to generate step-by-step solution.'
      );
      if (!data.solution) {
        throw new Error('Solution payload was empty. Please try again.');
      }

      setAiSolutions((prev) => ({
        ...prev,
        [q.id]: data.solution as AISolutionResponse,
      }));
      if (customFollowUp) {
        setFollowUpInput('');
      }
    } catch (err: unknown) {
      setSolveErrors((prev) => ({
        ...prev,
        [q.id]:
          err instanceof Error
            ? err.message
            : 'An unexpected error occurred while solving.',
      }));
    } finally {
      setSolvingId(null);
    }
  };

  const handleGradeQuestionWithSarang = async (q: CambridgeQuestion) => {
    const attempt = (studentAttempts[q.id] || '').trim();
    if (!attempt) {
      setSolveErrors((prev) => ({
        ...prev,
        [q.id]: 'Write your answer in the response box first before requesting Sarang marking.',
      }));
      return;
    }

    setMarkingId(q.id);
    setSolveErrors((prev) => {
      const copy = { ...prev };
      delete copy[q.id];
      return copy;
    });

    try {
      const res = await fetch('/api/sarang/mark', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: paper.subject,
          qualification: paper.qualification,
          questionText: q.prompt,
          totalMarks: q.marks,
          studentAnswer: attempt,
          officialMarkScheme: q.officialMarkScheme,
        }),
      });
      const data = await parseJsonResponse<{ evaluation?: SarangMarkingEvaluation }>(
        res,
        'Unable to mark answer.'
      );
      if (!data.evaluation) {
        throw new Error('Evaluation response was empty. Please try again.');
      }

      const evaluation = data.evaluation;
      setMarkingEvaluations((prev) => ({
        ...prev,
        [q.id]: evaluation,
      }));

      const awardedMarks = Math.max(
        0,
        Math.min(q.marks, Number(evaluation.awardedMarks) || 0)
      );
      const totalMarks = Number(evaluation.totalMarks) || q.marks;

      const nextMarks = {
        ...selfMarks,
        [q.id]: awardedMarks,
      };
      setSelfMarks(nextMarks);
      dirtyRef.current = true;
      void persistToFirestore(studentAttempts, nextMarks, solvingMode);

      const startedAt = questionStartedAtRef.current[q.id];
      const elapsedSeconds = startedAt ? Math.round((Date.now() - startedAt) / 1000) : 45;
      notifyMarkingResult({
        subject: paper.subject,
        awarded: awardedMarks,
        total: totalMarks,
        elapsedSeconds,
        attemptLength: attempt.length,
      });

      if (onRecordMarkingResult) {
        onRecordMarkingResult({
          subject: paper.subject,
          topic: evaluation.detectedWeakTopic || q.topic,
          awarded: awardedMarks,
          total: totalMarks,
          missingSummary:
            evaluation.missingPoints?.[0]?.whatWasMissing ||
            evaluation.improvementAdvice?.[0] ||
            '',
        });
      }
    } catch (err: unknown) {
      setSolveErrors((prev) => ({
        ...prev,
        [q.id]: err instanceof Error ? err.message : 'Marking failed.',
      }));
    } finally {
      setMarkingId(null);
    }
  };

  const handleImageAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      if (currentQuestion) {
        setSolveErrors((prev) => ({
          ...prev,
          [currentQuestion.id]: 'Please select an image smaller than 8 MB.',
        }));
      }
      return;
    }
    const lower = file.name.toLowerCase();
    const rawType = (file.type || '').toLowerCase();
    const resolvedMime =
      rawType === 'image/jpg'
        ? 'image/jpeg'
        : ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/heic', 'image/heif'].includes(
            rawType
          )
        ? rawType
        : lower.endsWith('.jpg') || lower.endsWith('.jpeg')
        ? 'image/jpeg'
        : lower.endsWith('.webp')
        ? 'image/webp'
        : lower.endsWith('.gif')
        ? 'image/gif'
        : lower.endsWith('.png')
        ? 'image/png'
        : '';
    if (!resolvedMime) {
      if (currentQuestion) {
        setSolveErrors((prev) => ({
          ...prev,
          [currentQuestion.id]: 'Please select a PNG, JPEG, WEBP, or GIF image.',
        }));
      }
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const base64 = result.split(',')[1] || '';
      if (!base64) return;
      setCustomImagePreview({
        base64,
        mimeType: resolvedMime,
        name: file.name,
      });
    };
    reader.onerror = () => {
      if (currentQuestion) {
        setSolveErrors((prev) => ({
          ...prev,
          [currentQuestion.id]: 'Could not read the selected image file.',
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleMarkingSchemeFor = (qId: string) => {
    setRevealedMarkSchemes((prev) => ({
      ...prev,
      [qId]: !prev[qId],
    }));
  };

  const handleSwitchSolvingMode = (nextMode: SolvingModePreference) => {
    setSolvingMode(nextMode);
    if (dirtyRef.current) {
      void persistToFirestore(studentAttempts, selfMarks, nextMode);
    }
  };

  const totalSelfScored = Object.values(selfMarks).reduce((sum, v) => sum + v, 0);
  const attemptedCount = paper.questions.filter((q) =>
    Boolean(studentAttempts[q.id]?.trim())
  ).length;

  if (!currentQuestion) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <p className="text-slate-600 dark:text-slate-300">
          This paper currently has no structured questions extracted.
        </p>
        <button
          type="button"
          onClick={onBackToLibrary}
          className="px-4 py-2 rounded-lg bg-sky-600 text-white text-sm font-semibold cursor-pointer"
        >
          Back to Past Paper Library
        </button>
      </div>
    );
  }

  const renderOfficialMarkSchemeBox = (q: CambridgeQuestion) => (
    <div className="surface-glass-card rounded-2xl border border-slate-300/90 dark:border-slate-700/90 p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-semibold text-slate-900 dark:text-white">
            Official Cambridge Marking Scheme · Q{q.number}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {q.officialMarkScheme.sourceReference}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono-tabular text-xs font-semibold text-slate-800 dark:text-slate-200">
            Total: {q.officialMarkScheme.totalMarks} Marks
          </span>
          <button
            type="button"
            onClick={() =>
              onAskSarang({
                title: `Mark Scheme · ${paper.paperCode} Q${q.number}`,
                subject: paper.subject,
                paperCode: paper.paperCode,
                questionNumber: q.number,
                prompt: q.prompt,
                markSchemeText: buildMarkSchemeSummary(q),
                initialUserQuestion:
                  'Explain how each M1, A1, and B1 mark in this official marking scheme is awarded and what common student wording loses marks.',
              })
            }
            className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
          >
            Ask Sarang about scheme
          </button>
        </div>
      </div>

      {!q.officialMarkScheme.available ? (
        <div className="space-y-4">
          <div className="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30 p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="text-sm text-amber-900 dark:text-amber-200 space-y-1">
              <p className="font-semibold">
                Official Marking Scheme Not Attached for This Document
              </p>
              <p className="text-xs leading-relaxed">
                Official Cambridge marking schemes are strictly separated from practice solutions.
                Attach the authorised CAIE Mark Scheme PDF to replace this study rubric, or review
                the worked practice key below.
              </p>
            </div>
          </div>

          {(q.answerSheetEntry?.stepByStepWorking?.length || 0) > 0 && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                  Worked Practice Solution Key (Non-Official)
                </p>
                <span className="text-xs font-mono-tabular font-semibold text-slate-600 dark:text-slate-300">
                  [{q.marks}m]
                </span>
              </div>
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1.5">
                  Final Answer:
                </span>
                <MathText text={q.answerSheetEntry?.conciseAnswer || 'See steps below.'} />
              </div>
              <div className="space-y-1.5 pt-1 border-t border-slate-200/80 dark:border-slate-800">
                {(q.answerSheetEntry?.stepByStepWorking || []).map((step, sIdx) => (
                  <div key={sIdx} className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                    <MathText text={step} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <th className="py-2 pr-3 font-medium">Part</th>
                  <th className="py-2 px-3 font-medium">Marks</th>
                  <th className="py-2 px-3 font-medium">Accepted Answer &amp; Method</th>
                  <th className="py-2 pl-3 font-medium">Examiner Guidance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {(q.officialMarkScheme.markingPoints || []).map((pt, idx) => (
                  <tr key={idx} className="align-top">
                    <td className="py-2.5 pr-3 font-mono-tabular text-xs font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {pt.part}
                    </td>
                    <td className="py-2.5 px-3 font-mono-tabular text-xs font-semibold text-sky-700 dark:text-sky-400 whitespace-nowrap">
                      {pt.markCode}
                    </td>
                    <td className="py-2.5 px-3 text-slate-900 dark:text-slate-100">
                      <MathText text={pt.answer} />
                      {pt.requiredTerms && pt.requiredTerms.length > 0 && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          Required terminology:{' '}
                          <span className="font-medium text-slate-800 dark:text-slate-200 underline decoration-sky-500/60">
                            {pt.requiredTerms.join(', ')}
                          </span>
                        </p>
                      )}
                      {pt.alternativeAnswers && pt.alternativeAnswers.length > 0 && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          Also accept: {pt.alternativeAnswers.join(' / ')}
                        </p>
                      )}
                    </td>
                    <td className="py-2.5 pl-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {pt.guidance}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {q.officialMarkScheme.examinerReportNote && (
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              <span className="font-semibold text-slate-900 dark:text-white">
                Examiner Note:{' '}
              </span>
              {q.officialMarkScheme.examinerReportNote}
            </div>
          )}
        </>
      )}
    </div>
  );

  const renderMarkingEvalBox = (evalItem: SarangMarkingEvaluation) => {
    const earnedPoints = Array.isArray(evalItem.earnedPoints) ? evalItem.earnedPoints : [];
    const missingPoints = Array.isArray(evalItem.missingPoints) ? evalItem.missingPoints : [];
    const improvementAdvice = Array.isArray(evalItem.improvementAdvice)
      ? evalItem.improvementAdvice
      : [];

    return (
      <div className="rounded-2xl border border-sky-200 dark:border-sky-800/80 bg-white dark:bg-[#0D172B] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
              {evalItem.markingSourceStatus}
            </p>
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mt-0.5">
              Sarang AI Answer Evaluation
            </h3>
          </div>
          <div className="text-right">
            <span className="font-mono-tabular text-2xl font-bold text-slate-900 dark:text-white">
              {evalItem.awardedMarks ?? 0} / {evalItem.totalMarks ?? 0}
            </span>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Marks Awarded</p>
          </div>
        </div>

        {evalItem.uncertaintyFlag && (
          <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-3 text-xs text-amber-900 dark:text-amber-200">
            {evalItem.uncertaintyReason}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 space-y-2">
            <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Points Earning Marks</span>
            </p>
            {earnedPoints.length === 0 ? (
              <p className="text-xs text-slate-600 dark:text-slate-300">
                No criterion met yet—review the model answer below.
              </p>
            ) : (
              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-200">
                {earnedPoints.map((ep, idx) => (
                  <li key={idx}>
                    <span className="font-mono-tabular font-semibold text-emerald-700 dark:text-emerald-400">
                      [{ep.markCode}]
                    </span>{' '}
                    <span className="font-medium">{ep.criterion}</span> — {ep.reason}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/20 p-4 space-y-2">
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
              <XCircle className="w-4 h-4" />
              <span>Missing Marking Points</span>
            </p>
            {missingPoints.length === 0 ? (
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Full marks achieved across all criteria.
              </p>
            ) : (
              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-200">
                {missingPoints.map((mp, idx) => (
                  <li key={idx}>
                    <span className="font-mono-tabular font-semibold text-amber-700 dark:text-amber-400">
                      [{mp.markCode}]
                    </span>{' '}
                    <span className="font-medium">{mp.criterion}</span> — {mp.whatWasMissing}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4 space-y-1.5">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Cambridge Model Answer
          </p>
          <div className="text-sm text-slate-900 dark:text-slate-100">
            <MathText text={evalItem.modelAnswer || ''} />
          </div>
        </div>

        {improvementAdvice.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Sarang’s Improvement Advice
            </p>
            <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600 dark:text-slate-300">
              {improvementAdvice.map((adv, idx) => (
                <li key={idx}>{adv}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  };

  const renderAISolutionDetails = (q: CambridgeQuestion, sol: AISolutionResponse) => (
    <div className="space-y-5">
      <div className="rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between gap-2">
        <span>
          <strong className="text-slate-900 dark:text-white">
            Sarang AI Tutor Explanation:
          </strong>{' '}
          Verify against Official Marking Scheme before self-grading.
        </span>
        <span className="font-mono-tabular text-sky-700 dark:text-sky-400 shrink-0">
          Confidence: {sol.confidence}
        </span>
      </div>

      {sol.isUncertain && (
        <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs text-amber-900 dark:text-amber-200">
            <p className="font-semibold text-sm">Source Verification Recommended</p>
            <p className="leading-relaxed">
              {sol.uncertaintyNote ||
                'Some visual or numerical data from the original source may be incomplete.'}
            </p>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-sky-200 dark:border-sky-800/80 bg-sky-50/70 dark:bg-sky-950/40 p-4 space-y-1.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-sky-800 dark:text-sky-300">
          <CheckCircle2 className="w-4 h-4" />
          <span>Final Answer</span>
        </div>
        <div className="text-base font-semibold text-slate-900 dark:text-white">
          <MathText text={sol.finalAnswer} />
        </div>
      </div>

      {sol.keyFormulas && sol.keyFormulas.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Relevant Formulas &amp; Principles
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {sol.keyFormulas.map((formula, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 px-3.5 py-2 text-sm text-slate-800 dark:text-slate-100"
              >
                <MathText text={formula} />
              </div>
            ))}
          </div>
        </div>
      )}

      {(sol.diagramSvg || sol.visualDiagramDescription) && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-4 space-y-2">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Visual Explanation
          </p>
          {sol.diagramSvg && (
            <div
              className="max-w-md mx-auto bg-white dark:bg-slate-100 text-slate-900 rounded-xl p-3.5 border border-slate-200/90 dark:border-slate-700 shadow-xs"
              dangerouslySetInnerHTML={{
                __html: sanitizeSvg(sol.diagramSvg),
              }}
            />
          )}
          {sol.visualDiagramDescription && (
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {sol.visualDiagramDescription}
            </p>
          )}
        </div>
      )}

      <div className="space-y-3">
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Step-by-Step Working
        </p>
        <div className="space-y-3">
          {(sol.steps || []).map((step, idx) => (
            <div
              key={step.stepNumber ?? idx}
              className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {step.stepNumber ?? idx + 1}. {step.stepTitle}
                </p>
                {step.markTag && (
                  <span className="text-xs font-mono-tabular text-sky-700 dark:text-sky-400">
                    {step.markTag}
                  </span>
                )}
              </div>
              {step.workingMath && (
                <div className="rounded-lg bg-slate-50 dark:bg-slate-900/80 px-3 py-2 text-sm text-slate-900 dark:text-slate-100">
                  <MathText text={step.workingMath} />
                </div>
              )}
              <div className="text-sm text-slate-600 dark:text-slate-300">
                <MathText text={step.explanation || ''} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {sol.examinerNotes && sol.examinerNotes.length > 0 && (
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Cambridge Examination Standards
          </p>
          <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
            {sol.examinerNotes.map((note, idx) => (
              <li key={idx} className="leading-relaxed">
                <MathText text={note} />
              </li>
            ))}
          </ul>
        </div>
      )}

      {solvingMode === 'single' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (followUpInput.trim()) {
              void handleSolveQuestionWithAI(q, followUpInput.trim());
            }
          }}
          className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2"
        >
          <input
            type="text"
            value={followUpInput}
            onChange={(e) => setFollowUpInput(e.target.value)}
            placeholder="Ask Sarang a follow-up about any step, unit, or formula..."
            className="flex-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <button
            type="submit"
            disabled={solvingId === q.id || !followUpInput.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 dark:bg-sky-500 text-white dark:text-slate-950 text-xs font-semibold disabled:opacity-40 cursor-pointer whitespace-nowrap"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Ask Tutor</span>
          </button>
        </form>
      )}
    </div>
  );

  if (!currentQuestion) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-4">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          This paper currently has no loaded questions.
        </p>
        <button
          type="button"
          onClick={onBackToLibrary}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#064E3B] dark:bg-sky-500 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Papers</span>
        </button>
      </section>
    );
  }

  const isMarkSchemeVisible = Boolean(revealedMarkSchemes[currentQuestion.id]);
  const aiSolution = aiSolutions[currentQuestion.id];
  const markingEval = markingEvaluations[currentQuestion.id];
  const isSolving = solvingId === currentQuestion.id;
  const isMarking = markingId === currentQuestion.id;
  const currentError = solveErrors[currentQuestion.id];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Workspace Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1">
          <button
            type="button"
            onClick={onBackToLibrary}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#064E3B] dark:text-sky-400 hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Papers</span>
          </button>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">
            {paper.subject} — {paper.paperNumber}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <span className="font-mono-tabular font-medium text-slate-700 dark:text-slate-300">
              {paper.paperCode}
            </span>
            <span aria-hidden="true">·</span>
            <span>Cambridge {paper.qualification}</span>
            <span aria-hidden="true">·</span>
            <span>
              {paper.session} {paper.year}
            </span>
            <span aria-hidden="true">·</span>
            <span>Variant {paper.variant}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{paper.totalMarks} Marks</span>
            {user && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#064E3B] dark:text-emerald-400">
                  {!emailVerified ? (
                    <button
                      type="button"
                      onClick={onOpenSignIn}
                      className="text-amber-600 dark:text-amber-300 underline cursor-pointer"
                    >
                      Verify email to sync
                    </button>
                  ) : syncState === 'saving' ? (
                    <>
                      <Loader2 className="w-3 h-3 animate-spin" />
                      <span>Saving progress...</span>
                    </>
                  ) : syncState === 'loading' ? (
                    <>
                      <Loader2 className="w-3 h-3 animate-spin" />
                      <span>Loading saved sheet...</span>
                    </>
                  ) : syncState === 'saved' ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Saved to Heaven</span>
                    </>
                  ) : (
                    <span>Sync ready</span>
                  )}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Dual Mode Switch: One Question at a Time vs Full Paper Sheet */}
          <div
            role="group"
            aria-label="Choose solving layout"
            className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          >
            <button
              type="button"
              onClick={() => handleSwitchSolvingMode('single')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                solvingMode === 'single'
                  ? 'bg-[#064E3B] text-white dark:bg-sky-500 dark:text-slate-950 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>One Question at a Time</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchSolvingMode('sheet')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                solvingMode === 'sheet'
                  ? 'bg-[#064E3B] text-white dark:bg-sky-500 dark:text-slate-950 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Full Paper Sheet</span>
            </button>
          </div>

          {/* Guided vs Timed Exam Switch */}
          <div className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => {
                setExamMode('practice');
                setTimerRunning(false);
              }}
              className={`px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                examMode === 'practice'
                  ? 'bg-white dark:bg-[#0B1324] text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Guided
            </button>
            <button
              type="button"
              onClick={() => {
                setExamMode('timed');
                setTimerRunning(true);
              }}
              className={`px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                examMode === 'timed'
                  ? 'bg-white dark:bg-[#0B1324] text-sky-700 dark:text-sky-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Timed
            </button>
          </div>

          {examMode === 'timed' && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-sky-200 dark:border-sky-800/70 bg-sky-50/70 dark:bg-sky-950/40 text-sky-800 dark:text-sky-200 text-xs font-mono-tabular">
              <Clock className="w-3.5 h-3.5" />
              <span>{formatTimer(secondsRemaining)}</span>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="underline font-sans font-medium ml-1 cursor-pointer"
              >
                {timerRunning ? 'Pause' : 'Resume'}
              </button>
            </div>
          )}

          {user && (
            <button
              type="button"
              onClick={() => void persistToFirestore(studentAttempts, selfMarks, solvingMode)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-[#064E3B] cursor-pointer whitespace-nowrap"
            >
              <Save className="w-3.5 h-3.5 text-[#064E3B] dark:text-emerald-400" />
              <span>Save Progress</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onOpenAnswerSheet(paper)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
            <span>Answer Key Sheet</span>
          </button>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />
        </div>
      </div>

      {/* Optional Uploaded PDF Drawer */}
      {paper.pdfDataUrl && (
        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={() => setShowSourcePdf((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
            <span>{showSourcePdf ? 'Hide Source PDF' : 'View Uploaded PDF'}</span>
          </button>
        </div>
      )}

      {showSourcePdf && paper.pdfDataUrl && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-900">
          <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>Authorised Source Document: {paper.uploadedFileName || paper.paperCode}</span>
            <a
              href={pdfObjectUrl || paper.pdfDataUrl}
              download={paper.uploadedFileName || `${paper.paperCode}.pdf`}
              className="text-sky-600 dark:text-sky-400 font-semibold hover:underline"
            >
              Download PDF
            </a>
          </div>
          {pdfObjectUrl ? (
            <object
              data={pdfObjectUrl}
              type="application/pdf"
              aria-label={`Source PDF for ${paper.paperCode}`}
              className="w-full h-[540px] bg-white"
            >
              <iframe
                src={pdfObjectUrl}
                title={`Source PDF for ${paper.paperCode}`}
                className="w-full h-[540px] bg-white"
              />
            </object>
          ) : (
            <div className="p-8 text-center text-xs text-slate-500">
              Preview unavailable in this browser — use Download PDF above.
            </div>
          )}
        </div>
      )}

      {/* ==========================================================================
          MODE A: FULL PAPER SHEET MODE (Solve all questions together on one sheet)
         ========================================================================== */}
      {solvingMode === 'sheet' && (
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Interactive Sheet Cover Header */}
          <div className="surface-glass-card rounded-2xl border border-slate-200/90 dark:border-slate-800/90 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#064E3B] dark:text-emerald-400">
                  Heaven Interactive Examination Sheet · {paper.paperCode}
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white">
                  Write Solutions Directly on the Sheet ({paper.questions.length} Questions)
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Type your full working under each question, grade individual questions with Sarang
                  AI, or switch to One Question at a Time anytime without losing your answers.
                </p>
              </div>
              <div className="flex items-center gap-6 text-right">
                <div>
                  <p className="font-mono-tabular text-xl font-bold text-slate-900 dark:text-white">
                    {attemptedCount} / {paper.questions.length}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Attempted</p>
                </div>
                <div>
                  <p className="font-mono-tabular text-xl font-bold text-[#064E3B] dark:text-emerald-400">
                    {totalSelfScored} / {paper.totalMarks}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Marks Earned</p>
                </div>
              </div>
            </div>

            {/* Live Completion & Score Progress Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800/80">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>Questions Attempted</span>
                  <span className="font-mono-tabular font-semibold text-slate-800 dark:text-slate-200">
                    {paper.questions.length > 0
                      ? Math.round((attemptedCount / paper.questions.length) * 100)
                      : 0}
                    %
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#064E3B] to-sky-500 dark:from-sky-500 dark:to-emerald-400 transition-all duration-300"
                    style={{
                      width: `${
                        paper.questions.length > 0
                          ? Math.min(100, Math.round((attemptedCount / paper.questions.length) * 100))
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>Marks Progress</span>
                  <span className="font-mono-tabular font-semibold text-[#064E3B] dark:text-emerald-400">
                    {paper.totalMarks > 0
                      ? Math.round((totalSelfScored / paper.totalMarks) * 100)
                      : 0}
                    %
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-amber-500 dark:from-emerald-400 dark:to-amber-300 transition-all duration-300"
                    style={{
                      width: `${
                        paper.totalMarks > 0
                          ? Math.min(100, Math.round((totalSelfScored / paper.totalMarks) * 100))
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* All Questions Sequentially on the Sheet */}
          <div className="space-y-8">
            {paper.questions.map((q, qIdx) => {
              const qSolution = aiSolutions[q.id];
              const qEval = markingEvaluations[q.id];
              const qSchemeVisible = Boolean(revealedMarkSchemes[q.id]);
              const qSolving = solvingId === q.id;
              const qMarking = markingId === q.id;
              const qError = solveErrors[q.id];

              return (
                <article
                  key={q.id}
                  className="surface-glass-card rounded-2xl border border-slate-200/90 dark:border-slate-800/90 p-6 sm:p-8 space-y-5"
                >
                  {/* Question Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                    <div>
                      <p className="text-xs font-semibold text-[#064E3B] dark:text-sky-400">
                        Question {q.number} · {q.topic}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Command word: {q.commandWord}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      {selfMarks[q.id] !== undefined && (
                        <span className="font-mono-tabular text-xs font-semibold text-[#064E3B] dark:text-emerald-400">
                          Scored {selfMarks[q.id]} / {q.marks}
                        </span>
                      )}
                      <span className="font-mono-tabular text-sm font-semibold text-slate-900 dark:text-white">
                        [{q.marks} marks]
                      </span>
                    </div>
                  </div>

                  {/* Prompt + Diagram + Subparts */}
                  <div className="text-[15px] text-slate-800 dark:text-slate-100">
                    <MathText text={q.prompt} />
                  </div>

                  {q.diagramSvg && (
                    <figure className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/70 p-4 space-y-2.5">
                      <div
                        className="max-w-md mx-auto bg-white dark:bg-slate-100 text-slate-900 rounded-lg p-3 border border-slate-200/80 dark:border-slate-700 shadow-xs"
                        dangerouslySetInnerHTML={{ __html: sanitizeSvg(q.diagramSvg) }}
                      />
                      {q.diagramCaption && (
                        <figcaption className="text-center text-xs text-slate-500 dark:text-slate-400">
                          {q.diagramCaption}
                        </figcaption>
                      )}
                    </figure>
                  )}

                  {q.subparts && q.subparts.length > 0 && (
                    <div className="rounded-xl bg-slate-50/70 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 p-4 divide-y divide-slate-200/70 dark:divide-slate-800">
                      {q.subparts.map((sp) => (
                        <div
                          key={sp.label}
                          className="py-2 first:pt-0 last:pb-0 flex items-start justify-between gap-4 text-sm"
                        >
                          <div className="flex items-start gap-2 text-slate-700 dark:text-slate-200">
                            <span className="font-mono-tabular font-semibold text-sky-700 dark:text-sky-400">
                              {sp.label}
                            </span>
                            <MathText text={sp.text} />
                          </div>
                          <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400 shrink-0">
                            [{sp.marks}]
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Sheet Answer Writing Area */}
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor={`sheet-attempt-${q.id}`}
                        className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        Your Written Solution on Sheet — Question {q.number}
                      </label>
                      {examMode === 'timed' && (
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                          <span>Self Score:</span>
                          <input
                            type="number"
                            min={0}
                            max={q.marks}
                            value={selfMarks[q.id] ?? 0}
                            onChange={(e) => {
                              const val = Math.max(
                                0,
                                Math.min(q.marks, Number(e.target.value) || 0)
                              );
                              dirtyRef.current = true;
                              setSelfMarks((prev) => ({ ...prev, [q.id]: val }));
                            }}
                            className="w-14 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-1.5 py-0.5 text-xs font-mono-tabular text-center"
                          />
                          <span className="font-mono-tabular">/ {q.marks}</span>
                        </div>
                      )}
                    </div>

                    <textarea
                      id={`sheet-attempt-${q.id}`}
                      rows={5}
                      value={studentAttempts[q.id] || ''}
                      onChange={(e) => handleAttemptChange(q.id, e.target.value)}
                      onBlur={() => {
                        if (dirtyRef.current) {
                          void persistToFirestore(studentAttempts, selfMarks, solvingMode);
                        }
                      }}
                      placeholder={`Write your working, formulas, substitutions, or full answer for Q${q.number} right here on the sheet...`}
                      className="sheet-paper-surface w-full rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#064E3B] dark:focus:ring-sky-500"
                    />
                  </div>

                  {/* Per-Question Sheet Actions */}
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      disabled={qMarking}
                      onClick={() => void handleGradeQuestionWithSarang(q)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#064E3B] hover:bg-[#053F30] dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer disabled:opacity-60 whitespace-nowrap"
                    >
                      {qMarking ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Award className="w-3.5 h-3.5" />
                      )}
                      <span>{qMarking ? 'Marking...' : 'Mark My Answer'}</span>
                    </button>

                    <button
                      type="button"
                      disabled={qSolving}
                      onClick={() => void handleSolveQuestionWithAI(q)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-sky-300 dark:border-sky-700 bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-200 hover:bg-sky-100 dark:hover:bg-sky-950 text-xs font-semibold cursor-pointer disabled:opacity-60 whitespace-nowrap"
                    >
                      {qSolving ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <PenTool className="w-3.5 h-3.5" />
                      )}
                      <span>{qSolving ? 'Solving...' : 'Solve Step-by-Step'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleMarkingSchemeFor(q.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                        qSchemeVisible
                          ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-950 dark:border-white'
                          : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border-slate-300 dark:border-slate-700 hover:border-sky-500'
                      }`}
                    >
                      <FileCheck2 className="w-3.5 h-3.5" />
                      <span>{qSchemeVisible ? 'Hide Mark Scheme' : 'VIEW MARKING SCHEME'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setCurrentIndex(qIdx);
                        handleSwitchSolvingMode('single');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer whitespace-nowrap"
                    >
                      <span>Open Q{q.number} Solo →</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onAskSarang({
                          title: `${paper.paperCode} · Question ${q.number}`,
                          subject: paper.subject,
                          paperCode: paper.paperCode,
                          questionNumber: q.number,
                          prompt: q.prompt,
                          markSchemeText: buildMarkSchemeSummary(q),
                        })
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-xs font-semibold text-sky-700 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/50 cursor-pointer whitespace-nowrap ml-auto"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Ask Sarang</span>
                    </button>
                  </div>

                  {qError && (
                    <div className="rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 p-3.5 text-xs text-red-700 dark:text-red-200">
                      {qError}
                    </div>
                  )}

                  {qSchemeVisible && renderOfficialMarkSchemeBox(q)}
                  {qEval && renderMarkingEvalBox(qEval)}
                  {qSolution && (
                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 p-5">
                      {renderAISolutionDetails(q, qSolution)}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Bottom Sheet Summary & Finish Bar */}
          <div className="surface-glass-card rounded-2xl border border-slate-200/90 dark:border-slate-800/90 p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Sheet Progress: {attemptedCount} of {paper.questions.length} questions answered ·{' '}
                <span className="font-mono-tabular text-[#064E3B] dark:text-emerald-400">
                  {totalSelfScored} / {paper.totalMarks} marks
                </span>
              </p>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {user && emailVerified ? (
                  'Your written solutions and marks are synced to Heaven.'
                ) : user && !emailVerified ? (
                  <span>
                    Verify your email to sync across devices.{' '}
                    <button
                      type="button"
                      onClick={onOpenSignIn}
                      className="font-semibold text-[#064E3B] dark:text-sky-400 underline cursor-pointer"
                    >
                      Verify Email
                    </button>
                  </span>
                ) : (
                  <span>
                    Practising offline in Heaven.{' '}
                    <button
                      type="button"
                      disabled={signingIn}
                      onClick={onOpenSignIn}
                      className="font-semibold text-[#064E3B] dark:text-sky-400 underline cursor-pointer disabled:opacity-50"
                    >
                      {signingIn ? 'Signing in to Heaven...' : 'Sign in to Heaven'}
                    </button>{' '}
                    to save answers across devices.
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setPaperSubmitted(true);
                  notifySheetSaved(attemptedCount, paper.questions.length);
                  void persistToFirestore(studentAttempts, selfMarks, solvingMode);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#064E3B] hover:bg-[#053F30] dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save &amp; Record Sheet</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenAnswerSheet(paper)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-100 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                <span>Open Official Answer Key</span>
              </button>
            </div>
          </div>

          {paperSubmitted && (
            <div className="rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-4 text-xs text-emerald-900 dark:text-emerald-200 flex items-center justify-between gap-3">
              <span>
                Sheet recorded ({attemptedCount}/{paper.questions.length} questions answered ·{' '}
                {totalSelfScored}/{paper.totalMarks} marks).
              </span>
              <button
                type="button"
                onClick={() => onOpenAnswerSheet(paper)}
                className="font-semibold underline cursor-pointer"
              >
                View Printable Answer Sheet →
              </button>
            </div>
          )}
        </div>
      )}

      {/* ==========================================================================
          MODE B: ONE QUESTION AT A TIME (Focused Question-by-Question Workspace)
         ========================================================================== */}
      {solvingMode === 'single' && (
        <>
          {/* Question Number Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">
                Questions:
              </span>
              {paper.questions.map((q, idx) => {
                const active = idx === currentIndex;
                const hasAttempt = Boolean(studentAttempts[q.id]?.trim());
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono-tabular font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#064E3B] text-white dark:bg-sky-500 dark:text-slate-950'
                        : hasAttempt
                        ? 'bg-emerald-50 dark:bg-sky-950/60 text-[#064E3B] dark:text-sky-300 border border-emerald-200 dark:border-sky-800'
                        : 'bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    Q{q.number} · {q.marks}m
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleSwitchSolvingMode('sheet')}
              className="text-xs font-semibold text-[#064E3B] dark:text-emerald-400 hover:underline cursor-pointer"
            >
              Switch to Full Paper Sheet View →
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Question Statement & Student Working */}
            <div className="lg:col-span-5 space-y-6">
              <div className="surface-glass-card rounded-2xl border border-slate-200/90 dark:border-slate-800/90 p-6 space-y-5">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800/80">
                  <div>
                    <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                      Question {currentQuestion.number} · {currentQuestion.topic}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Command word: {currentQuestion.commandWord}
                    </p>
                  </div>
                  <span className="font-mono-tabular text-sm font-semibold text-slate-900 dark:text-white">
                    [{currentQuestion.marks} marks]
                  </span>
                </div>

                <div className="text-[15px] text-slate-800 dark:text-slate-100">
                  <MathText text={currentQuestion.prompt} />
                </div>

                {currentQuestion.diagramSvg && (
                  <figure className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/70 p-4 space-y-2.5">
                    <div
                      className="max-w-md mx-auto bg-white dark:bg-slate-100 text-slate-900 rounded-lg p-3 border border-slate-200/80 dark:border-slate-700 shadow-xs"
                      dangerouslySetInnerHTML={{
                        __html: sanitizeSvg(currentQuestion.diagramSvg),
                      }}
                    />
                    {currentQuestion.diagramCaption && (
                      <figcaption className="text-center text-xs text-slate-500 dark:text-slate-400">
                        {currentQuestion.diagramCaption}
                      </figcaption>
                    )}
                  </figure>
                )}

                {currentQuestion.subparts && currentQuestion.subparts.length > 0 && (
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Mark Breakdown
                    </p>
                    <div className="divide-y divide-slate-100 dark:divide-slate-800/70">
                      {currentQuestion.subparts.map((sp) => (
                        <div
                          key={sp.label}
                          className="py-2 flex items-start justify-between gap-4 text-sm"
                        >
                          <div className="flex items-start gap-2 text-slate-700 dark:text-slate-200">
                            <span className="font-mono-tabular font-semibold text-sky-700 dark:text-sky-400">
                              {sp.label}
                            </span>
                            <MathText text={sp.text} />
                          </div>
                          <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                            [{sp.marks}]
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Student Attempt & Marking */}
              <div className="surface-glass-card rounded-2xl border border-slate-200/90 dark:border-slate-800/90 p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor={`attempt-${currentQuestion.id}`}
                    className="text-sm font-semibold text-slate-900 dark:text-white"
                  >
                    Your Working &amp; Final Answer
                  </label>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Submit for Sarang marking
                  </span>
                </div>

                <textarea
                  id={`attempt-${currentQuestion.id}`}
                  rows={5}
                  value={studentAttempts[currentQuestion.id] || ''}
                  onChange={(e) => handleAttemptChange(currentQuestion.id, e.target.value)}
                  onBlur={() => {
                    if (dirtyRef.current) {
                      void persistToFirestore(studentAttempts, selfMarks, solvingMode);
                    }
                  }}
                  placeholder="Write your equations, substitutions, units, or written answer here..."
                  className="sheet-paper-surface w-full rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#064E3B] dark:focus:ring-sky-500"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-sky-700 dark:hover:text-sky-400 cursor-pointer">
                    <ImagePlus className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                    <span>
                      {customImagePreview
                        ? `Attached: ${customImagePreview.name}`
                        : 'Attach diagram or handwritten photo'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageAttach}
                      className="hidden"
                    />
                  </label>

                  {customImagePreview && (
                    <button
                      type="button"
                      onClick={() => setCustomImagePreview(null)}
                      className="text-xs text-slate-500 hover:text-red-600 cursor-pointer"
                    >
                      Remove image
                    </button>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => void handleSolveQuestionWithAI(currentQuestion)}
                    disabled={isSolving}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#064E3B] hover:bg-[#053F30] dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
                  >
                    {isSolving ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Solving...</span>
                      </>
                    ) : (
                      <>
                        <PenTool className="w-3.5 h-3.5" />
                        <span>Solve Step-by-Step</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleGradeQuestionWithSarang(currentQuestion)}
                    disabled={isMarking}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-sky-300 dark:border-sky-700 bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-200 hover:bg-sky-100 dark:hover:bg-sky-950 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
                  >
                    {isMarking ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Award className="w-3.5 h-3.5" />
                    )}
                    <span>Mark My Answer</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleMarkingSchemeFor(currentQuestion.id)}
                    className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                      isMarkSchemeVisible
                        ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-950 dark:border-white'
                        : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700 hover:border-sky-500 dark:hover:border-sky-400'
                    }`}
                  >
                    <FileCheck2 className="w-3.5 h-3.5" />
                    <span>VIEW MARKING SCHEME</span>
                  </button>
                </div>

                {examMode === 'timed' && (
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                      <span>Score:</span>
                      <input
                        type="number"
                        min={0}
                        max={currentQuestion.marks}
                        value={selfMarks[currentQuestion.id] ?? 0}
                        onChange={(e) => {
                          const val = Math.max(
                            0,
                            Math.min(currentQuestion.marks, Number(e.target.value) || 0)
                          );
                          dirtyRef.current = true;
                          setSelfMarks((prev) => ({
                            ...prev,
                            [currentQuestion.id]: val,
                          }));
                        }}
                        className="w-16 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 text-xs font-mono-tabular text-center"
                      />
                      <span className="font-mono-tabular">/ {currentQuestion.marks}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setTimerRunning(false);
                        setPaperSubmitted(true);
                        notifySpecialOccasion('timed_finish', {
                          awarded: totalSelfScored,
                          total: paper.totalMarks,
                        });
                        void persistToFirestore(studentAttempts, selfMarks, solvingMode);
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-slate-900 dark:bg-sky-500 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer"
                    >
                      Finish Paper
                    </button>
                  </div>
                )}
              </div>

              {paperSubmitted && (
                <div className="rounded-xl border border-sky-300 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/50 p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Paper Attempt Recorded · {totalSelfScored} / {paper.totalMarks} marks
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                      Review all numbered solutions on the dedicated Answer Sheet.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenAnswerSheet(paper)}
                    className="px-3.5 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
                  >
                    Open Answer Sheet
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous Question</span>
                </button>
                <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                  {currentIndex + 1} of {paper.questions.length}
                </span>
                <button
                  type="button"
                  disabled={currentIndex >= paper.questions.length - 1}
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(paper.questions.length - 1, i + 1))
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Column: Official Marking Scheme, Sarang Marking Evaluation, and AI Tutor Solution */}
            <div className="lg:col-span-7 space-y-6">
              {isMarkSchemeVisible && renderOfficialMarkSchemeBox(currentQuestion)}
              {markingEval && renderMarkingEvalBox(markingEval)}

              {/* AI Question-Solving System */}
              <div className="surface-glass-card rounded-2xl border border-slate-200/90 dark:border-slate-800/90 p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800/80">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                      Sarang AI Step-by-Step Solution
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      AI-generated working aligned with Cambridge standards · Separate from official
                      mark schemes
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        onAskSarang({
                          title: `${paper.paperCode} · Question ${currentQuestion.number}`,
                          subject: paper.subject,
                          paperCode: paper.paperCode,
                          questionNumber: currentQuestion.number,
                          prompt: currentQuestion.prompt,
                          markSchemeText: buildMarkSchemeSummary(currentQuestion),
                        })
                      }
                      className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-sky-600 cursor-pointer"
                    >
                      Ask Sarang AI
                    </button>
                    {aiSolution && (
                      <button
                        type="button"
                        onClick={() => void handleSolveQuestionWithAI(currentQuestion)}
                        disabled={isSolving}
                        className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
                      >
                        Regenerate
                      </button>
                    )}
                  </div>
                </div>

                {currentError && (
                  <div className="rounded-xl border border-red-200 dark:border-red-900/70 bg-red-50 dark:bg-red-950/40 p-4 flex items-start gap-3 text-sm text-red-800 dark:text-red-200">
                    <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Action could not complete</p>
                      <p className="text-xs mt-1">{currentError}</p>
                    </div>
                  </div>
                )}

                {isSolving && (
                  <div className="py-10 space-y-4">
                    <div className="flex items-center gap-3 text-sky-700 dark:text-sky-400">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span className="text-sm font-medium">
                        Sarang AI is analysing syllabus formulas, units, and step-by-step method...
                      </span>
                    </div>
                    <div className="space-y-3 animate-pulse">
                      <div className="h-14 rounded-xl bg-slate-100 dark:bg-slate-800/80" />
                      <div className="h-24 rounded-xl bg-slate-100 dark:bg-slate-800/80" />
                      <div className="h-20 rounded-xl bg-slate-100 dark:bg-slate-800/80" />
                    </div>
                  </div>
                )}

                {!isSolving && !aiSolution && !currentError && (
                  <div className="py-8 text-center space-y-4">
                    <p className="text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
                      Write your attempt and click{' '}
                      <span className="font-semibold text-slate-900 dark:text-white">
                        Mark My Answer
                      </span>{' '}
                      for Cambridge mark feedback, or click{' '}
                      <span className="font-semibold text-slate-900 dark:text-white">
                        Solve Step-by-Step
                      </span>{' '}
                      for complete formulas, diagrams, and examiner notes.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => void handleSolveQuestionWithAI(currentQuestion)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#064E3B] hover:bg-[#053F30] dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer"
                      >
                        <PenTool className="w-3.5 h-3.5" />
                        <span>Generate Step-by-Step Solution</span>
                      </button>
                      {!isMarkSchemeVisible && (
                        <button
                          type="button"
                          onClick={() => toggleMarkingSchemeFor(currentQuestion.id)}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 cursor-pointer"
                        >
                          <span>VIEW MARKING SCHEME</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {!isSolving && aiSolution && renderAISolutionDetails(currentQuestion, aiSolution)}
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
};
