import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  MailCheck,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const HEAVEN_CREST_IMAGE = '/src/assets/images/heaven_celestial_crest_1796472221606.jpg';

interface SignInGateModalProps {
  open: boolean;
  reason?: string;
  onClose: () => void;
  onSuccess: () => void;
}

type AuthFormMode = 'signin' | 'signup' | 'reset';

export const SignInGateModal: React.FC<SignInGateModalProps> = ({
  open,
  reason,
  onClose,
  onSuccess,
}) => {
  const {
    user,
    emailVerified,
    signingIn,
    authError,
    signInWithEmailPassword,
    signUpWithEmailPassword,
    sendPasswordReset,
    resendVerification,
    refreshEmailVerification,
    clearAuthError,
  } = useAuth();

  const [mode, setMode] = useState<AuthFormMode>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setStatusNotice(null);
      clearAuthError();
    }
  }, [open, clearAuthError]);

  if (!open) return null;

  const isWaitingVerification = Boolean(user && !emailVerified);

  const switchMode = (next: AuthFormMode) => {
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
      const created = await signUpWithEmailPassword(fullName, email, password);
      if (created) {
        if (created.emailVerified) {
          onSuccess();
        } else {
          setStatusNotice(
            `Verification link sent to ${created.email}. Open the email link to activate cross-device Heaven Cloud Sync.`
          );
        }
      }
      return;
    }

    const signedIn = await signInWithEmailPassword(email, password);
    if (signedIn) {
      if (signedIn.emailVerified) {
        onSuccess();
      } else {
        setStatusNotice(
          `Signed in to Heaven! Please verify ${signedIn.email} to enable cloud sync across devices.`
        );
      }
    }
  };

  const handleCheckVerified = async () => {
    setStatusNotice(null);
    const verified = await refreshEmailVerification();
    if (verified) {
      onSuccess();
    } else {
      setStatusNotice(
        'Email is not verified yet — please click the verification link in your inbox, then tap this button again.'
      );
    }
  };

  const handleResendVerification = async () => {
    setStatusNotice(null);
    const ok = await resendVerification();
    if (ok) {
      setStatusNotice(`Verification email sent again to ${user?.email}.`);
    }
  };

  const headingText = isWaitingVerification
    ? 'Verify Your Email'
    : mode === 'signup'
    ? 'Create Heaven Account'
    : mode === 'reset'
    ? 'Reset Heaven Password'
    : signingIn
    ? 'Signing in to Heaven...'
    : 'Signing in to Heaven';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="signin-gate-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-200/90 dark:border-sky-800/60 bg-white dark:bg-[#0B1528] shadow-[0_30px_80px_-20px_rgba(2,132,199,0.35)]">
        {/* Illuminated Heaven Top Crest Strip */}
        <div className="relative px-7 pt-7 pb-5 bg-gradient-to-br from-[#061226] via-[#0B1D3B] to-[#072B2E] text-white border-b border-white/10">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in dialog"
            className="absolute top-4 right-4 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl overflow-hidden border border-amber-300/45 shadow-[0_8px_24px_-6px_rgba(245,158,11,0.45)] shrink-0 bg-[#071122]">
              <img
                src={HEAVEN_CREST_IMAGE}
                alt="Heaven Academic Crest"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-1 pr-6">
              <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-amber-300">
                Heaven · Built by Sarang Kiyani
              </p>
              <h2
                id="signin-gate-title"
                className="font-display text-2xl font-semibold text-white tracking-tight"
              >
                {headingText}
              </h2>
            </div>
          </div>
        </div>

        <div className="p-7 space-y-5">
          {isWaitingVerification ? (
            <div className="space-y-4">
              <div className="rounded-2xl border border-sky-200 dark:border-sky-900 bg-sky-50/70 dark:bg-sky-950/35 p-4 flex items-start gap-3">
                <MailCheck className="w-5 h-5 text-[#064E3B] dark:text-sky-400 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    Confirm {user?.email} to activate Heaven Cloud Sync
                  </p>
                  <p>
                    You are signed in locally right now and can keep solving papers. Click the link
                    in your inbox, then tap <strong>I Verified My Email</strong> to sync answers
                    across all devices.
                  </p>
                </div>
              </div>

              {statusNotice && (
                <div className="rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/40 px-3.5 py-2.5 text-xs text-emerald-800 dark:text-emerald-200">
                  {statusNotice}
                </div>
              )}

              {authError && (
                <div className="rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-3.5 py-2.5 text-xs text-red-700 dark:text-red-200">
                  {authError}
                </div>
              )}

              <div className="space-y-2.5">
                <button
                  type="button"
                  disabled={signingIn}
                  onClick={() => void handleCheckVerified()}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#064E3B] hover:bg-[#053F30] dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
                >
                  {signingIn ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <RefreshCw className="w-4 h-4" />
                  )}
                  <span>I Verified My Email</span>
                </button>

                <div className="flex items-center justify-between gap-2 text-xs pt-1">
                  <button
                    type="button"
                    disabled={signingIn}
                    onClick={() => void handleResendVerification()}
                    className="font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer disabled:opacity-50"
                  >
                    Resend verification link
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="font-medium text-slate-600 dark:text-slate-300 hover:underline cursor-pointer"
                  >
                    Continue Practising Now
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {reason ||
                  'Free for every student. Sign in directly inside Heaven to save your written answers, examiner marks, and weak chapters across devices.'}
              </p>

              {/* Mode Switch Tabs */}
              {mode !== 'reset' && (
                <div
                  role="tablist"
                  aria-label="Account action"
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
                    Create Account
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3.5">
                {mode === 'signup' && (
                  <div className="space-y-1">
                    <label
                      htmlFor="heaven-fullname"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Student Name
                    </label>
                    <input
                      id="heaven-fullname"
                      type="text"
                      required
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Ayyan Kiyani"
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                )}

                <div className="space-y-1">
                  <label
                    htmlFor="heaven-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Email Address
                  </label>
                  <input
                    id="heaven-email"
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
                        htmlFor="heaven-password"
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
                        id="heaven-password"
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
                    {authError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={signingIn}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#064E3B] hover:bg-[#053F30] dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-sm font-semibold shadow-sm transition-colors cursor-pointer disabled:opacity-60"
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
                    ← Back to Sign in to Heaven
                  </button>
                )}
              </form>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/70 p-3.5 space-y-2 text-xs text-slate-700 dark:text-slate-200">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#064E3B] dark:text-sky-400 shrink-0" />
                  <span>Direct Heaven account — zero external redirects</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#064E3B] dark:text-sky-400 shrink-0" />
                  <span>Private student answers &amp; weak chapters synced securely</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
