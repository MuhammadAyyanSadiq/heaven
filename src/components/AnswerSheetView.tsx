import React from 'react';
import {
  ArrowLeft,
  FileCheck2,
  MessageSquare,
  Printer,
} from 'lucide-react';
import { FOUNDER_PROFILE } from '../data/pastPapers';
import { PastPaper } from '../types/cambridge';
import { MathText } from './MathText';
import { SarangDrawerContext } from './SarangAIDrawer';
import { ThemeToggle } from './ThemeToggle';

interface AnswerSheetViewProps {
  papers: PastPaper[];
  selectedPaper: PastPaper;
  theme: 'light' | 'dark';
  onToggleTheme: (next: 'light' | 'dark') => void;
  onSelectPaper: (paper: PastPaper) => void;
  onOpenQuestionInSolver: (paper: PastPaper, questionIndex: number) => void;
  onBackToLibrary: () => void;
  onAskSarang: (ctx: SarangDrawerContext) => void;
}

export const AnswerSheetView: React.FC<AnswerSheetViewProps> = ({
  papers,
  selectedPaper,
  theme,
  onToggleTheme,
  onSelectPaper,
  onOpenQuestionInSolver,
  onBackToLibrary,
  onAskSarang,
}) => {
  const scrollToQuestion = (qId: string) => {
    const el = document.getElementById(`answer-q-${qId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const dropdownPapers = React.useMemo(
    () =>
      !selectedPaper
        ? papers
        : papers.some((p) => p.id === selectedPaper.id)
        ? papers
        : [selectedPaper, ...papers],
    [papers, selectedPaper]
  );

  if (!selectedPaper) {
    return (
      <section className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Select a Cambridge past paper from the library to view its answer sheet.
        </p>
        <button
          type="button"
          onClick={onBackToLibrary}
          className="px-4 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold cursor-pointer"
        >
          Back to Library
        </button>
      </section>
    );
  }

  const paperQuestions = Array.isArray(selectedPaper.questions) ? selectedPaper.questions : [];

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Toolbar (hidden when printing) */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onBackToLibrary}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Library</span>
          </button>

          <select
            aria-label="Select past paper for answer sheet"
            value={selectedPaper.id}
            onChange={(e) => {
              const found = dropdownPapers.find((p) => p.id === e.target.value);
              if (found) onSelectPaper(found);
            }}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-900 dark:text-slate-100"
          >
            {dropdownPapers.map((p) => (
              <option key={p.id} value={p.id}>
                {p.paperCode} — {p.subject} ({p.session} {p.year})
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Answer Sheet</span>
          </button>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />
        </div>
      </div>

      {/* Quick Jump Question Index (hidden when printing) */}
      <div className="no-print flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Jump to Question:
        </span>
        {paperQuestions.map((q) => (
          <button
            key={q.id}
            type="button"
            onClick={() => scrollToQuestion(q.id)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-mono-tabular font-semibold text-slate-700 dark:text-slate-200 hover:border-sky-500 cursor-pointer"
          >
            Q{q.number}
          </button>
        ))}
      </div>

      {/* Printable Answer Sheet Document */}
      <div className="print-container surface-glass-card rounded-3xl border border-slate-200/90 dark:border-slate-800/90 p-6 sm:p-10 space-y-8">
        {/* Sheet Masthead */}
        <div className="pb-6 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.12em] font-semibold text-sky-700 dark:text-sky-400">
              Heaven · Complete Paper Answer Sheet
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">
              {selectedPaper.subject} ({selectedPaper.syllabusCode}) — {selectedPaper.paperNumber}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {selectedPaper.board} · {selectedPaper.qualification} · {selectedPaper.session}{' '}
              {selectedPaper.year} · Variant {selectedPaper.variant}
            </p>
          </div>
          <div className="text-right font-mono-tabular text-xs text-slate-600 dark:text-slate-300 space-y-1">
            <p className="font-semibold text-sm text-slate-900 dark:text-white">
              {selectedPaper.paperCode}
            </p>
            <p>Total Marks: {selectedPaper.totalMarks}</p>
            <p>Duration: {selectedPaper.durationMinutes} minutes</p>
          </div>
        </div>

        {/* Summary Quick Answer Grid */}
        <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/55 p-5 space-y-3">
          <p className="text-xs uppercase tracking-[0.1em] font-semibold text-slate-600 dark:text-slate-300">
            Quick Numbered Final Answers
          </p>
          <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
            {paperQuestions.map((q) => (
              <div
                key={q.id}
                className="py-2.5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 text-sm"
              >
                <span className="font-mono-tabular font-semibold text-sky-700 dark:text-sky-400 w-24 shrink-0">
                  Question {q.number}
                </span>
                <div className="flex-1 text-slate-900 dark:text-slate-100">
                  <MathText
                    text={q.answerSheetEntry?.conciseAnswer || 'Worked answer available in solver.'}
                  />
                </div>
                <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400 shrink-0">
                  [{q.marks} marks]
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Step-by-Step Numbered Solutions */}
        <div className="space-y-8">
          {paperQuestions.map((q, qIdx) => (
            <div
              key={q.id}
              id={`answer-q-${q.id}`}
              className="print-break-inside-avoid pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    Question {q.number} — {q.topic}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {q.marks} Marks · Command word: {q.commandWord}
                  </p>
                </div>
                <div className="no-print flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onAskSarang({
                        title: `Answer Sheet · ${selectedPaper.paperCode} Q${q.number}`,
                        subject: selectedPaper.subject,
                        paperCode: selectedPaper.paperCode,
                        questionNumber: q.number,
                        prompt: q.prompt,
                        markSchemeText: (q.officialMarkScheme?.markingPoints || [])
                          .map((p) => `${p.part} [${p.markCode}]: ${p.answer}`)
                          .join('\n'),
                        initialUserQuestion: `Walk me through why the Answer Sheet solution for Question ${q.number} works and explain any alternative method.`,
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Ask Sarang</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenQuestionInSolver(selectedPaper, qIdx)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:underline cursor-pointer"
                  >
                    <FileCheck2 className="w-3.5 h-3.5" />
                    <span>Open in Solver</span>
                  </button>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 p-4 text-sm text-slate-700 dark:text-slate-300">
                <MathText text={q.prompt} />
              </div>

              <div className="space-y-2.5 pl-1">
                <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                  Worked Solution
                </p>
                {(q.answerSheetEntry?.stepByStepWorking || []).map((step, sIdx) => (
                  <div key={sIdx} className="text-sm text-slate-800 dark:text-slate-100">
                    <MathText text={step} />
                  </div>
                ))}
              </div>

              {q.officialMarkScheme?.available && (
                <div className="pt-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    Mark Scheme Reference ({q.officialMarkScheme.sourceReference}):{' '}
                  </span>
                  {(q.officialMarkScheme.markingPoints || [])
                    .map((mp) => `${mp.part} [${mp.markCode}]`)
                    .join(' · ')}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Print Footer */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>
            Heaven · Built by Sarang Kiyani
          </span>
          <span>{FOUNDER_PROFILE.domain}</span>
        </div>
      </div>
    </section>
  );
};
