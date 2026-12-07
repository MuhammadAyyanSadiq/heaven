import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileSpreadsheet,
  FileText,
  FileUp,
  Layers,
  MessageSquare,
  PenTool,
  Search,
} from 'lucide-react';
import {
  buildCompletePaperCatalogue,
  CataloguePaperEntry,
  IGCSE_MASTER_CATALOGUE,
  O_LEVEL_MASTER_CATALOGUE,
} from '../data/completeCatalogue';
import { ALL_CAMBRIDGE_SUBJECTS } from '../data/knowledgeBase';
import { materializeCataloguePaper } from '../data/paperMaterializer';
import { getOrderedCambridgeSubjects } from '../data/subjectOrdering';
import { PastPaper, Qualification } from '../types/cambridge';
import { SarangDrawerContext } from './SarangAIDrawer';
import { SubjectVisualBanner } from './SubjectVisualBanner';
import { ThemeToggle } from './ThemeToggle';

const PASTPAPERS_BANNER_BG = '/src/assets/images/pastpapers_backdrop_banner_1796416437650.jpg';

interface PastPaperLibraryProps {
  papers: PastPaper[];
  initialSubjectFilter?: string;
  startWithSubjectPicker?: boolean;
  navigationNonce?: number;
  theme: 'light' | 'dark';
  onToggleTheme: (next: 'light' | 'dark') => void;
  onOpenPaper: (
    paper: PastPaper,
    questionIndex?: number,
    timed?: boolean,
    solvingMode?: 'single' | 'sheet'
  ) => void;
  onOpenAnswerSheet: (paper: PastPaper) => void;
  onOpenUpload: (prefill?: CataloguePaperEntry) => void;
  onOpenTopics: (subject?: string) => void;
  onOpenKnowledgeBase: () => void;
  onAskSarang: (ctx: SarangDrawerContext) => void;
}

const PAGE_SIZE = 24;

