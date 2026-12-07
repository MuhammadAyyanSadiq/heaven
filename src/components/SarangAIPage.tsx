import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileUp,
  GraduationCap,
  History,
  Loader2,
  Mic,
  MicOff,
  Plus,
  Send,
  Target,
  Trash2,
  X,
} from 'lucide-react';
import { ALL_CAMBRIDGE_SUBJECTS, KnowledgeDocument } from '../data/knowledgeBase';
import { FOUNDER_PROFILE } from '../data/pastPapers';
import { PastPaper } from '../types/cambridge';
import {
  PersonalisedPracticeQuestion,
  SarangAttachment,
  SarangChatMessage,
  SarangCitation,
  SarangConversation,
  StudentLearningProfile,
  StudentLevel,
  TeachingStyle,
} from '../types/sarang';
import { RichMarkdownMath } from './RichMarkdownMath';
import { ThemeToggle } from './ThemeToggle';

const SARANG_ORB_BACKDROP = '/src/assets/images/sarang_ai_studio_orb_1796472222545.jpg';

interface SarangAIPageProps {
  founderPhoto: string;
  theme: 'light' | 'dark';
  onToggleTheme: (next: 'light' | 'dark') => void;
  studentProfile: StudentLearningProfile;
  onUpdateProfile: (updater: (prev: StudentLearningProfile) => StudentLearningProfile) => void;
  conversations: SarangConversation[];
  activeConversationId: string;
  onSelectConversation: (id: string) => void;
  onNewConversation: (subject?: string) => void;
  onDeleteConversation: (id: string) => void;
  onUpdateConversation: (conv: SarangConversation) => void;
  customDocs: KnowledgeDocument[];
  customPapers: PastPaper[];
  onOpenKnowledgeBase: () => void;
}

const TEACHING_STYLES: Array<{ id: TeachingStyle; hint: string }> = [
  { id: 'Explain Simply', hint: 'Clear analogies & gentle steps' },
  { id: 'Cambridge Standard', hint: 'Exact mark-scheme terminology' },
  { id: 'Deep Explanation', hint: 'First principles & theory' },
  { id: 'Exam Technique', hint: 'Command words & mark traps' },
  { id: 'Step-by-Step', hint: 'Numbered working & units' },
  { id: 'Quick Revision', hint: 'High-yield exam summary' },
];

