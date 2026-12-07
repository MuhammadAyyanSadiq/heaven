import React, { useEffect, useState } from 'react';
import { Loader2, Send, X } from 'lucide-react';
import { KnowledgeDocument } from '../data/knowledgeBase';
import { PastPaper } from '../types/cambridge';
import {
  SarangChatMessage,
  SarangCitation,
  StudentLearningProfile,
  TeachingStyle,
} from '../types/sarang';
import { RichMarkdownMath } from './RichMarkdownMath';

export interface SarangDrawerContext {
  title: string;
  subject: string;
  paperCode?: string;
  questionNumber?: string;
  prompt: string;
  markSchemeText?: string;
  initialUserQuestion?: string;
}

interface SarangAIDrawerProps {
  open: boolean;
  context: SarangDrawerContext | null;
  founderPhoto: string;
  studentProfile: StudentLearningProfile;
  customDocs: KnowledgeDocument[];
  customPapers: PastPaper[];
  onClose: () => void;
  onOpenFullSarang: (prefillSubject?: string) => void;
}

const STYLES: TeachingStyle[] = [
  'Explain Simply',
  'Cambridge Standard',
  'Step-by-Step',
  'Exam Technique',
  'Deep Explanation',
  'Quick Revision',
];

export const SarangAIDrawer: React.FC<SarangAIDrawerProps> = ({
  open,
  context,
  founderPhoto,
  studentProfile,
  customDocs,
  customPapers,
  onClose,
  onOpenFullSarang,
}) => {
  const [teachingStyle, setTeachingStyle] = useState<TeachingStyle>('Cambridge Standard');
  const [messages, setMessages] = useState<SarangChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open && context) {
      setMessages([]);
      setError(null);
      setInput(
        context.initialUserQuestion ||
          `Teach me how to approach this ${context.subject} question and explain how Cambridge marks are awarded.`
      );
    }
  }, [open, context]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open || !context) return null;

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const prompt = input.trim();
    if (!prompt || isStreaming) return;

    setInput('');
    setError(null);

    const userMsg: SarangChatMessage = {
      id: `ctx-u-${Date.now()}`,
      role: 'user',
      content: prompt,
      timestamp: new Date().toISOString(),
      teachingStyle,
    };
    const assistantId = `ctx-a-${Date.now() + 1}`;
    const placeholder: SarangChatMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
      timestamp: new Date().toISOString(),
      teachingStyle,
      citations: [],
    };

    const nextMessages = [...messages, userMsg, placeholder];
    setMessages(nextMessages);
    setIsStreaming(true);

    try {
      const response = await fetch('/api/sarang/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          subject: context.subject,
          teachingStyle,
          studentProfile,
          customDocs,
          customPapers,
          activeQuestionContext: {
            paperCode: context.paperCode,
            questionNumber: context.questionNumber,
            prompt: context.prompt,
            markSchemeText: context.markSchemeText,
          },
        }),
      });

      if (!response.ok || !response.body) {
        const rawErr = await response.text().catch(() => '');
        let errMsg = 'Could not reach Sarang AI.';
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
      let fullText = '';
      let citations: SarangCitation[] = [];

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
            if (payload.type === 'citations') citations = payload.citations || [];
            if (payload.type === 'delta' && payload.text) fullText += payload.text;
            if (payload.type === 'error') throw new Error(payload.error || 'Streaming error.');

            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId ? { ...m, content: fullText, citations } : m
              )
            );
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
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Streaming failed.');
      setMessages((prev) => prev.filter((m) => m.id !== assistantId));
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ask Sarang AI Contextual Tutor"
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
    >
      <div className="w-full max-w-xl h-full bg-white dark:bg-[#0B1324] border-l border-slate-200 dark:border-slate-800 flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={founderPhoto}
              alt="Sarang AI"
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-xl object-cover object-top bg-sky-100 border border-sky-200 dark:border-sky-800"
            />
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Ask Sarang AI · {context.subject}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[260px]">
                {context.title}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenFullSarang(context.subject);
              }}
              className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
            >
              Full Workspace
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Sarang AI drawer"
              className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Teaching Mode Pills -> Interactive Buttons */}
        <div className="px-5 py-2.5 border-b border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5 bg-slate-50/70 dark:bg-slate-900/50">
          {STYLES.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setTeachingStyle(st)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium cursor-pointer transition-colors ${
                teachingStyle === st
                  ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950 font-semibold'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-3.5 text-xs text-slate-600 dark:text-slate-300 space-y-1">
            <p className="font-semibold text-slate-900 dark:text-white">
              Loaded Context: {context.paperCode || context.title}
            </p>
            <p className="line-clamp-3">{context.prompt}</p>
          </div>

          {messages.map((m) => (
            <div
              key={m.id}
              className={`rounded-xl p-3.5 ${
                m.role === 'user'
                  ? 'bg-sky-600 dark:bg-sky-500 text-white dark:text-slate-950 ml-8'
                  : 'bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mr-4'
              }`}
            >
              {m.role === 'user' ? (
                <p className="text-sm">{m.content}</p>
              ) : m.content ? (
                <RichMarkdownMath content={m.content} />
              ) : (
                <div className="flex items-center gap-2 text-xs text-sky-600 dark:text-sky-400">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sarang is thinking...</span>
                </div>
              )}
            </div>
          ))}

          {error && (
            <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
          )}
        </div>

        {/* Input */}
        <form
          onSubmit={handleSend}
          className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Sarang anything about this item..."
            className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100"
          />
          <button
            type="submit"
            disabled={isStreaming || !input.trim()}
            className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 text-white dark:text-slate-950 text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
};
