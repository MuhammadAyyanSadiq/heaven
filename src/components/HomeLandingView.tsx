import React, { useMemo } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  Compass,
  FileText,
  FileUp,
  GraduationCap,
  Layers,
  MessageSquare,
  PenTool,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { buildCompletePaperCatalogue, getAllOLevelTopics } from '../data/completeCatalogue';
import { ALL_CAMBRIDGE_SUBJECTS } from '../data/knowledgeBase';
import { FOUNDER_PROFILE, SUBJECT_CATALOG } from '../data/pastPapers';
import { PastPaper } from '../types/cambridge';
import { MathText } from './MathText';
import { SubjectVisualBanner } from './SubjectVisualBanner';
import { ThemeToggle } from './ThemeToggle';

interface HomeLandingViewProps {
  founderPhoto: string;
  papers: PastPaper[];
  theme: 'light' | 'dark';
  onToggleTheme: (next: 'light' | 'dark') => void;
  onExploreTopicals: (subject?: string) => void;
  onBrowsePastPapers: (subject?: string) => void;
  onOpenSarangAI: (subject?: string) => void;
  onOpenPaper: (paper: PastPaper) => void;
  onOpenAnswerSheets: () => void;
  onOpenUpload: () => void;
  onOpenAbout: () => void;
  onPromptSignIn: () => void;
}

const HERO_LIGHT_BG = '/src/assets/images/hero_cambridge_study_1796472223884.jpg';
const HERO_DARK_BG = '/src/assets/images/hero_cambridge_dark_1796416436341.jpg';
const ACADEMY_HALL_BG = '/src/assets/images/about_academy_backdrop_1796412450063.jpg';
const SARANG_SHOWCASE_BG = '/src/assets/images/sarang_ai_studio_orb_1796472222545.jpg';
const HEAVEN_CREST_IMG = '/src/assets/images/heaven_celestial_crest_1796472221606.jpg';

