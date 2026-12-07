import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  FileSpreadsheet,
  Layers,
  Loader2,
  MessageSquare,
  PenTool,
  Search,
} from 'lucide-react';
import {
  getAllOLevelTopics,
  IGCSE_MASTER_CATALOGUE,
  O_LEVEL_MASTER_CATALOGUE,
  OLevelTopicSpec,
} from '../data/completeCatalogue';
import { ALL_CAMBRIDGE_SUBJECTS, KnowledgeDocument } from '../data/knowledgeBase';
import { getOrderedCambridgeSubjects } from '../data/subjectOrdering';
import { CambridgeQuestion, PastPaper, Qualification } from '../types/cambridge';
import { generateTopicalPracticePaper } from '../utils/topicalWorksheet';
import { MathText } from './MathText';
import { SarangDrawerContext } from './SarangAIDrawer';
import { SubjectVisualBanner } from './SubjectVisualBanner';
import { ThemeToggle } from './ThemeToggle';

const TOPICALS_BANNER_BG = '/src/assets/images/topicals_prism_desk_1796472224142.jpg';

interface TopicPracticeViewProps {
  papers: PastPaper[];
  knowledgeDocs: KnowledgeDocument[];
  initialTab?: 'directory' | 'topics' | 'knowledge';
  initialSubject?: string | null;
  navigationNonce?: number;
  theme: 'light' | 'dark';
  onToggleTheme: (next: 'light' | 'dark') => void;
  onOpenQuestion: (
    paper: PastPaper,
    questionIndex: number,
    solvingMode?: 'single' | 'sheet'
  ) => void;
  onOpenUpload: () => void;
  onAskSarang: (ctx: SarangDrawerContext) => void;
}

