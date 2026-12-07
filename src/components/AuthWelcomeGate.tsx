import React, { useState } from 'react';
import {
  BookOpenCheck,
  Cloud,
  Eye,
  EyeOff,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { FOUNDER_PROFILE } from '../data/pastPapers';
import { ThemeToggle } from './ThemeToggle';

const HERO_LIGHT_BG = '/src/assets/images/hero_cambridge_study_1796472223884.jpg';
const HERO_DARK_BG = '/src/assets/images/hero_cambridge_dark_1796416436341.jpg';
const HEAVEN_CREST_IMAGE = '/src/assets/images/heaven_celestial_crest_1796472221606.jpg';

interface AuthWelcomeGateProps {
  founderPhoto: string;
  theme: 'light' | 'dark';
  onToggleTheme: (next: 'light' | 'dark') => void;
  onAuthenticated: (studentName?: string) => void;
}

type GateMode = 'signin' | 'signup' | 'reset';

export const AuthWelcomeGate: React.FC<AuthWelcomeGateProps> = ({
  founderPhoto,
  theme,
  onToggleTheme,
  onAuthenticated,
}) => {
  const {
    signingIn,
    authError,
    signInWithEmailPassword,
    signUpWithEmailPassword,
    sendPasswordReset,
    clearAuthError,
  } = useAuth();

  const [mode, setMode] = useState<GateMode>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [founderError, setFounderError] = useState(false);

  const switchMode = (next: GateMode) => {
    setMode(next);
    setStatusNotice(null);
    clearAuthError();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearAuthError();
    setStatusNotice(null);

    if (mode === 'reset') {
      const sent = await sendPasswordReset(email);
      if (sent) {
        setStatusNotice(
          `Password reset link sent to ${email.trim()}. Check your inbox (and Spam folder), then sign in.`
        );
      }
      return;
    }

    if (mode === 'signup') {
      const cleanName = fullName.trim();
      const created = await signUpWithEmailPassword(cleanName, email, password);
      if (created) {
        onAuthenticated(cleanName || created.displayName || undefined);
      }
      return;
    }

    const signedIn = await signInWithEmailPassword(email, password);
    if (signedIn) {
      onAuthenticated(signedIn.displayName || undefined);
    }
  };

  const headingText =
    mode === 'signup'
      ? 'Create Heaven Account'
      : mode === 'reset'
      ? 'Reset Heaven Password'
      : signingIn
      ? 'Signing in to Heaven...'
      : 'Signing in to Heaven';

  return (
    <div className="relative min-h-screen flex flex-col bg-academy-aura-light dark:bg-academy-aura-dark text-slate-900 dark:text-slate-100 transition-colors duration-200 overflow-x-hidden">
      {/* Atmospheric Light/Dark Backdrops */}
      <div
        aria-hidden="true"
        className="fixed inset-0 dark:hidden bg-cover bg-center opacity-35 pointer-events-none"
        style={{ backgroundImage: `url(${HERO_LIGHT_BG})` }}
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 hidden dark:block bg-cover bg-center opacity-30 pointer-events-none"
        style={{ backgroundImage: `url(${HERO_DARK_BG})` }}
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-academic-grid opacity-45 pointer-events-none"
      />

      {/* Minimal Top Bar */}
      <header className="relative z-10 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#060C1A]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
              Heaven
            </span>
            <span className="hidden sm:inline text-xs text-slate-500 dark:text-slate-400">
              {FOUNDER_PROFILE.domain}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />
          </div>
        </div>
      </header>

      {/* Main Two-Column Gate */}
      <main className="relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Showcase Column */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8 py-2">
              <div className="space-y-6">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#064E3B] dark:text-sky-400">
                  Heaven · Built by Sarang Kiyani
                </p>

                <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-slate-950 dark:text-white leading-[1.1] text-balance">
                  Sign in or register to enter your Cambridge study workspace.
                </h1>

                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                  Create your student account or sign in to access 18 Cambridge O Level and IGCSE
                  subjects, past paper booklets, chapter topicals, official marking schemes, and
                  Sarang AI.
                </p>

                <div className="pt-2 divide-y divide-slate-200/80 dark:divide-slate-800/90 max-w-xl">
                  <div className="py-4 flex items-start gap-3.5">
                    <BookOpenCheck className="w-5 h-5 text-[#064E3B] dark:text-sky-400 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                        Interactive Past Papers &amp; Topicals
                      </h2>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Solve 2012–2025 papers question-by-question or as ruled exam booklets with
                        instant marking.
                      </p>
                    </div>
                  </div>

                  <div className="py-4 flex items-start gap-3.5">
                    <Sparkles className="w-5 h-5 text-[#064E3B] dark:text-sky-400 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                        Sarang AI Step-by-Step Mentor
                      </h2>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Get Cambridge examiner feedback, step-by-step derivations, and personalized
                        weak-topic practice.
                      </p>
                    </div>
                  </div>

                  <div className="py-4 flex items-start gap-3.5">
                    <Cloud className="w-5 h-5 text-[#064E3B] dark:text-sky-400 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                        Immediate Access &amp; Cloud Sync
                      </h2>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Start studying right after creating your account. Verify your email whenever
                        ready to sync answers across devices.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-200/80 dark:border-slate-800/80 max-w-xl">
                {!founderError ? (
                  <img
                    src={founderPhoto}
                    alt={FOUNDER_PROFILE.name}
                    referrerPolicy="no-referrer"
                    onError={() => setFounderError(true)}
                    className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-[#064E3B] text-white flex items-center justify-center text-xs font-semibold shrink-0">
                    SK
                  </div>
                )}
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {FOUNDER_PROFILE.name}
                  </span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{FOUNDER_PROFILE.domain}</span>
                </div>
              </div>
            </div>

            {/* Right Authentication Card */}
            <div className="lg:col-span-6 flex items-center justify-center lg:justify-end">
              <div className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-200/90 dark:border-sky-800/60 bg-white dark:bg-[#0B1528] shadow-[0_30px_80px_-20px_rgba(2,132,199,0.28)]">
                {/* Illuminated Heaven Crest Header */}
                <div className="px-7 pt-7 pb-5 bg-gradient-to-br from-[#061226] via-[#0B1D3B] to-[#072B2E] text-white border-b border-white/10">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl overflow-hidden border border-amber-300/45 shadow-[0_8px_24px_-6px_rgba(245,158,11,0.45)] shrink-0 bg-[#071122]">
                      <img
                        src={HEAVEN_CREST_IMAGE}
                        alt="Heaven Academic Crest"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-amber-300">
                        Heaven Student Portal
                      </p>
                      <h2 className="font-display text-2xl font-semibold text-white tracking-tight">
                        {headingText}
                      </h2>
                    </div>
                  </div>
                </div>

                <div className="p-7 space-y-5">
                  {mode !== 'reset' && (
                    <div
                      role="tablist"
                      aria-label="Account mode"
                      className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'signin'}
                        onClick={() => switchMode('signin')}
                        className={`py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          mode === 'signin'
                            ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        Sign In
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'signup'}
                        onClick={() => switchMode('signup')}
                        className={`py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          mode === 'signup'
                            ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        Register
                      </button>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    {mode === 'signup' && (
                      <div className="space-y-1">
                        <label
                          htmlFor="gate-fullname"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          Student Name
                        </label>
                        <input
                          id="gate-fullname"
                          type="text"
                          required
                          autoComplete="name"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                        />
                      </div>
                    )}

                    <div className="space-y-1">
                      <label
                        htmlFor="gate-email"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Email Address
                      </label>
                      <input
                        id="gate-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="student@example.com"
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>

                    {mode !== 'reset' && (
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <label
                            htmlFor="gate-password"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                          >
                            Password
                          </label>
                          {mode === 'signin' && (
                            <button
                              type="button"
                              onClick={() => switchMode('reset')}
                              className="text-[11px] font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
                            >
                              Forgot password?
                            </button>
                          )}
                        </div>
                        <div className="relative">
                          <input
                            id="gate-password"
                            type={showPassword ? 'text' : 'password'}
                            required
                            minLength={6}
                            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder={mode === 'signup' ? 'Minimum 6 characters' : 'Enter password'}
                            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900 pl-3.5 pr-10 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                          >
                            {showPassword ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>
                    )}

                    {statusNotice && (
                      <div className="rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/40 px-3.5 py-2.5 text-xs text-emerald-800 dark:text-emerald-200">
                        {statusNotice}
                      </div>
                    )}

                    {authError && (
                      <div className="rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-3.5 py-2.5 text-xs text-red-700 dark:text-red-200">
                        <p>{authError}</p>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={signingIn}
                      className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-[#064E3B] hover:bg-[#053F30] dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-sm font-semibold shadow-sm transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {signingIn ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>
                            {mode === 'signup'
                              ? 'Creating Heaven account...'
                              : mode === 'reset'
                              ? 'Sending reset link...'
                              : 'Signing in to Heaven...'}
                          </span>
                        </>
                      ) : (
                        <span>
                          {mode === 'signup'
                            ? 'Create Heaven Account'
                            : mode === 'reset'
                            ? 'Send Reset Link'
                            : 'Sign in to Heaven'}
                        </span>
                      )}
                    </button>

                    {mode === 'reset' && (
                      <button
                        type="button"
                        onClick={() => switchMode('signin')}
                        className="w-full text-center text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer pt-1"
                      >
                        Back to Sign in to Heaven
                      </button>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
