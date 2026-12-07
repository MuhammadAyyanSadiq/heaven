import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Globe,
  GraduationCap,
  ImagePlus,
  Mail,
} from 'lucide-react';
import { FOUNDER_PROFILE } from '../data/pastPapers';
import { ThemeToggle } from './ThemeToggle';

interface AboutUsViewProps {
  founderPhoto: string;
  onUpdateFounderPhoto: (dataUrl: string) => void;
  onResetFounderPhoto: () => void;
  hasCustomPhoto: boolean;
  theme: 'light' | 'dark';
  onToggleTheme: (next: 'light' | 'dark') => void;
  onStartPractising: () => void;
  onOpenSarangAI: () => void;
}

const ABOUT_BACKDROP = '/src/assets/images/about_academy_backdrop_1796412450063.jpg';

export const AboutUsView: React.FC<AboutUsViewProps> = ({
  founderPhoto,
  onUpdateFounderPhoto,
  onResetFounderPhoto,
  hasCustomPhoto,
  theme,
  onToggleTheme,
  onStartPractising,
  onOpenSarangAI,
}) => {
  const [uploadError, setUploadError] = React.useState<string | null>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    setUploadError(null);
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (PNG, JPG, or WebP).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Portrait image must be under 5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      if (result) onUpdateFounderPhoto(result);
    };
    reader.onerror = () => {
      setUploadError('Could not read that image file. Please try another portrait.');
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="pb-16 space-y-14">
      {/* Architectural Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${ABOUT_BACKDROP})` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.18),transparent_50%),linear-gradient(to_bottom,rgba(6,12,26,0.85),rgba(6,12,26,0.78),rgba(6,12,26,0.92))]"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6 text-white">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs uppercase tracking-[0.14em] font-semibold text-sky-300">
              About Heaven · Built by Sarang Kiyani · {FOUNDER_PROFILE.domain}
            </p>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>

          <div className="max-w-3xl space-y-3">
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white tracking-tight text-balance">
              {FOUNDER_PROFILE.tributeHeading}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Built by Sarang Kiyani to empower Cambridge O Level &amp; IGCSE learners around the
              world with over 10 years of excellence in Mathematics, Chemistry, and Physics.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Founder Profile Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left: Portrait on Sky-Blue Backdrop */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="relative rounded-3xl overflow-hidden border border-sky-200/80 dark:border-sky-800/70 bg-gradient-to-br from-sky-100 via-sky-200/60 to-emerald-50 dark:from-[#0C1D3B] dark:to-[#071526] shadow-[0_24px_60px_-20px_rgba(2,132,199,0.25)] aspect-3/4 w-full">
              <img
                src={founderPhoto}
                alt={`${FOUNDER_PROFILE.name} — ${FOUNDER_PROFILE.role}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-transparent p-6 text-white">
                <p className="font-display text-2xl font-semibold">
                  {FOUNDER_PROFILE.name}
                </p>
                <p className="text-xs text-sky-200 mt-0.5">
                  Founder · Built by Sarang Kiyani
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <label className="inline-flex items-center gap-1.5 text-sky-700 dark:text-sky-400 font-medium hover:underline cursor-pointer">
                <ImagePlus className="w-3.5 h-3.5" />
                <span>Upload updated portrait</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
              {hasCustomPhoto && (
                <button
                  type="button"
                  onClick={onResetFounderPhoto}
                  className="hover:underline cursor-pointer"
                >
                  Restore original photo
                </button>
              )}
            </div>
            {uploadError && (
              <p className="text-xs text-red-600 dark:text-red-400">{uploadError}</p>
            )}
          </div>

          {/* Right: Complete Sir Sarang Kiyani Tribute & Biography */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-sky-700 dark:text-sky-400">
                  Built by Sarang Kiyani · Founder Profile
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white leading-snug text-balance">
                  {FOUNDER_PROFILE.tributeHeading}
                </h2>
              </div>

              <div className="space-y-4 text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed">
                {FOUNDER_PROFILE.storyParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                <p className="text-xs font-semibold text-slate-900 dark:text-white">
                  Academic Distinction &amp; Mission
                </p>
                <ul className="space-y-2">
                  {FOUNDER_PROFILE.credentials.map((cred, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenSarangAI}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-sm font-semibold cursor-pointer"
              >
                <GraduationCap className="w-4 h-4" />
                <span>Learn with Sarang AI</span>
              </button>
              <button
                type="button"
                onClick={onStartPractising}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white hover:border-sky-500 cursor-pointer"
              >
                <span>Browse Past Paper Library</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Three Platform Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-slate-200/80 dark:border-slate-800/80">
          <div className="surface-glass-card rounded-2xl border border-slate-200/90 dark:border-slate-800/90 p-6 space-y-2.5">
            <BookOpen className="w-5 h-5 text-sky-600 dark:text-sky-400" />
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Verified Sources First
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Official Cambridge marking schemes are always separated from AI Tutor workings.
              Sarang AI cites retrieved syllabus &amp; past paper sources and flags uncertainty
              honestly.
            </p>
          </div>

          <div className="surface-glass-card rounded-2xl border border-slate-200/90 dark:border-slate-800/90 p-6 space-y-2.5">
            <Award className="w-5 h-5 text-sky-600 dark:text-sky-400" />
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Examiner Marking Intelligence
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Learn how M1 method marks, A1 accuracy marks, and underlined keywords work—with
              automated feedback that tracks weak topics across your study sessions.
            </p>
          </div>

          <div className="surface-glass-card rounded-2xl border border-slate-200/90 dark:border-slate-800/90 p-6 space-y-2.5">
            <Globe className="w-5 h-5 text-sky-600 dark:text-sky-400" />
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Built for Global Learners
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Hosted at <span className="font-mono-tabular">{FOUNDER_PROFILE.domain}</span> with
              full Light &amp; Dark study themes, printable answer sheets, and all 14+ Cambridge O
              Level &amp; IGCSE subjects.
            </p>
          </div>
        </div>

        {/* Contact Row */}
        <div className="bg-academic-grid rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B1324] p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              Academic Inquiries &amp; Authorised Paper Submissions
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Reach Sir Sarang Kiyani directly regarding syllabuses, tutoring, or school
              partnerships.
            </p>
          </div>
          <a
            href={`mailto:${FOUNDER_PROFILE.email}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-white hover:border-sky-500"
          >
            <Mail className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
            <span>{FOUNDER_PROFILE.email}</span>
          </a>
        </div>
      </section>
    </div>
  );
};