export const TopicPracticeView: React.FC<TopicPracticeViewProps> = ({
  papers,
  knowledgeDocs,
  initialTab = 'directory',
  initialSubject = null,
  navigationNonce = 0,
  theme,
  onToggleTheme,
  onOpenQuestion,
  onOpenUpload,
  onAskSarang,
}) => {
  const [activeTab, setActiveTab] = useState<'directory' | 'topics' | 'knowledge'>(initialTab);
  // null => Subject Selection Hub first; string => viewing topicals for that subject
  const [selectedSubject, setSelectedSubject] = useState<string | null>(initialSubject);
  const [qualificationFilter, setQualificationFilter] = useState<'All' | Qualification>('All');
  const [query, setQuery] = useState('');
  const [subjectSearch, setSubjectSearch] = useState('');
  const [generatingTopicKey, setGeneratingTopicKey] = useState<string | null>(null);
  const [topicError, setTopicError] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
    setSelectedSubject(initialSubject || null);
    setQuery('');
    setTopicError(null);
  }, [initialTab, initialSubject, navigationNonce]);

  const allSyllabusTopics = useMemo(
    () => getAllOLevelTopics(qualificationFilter),
    [qualificationFilter]
  );

  const totalTopicCountAll = useMemo(() => getAllOLevelTopics('All').length, []);

  // Precompute topical & curated paper counts per subject
  const topicCountsBySubject = useMemo(() => {
    const map = new Map<string, { oLevel: number; igcse: number; total: number }>();
    for (const item of getAllOLevelTopics('All')) {
      const current = map.get(item.subject) || { oLevel: 0, igcse: 0, total: 0 };
      if (item.qualification === 'O Level') current.oLevel += 1;
      if (item.qualification === 'IGCSE') current.igcse += 1;
      current.total += 1;
      map.set(item.subject, current);
    }
    return map;
  }, []);

  const orderedSubjects = useMemo(() => getOrderedCambridgeSubjects(), []);

  const filterSubjectList = (list: typeof ALL_CAMBRIDGE_SUBJECTS) => {
    const q = subjectSearch.trim().toLowerCase();
    if (!q) return list;
    return list.filter((s) =>
      `${s.name} ${s.oLevelCode} ${s.igcseCode} ${s.category}`.toLowerCase().includes(q)
    );
  };

  const filteredDirectoryTopics = useMemo(() => {
    if (!selectedSubject && activeTab === 'directory') return [];
    const q = query.trim().toLowerCase();
    return allSyllabusTopics.filter((t) => {
      if (selectedSubject && selectedSubject !== 'All' && t.subject !== selectedSubject) {
        return false;
      }
      if (!q) return true;
      return `${t.subject} ${t.qualification} ${t.syllabusCode} ${t.topicName} ${t.paperFocus} ${t.keyConcepts.join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [allSyllabusTopics, selectedSubject, activeTab, query]);

  const groupedDirectory = useMemo(() => {
    const map = new Map<
      string,
      {
        subject: string;
        qualification: Qualification;
        syllabusCode: string;
        items: OLevelTopicSpec[];
      }
    >();
    for (const item of filteredDirectoryTopics) {
      const key = `${item.subject}__${item.qualification}__${item.syllabusCode}`;
      const existing = map.get(key);
      if (existing) {
        existing.items.push(item);
      } else {
        map.set(key, {
          subject: item.subject,
          qualification: item.qualification,
          syllabusCode: item.syllabusCode,
          items: [item],
        });
      }
    }
    return Array.from(map.entries());
  }, [filteredDirectoryTopics]);

  const topicItems = useMemo(() => {
    const list: Array<{
      paper: PastPaper;
      question: CambridgeQuestion;
      questionIndex: number;
    }> = [];
    for (const paper of papers) {
      if (qualificationFilter !== 'All' && paper.qualification !== qualificationFilter) continue;
      paper.questions.forEach((question, questionIndex) => {
        list.push({ paper, question, questionIndex });
      });
    }
    const q = query.trim().toLowerCase();
    return list.filter(({ paper, question }) => {
      if (selectedSubject && selectedSubject !== 'All' && paper.subject !== selectedSubject) {
        return false;
      }
      if (!q) return true;
      return `${paper.subject} ${paper.qualification} ${paper.syllabusCode} ${question.topic} ${question.prompt} ${paper.paperCode}`
        .toLowerCase()
        .includes(q);
    });
  }, [papers, qualificationFilter, selectedSubject, query]);

  const filteredDocs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return knowledgeDocs.filter((doc) => {
      if (
        qualificationFilter !== 'All' &&
        doc.qualification !== qualificationFilter &&
        doc.qualification !== 'O Level & IGCSE'
      ) {
        return false;
      }
      if (selectedSubject && selectedSubject !== 'All' && doc.subject !== selectedSubject) {
        return false;
      }
      if (!q) return true;
      return `${doc.subject} ${doc.syllabusCode} ${doc.topic} ${doc.title} ${doc.summary} ${doc.content} ${doc.keyDefinitions.join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [knowledgeDocs, qualificationFilter, selectedSubject, query]);

  const handlePracticeTopic = async (
    topic: OLevelTopicSpec,
    mode: 'single' | 'sheet' = 'single'
  ) => {
    setTopicError(null);
    setGeneratingTopicKey(`${topic.id}-${mode}`);
    try {
      const worksheet = await generateTopicalPracticePaper({
        subject: topic.subject,
        syllabusCode: topic.syllabusCode,
        qualification: topic.qualification,
        topicName: topic.topicName,
        keyConcepts: topic.keyConcepts,
        paperNumber: topic.paperFocus,
        questionCount: 4,
      });
      onOpenQuestion(worksheet, 0, mode);
    } catch (err: unknown) {
      setTopicError(
        err instanceof Error ? err.message : 'Unable to generate topical worksheet.'
      );
    } finally {
      setGeneratingTopicKey(null);
    }
  };

  const renderSubjectCard = (sub: (typeof ALL_CAMBRIDGE_SUBJECTS)[number]) => {
    const counts = topicCountsBySubject.get(sub.name) || { oLevel: 0, igcse: 0, total: 0 };
    const codeLabel = `${sub.oLevelCode}${sub.igcseCode && sub.igcseCode !== '—' ? ` / ${sub.igcseCode}` : ''}`;
    return (
      <button
        key={sub.name}
        type="button"
        onClick={() => {
          setSelectedSubject(sub.name);
          setActiveTab('directory');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className="surface-prismatic-card group text-left rounded-2xl border border-slate-200/90 dark:border-slate-800/90 hover:border-[#064E3B] dark:hover:border-sky-400 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_20px_44px_-14px_rgba(2,132,199,0.24)] cursor-pointer"
      >
        <div>
          <SubjectVisualBanner
            subjectName={sub.name}
            category={sub.category}
            heightClass="h-24"
            bottomLeftText={codeLabel}
            bottomRightText={sub.category}
          />

          <div className="p-4 space-y-1.5">
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white group-hover:text-[#064E3B] dark:group-hover:text-sky-300 transition-colors">
              {sub.name}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {counts.total} topicals ({counts.oLevel} O Level · {counts.igcse} IGCSE)
            </p>
          </div>
        </div>

        <div className="px-4 pb-4 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-[#064E3B] dark:text-emerald-400">
          <span>Get Topicals</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </button>
    );
  };

  const isSubjectPickerActive = activeTab === 'directory' && !selectedSubject;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Atmospheric Optical Prism Header Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 dark:border-slate-800/90 p-6 sm:p-9 shadow-[0_22px_54px_-22px_rgba(2,132,199,0.24)]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${TOPICALS_BANNER_BG})` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-white/96 via-white/88 to-emerald-50/72 dark:from-[#060C1A]/95 dark:via-[#0A1429]/88 dark:to-[#071B26]/76"
        />

        <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            {selectedSubject && (
              <button
                type="button"
                onClick={() => {
                  setSelectedSubject(null);
                  setQuery('');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#064E3B] dark:text-emerald-400 hover:underline mb-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Subjects ({ALL_CAMBRIDGE_SUBJECTS.length})</span>
              </button>
            )}
            <p className="text-xs uppercase tracking-[0.12em] font-semibold text-[#064E3B] dark:text-emerald-400">
              Built by Sarang Kiyani · Chapter-by-Chapter Cambridge Practice
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 dark:text-white tracking-tight">
              {selectedSubject && selectedSubject !== 'All'
                ? `${selectedSubject} — Every Topical`
                : 'Cambridge O Level & IGCSE Topicals'}
            </h1>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              {isSubjectPickerActive
                ? `Choose any of the ${ALL_CAMBRIDGE_SUBJECTS.length} Cambridge subjects below to view every O Level (${O_LEVEL_MASTER_CATALOGUE.length} syllabuses) and IGCSE (${IGCSE_MASTER_CATALOGUE.length} syllabuses) chapter topical (${totalTopicCountAll} total).`
                : 'Practise each syllabus chapter question-by-question or solve a complete topical sheet directly in Heaven.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center p-1 rounded-xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-700 overflow-x-auto shadow-xs">
              <button
                type="button"
                onClick={() => setActiveTab('directory')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  activeTab === 'directory'
                    ? 'bg-[#064E3B] text-white dark:bg-sky-500 dark:text-slate-950 shadow-xs'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                Subject Topicals
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('topics')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  activeTab === 'topics'
                    ? 'bg-[#064E3B] text-white dark:bg-sky-500 dark:text-slate-950 shadow-xs'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                Curated Questions ({topicItems.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('knowledge')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  activeTab === 'knowledge'
                    ? 'bg-[#064E3B] text-white dark:bg-sky-500 dark:text-slate-950 shadow-xs'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                Revision Notes ({filteredDocs.length})
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenUpload}
              className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-sky-500 cursor-pointer whitespace-nowrap"
            >
              + Ingest Resource
            </button>

            <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />
          </div>
        </div>
      </div>

      {/* STEP 1: Subject Picker Grid */}
      {isSubjectPickerActive && (
        <div className="space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={subjectSearch}
                onChange={(e) => setSubjectSearch(e.target.value)}
                placeholder="Find a subject or syllabus code (e.g. Chemistry, 4024, Urdu)..."
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#064E3B] dark:focus:ring-sky-500"
              />
            </div>

            <button
              type="button"
              onClick={() => setSelectedSubject('All')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-[#064E3B] cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-[#064E3B] dark:text-sky-400" />
              <span>View All {totalTopicCountAll} Topicals Together</span>
            </button>
          </div>

          {/* Core Featured Subjects */}
          {filterSubjectList(orderedSubjects.prioritySubjects).length > 0 && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                  Core Cambridge Subjects
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Select a subject to practise every chapter topical with Sarang AI solutions &amp;
                  marking
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {filterSubjectList(orderedSubjects.prioritySubjects).map(renderSubjectCard)}
              </div>
            </div>
          )}

          {/* Additional Cambridge Subjects */}
          {filterSubjectList(orderedSubjects.additionalSubjects).length > 0 && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                  All Other Cambridge Syllabuses
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Additional Mathematics, Computer Science, English, Humanities &amp; Sciences
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {filterSubjectList(orderedSubjects.additionalSubjects).map(renderSubjectCard)}
              </div>
            </div>
          )}
        </div>
      )}

      {/* STEP 2 (or Curated Questions / Revision Notes tabs): Topicals for Chosen Subject */}
      {!isSubjectPickerActive && (
        <>
          {/* Filter Bar */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[240px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    activeTab === 'directory'
                      ? 'Search any topic, e.g. Circle Theorems, Electrolysis, Khilafat, Break-Even...'
                      : activeTab === 'topics'
                      ? 'Search curated questions, e.g. Quadratics, Refraction, Titration...'
                      : 'Search definitions, formulas, practical rules, or syllabus codes...'
                  }
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              {/* Qualification Segmented Filter */}
              <div className="inline-flex items-center p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                {(['All', 'O Level', 'IGCSE'] as const).map((qual) => (
                  <button
                    key={qual}
                    type="button"
                    onClick={() => setQualificationFilter(qual)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                      qualificationFilter === qual
                        ? 'bg-[#064E3B] text-white dark:bg-sky-500 dark:text-slate-950 font-semibold'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {qual}
                  </button>
                ))}
              </div>

              <select
                aria-label="Filter by Cambridge subject"
                value={selectedSubject || 'All'}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-xs font-medium text-slate-800 dark:text-slate-100"
              >
                <option value="All">All Cambridge Subjects ({ALL_CAMBRIDGE_SUBJECTS.length})</option>
                {orderedSubjects.allOrdered.map((sub) => (
                  <option key={sub.name} value={sub.name}>
                    {sub.name} ({sub.oLevelCode}
                    {sub.igcseCode && sub.igcseCode !== '—' ? ` / ${sub.igcseCode}` : ''})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {topicError && (
            <div className="rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 p-4 text-sm text-red-700 dark:text-red-200">
              {topicError}
            </div>
          )}

          {activeTab === 'directory' && (
            <div className="space-y-10">
              {groupedDirectory.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    No syllabus topics matched your current filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQualificationFilter('All');
                      setQuery('');
                    }}
                    className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                  >
                    Reset Topic Filters
                  </button>
                </div>
              ) : (
                groupedDirectory.map(([groupKey, group]) => (
                  <div key={groupKey} className="space-y-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                      <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
                        {group.subject}{' '}
                        <span className="font-mono-tabular text-base font-medium text-sky-700 dark:text-sky-400">
                          · {group.qualification} ({group.syllabusCode})
                        </span>
                      </h2>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {group.items.length} Official {group.qualification} Syllabus Topics
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {group.items.map((topic) => {
                        const busySingle = generatingTopicKey === `${topic.id}-single`;
                        const busySheet = generatingTopicKey === `${topic.id}-sheet`;
                        const anyBusy = busySingle || busySheet;

                        return (
                          <article
                            key={topic.id}
                            className="surface-prismatic-card rounded-2xl border border-slate-200/90 dark:border-slate-800/90 p-5 flex flex-col justify-between gap-4 hover:border-sky-400 dark:hover:border-sky-500 transition-all duration-150 hover:-translate-y-0.5"
                          >
                            <div className="space-y-2.5">
                              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                                <span className="font-mono-tabular font-semibold text-sky-700 dark:text-sky-400">
                                  Chapter {topic.chapterNumber} · {topic.qualification}
                                </span>
                                <span>{topic.paperFocus}</span>
                              </div>

                              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white leading-snug">
                                {topic.topicName}
                              </h3>

                              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                                {topic.keyConcepts.join(' · ')}
                              </p>
                            </div>

                            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <button
                                  type="button"
                                  disabled={anyBusy}
                                  onClick={() => handlePracticeTopic(topic, 'single')}
                                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#064E3B] hover:bg-[#053F30] dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer disabled:opacity-60 whitespace-nowrap"
                                >
                                  {busySingle ? (
                                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                  ) : (
                                    <PenTool className="w-3.5 h-3.5" />
                                  )}
                                  <span>{busySingle ? 'Building...' : 'One by One'}</span>
                                </button>

                                <button
                                  type="button"
                                  disabled={anyBusy}
                                  onClick={() => handlePracticeTopic(topic, 'sheet')}
                                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#064E3B] dark:hover:border-sky-400 text-slate-800 dark:text-slate-100 text-xs font-semibold cursor-pointer disabled:opacity-60 whitespace-nowrap"
                                >
                                  {busySheet ? (
                                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                  ) : (
                                    <FileSpreadsheet className="w-3.5 h-3.5 text-[#064E3B] dark:text-sky-400" />
                                  )}
                                  <span>{busySheet ? 'Building...' : 'Full Sheet'}</span>
                                </button>
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  onAskSarang({
                                    title: `${topic.subject} (${topic.syllabusCode}) — ${topic.topicName}`,
                                    subject: topic.subject,
                                    prompt: `Cambridge ${topic.qualification} ${topic.subject} (${topic.syllabusCode})\nChapter ${topic.chapterNumber}: ${topic.topicName}\nPaper Focus: ${topic.paperFocus}\nKey Concepts: ${topic.keyConcepts.join(', ')}`,
                                    initialUserQuestion: `Teach me "${topic.topicName}" for Cambridge ${topic.qualification} ${topic.subject} (${topic.syllabusCode}) with formulas, common mistakes, and one exam-style check question.`,
                                  })
                                }
                                className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer whitespace-nowrap"
                              >
                                <MessageSquare className="w-3.5 h-3.5" />
                                <span>Teach Topic with Sarang</span>
                              </button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'topics' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {topicItems.map(({ paper, question, questionIndex }) => (
                <article
                  key={question.id}
                  className="surface-glass-card rounded-2xl border border-slate-200/90 dark:border-slate-800/90 p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>
                        {paper.subject} · {paper.qualification} · {paper.paperCode}
                      </span>
                      <span className="font-mono-tabular font-semibold text-sky-700 dark:text-sky-400">
                        [{question.marks} marks]
                      </span>
                    </div>
                    <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {question.topic}
                    </h2>
                    <div className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3">
                      <MathText text={question.prompt} />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenQuestion(paper, questionIndex, 'single')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#064E3B] hover:bg-[#053F30] dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer"
                    >
                      <BookOpenCheck className="w-3.5 h-3.5" />
                      <span>Practise Question</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onAskSarang({
                          title: `${question.topic} (${paper.paperCode})`,
                          subject: paper.subject,
                          paperCode: paper.paperCode,
                          questionNumber: question.number,
                          prompt: question.prompt,
                          markSchemeText: question.officialMarkScheme.markingPoints
                            .map((m) => `${m.part} [${m.markCode}]: ${m.answer}`)
                            .join('\n'),
                          initialUserQuestion: `Teach me the core concepts behind "${question.topic}" before I solve this question.`,
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Learn Topic with Sarang</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {activeTab === 'knowledge' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredDocs.map((doc) => (
                <article
                  key={doc.id}
                  className="surface-glass-card rounded-2xl border border-slate-200/90 dark:border-slate-800/90 p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      {doc.subject} ({doc.syllabusCode}) · {doc.qualification} · Syllabus{' '}
                      {doc.syllabusYear}
                    </span>
                    <span className="font-medium text-sky-700 dark:text-sky-400">
                      {doc.resourceType}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                      {doc.title}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Topic: {doc.topic} · Source: {doc.verifiedSource}
                    </p>
                  </div>

                  <div className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    <MathText text={doc.content} />
                  </div>

                  {doc.formulas.length > 0 && (
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-1.5">
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Key Formulas &amp; Syntax
                      </p>
                      <div className="space-y-1 text-sm text-slate-900 dark:text-slate-100">
                        {doc.formulas.map((f, idx) => (
                          <MathText key={idx} text={f} />
                        ))}
                      </div>
                    </div>
                  )}

                  {doc.commonMistakes.length > 0 && (
                    <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                      <p className="font-semibold text-slate-900 dark:text-white">
                        Common Examiner Traps:
                      </p>
                      <ul className="list-disc pl-4 space-y-1">
                        {doc.commonMistakes.map((m, idx) => (
                          <li key={idx}>
                            <MathText text={m} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Indexed in Sarang RAG</span>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onAskSarang({
                          title: `${doc.subject}: ${doc.title}`,
                          subject: doc.subject,
                          prompt: `${doc.title}\n\n${doc.content}\n\nDefinitions: ${doc.keyDefinitions.join('; ')}`,
                          initialUserQuestion: `Teach me "${doc.title}" clearly and test me with 1 short Cambridge exam check question.`,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Teach This with Sarang</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
};