export const HomeLandingView: React.FC<HomeLandingViewProps> = ({
  founderPhoto,
  papers,
  theme,
  onToggleTheme,
  onExploreTopicals,
  onBrowsePastPapers,
  onOpenSarangAI,
  onOpenPaper,
  onOpenAnswerSheets,
  onOpenUpload,
  onOpenAbout,
  onPromptSignIn,
}) => {
  const { user } = useAuth();

  const totalCatalogueCount = useMemo(
    () => buildCompletePaperCatalogue(papers).length,
    [papers]
  );
  const totalTopicsCount = useMemo(() => getAllOLevelTopics('All').length, []);

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section with Layered Architectural & Atmospheric Lighting */}
      <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80">
        {/* Light Mode Sunlit Cambridge Atrium Backdrop + Luminous Radial Glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 dark:hidden bg-cover bg-center opacity-75 scale-[1.02]"
          style={{ backgroundImage: `url(${HERO_LIGHT_BG})` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 dark:hidden bg-[radial-gradient(ellipse_at_top_right,rgba(14,165,233,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(6,78,59,0.08),transparent_55%),linear-gradient(125deg,rgba(255,255,255,0.93)_0%,rgba(242,249,255,0.82)_50%,rgba(255,255,255,0.92)_100%)]"
        />

        {/* Dark Mode Midnight Cambridge Observatory Backdrop + Cobalt Radial Glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden dark:block bg-cover bg-center opacity-70 scale-[1.02]"
          style={{ backgroundImage: `url(${HERO_DARK_BG})` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden dark:block bg-[radial-gradient(ellipse_at_top_left,rgba(56,189,248,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(16,185,129,0.10),transparent_55%),linear-gradient(125deg,rgba(5,10,22,0.93)_0%,rgba(10,20,44,0.80)_52%,rgba(5,10,22,0.95)_100%)]"
        />

        {/* Subtle Architectural Grid Layer */}
        <div aria-hidden="true" className="bg-academic-grid absolute inset-0 opacity-60" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 space-y-10">
          {/* Top Utility Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-medium tracking-wide text-slate-700 dark:text-slate-300">
              Built by Sarang Kiyani · Cambridge O Level &amp; IGCSE ·{' '}
              <span className="font-mono-tabular font-semibold text-sky-700 dark:text-sky-400">
                {FOUNDER_PROFILE.domain}
              </span>
            </p>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>

          {/* Balanced 2-Column Hero Split: Founder Portrait FIRST -> Headline & Primary CTAs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Column 1: Framed Sky-Blue Portrait */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-sky-200/80 dark:border-sky-800/60 bg-white/95 dark:bg-[#0C162B]/95 backdrop-blur-xl overflow-hidden shadow-[0_24px_64px_-18px_rgba(2,132,199,0.24)] dark:shadow-[0_28px_72px_-18px_rgba(14,165,233,0.22)] ring-1 ring-inset ring-white/70 dark:ring-white/10"
            >
              <div className="relative bg-gradient-to-br from-sky-100 via-sky-200/70 to-emerald-50 dark:from-[#0C1D3B] dark:via-[#081326] dark:to-[#071A24] aspect-4/4 sm:aspect-3/4 lg:flex-1 lg:min-h-[420px] overflow-hidden">
                <img
                  src={founderPhoto}
                  alt={`${FOUNDER_PROFILE.name} — ${FOUNDER_PROFILE.role}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-transparent p-6 text-white">
                  <p className="font-display text-2xl font-semibold tracking-tight">
                    {FOUNDER_PROFILE.name}
                  </p>
                  <p className="text-xs font-medium text-sky-200 mt-1">
                    Founder · Built by Sarang Kiyani
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-3 bg-white/90 dark:bg-[#0A1223]/90">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  10+ Years · Mathematics, Chemistry &amp; Physics
                </span>
                <button
                  type="button"
                  onClick={onOpenAbout}
                  className="text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Read Story →
                </button>
              </div>
            </motion.div>

            {/* Column 2: Editorial Headline, Introduction & Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-center space-y-7 py-2"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl overflow-hidden border border-amber-400/50 shadow-sm shrink-0 bg-[#071122]">
                    <img
                      src={HEAVEN_CREST_IMG}
                      alt="Heaven Academic Crest"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs uppercase tracking-[0.14em] font-semibold text-sky-700 dark:text-sky-400">
                    Heaven · Built by Sarang Kiyani
                  </p>
                </div>
                <h1 className="font-display text-3xl sm:text-5xl lg:text-[56px] font-semibold text-slate-950 dark:text-white tracking-[-0.02em] leading-[1.06] text-balance">
                  {FOUNDER_PROFILE.headline}
                </h1>
                <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed max-w-2xl">
                  {FOUNDER_PROFILE.introduction}
                </p>
              </div>

              <div className="space-y-2.5 pt-1">
                {FOUNDER_PROFILE.credentials.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 text-sm font-medium text-slate-800 dark:text-slate-100"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#064E3B] dark:text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Primary CTA Block: Get Topicals -> | Past Papers */}
              <div className="space-y-3.5 pt-2">
                <div className="flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onExploreTopicals()}
                    className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#064E3B] hover:bg-[#053F30] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 text-sm sm:text-base font-semibold shadow-[0_14px_30px_-10px_rgba(6,78,59,0.52)] dark:shadow-[0_14px_32px_-10px_rgba(16,185,129,0.45)] transition-all duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                  >
                    <span>Get Topicals</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onBrowsePastPapers()}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl border border-slate-300/90 dark:border-slate-700 bg-white/95 hover:bg-white dark:bg-slate-900/95 dark:hover:bg-slate-800 backdrop-blur-md text-slate-900 dark:text-white text-sm sm:text-base font-semibold shadow-[0_10px_24px_-12px_rgba(15,23,42,0.16)] transition-all duration-150 hover:-translate-y-0.5 hover:border-sky-400 dark:hover:border-sky-500 cursor-pointer whitespace-nowrap"
                  >
                    <span>Past Papers</span>
                  </button>
                </div>

                {!user ? (
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Free for every student.{' '}
                    <button
                      type="button"
                      onClick={onPromptSignIn}
                      className="font-semibold text-[#064E3B] dark:text-emerald-400 underline underline-offset-4 hover:opacity-80 cursor-pointer"
                    >
                      Sign in to Heaven
                    </button>{' '}
                    to save your answers and progress across devices.
                  </p>
                ) : (
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Signed in as{' '}
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {user.displayName || user.email}
                    </span>{' '}
                    · Free for every student, with saved progress &amp; answer sheets.
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => onOpenSarangAI()}
                    className="inline-flex items-center gap-1.5 text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
                  >
                    <GraduationCap className="w-4 h-4" />
                    <span>Ask Sarang AI Teacher →</span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenAnswerSheets}
                    className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                    <span>Answer Sheets</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Unified Architectural Academic Proof Strip */}
          <div className="surface-prismatic-card rounded-2xl border border-slate-200/90 dark:border-sky-900/60 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80 dark:divide-slate-800/80 overflow-hidden">
            <div className="p-5 sm:p-6 space-y-1">
              <p className="font-mono-tabular text-2xl font-semibold text-sky-700 dark:text-sky-400">
                10+ Years
              </p>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Teaching Excellence
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Mathematics, Chemistry &amp; Physics
              </p>
            </div>

            <div className="p-5 sm:p-6 space-y-1">
              <p className="font-mono-tabular text-2xl font-semibold text-sky-700 dark:text-sky-400">
                {ALL_CAMBRIDGE_SUBJECTS.length} Subjects
              </p>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {totalTopicsCount} Syllabus Topicals
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {totalCatalogueCount.toLocaleString()} O Level &amp; IGCSE papers
              </p>
            </div>

            <div className="p-5 sm:p-6 space-y-1">
              <p className="font-mono-tabular text-2xl font-semibold text-sky-700 dark:text-sky-400">
                Dual Solving
              </p>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                One-by-One or Full Sheet
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Write directly in Heaven
              </p>
            </div>

            <div className="p-5 sm:p-6 space-y-1">
              <p className="font-mono-tabular text-2xl font-semibold text-sky-700 dark:text-sky-400">
                M1 / A1
              </p>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Official Mark Schemes
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Strictly separated from AI answers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Sir Sarang Kiyani – A Teacher Beyond Excellence */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800/90 shadow-[0_28px_72px_-22px_rgba(15,23,42,0.42)]">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${ACADEMY_HALL_BG})` }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.16),transparent_48%),linear-gradient(105deg,rgba(5,14,32,0.96)_0%,rgba(9,23,49,0.90)_58%,rgba(11,30,61,0.80)_100%)]"
          />

          <div className="relative z-10 p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center text-white">
            <div className="lg:col-span-8 space-y-5">
              <p className="text-xs uppercase tracking-[0.14em] font-semibold text-sky-300">
                Built by Sarang Kiyani · Educator Tribute
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white leading-tight text-balance">
                {FOUNDER_PROFILE.tributeHeading}
              </h2>
              <div className="space-y-4 text-sm sm:text-[15px] text-slate-200 leading-relaxed max-w-3xl">
                {FOUNDER_PROFILE.storyParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <div className="pt-3 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenAbout}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold cursor-pointer transition-colors"
                >
                  <span>Read Full Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenSarangAI()}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/25 bg-white/10 hover:bg-white/15 backdrop-blur-sm text-white text-xs font-semibold cursor-pointer transition-colors"
                >
                  <GraduationCap className="w-4 h-4 text-sky-300" />
                  <span>Study with Sarang AI</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <div className="rounded-2xl border border-white/15 bg-white/8 backdrop-blur-md ring-1 ring-inset ring-white/10 p-6 space-y-2">
                <p className="font-mono-tabular text-2xl font-semibold text-sky-300">
                  10+ Years
                </p>
                <p className="text-sm font-semibold text-white">
                  Transforming Complex Concepts
                </p>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Turning challenging topics in Mathematics, Chemistry, and Physics into simple,
                  engaging, exam-ready understanding.
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/8 backdrop-blur-md ring-1 ring-inset ring-white/10 p-6 space-y-2">
                <p className="font-mono-tabular text-2xl font-semibold text-emerald-300">
                  Global Impact
                </p>
                <p className="text-sm font-semibold text-white">
                  Mentor Beyond Examinations
                </p>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Empowering students worldwide with critical thinking, confidence, and a lifelong
                  love of learning.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Core Subject Plates & Complete Coverage */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">
              Core Cambridge Subjects &amp; Syllabuses
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Jump directly into past paper components, chapter topicals, or study any O Level
              &amp; IGCSE subject with Sarang AI.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onExploreTopicals()}
            className="text-sm font-semibold text-[#064E3B] dark:text-emerald-400 hover:underline cursor-pointer"
          >
            Explore All Topicals by Subject →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SUBJECT_CATALOG.slice(0, 6).map((sub) => (
            <div
              key={sub.name}
              className="surface-prismatic-card group rounded-2xl border border-slate-200/90 dark:border-slate-800/90 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-sky-400 dark:hover:border-sky-500 hover:shadow-[0_24px_52px_-14px_rgba(2,132,199,0.24)]"
            >
              <div>
                <SubjectVisualBanner
                  subjectName={sub.name}
                  category={sub.name}
                  heightClass="aspect-16/10"
                  bottomLeftText={`O Level ${sub.oLevelCode} · IGCSE ${sub.igcseCode}`}
                />
                <div className="p-5 space-y-2">
                  <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                    {sub.name}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {sub.tagline}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3.5 flex items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800/80">
                <button
                  type="button"
                  onClick={() => onBrowsePastPapers(sub.name)}
                  className="text-xs font-semibold text-slate-900 dark:text-white hover:text-sky-600 dark:hover:text-sky-400 cursor-pointer"
                >
                  Past Papers
                </button>
                <button
                  type="button"
                  onClick={() => onExploreTopicals(sub.name)}
                  className="text-xs font-semibold text-[#064E3B] dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  Get Topicals →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* All Cambridge Subjects Structured Directory */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 dark:border-slate-800/90 bg-white/85 dark:bg-[#0B1426]/85 backdrop-blur-xl p-7 sm:p-8 space-y-5 shadow-[0_14px_36px_-18px_rgba(15,23,42,0.12)]">
          <div aria-hidden="true" className="bg-academic-grid absolute inset-0 opacity-50" />
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                Complete Cambridge Subject Directory ({ALL_CAMBRIDGE_SUBJECTS.length} Subjects)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                Select any subject to open its chapter topicals, or ask Sarang AI directly
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenSarangAI('Any Cambridge Subject')}
              className="text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
            >
              Or ask Sarang AI about any syllabus →
            </button>
          </div>

          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5">
            {ALL_CAMBRIDGE_SUBJECTS.map((sub) => (
              <button
                key={sub.name}
                type="button"
                onClick={() => onExploreTopicals(sub.name)}
                className="text-left rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-900/75 hover:border-[#064E3B] dark:hover:border-sky-400 hover:bg-white dark:hover:bg-slate-900 p-3 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-xs cursor-pointer"
              >
                <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                  {sub.name}
                </p>
                <p className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                  {sub.oLevelCode} / {sub.igcseCode}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Featured Examination Papers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">
              Featured Examination Papers
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Attempt one question at a time or write your full solution on the interactive exam
              sheet.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenUpload}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-sky-600 cursor-pointer"
            >
              <FileUp className="w-3.5 h-3.5" />
              <span>Upload Authorised Paper</span>
            </button>
            <button
              type="button"
              onClick={() => onBrowsePastPapers()}
              className="text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
            >
              Browse All Subjects →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {papers.slice(0, 3).map((paper) => (
            <div
              key={paper.id}
              className="surface-glass-card rounded-2xl border border-slate-200/90 dark:border-slate-800/90 p-6 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400 dark:hover:border-sky-500"
            >
              <div className="space-y-2.5">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {paper.qualification} · {paper.session} {paper.year} ·{' '}
                  <span className="font-mono-tabular font-semibold text-sky-700 dark:text-sky-400">
                    {paper.paperCode}
                  </span>
                </p>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {paper.subject} — {paper.paperNumber}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {paper.questions.length} structured questions · {paper.totalMarks} marks ·
                  Includes VIEW MARKING SCHEME &amp; Full Sheet mode
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenPaper(paper)}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer transition-colors"
              >
                Open Question Workspace
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: Sarang AI Live Classroom Preview Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden border border-slate-800 dark:border-sky-900/70 shadow-[0_28px_80px_-20px_rgba(2,132,199,0.28)]">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${SARANG_SHOWCASE_BG})` }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.18),transparent_50%),linear-gradient(135deg,rgba(6,14,31,0.94)_0%,rgba(11,24,51,0.86)_55%,rgba(6,14,31,0.95)_100%)]"
          />

          <div className="relative z-10 p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center text-white">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs uppercase tracking-[0.14em] font-semibold text-sky-300">
                SARANG AI — Built by Sarang Kiyani
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white leading-tight text-balance">
                Step-by-step teaching, official mark-scheme grading, and RAG-cited notes.
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                Upload any past paper PDF or handwritten question photo, choose from 6 pedagogical
                explanation styles, track weak syllabus chapters, and get line-by-line mark feedback
                without ever confusing AI estimates with official Cambridge marking schemes.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-xl border border-white/12 bg-white/5 backdrop-blur-sm p-3.5 space-y-1">
                  <Compass className="w-4 h-4 text-sky-300" />
                  <p className="text-xs font-semibold text-white">6 Teaching Modes</p>
                  <p className="text-[11px] text-slate-300">Simply, Standard, Deep &amp; Technique</p>
                </div>
                <div className="rounded-xl border border-white/12 bg-white/5 backdrop-blur-sm p-3.5 space-y-1">
                  <Award className="w-4 h-4 text-sky-300" />
                  <p className="text-xs font-semibold text-white">Examiner Marking</p>
                  <p className="text-[11px] text-slate-300">M1/A1/B1 breakdown &amp; feedback</p>
                </div>
                <div className="rounded-xl border border-white/12 bg-white/5 backdrop-blur-sm p-3.5 space-y-1">
                  <Layers className="w-4 h-4 text-sky-300" />
                  <p className="text-xs font-semibold text-white">RAG Citations</p>
                  <p className="text-[11px] text-slate-300">Paper code, year &amp; syllabus refs</p>
                </div>
                <div className="rounded-xl border border-white/12 bg-white/5 backdrop-blur-sm p-3.5 space-y-1">
                  <PenTool className="w-4 h-4 text-sky-300" />
                  <p className="text-xs font-semibold text-white">PDF, Photo &amp; Voice</p>
                  <p className="text-[11px] text-slate-300">Multimodal Cambridge tutoring</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenSarangAI()}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-sm font-semibold cursor-pointer transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Open Sarang AI Chat</span>
                </button>
                <button
                  type="button"
                  onClick={() => onExploreTopicals()}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/25 bg-white/10 hover:bg-white/15 text-sm font-semibold text-white cursor-pointer transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-sky-300" />
                  <span>Browse Subject Topicals</span>
                </button>
              </div>
            </div>

            {/* Live Worked Cambridge Preview Panel */}
            <div className="lg:col-span-6 rounded-2xl border border-white/15 bg-[#091326]/92 backdrop-blur-xl ring-1 ring-inset ring-white/10 p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <img
                    src={founderPhoto}
                    alt="Sarang AI Preview"
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-lg object-cover object-top border border-sky-400/50"
                  />
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Sarang AI · Cambridge Standard Mode
                    </p>
                    <p className="text-[11px] text-sky-300 font-mono-tabular">
                      Ref: 4024/22/M/J/24 · Q1
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-mono-tabular text-sky-300">
                  Mathematics (4024)
                </span>
              </div>

              <div className="space-y-3 text-xs text-slate-200">
                <div className="rounded-xl bg-white/5 border border-white/10 p-3.5 space-y-1.5">
                  <p className="font-semibold text-sky-300">
                    1. Factorise and identify intercepts
                  </p>
                  <div className="text-slate-100">
                    <MathText text="$$2x^2 - 7x - 15 = (2x + 3)(x - 5)$$" />
                  </div>
                  <p className="text-slate-300">
                    Coordinates required for B1 B1: $(-1.5, 0)$ and $(5, 0)$.
                  </p>
                </div>

                <div className="rounded-xl bg-white/5 border border-white/10 p-3.5 space-y-1.5">
                  <p className="font-semibold text-sky-300">
                    2. Turning point by symmetry [M1 A1 B1]
                  </p>
                  <div className="text-slate-100">
                    <MathText text="$x = \frac{-1.5 + 5}{2} = 1.75 \implies y = -21.125$ — Minimum point" />
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpenCheck className="w-3.5 h-3.5 text-sky-400" />
                  <span>Verified against CAIE Mark Scheme</span>
                </span>
                <button
                  type="button"
                  onClick={() => onOpenSarangAI('Mathematics')}
                  className="text-sky-300 font-semibold hover:underline cursor-pointer"
                >
                  Try Live Tutor →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
