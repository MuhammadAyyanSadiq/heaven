import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookPlus,
  CheckCircle2,
  FileCheck2,
  FileUp,
  Loader2,
  ShieldCheck,
} from 'lucide-react';
import { CataloguePaperEntry } from '../data/completeCatalogue';
import { ALL_CAMBRIDGE_SUBJECTS, KnowledgeDocument } from '../data/knowledgeBase';
import { ExamSession, PastPaper, Qualification, SubjectName } from '../types/cambridge';
import { ThemeToggle } from './ThemeToggle';
import { useSarangBuddy } from '../contexts/SarangBuddyContext';

interface UploadPaperViewProps {
  theme: 'light' | 'dark';
  prefillPaper?: CataloguePaperEntry | null;
  onToggleTheme: (next: 'light' | 'dark') => void;
  onAddPaper: (paper: PastPaper) => void;
  onAddKnowledgeDoc: (doc: KnowledgeDocument) => void;
  onBackToLibrary: () => void;
}

export const UploadPaperView: React.FC<UploadPaperViewProps> = ({
  theme,
  prefillPaper,
  onToggleTheme,
  onAddPaper,
  onAddKnowledgeDoc,
  onBackToLibrary,
}) => {
  const { notifySpecialOccasion } = useSarangBuddy();
  const [mode, setMode] = useState<'paper' | 'knowledge'>('paper');

  // Paper upload state
  const [qualification, setQualification] = useState<Qualification>(
    prefillPaper?.qualification || 'O Level'
  );
  const [subject, setSubject] = useState<SubjectName>(
    prefillPaper?.subject || 'Mathematics'
  );
  const [syllabusCode, setSyllabusCode] = useState(prefillPaper?.syllabusCode || '4024');
  const [year, setYear] = useState(prefillPaper?.year || 2024);
  const [session, setSession] = useState<ExamSession>(prefillPaper?.session || 'May/June');
  const [paperNumber, setPaperNumber] = useState(prefillPaper?.paperNumber || 'Paper 2');
  const [variant, setVariant] = useState(prefillPaper?.variant || '22');
  const [rawQuestionText, setRawQuestionText] = useState('');
  const [pdfDataUrl, setPdfDataUrl] = useState<string | undefined>(undefined);
  const [uploadedFileName, setUploadedFileName] = useState<string>('');
  const [authorisedConfirmed, setAuthorisedConfirmed] = useState(false);

  useEffect(() => {
    if (!prefillPaper) return;
    setMode('paper');
    setQualification(prefillPaper.qualification);
    setSubject(prefillPaper.subject);
    setSyllabusCode(prefillPaper.syllabusCode);
    setYear(prefillPaper.year);
    setSession(prefillPaper.session);
    setPaperNumber(prefillPaper.paperNumber);
    setVariant(prefillPaper.variant);
  }, [prefillPaper]);

  // Knowledge resource ingestion state
  const [kbTitle, setKbTitle] = useState('');
  const [kbSubject, setKbSubject] = useState('Physics');
  const [kbCode, setKbCode] = useState('5054 / 0625');
  const [kbYear, setKbYear] = useState('2025–2027');
  const [kbTopic, setKbTopic] = useState('');
  const [kbType, setKbType] = useState<KnowledgeDocument['resourceType']>('Revision Note');
  const [kbContent, setKbContent] = useState('');
  const [kbFormulas, setKbFormulas] = useState('');
  const [kbMistakes, setKbMistakes] = useState('');

  const [isExtracting, setIsExtracting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handlePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setErrorMsg(null);
    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setErrorMsg('Please choose a valid PDF (.pdf) file.');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setErrorMsg('PDF file exceeds the 15 MB limit. Please upload a smaller PDF or paste question text directly.');
      return;
    }
    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setPdfDataUrl(String(reader.result || ''));
    };
    reader.onerror = () => {
      setErrorMsg('Unable to read the selected PDF file. Please try again.');
    };
    reader.readAsDataURL(file);
  };

  const handleSavePaper = async (extractWithAI: boolean) => {
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!authorisedConfirmed) {
      setErrorMsg('Please confirm that you are uploading an authorised document for personal study or teaching.');
      return;
    }

    if (!pdfDataUrl && !rawQuestionText.trim()) {
      setErrorMsg('Upload a PDF document or paste question text to add this paper.');
      return;
    }

    const sessionCode =
      session === 'May/June' ? 'M/J' : session === 'Oct/Nov' ? 'O/N' : 'F/M';
    const paperCode = `${syllabusCode}/${variant}/${sessionCode}/${String(year).slice(-2)}`;

    if (extractWithAI) {
      setIsExtracting(true);
      try {
        const base64 = pdfDataUrl ? pdfDataUrl.split(',')[1] : undefined;
        const res = await fetch('/api/papers/extract', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            rawText: rawQuestionText,
            fileBase64: base64,
            fileMimeType: pdfDataUrl ? 'application/pdf' : undefined,
            fileName: uploadedFileName || `${paperCode}.pdf`,
          }),
        });
        const rawText = await res.text();
        let data: {
          error?: string;
          extracted?: {
            title?: string;
            questions?: Array<{
              number?: string;
              topic?: string;
              marks?: number;
              prompt?: string;
              commandWord?: string;
              subparts?: Array<{ label: string; text: string; marks: number }>;
            }>;
          };
        } = {};
        if (rawText) {
          try {
            data = JSON.parse(rawText);
          } catch {
            if (!res.ok) {
              throw new Error('Could not extract questions from this document.');
            }
            throw new Error('Invalid response received from extraction service.');
          }
        }
        if (!res.ok) throw new Error(data.error || 'Extraction failed.');

        const ext = data.extracted || {};
        const questionsRaw = Array.isArray(ext.questions) ? ext.questions : [];
        const questions = questionsRaw.map((q, idx: number) => ({
          id: `upload-${Date.now()}-${idx}`,
          number: q.number || String(idx + 1),
          topic: q.topic || 'General Topic',
          commandWord: q.commandWord || 'Calculate',
          marks: Number(q.marks) || 5,
          prompt: q.prompt || `Refer to uploaded document (${uploadedFileName || paperCode}).`,
          subparts: Array.isArray(q.subparts) ? q.subparts : [],
          officialMarkScheme: {
            available: false,
            sourceReference: 'No official mark scheme attached to upload',
            totalMarks: Number(q.marks) || 5,
            markingPoints: [],
          },
          answerSheetEntry: {
            conciseAnswer: 'Use AI Solver to generate step-by-step working for this uploaded question.',
            stepByStepWorking: [
              'Open this question in the Question Solver to compute full Cambridge-standard working.',
            ],
          },
        }));

        const totalMarks = questions.reduce(
          (sum: number, item: { marks: number }) => sum + (item.marks || 0),
          0
        );

        const newPaper: PastPaper = {
          id: `upload-${Date.now()}`,
          title: ext.title || `${subject} — ${paperNumber}`,
          qualification,
          board: 'Cambridge Assessment International Education (CAIE)',
          subject,
          syllabusCode,
          year,
          session,
          paperNumber,
          variant,
          paperCode,
          durationMinutes: 105,
          totalMarks: totalMarks || 50,
          sourceStatus: 'Authorised Upload',
          uploadedFileName: uploadedFileName || `${paperCode}.pdf`,
          pdfDataUrl,
          questions:
            questions.length > 0
              ? questions
              : [
                  {
                    id: `upload-q1-${Date.now()}`,
                    number: '1',
                    topic: 'Uploaded Document Question',
                    commandWord: 'Solve',
                    marks: 10,
                    prompt:
                      rawQuestionText ||
                      `Refer to attached authorised PDF (${uploadedFileName}) and solve Question 1.`,
                    officialMarkScheme: {
                      available: false,
                      sourceReference: 'No official mark scheme attached',
                      totalMarks: 10,
                      markingPoints: [],
                    },
                    answerSheetEntry: {
                      conciseAnswer: 'Solve inside workspace or Sarang AI.',
                      stepByStepWorking: ['Open the PDF viewer inside the question workspace.'],
                    },
                  },
                ],
        };

        onAddPaper(newPaper);
        notifySpecialOccasion('upload_success');
        setSuccessMsg(
          `Added ${newPaper.paperCode} with ${newPaper.questions.length} structured question(s) to your Library.`
        );
      } catch (err: unknown) {
        setErrorMsg(err instanceof Error ? err.message : 'Extraction failed.');
      } finally {
        setIsExtracting(false);
      }
      return;
    }

    const manualPaper: PastPaper = {
      id: `upload-${Date.now()}`,
      title: `${subject} — ${paperNumber}`,
      qualification,
      board: 'Cambridge Assessment International Education (CAIE)',
      subject,
      syllabusCode,
      year,
      session,
      paperNumber,
      variant,
      paperCode,
      durationMinutes: 105,
      totalMarks: 10,
      sourceStatus: 'Authorised Upload',
      uploadedFileName: uploadedFileName || `${paperCode}.pdf`,
      pdfDataUrl,
      questions: [
        {
          id: `upload-q1-${Date.now()}`,
          number: '1',
          topic: 'Authorised Paper Question',
          commandWord: 'Solve',
          marks: 10,
          prompt:
            rawQuestionText.trim() ||
            `Open the attached authorised PDF (${uploadedFileName}) in the workspace and solve with Sarang AI.`,
          officialMarkScheme: {
            available: false,
            sourceReference: 'Official mark scheme not attached to this upload',
            totalMarks: 10,
            markingPoints: [],
          },
          answerSheetEntry: {
            conciseAnswer: 'Use Sarang AI Tutor to generate step-by-step working.',
            stepByStepWorking: ['Click "Solve Step-by-Step" inside the workspace.'],
          },
        },
      ],
    };

    onAddPaper(manualPaper);
    notifySpecialOccasion('upload_success');
    setSuccessMsg(`Saved ${manualPaper.paperCode} to your Past Paper Library.`);
  };

  const handleSaveKnowledgeDoc = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!kbTitle.trim() || !kbTopic.trim() || !kbContent.trim()) {
      setErrorMsg('Please enter a title, topic, and educational content to ingest.');
      return;
    }

    const newDoc: KnowledgeDocument = {
      id: `kb-custom-${Date.now()}`,
      board: 'Cambridge Assessment International Education (CAIE)',
      qualification: 'O Level & IGCSE',
      subject: kbSubject,
      syllabusCode: kbCode,
      syllabusYear: kbYear,
      topic: kbTopic.trim(),
      resourceType: kbType,
      title: kbTitle.trim(),
      summary: kbContent.trim().slice(0, 140),
      content: kbContent.trim(),
      keyDefinitions: [],
      formulas: kbFormulas
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      commonMistakes: kbMistakes
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      verifiedSource: 'Authorised Tutor / Student Knowledge Ingestion',
    };

    onAddKnowledgeDoc(newDoc);
    notifySpecialOccasion('upload_success');
    setSuccessMsg(
      `"${newDoc.title}" is now indexed in the Cambridge Knowledge Base and immediately searchable by Sarang AI (RAG).`
    );
    setKbTitle('');
    setKbTopic('');
    setKbContent('');
    setKbFormulas('');
    setKbMistakes('');
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1">
          <button
            type="button"
            onClick={onBackToLibrary}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Library</span>
          </button>
          <h1 className="font-display text-3xl font-semibold text-slate-900 dark:text-white">
            Authorised Paper &amp; Knowledge Ingestion
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Upload authorised Cambridge past paper PDFs or ingest verified revision notes into
            Sarang AI’s RAG database.
          </p>
        </div>

        <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />
      </div>

      {/* Mode Switch */}
      <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
        <button
          type="button"
          onClick={() => {
            setMode('paper');
            setErrorMsg(null);
            setSuccessMsg(null);
          }}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
            mode === 'paper'
              ? 'bg-white dark:bg-[#0B1324] text-sky-700 dark:text-sky-300 shadow-xs'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          <FileUp className="w-3.5 h-3.5" />
          <span>Upload Past Paper PDF</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('knowledge');
            setErrorMsg(null);
            setSuccessMsg(null);
          }}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
            mode === 'knowledge'
              ? 'bg-white dark:bg-[#0B1324] text-sky-700 dark:text-sky-300 shadow-xs'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          <BookPlus className="w-3.5 h-3.5" />
          <span>Ingest Syllabus / Revision Note</span>
        </button>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 p-4 text-sm text-red-700 dark:text-red-200">
          {errorMsg}
        </div>
      )}

      {successMsg && (
        <div className="rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/30 p-4 flex items-center justify-between gap-3 text-sm text-emerald-800 dark:text-emerald-200">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{successMsg}</span>
          </div>
          <button
            type="button"
            onClick={onBackToLibrary}
            className="text-xs font-semibold underline shrink-0 cursor-pointer"
          >
            View in Library
          </button>
        </div>
      )}

      {mode === 'paper' ? (
        <div className="surface-glass-card rounded-2xl border border-slate-200/90 dark:border-slate-800/90 p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Qualification
              </label>
              <select
                value={qualification}
                onChange={(e) => {
                  const nextQual = e.target.value as Qualification;
                  setQualification(nextQual);
                  const found = ALL_CAMBRIDGE_SUBJECTS.find((s) => s.name === subject);
                  if (found) {
                    const code =
                      nextQual === 'O Level' && found.oLevelCode !== '—'
                        ? found.oLevelCode.split(' ')[0]
                        : found.igcseCode !== '—'
                        ? found.igcseCode
                        : found.oLevelCode;
                    setSyllabusCode(code);
                  }
                }}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              >
                <option value="O Level">Cambridge O Level</option>
                <option value="IGCSE">Cambridge IGCSE</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Subject
              </label>
              <select
                value={subject}
                onChange={(e) => {
                  const nextSub = e.target.value;
                  setSubject(nextSub);
                  const found = ALL_CAMBRIDGE_SUBJECTS.find((s) => s.name === nextSub);
                  if (found) {
                    const code =
                      qualification === 'O Level' && found.oLevelCode !== '—'
                        ? found.oLevelCode.split(' ')[0]
                        : found.igcseCode !== '—'
                        ? found.igcseCode
                        : found.oLevelCode;
                    setSyllabusCode(code);
                  }
                }}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              >
                {ALL_CAMBRIDGE_SUBJECTS.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Syllabus Code
              </label>
              <input
                type="text"
                value={syllabusCode}
                onChange={(e) => setSyllabusCode(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono-tabular text-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Year
              </label>
              <input
                type="number"
                value={year}
                onChange={(e) => setYear(Number(e.target.value) || 2024)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono-tabular text-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Session
              </label>
              <select
                value={session}
                onChange={(e) => setSession(e.target.value as ExamSession)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              >
                <option value="May/June">May/June</option>
                <option value="Oct/Nov">Oct/Nov</option>
                <option value="Feb/March">Feb/March</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Paper
                </label>
                <input
                  type="text"
                  value={paperNumber}
                  onChange={(e) => setPaperNumber(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Variant
                </label>
                <input
                  type="text"
                  value={variant}
                  onChange={(e) => setVariant(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono-tabular text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>
          </div>

          {/* PDF File Drop */}
          <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/50 p-6 text-center space-y-2">
            <FileUp className="w-6 h-6 text-sky-600 dark:text-sky-400 mx-auto" />
            <label className="block text-sm font-semibold text-slate-800 dark:text-slate-200 cursor-pointer">
              <span>{uploadedFileName || 'Select Authorised Past Paper PDF'}</span>
              <input
                type="file"
                accept="application/pdf"
                onChange={handlePdfUpload}
                className="hidden"
              />
            </label>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              PDFs remain locally accessible in your workspace for inline reading and AI extraction.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Optional Question Text (or paste questions for instant parsing)
            </label>
            <textarea
              rows={4}
              value={rawQuestionText}
              onChange={(e) => setRawQuestionText(e.target.value)}
              placeholder="Paste individual questions here if you do not have a PDF file..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100"
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={authorisedConfirmed}
              onChange={(e) => setAuthorisedConfirmed(e.target.checked)}
              className="mt-0.5 rounded border-slate-300 text-sky-600"
            />
            <span>
              I confirm this document is an authorised examination paper or personal teaching
              resource permitted for academic practice.
            </span>
          </label>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              disabled={isExtracting}
              onClick={() => handleSavePaper(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer disabled:opacity-60"
            >
              {isExtracting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <FileCheck2 className="w-4 h-4" />
              )}
              <span>Extract Questions &amp; Save to Library</span>
            </button>

            <button
              type="button"
              disabled={isExtracting}
              onClick={() => handleSavePaper(false)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              <span>Save PDF Directly</span>
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSaveKnowledgeDoc}
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D172B] p-6 sm:p-8 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Resource Title
              </label>
              <input
                type="text"
                value={kbTitle}
                onChange={(e) => setKbTitle(e.target.value)}
                placeholder="e.g. Organic Chemistry Homologous Series Summary"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Cambridge Subject
              </label>
              <select
                value={kbSubject}
                onChange={(e) => {
                  const nextSub = e.target.value;
                  setKbSubject(nextSub);
                  const found = ALL_CAMBRIDGE_SUBJECTS.find((s) => s.name === nextSub);
                  if (found) {
                    setKbCode(`${found.oLevelCode} / ${found.igcseCode}`);
                  }
                }}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              >
                {ALL_CAMBRIDGE_SUBJECTS.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Syllabus Code &amp; Year
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={kbCode}
                  onChange={(e) => setKbCode(e.target.value)}
                  placeholder="5070 / 0620"
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono-tabular text-slate-900 dark:text-slate-100"
                />
                <input
                  type="text"
                  value={kbYear}
                  onChange={(e) => setKbYear(e.target.value)}
                  placeholder="2025–2027"
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono-tabular text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Topic &amp; Resource Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={kbTopic}
                  onChange={(e) => setKbTopic(e.target.value)}
                  placeholder="e.g. Organic Chemistry"
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
                />
                <select
                  value={kbType}
                  onChange={(e) =>
                    setKbType(e.target.value as KnowledgeDocument['resourceType'])
                  }
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs text-slate-900 dark:text-slate-100"
                >
                  <option value="Revision Note">Revision Note</option>
                  <option value="Syllabus Specification">Syllabus Specification</option>
                  <option value="Formula & Definition Sheet">Formula Sheet</option>
                  <option value="Practical Experiment">Practical Experiment</option>
                  <option value="Examiner Technique & Common Mistakes">Examiner Technique</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Verified Notes / Syllabus Objectives (supports $LaTeX$ math)
            </label>
            <textarea
              rows={4}
              value={kbContent}
              onChange={(e) => setKbContent(e.target.value)}
              placeholder="Enter verified syllabus points, explanations, or definitions..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Key Formulas (one per line, optional)
              </label>
              <textarea
                rows={2}
                value={kbFormulas}
                onChange={(e) => setKbFormulas(e.target.value)}
                placeholder="$n = m / M_r$"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Common Student Mistakes (one per line, optional)
              </label>
              <textarea
                rows={2}
                value={kbMistakes}
                onChange={(e) => setKbMistakes(e.target.value)}
                placeholder="Forgetting to divide cm³ by 1000"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer"
          >
            <BookPlus className="w-4 h-4" />
            <span>Ingest into Cambridge Knowledge Base</span>
          </button>
        </form>
      )}
    </section>
  );
};