export const PastPaperLibrary: React.FC<PastPaperLibraryProps> = ({
  papers,
  initialSubjectFilter = 'All',
  startWithSubjectPicker = false,
  navigationNonce = 0,
  theme,
  onToggleTheme,
  onOpenPaper,
  onOpenAnswerSheet,
  onOpenUpload,
  onOpenTopics,
  onOpenKnowledgeBase,
  onAskSarang,
}) => {
  const [choosingSubject, setChoosingSubject] = useState<boolean>(
    startWithSubjectPicker && initialSubjectFilter === 'All'
  );
  const [subjectSearch, setSubjectSearch] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [qualificationFilter, setQualificationFilter] = useState<'All' | Qualification>('All');
  const [subjectFilter, setSubjectFilter] = useState<string>(initialSubjectFilter);
  const [yearFilter, setYearFilter] = useState<string>('All');
  const [sessionFilter, setSessionFilter] = useState<string>('All');
  const [paperFilter, setPaperFilter] = useState<string>('All');
  const [variantFilter, setVariantFilter] = useState<string>('All');
  const [topicFilter, setTopicFilter] = useState<string>('All');
  const [interactiveOnly, setInteractiveOnly] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setSubjectFilter(initialSubjectFilter);
    setChoosingSubject(startWithSubjectPicker && initialSubjectFilter === 'All');
  }, [initialSubjectFilter, startWithSubjectPicker, navigationNonce]);

  const catalogueEntries = useMemo(() => buildCompletePaperCatalogue(papers), [papers]);
  const orderedSubjects = useMemo(() => getOrderedCambridgeSubjects(), []);

  // Precompute catalogue and interactive paper counts per subject for the Subject Picker cards
  const subjectStatsMap = useMemo(() => {
    const map = new Map<string, { totalPapers: number; fullInteractive: number }>();
    for (const entry of catalogueEntries) {
      const current = map.get(entry.subject) || { totalPapers: 0, fullInteractive: 0 };
      current.totalPapers += 1;
      if (entry.curatedPaper) current.fullInteractive += 1;
      map.set(entry.subject, current);
    }
    return map;
  }, [catalogueEntries]);

  const filterSubjects = (list: typeof ALL_CAMBRIDGE_SUBJECTS) => {
    const q = subjectSearch.trim().toLowerCase();
    if (!q) return list;
    return list.filter((s) =>
      `${s.name} ${s.oLevelCode} ${s.igcseCode} ${s.category}`.toLowerCase().includes(q)
    );
  };

  const years = useMemo(
    () =>
      Array.from(new Set(catalogueEntries.map((p) => String(p.year)))).sort(
        (a, b) => Number(b) - Number(a)
      ),
    [catalogueEntries]
  );

  const paperNumbers = useMemo(
    () => Array.from(new Set(catalogueEntries.map((p) => p.paperNumber))).sort(),
    [catalogueEntries]
  );

  const variants = useMemo(
    () => Array.from(new Set(catalogueEntries.map((p) => p.variant))).sort(),
    [catalogueEntries]
  );

  const availableTopics = useMemo(() => {
    const topicSet = new Set<string>();
    for (const entry of catalogueEntries) {
      if (subjectFilter !== 'All' && entry.subject !== subjectFilter) continue;
      for (const t of entry.topicsCovered) {
        topicSet.add(t);
      }
    }
    return Array.from(topicSet).sort();
  }, [catalogueEntries, subjectFilter]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalogueEntries.filter((entry) => {
      if (qualificationFilter !== 'All' && entry.qualification !== qualificationFilter) return false;
      if (subjectFilter !== 'All' && entry.subject !== subjectFilter) return false;
      if (yearFilter !== 'All' && String(entry.year) !== yearFilter) return false;
      if (sessionFilter !== 'All' && entry.session !== sessionFilter) return false;
      if (paperFilter !== 'All' && entry.paperNumber !== paperFilter) return false;
      if (variantFilter !== 'All' && entry.variant !== variantFilter) return false;
      if (topicFilter !== 'All' && !entry.topicsCovered.includes(topicFilter)) return false;
      if (interactiveOnly && !entry.curatedPaper) return false;
      if (!q) return true;

      const questionBlob = entry.curatedPaper
        ? entry.curatedPaper.questions.map((item) => `${item.topic} ${item.prompt}`).join(' ')
        : '';
      const haystack = `${entry.title} ${entry.subject} ${entry.syllabusCode} ${entry.paperCode} ${entry.year} ${entry.session} ${entry.topicsCovered.join(' ')} ${questionBlob}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [
    catalogueEntries,
    searchQuery,
    qualificationFilter,
    subjectFilter,
    yearFilter,
    sessionFilter,
    paperFilter,
    variantFilter,
    topicFilter,
    interactiveOnly,
  ]);

  useEffect(() => {
    setCurrentPage(1);
  }, [
    searchQuery,
    qualificationFilter,
    subjectFilter,
    yearFilter,
    sessionFilter,
    paperFilter,
    variantFilter,
    topicFilter,
    interactiveOnly,
  ]);

  useEffect(() => {
    if (topicFilter !== 'All' && !availableTopics.includes(topicFilter)) {
      setTopicFilter('All');
    }
  }, [availableTopics, topicFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredEntries.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedEntries = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredEntries.slice(start, start + PAGE_SIZE);
  }, [filteredEntries, safePage]);

  const resetFilters = () => {
    setSearchQuery('');
    setQualificationFilter('All');
    setYearFilter('All');
    setSessionFilter('All');
    setPaperFilter('All');
    setVariantFilter('All');
    setTopicFilter('All');
    setInteractiveOnly(false);
  };

  const handleSelectSubject = (subjectName: string) => {
    setSubjectFilter(subjectName);
    setChoosingSubject(false);
    resetFilters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSubjectCard = (sub: (typeof ALL_CAMBRIDGE_SUBJECTS)[number]) => {
    const stats = subjectStatsMap.get(sub.name) || { totalPapers: 0, fullInteractive: 0 };
    const codeLabel = `${sub.oLevelCode}${sub.igcseCode && sub.igcseCode !== '—' ? ` / ${sub.igcseCode}` : ''}`;
    return (
      <button
        key={sub.name}
        type="button"
        onClick={() => handleSelectSubject(sub.name)}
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
              {stats.totalPapers.toLocaleString()} interactive papers (2012–2025)
            </p>
          </div>
        </div>

        <div className="px-4 pb-4 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-[#064E3B] dark:text-emerald-400">
          <span>Past Papers</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </button>
    );
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Atmospheric Exam Hall Desk Header Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 dark:border-slate-800/90 p-6 sm:p-9 shadow-[0_22px_54px_-22px_rgba(2,132,199,0.24)]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${PASTPAPERS_BANNER_BG})` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-white/96 via-white/88 to-sky-50/72 dark:from-[#060C1A]/95 dark:via-[#0A1429]/88 dark:to-[#08192E]/74"
        />

        <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            {!choosingSubject && (
              <button
                type="button"
                onClick={() => {
                  setChoosingSubject(true);
                  setSubjectFilter('All');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#064E3B] dark:text-emerald-400 hover:underline mb-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Choose Another Subject</span>
              </button>
            )}
            <p className="text-xs uppercase tracking-[0.12em] font-semibold text-sky-700 dark:text-sky-400">
              Built by Sarang Kiyani · Complete CAIE Past Paper Archive (2012–2025)
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 dark:text-white tracking-tight">
              {choosingSubject
                ? 'Choose Your Cambridge Subject'
                : subjectFilter !== 'All'
                ? `${subjectFilter} — Past Papers`
                : 'Complete Cambridge Past Paper Library'}
            </h1>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              {choosingSubject
                ? `Pick any subject below to browse every Cambridge O Level (${O_LEVEL_MASTER_CATALOGUE.length} syllabuses) and IGCSE (${IGCSE_MASTER_CATALOGUE.length} syllabuses) past paper component (2012–2025) — all ${catalogueEntries.length.toLocaleString()} papers open instantaneously.`
                : 'Every listed paper opens immediately inside Heaven—solve questions one by one, on a full exam sheet, in timed mode, or view the worked Answer Key.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenTopics(subjectFilter !== 'All' ? subjectFilter : undefined)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-sky-500 cursor-pointer whitespace-nowrap"
            >
              <Layers className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              <span>Topicals</span>
            </button>

            <button
              type="button"
              onClick={onOpenKnowledgeBase}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-sky-500 cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              <span>Knowledge Base</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenUpload()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              <FileUp className="w-3.5 h-3.5" />
              <span>Upload Authorised PDF</span>
            </button>

            <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />
          </div>
        </div>
      </div>

      {/* Subject Selection Step */}
      {choosingSubject ? (
        <div className="space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={subjectSearch}
                onChange={(e) => setSubjectSearch(e.target.value)}
                placeholder="Search subjects (Mathematics, Urdu, Islamiyat, Physics...)"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#064E3B] dark:focus:ring-sky-500"
              />
            </div>

            <button
              type="button"
              onClick={() => handleSelectSubject('All')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-[#064E3B] cursor-pointer"
            >
              <span>Browse All Subjects Together ({catalogueEntries.length.toLocaleString()} Papers)</span>
            </button>
          </div>

          {/* 10 Requested Core Subjects */}
          {filterSubjects(orderedSubjects.prioritySubjects).length > 0 && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                  Core Examination Subjects
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Mathematics, Chemistry, Physics, Biology, Urdu, Pakistan Studies, Islamiyat,
                  Business Studies, Accounting &amp; Economics
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {filterSubjects(orderedSubjects.prioritySubjects).map(renderSubjectCard)}
              </div>
            </div>
          )}

          {/* All Remaining Cambridge Subjects */}
          {filterSubjects(orderedSubjects.additionalSubjects).length > 0 && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                  More Cambridge Subjects ({orderedSubjects.additionalSubjects.length})
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Additional Mathematics, Computer Science, English Language, Statistics, Geography
                  &amp; more
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {filterSubjects(orderedSubjects.additionalSubjects).map(renderSubjectCard)}
              </div>
            </div>
          )}
        </div>
      ) : (
        <>
          {/* Filter & Search Bar */}
          <div className="surface-glass-card rounded-2xl border border-slate-200/90 dark:border-slate-800/90 p-5 space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              <div className="lg:col-span-5 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search paper code (e.g. 4024/22/M/J/24), year, or topic..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="lg:col-span-7 flex flex-wrap items-center gap-2">
                {/* Qualification Segmented Control */}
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
                  aria-label="Filter by subject"
                  value={subjectFilter}
                  onChange={(e) => setSubjectFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-800 dark:text-slate-100"
                >
                  <option value="All">All Subjects ({ALL_CAMBRIDGE_SUBJECTS.length})</option>
                  {orderedSubjects.allOrdered.map((s) => (
                    <option key={s.name} value={s.name}>
                      {s.name} ({s.oLevelCode}
                      {s.igcseCode && s.igcseCode !== '—' ? ` / ${s.igcseCode}` : ''})
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by year"
                  value={yearFilter}
                  onChange={(e) => setYearFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-800 dark:text-slate-100"
                >
                  <option value="All">All Years (2012–2025)</option>
                  {years.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by session"
                  value={sessionFilter}
                  onChange={(e) => setSessionFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-800 dark:text-slate-100"
                >
                  <option value="All">All Sessions</option>
                  <option value="May/June">May/June</option>
                  <option value="Oct/Nov">Oct/Nov</option>
                  <option value="Feb/March">Feb/March</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                aria-label="Filter by paper component"
                value={paperFilter}
                onChange={(e) => setPaperFilter(e.target.value)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-800 dark:text-slate-100"
              >
                <option value="All">All Paper Components</option>
                {paperNumbers.map((pn) => (
                  <option key={pn} value={pn}>
                    {pn}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by variant"
                value={variantFilter}
                onChange={(e) => setVariantFilter(e.target.value)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-800 dark:text-slate-100"
              >
                <option value="All">All Variants</option>
                {variants.map((v) => (
                  <option key={v} value={v}>
                    Variant {v}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by topic"
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value)}
                className="max-w-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-800 dark:text-slate-100"
              >
                <option value="All">All Covered Topics ({availableTopics.length})</option>
                {availableTopics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>

              <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={interactiveOnly}
                  onChange={(e) => setInteractiveOnly(e.target.checked)}
                  className="rounded border-slate-300 text-sky-600"
                />
                <span>Curated Specimen &amp; Uploaded PDFs Only ({papers.length})</span>
              </label>

              {(searchQuery ||
                qualificationFilter !== 'All' ||
                yearFilter !== 'All' ||
                sessionFilter !== 'All' ||
                paperFilter !== 'All' ||
                variantFilter !== 'All' ||
                topicFilter !== 'All' ||
                interactiveOnly) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline px-2 cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 pt-1">
              <span>
                Showing <span className="font-mono-tabular font-semibold">{filteredEntries.length.toLocaleString()}</span>{' '}
                of <span className="font-mono-tabular font-semibold">{catalogueEntries.length.toLocaleString()}</span>{' '}
                solvable Cambridge papers · Page {safePage} of {totalPages}
              </span>
              <span>Board: Cambridge Assessment International Education (CAIE) · All Papers Solvable Instantly</span>
            </div>
          </div>

          {/* Papers Grid */}
          {filteredEntries.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-4">
              <p className="text-base font-medium text-slate-800 dark:text-slate-200">
                No matching papers found for the selected filters.
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Reset filters or upload an authorised Cambridge PDF to add it immediately.
              </p>
              <div className="flex justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Clear Filters
                </button>
                <button
                  type="button"
                  onClick={() => onOpenUpload()}
                  className="px-4 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold cursor-pointer"
                >
                  Upload Authorised PDF
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {paginatedEntries.map((entry) => {
                  const isCuratedOrUploaded = Boolean(entry.curatedPaper);
                  const resolvedPaper = entry.curatedPaper || materializeCataloguePaper(entry);

                  return (
                    <article
                      key={entry.id}
                      className="surface-prismatic-card rounded-2xl border border-slate-200/90 dark:border-slate-800/90 p-6 flex flex-col justify-between gap-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-sky-400 dark:hover:border-sky-500"
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span>
                            CAIE {entry.qualification} · {entry.session} {entry.year} · Variant{' '}
                            {entry.variant}
                          </span>
                          <span className="font-mono-tabular font-semibold text-sky-700 dark:text-sky-400">
                            {entry.paperCode}
                          </span>
                        </div>

                        <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white leading-snug">
                          {entry.subject} ({entry.syllabusCode}) — {entry.paperNumber}
                        </h2>

                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          {entry.title} · {resolvedPaper.sourceStatus}
                        </p>

                        <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
                          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                            {resolvedPaper.questions.length} Questions ·{' '}
                            {resolvedPaper.totalMarks} Marks · {resolvedPaper.durationMinutes} mins
                          </p>

                          <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                            <span className="font-semibold text-slate-900 dark:text-white">
                              Topics Tested:{' '}
                            </span>
                            {entry.topicsCovered.join(' · ')}
                          </p>

                          <div className="space-y-1 pt-1">
                            {resolvedPaper.questions.slice(0, 3).map((q, qIdx) => (
                              <button
                                key={q.id}
                                type="button"
                                onClick={() => onOpenPaper(resolvedPaper, qIdx, false, 'single')}
                                className="w-full text-left flex items-center justify-between gap-2 py-1 text-xs text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 cursor-pointer"
                              >
                                <span className="truncate">
                                  Q{q.number}. {q.topic}
                                </span>
                                <span className="font-mono-tabular text-slate-400 shrink-0">
                                  [{q.marks}m]
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Unified Instant Solving Actions for ALL 6,000+ Papers */}
                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenPaper(resolvedPaper, 0, false, 'single')}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#064E3B] hover:bg-[#053F30] dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer whitespace-nowrap"
                        >
                          <PenTool className="w-3.5 h-3.5" />
                          <span>One by One</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenPaper(resolvedPaper, 0, false, 'sheet')}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#064E3B]/40 dark:border-sky-500/60 bg-emerald-50/60 dark:bg-sky-950/40 text-[#064E3B] dark:text-sky-300 hover:bg-emerald-100/70 dark:hover:bg-sky-950 text-xs font-semibold cursor-pointer whitespace-nowrap"
                        >
                          <FileSpreadsheet className="w-3.5 h-3.5" />
                          <span>Solve on Sheet</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenPaper(resolvedPaper, 0, true, 'sheet')}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-sky-500 cursor-pointer whitespace-nowrap"
                        >
                          <Clock className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                          <span>Timed</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenAnswerSheet(resolvedPaper)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-sky-500 cursor-pointer whitespace-nowrap"
                        >
                          <FileText className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                          <span>Answer Key</span>
                        </button>

                        {!isCuratedOrUploaded && (
                          <button
                            type="button"
                            onClick={() => onOpenUpload(entry)}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-sky-500 cursor-pointer whitespace-nowrap"
                          >
                            <FileUp className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                            <span>Attach PDF</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            onAskSarang({
                              title: `${resolvedPaper.paperCode} Overview`,
                              subject: resolvedPaper.subject,
                              paperCode: resolvedPaper.paperCode,
                              prompt: resolvedPaper.questions
                                .map((q) => `Q${q.number} (${q.topic}, ${q.marks}m): ${q.prompt}`)
                                .join('\n\n'),
                              initialUserQuestion: `Give me an examiner briefing for ${resolvedPaper.paperCode} (${resolvedPaper.subject}): key topics tested, formulas needed, and common pitfalls.`,
                            })
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-xs font-semibold text-sky-700 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/50 cursor-pointer whitespace-nowrap"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Ask Sarang</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Pagination Bar */}
              {totalPages > 1 && (
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Displaying {(safePage - 1) * PAGE_SIZE + 1}–
                    {Math.min(safePage * PAGE_SIZE, filteredEntries.length)} of{' '}
                    {filteredEntries.length} papers
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => {
                        setCurrentPage((p) => Math.max(1, p - 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>Previous</span>
                    </button>

                    <span className="text-xs font-mono-tabular px-3 text-slate-600 dark:text-slate-300">
                      {safePage} / {totalPages}
                    </span>

                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => {
                        setCurrentPage((p) => Math.min(totalPages, p + 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </>
      )}
    </section>
  );
};