const SUGGESTED_QUESTIONS_BY_SUBJECT: Record<string, string[]> = {
  'Any Cambridge Subject': [
    'Teach me how to avoid losing method marks on Cambridge Paper 2 & Paper 4.',
    'Compare Osmosis vs Diffusion using exact Cambridge Biology mark-scheme wording.',
    'Solve $2x^2 - 7x - 15 = 0$ step by step and find the turning point.',
    'Explain why $450^\\circ\\text{C}$ is used in the Haber Process instead of $150^\\circ\\text{C}$.',
  ],
  Mathematics: [
    'Explain completing the square and how it gives the vertex $(h, k)$ directly.',
    'Walk me through a 3D trigonometry and bearings problem step by step.',
    'What are the most common mistakes in Circle Theorems (4024 / 0580)?',
  ],
  'Additional Mathematics': [
    'Teach me integration by substitution and when to split areas across the x-axis.',
    'Derive and apply the Product Rule and Quotient Rule with Cambridge exam examples.',
  ],
  Physics: [
    'Explain how an NTC thermistor changes voltmeter readings in a potential divider.',
    'What does Cambridge Physics ATP expect instead of "human error"?',
    'Solve a half-life question with background radiation subtraction.',
  ],
  Chemistry: [
    'Walk me through a volumetric titration mole calculation from $\\text{cm}^3$ to $\\text{g/dm}^3$.',
    'Explain electrolysis of concentrated aqueous sodium chloride using ionic half-equations.',
  ],
  Biology: [
    'Why do examiners reject "enzymes are killed" above $55^\\circ\\text{C}$?',
    'Explain transpiration and potometer wind-speed experiments to full marks.',
  ],
  'Pakistan Studies': [
    'Show me how to structure a 14-mark Level 5 History essay with comparative evaluation.',
    'Explain the agricultural importance of the Indus Plain for 2059 Paper 2.',
  ],
  Islamiyat: [
    'How do I separate Part (a) factual detail from Part (b) evaluation in 2058?',
  ],
};

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export const SarangAIPage: React.FC<SarangAIPageProps> = ({
  founderPhoto,
  theme,
  onToggleTheme,
  studentProfile,
  onUpdateProfile,
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewConversation,
  onDeleteConversation,
  onUpdateConversation,
  customDocs,
  customPapers,
  onOpenKnowledgeBase,
}) => {
  const activeConversation =
    conversations.find((c) => c.id === activeConversationId) || conversations[0];

  const [input, setInput] = useState('');
  const [customSubjectInput, setCustomSubjectInput] = useState('');
  const [attachments, setAttachments] = useState<SarangAttachment[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamError, setStreamError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showSidebarMobile, setShowSidebarMobile] = useState(false);

  // Voice input state
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const lastFailedSendRef = useRef<{
    text: string;
    attachments: SarangAttachment[];
    userMessageId: string;
  } | null>(null);

  // Personalised practice question modal/card
  const [practiceQuestion, setPracticeQuestion] = useState<PersonalisedPracticeQuestion | null>(
    null
  );
  const [generatingPractice, setGeneratingPractice] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConversation?.messages.length, isStreaming]);

  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
    };
  }, []);

  const handleSubjectChange = (nextSubject: string) => {
    if (!activeConversation) return;
    onUpdateConversation({
      ...activeConversation,
      subject: nextSubject,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleStyleChange = (nextStyle: TeachingStyle) => {
    if (!activeConversation) return;
    onUpdateConversation({
      ...activeConversation,
      teachingStyle: nextStyle,
      updatedAt: new Date().toISOString(),
    });
  };

  const resolveSupportedMime = (file: File): string | null => {
    const raw = (file.type || '').toLowerCase().trim();
    if (raw === 'image/jpg') return 'image/jpeg';
    if (
      ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/heic', 'image/heif', 'application/pdf'].includes(
        raw
      )
    ) {
      return raw;
    }
    const lower = file.name.toLowerCase();
    if (lower.endsWith('.png')) return 'image/png';
    if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
    if (lower.endsWith('.webp')) return 'image/webp';
    if (lower.endsWith('.gif')) return 'image/gif';
    if (lower.endsWith('.heic')) return 'image/heic';
    if (lower.endsWith('.heif')) return 'image/heif';
    if (lower.endsWith('.pdf')) return 'application/pdf';
    return null;
  };

  const handleFileAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    setStreamError(null);

    files.forEach((file) => {
      const mimeType = resolveSupportedMime(file);
      if (!mimeType) {
        setStreamError(`"${file.name}" is not a supported image or PDF format.`);
        return;
      }
      if (file.size > 8 * 1024 * 1024) {
        setStreamError(`"${file.name}" exceeds the 8 MB upload limit.`);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result || '');
        const base64 = result.split(',')[1] || '';
        if (!base64) {
          setStreamError(`"${file.name}" appears to be empty.`);
          return;
        }
        setAttachments((prev) => [
          ...prev,
          {
            name: file.name,
            mimeType,
            base64,
            sizeBytes: file.size,
          },
        ]);
      };
      reader.onerror = () => {
        setStreamError(`Could not read attachment "${file.name}".`);
      };
      reader.readAsDataURL(file);
    });
  };

  const toggleVoiceInput = () => {
    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      setIsListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => BrowserSpeechRecognition;
      webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) {
      setStreamError('Voice input is not supported in this browser. Please type or upload an image.');
      return;
    }

    try {
      const rec = new SpeechRec();
      rec.lang = 'en-GB';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        if (transcript) {
          setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
      };
      rec.onerror = () => setIsListening(false);
      rec.onend = () => setIsListening(false);
      recognitionRef.current = rec;
      setIsListening(true);
      rec.start();
    } catch {
      setIsListening(false);
      setStreamError('Unable to access microphone voice input in this browser window.');
    }
  };

  const sendMessage = async (
    overridePrompt?: string,
    overrideAttachments?: SarangAttachment[],
    replaceUserMessageId?: string
  ) => {
    if (!activeConversation || isStreaming) return;
    const text = (overridePrompt ?? input).trim();
    const activeAttachments = overrideAttachments ?? attachments;
    if (!text && activeAttachments.length === 0) return;

    setStreamError(null);
    lastFailedSendRef.current = null;
    const currentAttachments = [...activeAttachments];
    if (!overridePrompt) setInput('');
    if (!overrideAttachments) setAttachments([]);

    const baseMessages = replaceUserMessageId
      ? activeConversation.messages.filter((m) => m.id !== replaceUserMessageId)
      : activeConversation.messages;

    const userMessage: SarangChatMessage = {
      id: `msg-u-${Date.now()}`,
      role: 'user',
      content: text || 'Please analyse the attached question/document.',
      timestamp: new Date().toISOString(),
      subject: activeConversation.subject,
      teachingStyle: activeConversation.teachingStyle,
      attachments: currentAttachments.map((a) => ({ name: a.name, mimeType: a.mimeType })),
    };

    const assistantId = `msg-a-${Date.now() + 1}`;
    const placeholderAssistant: SarangChatMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
      timestamp: new Date().toISOString(),
      subject: activeConversation.subject,
      teachingStyle: activeConversation.teachingStyle,
      citations: [],
    };

    const updatedTitle =
      baseMessages.length === 0
        ? (text || currentAttachments[0]?.name || 'Cambridge Study Session').slice(0, 46)
        : activeConversation.title;

    const updatedMessages = [...baseMessages, userMessage, placeholderAssistant];
    let latestConv: SarangConversation = {
      ...activeConversation,
      title: updatedTitle,
      updatedAt: new Date().toISOString(),
      messages: updatedMessages,
    };
    onUpdateConversation(latestConv);
    setIsStreaming(true);

    try {
      const response = await fetch('/api/sarang/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...baseMessages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          subject: activeConversation.subject,
          teachingStyle: activeConversation.teachingStyle,
          studentProfile,
          attachments: currentAttachments.map((a) => ({
            name: a.name,
            mimeType: a.mimeType,
            base64: a.base64,
          })),
          customDocs,
          customPapers,
        }),
      });

      if (!response.ok || !response.body) {
        const rawErr = await response.text().catch(() => '');
        let errMsg = 'Sarang AI could not connect to the tutoring engine.';
        if (rawErr) {
          try {
            const errData = JSON.parse(rawErr) as { error?: string };
            if (errData.error) errMsg = errData.error;
          } catch {
            // keep fallback error message
          }
        }
        throw new Error(errMsg);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulatedText = '';
      let collectedCitations: SarangCitation[] = [];

      const processEvents = (events: string[]) => {
        for (const evt of events) {
          const dataLines = evt
            .split(/\r?\n/)
            .map((l) => l.trim())
            .filter((l) => l.startsWith('data:'))
            .map((l) => l.slice(5).trim())
            .filter(Boolean);
          if (dataLines.length === 0) continue;

          for (const jsonStr of dataLines) {
            let payload: {
              type?: string;
              citations?: SarangCitation[];
              text?: string;
              error?: string;
            };
            try {
              payload = JSON.parse(jsonStr);
            } catch {
              continue;
            }

            if (payload.type === 'citations' && Array.isArray(payload.citations)) {
              collectedCitations = payload.citations;
            } else if (payload.type === 'delta' && payload.text) {
              accumulatedText += payload.text;
            } else if (payload.type === 'error') {
              throw new Error(payload.error || 'Streaming interrupted.');
            }

            latestConv = {
              ...latestConv,
              updatedAt: new Date().toISOString(),
              messages: latestConv.messages.map((m) =>
                m.id === assistantId
                  ? { ...m, content: accumulatedText, citations: collectedCitations }
                  : m
              ),
            };
            onUpdateConversation(latestConv);
          }
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          buffer += decoder.decode();
          if (buffer.trim()) {
            processEvents(buffer.split(/\r?\n\r?\n/));
          }
          break;
        }
        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split(/\r?\n\r?\n/);
        buffer = events.pop() || '';
        processEvents(events);
      }

      onUpdateProfile((prev) => ({
        ...prev,
        questionsSolvedCount: prev.questionsSolvedCount + 1,
      }));
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to reach Sarang AI.';
      setStreamError(msg);
      lastFailedSendRef.current = {
        text,
        attachments: currentAttachments,
        userMessageId: userMessage.id,
      };
      latestConv = {
        ...latestConv,
        messages: latestConv.messages.filter((m) => m.id !== assistantId),
      };
      onUpdateConversation(latestConv);
    } finally {
      setIsStreaming(false);
    }
  };

  const handleGeneratePractice = async () => {
    setGeneratingPractice(true);
    setStreamError(null);
    const weakFocus = studentProfile.weakTopics[0];
    const targetSubject =
      activeConversation?.subject && activeConversation.subject !== 'Any Cambridge Subject'
        ? activeConversation.subject
        : weakFocus?.subject || 'Mathematics';
    const targetTopic = weakFocus?.topic || 'Core Examination Concepts';

    try {
      const res = await fetch('/api/sarang/practice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: targetSubject,
          qualification: studentProfile.qualification,
          topic: targetTopic,
          level: studentProfile.level,
        }),
      });
      const rawText = await res.text();
      let data: { error?: string; practiceQuestion?: PersonalisedPracticeQuestion } = {};
      if (rawText) {
        try {
          data = JSON.parse(rawText);
        } catch {
          if (!res.ok) {
            throw new Error('Could not generate practice question.');
          }
          throw new Error('Received an invalid practice question response.');
        }
      }
      if (!res.ok) throw new Error(data.error || 'Could not generate practice question.');
      if (!data.practiceQuestion) {
        throw new Error('No practice question was returned. Please try again.');
      }
      setPracticeQuestion(data.practiceQuestion);
    } catch (err: unknown) {
      setStreamError(err instanceof Error ? err.message : 'Failed to generate question.');
    } finally {
      setGeneratingPractice(false);
    }
  };

  const handleCopyMessage = async (msg: SarangChatMessage) => {
    try {
      await navigator.clipboard.writeText(msg.content);
      setCopiedId(msg.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore
    }
  };

  const handleExportMessage = (msg: SarangChatMessage) => {
    const blob = new Blob(
      [
        `SARANG AI — Heaven (${FOUNDER_PROFILE.domain})\nSubject: ${
          msg.subject || activeConversation?.subject
        } | Mode: ${msg.teachingStyle || activeConversation?.teachingStyle}\nDate: ${new Date(
          msg.timestamp
        ).toLocaleString()}\n\n${msg.content}\n`,
      ],
      { type: 'text/plain;charset=utf-8' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sarang-ai-solution-${Date.now()}.txt`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const activeSubject = activeConversation?.subject || 'Any Cambridge Subject';
  const suggestedPrompts =
    SUGGESTED_QUESTIONS_BY_SUBJECT[activeSubject] ||
    SUGGESTED_QUESTIONS_BY_SUBJECT['Any Cambridge Subject'];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Top Workspace Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl overflow-hidden bg-sky-100 dark:bg-sky-950 border border-sky-200 dark:border-sky-800 shrink-0">
            <img
              src={founderPhoto}
              alt="Sarang AI Tutor Avatar"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div>
            <h1 className="font-display text-2xl font-semibold text-slate-900 dark:text-white tracking-tight">
              Sarang AI — Cambridge Master Teacher
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              All O Level &amp; IGCSE Subjects · RAG-Grounded Past Papers, Syllabuses &amp; Marking Intelligence
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowSidebarMobile((prev) => !prev)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <History className="w-3.5 h-3.5" />
            <span>History ({conversations.length})</span>
          </button>

          <button
            type="button"
            onClick={onOpenKnowledgeBase}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-sky-500 cursor-pointer whitespace-nowrap"
          >
            <BookOpen className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
            <span>Knowledge &amp; RAG Sources</span>
          </button>

          <button
            type="button"
            onClick={() => onNewConversation(activeSubject)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Conversation</span>
          </button>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />
        </div>
      </div>

      {/* Main Layout: Conversation & Personal Progress Sidebar (Left) + Chat Stage (Right) */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: Conversations & Personal Teacher Memory */}
        <aside
          className={`${
            showSidebarMobile ? 'block' : 'hidden'
          } lg:block lg:col-span-4 xl:col-span-3 space-y-5`}
        >
          {/* Conversations History */}
          <div className="surface-glass-card rounded-2xl border border-slate-200/90 dark:border-slate-800/90 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-900 dark:text-white">
                Study Conversations
              </p>
              <button
                type="button"
                onClick={() => onNewConversation(activeSubject)}
                className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
              >
                + New
              </button>
            </div>

            <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
              {conversations.map((conv) => {
                const active = conv.id === activeConversation?.id;
                return (
                  <div
                    key={conv.id}
                    className={`group flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs transition-colors ${
                      active
                        ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-900 dark:text-sky-100 border border-sky-200 dark:border-sky-800/80'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onSelectConversation(conv.id);
                        setShowSidebarMobile(false);
                      }}
                      className="flex-1 text-left truncate cursor-pointer"
                    >
                      <p className="font-semibold truncate">{conv.title}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {conv.subject} · {conv.teachingStyle}
                      </p>
                    </button>
                    {conversations.length > 1 && (
                      <button
                        type="button"
                        aria-label="Delete conversation"
                        onClick={() => onDeleteConversation(conv.id)}
                        className="opacity-60 hover:opacity-100 text-slate-400 hover:text-red-500 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Personal AI Teacher Memory */}
          <div className="surface-glass-card rounded-2xl border border-slate-200/90 dark:border-slate-800/90 p-4 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-900 dark:text-white">
                Personal Learning Profile
              </p>
              <span className="font-mono-tabular text-[11px] text-sky-700 dark:text-sky-400">
                {studentProfile.questionsSolvedCount} solved
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                  Qualification
                </label>
                <select
                  value={studentProfile.qualification}
                  onChange={(e) =>
                    onUpdateProfile((prev) => ({
                      ...prev,
                      qualification: e.target.value as 'O Level' | 'IGCSE',
                    }))
                  }
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                >
                  <option value="O Level">O Level</option>
                  <option value="IGCSE">IGCSE</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                  Target Level
                </label>
                <select
                  value={studentProfile.level}
                  onChange={(e) =>
                    onUpdateProfile((prev) => ({
                      ...prev,
                      level: e.target.value as StudentLevel,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                >
                  <option value="Foundation">Foundation</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="A* Distinction">A* Distinction</option>
                </select>
              </div>
            </div>

            {/* Weak Topics Tracked */}
            <div className="space-y-2">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Focus Areas &amp; Weak Topics
              </p>
              {studentProfile.weakTopics.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  No weak topics flagged yet. Submit answers for marking to track gaps automatically.
                </p>
              ) : (
                <div className="space-y-1.5">
                  {studentProfile.weakTopics.slice(0, 4).map((wt, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 px-3 py-2 flex items-center justify-between gap-2 text-xs"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          sendMessage(
                            `Revise ${wt.topic} in ${wt.subject} with me. Focus on where students usually lose marks and give me a quick diagnostic check.`
                          )
                        }
                        className="text-left flex-1 cursor-pointer hover:text-sky-600 dark:hover:text-sky-400"
                      >
                        <p className="font-medium text-slate-800 dark:text-slate-100 truncate">
                          {wt.topic}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {wt.subject} · {wt.mistakesCount} flagged
                        </p>
                      </button>
                      <button
                        type="button"
                        title="Mark topic mastered"
                        onClick={() =>
                          onUpdateProfile((prev) => ({
                            ...prev,
                            completedTopics: Array.from(
                              new Set([...prev.completedTopics, `${wt.subject}: ${wt.topic}`])
                            ),
                            weakTopics: prev.weakTopics.filter((_, i) => i !== idx),
                          }))
                        }
                        className="text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleGeneratePractice}
              disabled={generatingPractice}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-sky-300 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-200 text-xs font-semibold hover:bg-sky-100 dark:hover:bg-sky-950 cursor-pointer transition-colors disabled:opacity-60"
            >
              {generatingPractice ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Target className="w-3.5 h-3.5" />
              )}
              <span>Generate Personalised Question</span>
            </button>

            {studentProfile.completedTopics.length > 0 && (
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  Mastered Chapters ({studentProfile.completedTopics.length})
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {studentProfile.completedTopics.slice(-4).join(' · ')}
                </p>
              </div>
            )}
          </div>
        </aside>

        {/* Right Main Chat Stage */}
        <div className="surface-glass-card lg:col-span-8 xl:col-span-9 flex flex-col rounded-2xl border border-slate-200/90 dark:border-slate-800/90 overflow-hidden min-h-[680px]">
          {/* Subject & 6 Teaching Styles Bar */}
          <div className="p-4 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#091224]/90 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <label
                  htmlFor="sarang-subject-select"
                  className="text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  Subject:
                </label>
                <select
                  id="sarang-subject-select"
                  value={activeSubject}
                  onChange={(e) => handleSubjectChange(e.target.value)}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-900 dark:text-slate-100"
                >
                  <option value="Any Cambridge Subject">Any Cambridge Subject (Open)</option>
                  {ALL_CAMBRIDGE_SUBJECTS.map((sub) => (
                    <option key={sub.name} value={sub.name}>
                      {sub.name} ({sub.oLevelCode} / {sub.igcseCode})
                    </option>
                  ))}
                  {!ALL_CAMBRIDGE_SUBJECTS.some((s) => s.name === activeSubject) &&
                    activeSubject !== 'Any Cambridge Subject' && (
                      <option value={activeSubject}>{activeSubject}</option>
                    )}
                </select>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (customSubjectInput.trim()) {
                      handleSubjectChange(customSubjectInput.trim());
                      setCustomSubjectInput('');
                    }
                  }}
                  className="flex items-center gap-1"
                >
                  <input
                    type="text"
                    value={customSubjectInput}
                    onChange={(e) => setCustomSubjectInput(e.target.value)}
                    placeholder="Or enter any subject..."
                    className="w-36 sm:w-44 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
                  />
                  {customSubjectInput.trim() && (
                    <button
                      type="submit"
                      className="px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-sky-500 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer"
                    >
                      Set
                    </button>
                  )}
                </form>
              </div>

              <span className="text-xs text-slate-500 dark:text-slate-400">
                Teaching Mode:{' '}
                <strong className="text-sky-700 dark:text-sky-400">
                  {activeConversation?.teachingStyle}
                </strong>
              </span>
            </div>

            {/* 6 Explanation Styles Segmented Selector */}
            <div className="flex flex-wrap items-center gap-1.5">
              {TEACHING_STYLES.map((style) => {
                const selected = activeConversation?.teachingStyle === style.id;
                return (
                  <button
                    key={style.id}
                    type="button"
                    title={style.hint}
                    onClick={() => handleStyleChange(style.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950 font-semibold'
                        : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-sky-400'
                    }`}
                  >
                    {style.id}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Personalised Practice Question Banner if generated */}
          {practiceQuestion && (
            <div className="mx-5 mt-5 rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/40 p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-sky-800 dark:text-sky-300">
                    Sarang AI Personalised Practice · {practiceQuestion.subject} ({practiceQuestion.topic}) · [{practiceQuestion.marks} marks]
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                    {practiceQuestion.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPracticeQuestion(null)}
                  className="text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <RichMarkdownMath content={practiceQuestion.questionPrompt} />
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    sendMessage(
                      `Please guide me step-by-step through this practice question:\n\n${practiceQuestion.questionPrompt}`
                    );
                    setPracticeQuestion(null);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-semibold cursor-pointer"
                >
                  Solve with Sarang
                </button>
                <span className="text-xs text-slate-600 dark:text-slate-300">
                  Hint: {practiceQuestion.hint}
                </span>
              </div>
            </div>
          )}

          {/* Chat Thread */}
          <div className="flex-1 p-5 space-y-6 overflow-y-auto max-h-[540px]">
            {activeConversation?.messages.length === 0 && (
              <div className="py-6 max-w-2xl mx-auto space-y-6">
                <div className="relative overflow-hidden rounded-2xl border border-sky-200/80 dark:border-sky-800/60 p-6 shadow-md">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-cover bg-center opacity-20 dark:opacity-35"
                    style={{ backgroundImage: `url(${SARANG_ORB_BACKDROP})` }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-white/92 via-sky-50/88 to-white/94 dark:from-[#071124]/92 dark:via-[#0B1A33]/88 dark:to-[#060E1F]/94"
                  />
                  <div className="relative z-10 flex items-start gap-4">
                    <div className="w-13 h-13 rounded-2xl overflow-hidden bg-sky-100 border-2 border-amber-400/55 shadow-md shrink-0">
                      <img
                        src={founderPhoto}
                        alt="Sarang AI"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-sky-700 dark:text-sky-400">
                        Heaven Studio Tutor
                      </p>
                      <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                        Assalam-o-Alaikum, I am Sarang AI — Built by Sarang Kiyani.
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        Modelled on Sir Sarang Kiyani’s 10+ years of excellence in Mathematics,
                        Chemistry, Physics, and every Cambridge O Level &amp; IGCSE syllabus. Upload
                        a question photo or PDF, submit your working for marking, or choose your
                        preferred explanation style above.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Suggested Questions for {activeSubject}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {suggestedPrompts.map((q, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => sendMessage(q)}
                        className="text-left rounded-xl border border-slate-200 dark:border-slate-800 hover:border-sky-400 dark:hover:border-sky-600 bg-slate-50/70 dark:bg-slate-900/50 p-3.5 text-xs text-slate-700 dark:text-slate-200 transition-colors cursor-pointer leading-relaxed"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeConversation?.messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div className="w-9 h-9 rounded-xl overflow-hidden bg-sky-100 border border-sky-200 dark:border-sky-800 shrink-0 mt-1">
                      <img
                        src={founderPhoto}
                        alt="Sarang AI"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  )}

                  <div
                    className={`max-w-3xl rounded-2xl px-4 py-3.5 space-y-3 ${
                      isUser
                        ? 'bg-sky-600 dark:bg-sky-500 text-white dark:text-slate-950'
                        : 'bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 text-[11px] opacity-80">
                      <span className="font-semibold">
                        {isUser ? 'You' : 'Sarang AI'} ·{' '}
                        {msg.teachingStyle || activeConversation.teachingStyle}
                      </span>
                      <span className="font-mono-tabular">
                        {new Date(msg.timestamp).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>

                    {msg.attachments && msg.attachments.length > 0 && (
                      <div className="text-xs underline opacity-90">
                        Attached: {msg.attachments.map((a) => a.name).join(', ')}
                      </div>
                    )}

                    {isUser ? (
                      <p className="text-[15px] leading-relaxed whitespace-pre-wrap">
                        {msg.content}
                      </p>
                    ) : msg.content ? (
                      <RichMarkdownMath content={msg.content} />
                    ) : (
                      <div className="flex items-center gap-2 text-xs text-sky-700 dark:text-sky-400 py-1">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Retrieving Cambridge syllabus sources and composing lesson...</span>
                      </div>
                    )}

                    {/* Retrieved RAG Citations */}
                    {!isUser && msg.citations && msg.citations.length > 0 && (
                      <div className="pt-2.5 border-t border-slate-200/80 dark:border-slate-800 space-y-1">
                        <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          Retrieved Sources (RAG):
                        </p>
                        <div className="space-y-1">
                          {msg.citations.map((cit) => (
                            <p
                              key={cit.id}
                              className="text-[11px] text-slate-600 dark:text-slate-300"
                            >
                              <span className="font-medium text-sky-700 dark:text-sky-400">
                                {cit.title}
                              </span>{' '}
                              · {cit.source}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Copy & Export Actions */}
                    {!isUser && msg.content && (
                      <div className="pt-2 flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                        <button
                          type="button"
                          onClick={() => handleCopyMessage(msg)}
                          className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-3.5 h-3.5 text-sky-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleExportMessage(msg)}
                          className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Export Note</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Stream Error */}
          {streamError && (
            <div className="mx-5 mb-3 rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-3.5 py-2.5 text-xs text-red-700 dark:text-red-200 flex flex-wrap items-center justify-between gap-2">
              <span>{streamError}</span>
              {lastFailedSendRef.current && (
                <button
                  type="button"
                  disabled={isStreaming}
                  onClick={() => {
                    const pending = lastFailedSendRef.current;
                    if (!pending) return;
                    void sendMessage(pending.text, pending.attachments, pending.userMessageId);
                  }}
                  className="px-2.5 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white font-semibold cursor-pointer disabled:opacity-50"
                >
                  Try Again
                </button>
              )}
            </div>
          )}

          {/* Attachments Preview */}
          {attachments.length > 0 && (
            <div className="mx-5 mb-2 flex flex-wrap gap-2">
              {attachments.map((att, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border border-sky-200 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/40 text-xs text-sky-900 dark:text-sky-200"
                >
                  <span className="truncate max-w-[180px]">{att.name}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setAttachments((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="hover:text-red-500 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B1324] space-y-2.5"
          >
            <div className="flex items-end gap-2">
              <textarea
                rows={2}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Ask Sarang AI any O Level or IGCSE question, paste your working to mark, or upload a question photo/PDF..."
                className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none"
              />

              <button
                type="submit"
                disabled={isStreaming || (!input.trim() && attachments.length === 0)}
                className="h-11 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-sm font-semibold inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer shrink-0"
              >
                {isStreaming ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                <span className="hidden sm:inline">Send</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-1.5 hover:text-sky-700 dark:hover:text-sky-400 cursor-pointer font-medium">
                  <FileUp className="w-3.5 h-3.5" />
                  <span>Upload Image / PDF</span>
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    multiple
                    onChange={handleFileAttach}
                    className="hidden"
                  />
                </label>

                <button
                  type="button"
                  onClick={toggleVoiceInput}
                  className={`inline-flex items-center gap-1.5 cursor-pointer font-medium ${
                    isListening
                      ? 'text-red-600 dark:text-red-400'
                      : 'hover:text-sky-700 dark:hover:text-sky-400'
                  }`}
                >
                  {isListening ? (
                    <>
                      <MicOff className="w-3.5 h-3.5" />
                      <span>Listening... (Stop)</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-3.5 h-3.5" />
                      <span>Voice Input</span>
                    </>
                  )}
                </button>
              </div>

              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                <span>Shift+Enter for new line · Cites verified Cambridge sources</span>
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
