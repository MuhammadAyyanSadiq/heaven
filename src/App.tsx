import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Loader2, MailCheck, RefreshCw } from 'lucide-react';
import { AboutUsView } from './components/AboutUsView';
import { AnswerSheetView } from './components/AnswerSheetView';
import { AuthWelcomeGate } from './components/AuthWelcomeGate';
import { FloatingMiniSarangBuddy } from './components/FloatingMiniSarangBuddy';
import { HomeLandingView } from './components/HomeLandingView';
import { PastPaperLibrary } from './components/PastPaperLibrary';
import { QuestionSolverWorkspace } from './components/QuestionSolverWorkspace';
import { SarangAIDrawer, SarangDrawerContext } from './components/SarangAIDrawer';
import { SarangAIPage } from './components/SarangAIPage';
import { SignInGateModal } from './components/SignInGateModal';
import { ThemeToggle } from './components/ThemeToggle';
import { TopicPracticeView } from './components/TopicPracticeView';
import { AppView, TopNav } from './components/TopNav';
import { UploadPaperView } from './components/UploadPaperView';
import { SolvingModePreference, useAuth } from './contexts/AuthContext';
import { useSarangBuddy } from './contexts/SarangBuddyContext';
import { CataloguePaperEntry } from './data/completeCatalogue';
import { CAMBRIDGE_KNOWLEDGE_BASE, KnowledgeDocument } from './data/knowledgeBase';
import { FOUNDER_PROFILE, INITIAL_PAST_PAPERS } from './data/pastPapers';
import { PastPaper } from './types/cambridge';
import { SarangConversation, StudentLearningProfile } from './types/sarang';

const STORAGE_KEYS = {
  theme: 'kca_theme',
  customPapers: 'kca_custom_papers',
  generatedPapers: 'kca_generated_papers',
  customDocs: 'kca_custom_knowledge_docs',
  founderPhoto: 'kca_founder_photo',
  studentProfile: 'kca_student_profile',
  conversations: 'kca_sarang_conversations',
};

const DEFAULT_STUDENT_PROFILE: StudentLearningProfile = {
  studentName: 'Cambridge Scholar',
  qualification: 'O Level',
  level: 'Intermediate',
  targetSubjects: ['Mathematics', 'Physics', 'Chemistry'],
  completedTopics: [],
  weakTopics: [],
  recentMistakes: [],
  questionsSolvedCount: 0,
};

function createDefaultConversation(subject = 'Any Cambridge Subject'): SarangConversation {
  return {
    id: `conv-${Date.now()}`,
    title: subject === 'Any Cambridge Subject' ? 'New Study Session' : `${subject} Tutoring`,
    subject,
    teachingStyle: 'Cambridge Standard',
    updatedAt: new Date().toISOString(),
    messages: [],
  };
}

function safeParseArray<T>(
  raw: string | null,
  validator: (item: unknown) => item is T
): T[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(validator);
  } catch {
    return [];
  }
}

function isValidPastPaperRecord(item: unknown): item is PastPaper {
  if (!item || typeof item !== 'object') return false;
  const p = item as Record<string, unknown>;
  return (
    typeof p.id === 'string' &&
    typeof p.subject === 'string' &&
    typeof p.paperCode === 'string' &&
    Array.isArray(p.questions)
  );
}

function isValidKnowledgeDoc(item: unknown): item is KnowledgeDocument {
  if (!item || typeof item !== 'object') return false;
  const d = item as Record<string, unknown>;
  return (
    typeof d.id === 'string' &&
    typeof d.title === 'string' &&
    typeof d.subject === 'string' &&
    typeof d.content === 'string'
  );
}

function safeParseConversations(raw: string | null): SarangConversation[] {
  const valid = safeParseArray(raw, (item): item is SarangConversation => {
    if (!item || typeof item !== 'object') return false;
    const c = item as Record<string, unknown>;
    return (
      typeof c.id === 'string' &&
      typeof c.title === 'string' &&
      typeof c.subject === 'string' &&
      Array.isArray(c.messages)
    );
  });
  return valid.length > 0 ? valid : [createDefaultConversation()];
}

function safeParseStudentProfile(raw: string | null): StudentLearningProfile {
  if (!raw) return DEFAULT_STUDENT_PROFILE;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return DEFAULT_STUDENT_PROFILE;
    }
    const p = parsed as Record<string, unknown>;
    return {
      studentName:
        typeof p.studentName === 'string' && p.studentName.trim()
          ? p.studentName
          : DEFAULT_STUDENT_PROFILE.studentName,
      qualification: p.qualification === 'IGCSE' ? 'IGCSE' : 'O Level',
      level:
        p.level === 'Foundation' || p.level === 'A* Distinction'
          ? p.level
          : 'Intermediate',
      targetSubjects: Array.isArray(p.targetSubjects)
        ? p.targetSubjects.filter((s): s is string => typeof s === 'string')
        : DEFAULT_STUDENT_PROFILE.targetSubjects,
      completedTopics: Array.isArray(p.completedTopics)
        ? p.completedTopics.filter((s): s is string => typeof s === 'string')
        : [],
      weakTopics: Array.isArray(p.weakTopics)
        ? p.weakTopics.filter(
            (w): w is StudentLearningProfile['weakTopics'][number] =>
              Boolean(w) &&
              typeof w === 'object' &&
              typeof (w as { topic?: unknown }).topic === 'string' &&
              typeof (w as { subject?: unknown }).subject === 'string'
          )
        : [],
      recentMistakes: Array.isArray(p.recentMistakes)
        ? p.recentMistakes.filter((s): s is string => typeof s === 'string')
        : [],
      questionsSolvedCount:
        typeof p.questionsSolvedCount === 'number' && Number.isFinite(p.questionsSolvedCount)
          ? Math.max(0, Math.floor(p.questionsSolvedCount))
          : 0,
    };
  } catch {
    return DEFAULT_STUDENT_PROFILE;
  }
}

export default function App() {
  const {
    user,
    emailVerified,
    authReady,
    profileReady,
    signingIn,
    loadOrInitUserProfile,
    saveUserProfile,
    resendVerification,
    refreshEmailVerification,
  } = useAuth();
  const { notifySpecialOccasion } = useSarangBuddy();

  // Light / Dark Theme persisted in localStorage
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      if (saved === 'dark' || saved === 'light') return saved;
      if (
        window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
      ) {
        return 'dark';
      }
    } catch {
      // ignore
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const handleThemeChange = useCallback(
    (next: 'light' | 'dark') => {
      setTheme(next);
      if (next === 'dark') {
        notifySpecialOccasion('dark_mode');
      }
    },
    [notifySpecialOccasion]
  );

  // Custom Founder Photo (defaults to supplied sky-blue portrait)
  const [customFounderPhoto, setCustomFounderPhoto] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.founderPhoto);
    } catch {
      return null;
    }
  });
  const founderPhoto = customFounderPhoto || FOUNDER_PROFILE.defaultPhoto;

  // Custom Uploaded Papers & Knowledge Docs
  const [customPapers, setCustomPapers] = useState<PastPaper[]>(() => {
    try {
      return safeParseArray(
        localStorage.getItem(STORAGE_KEYS.customPapers),
        isValidPastPaperRecord
      );
    } catch {
      return [];
    }
  });

  const [customDocs, setCustomDocs] = useState<KnowledgeDocument[]>(() => {
    try {
      return safeParseArray(
        localStorage.getItem(STORAGE_KEYS.customDocs),
        isValidKnowledgeDoc
      );
    } catch {
      return [];
    }
  });

  // Personal AI Teacher Memory (synced to Firestore when signed in)
  const [studentProfile, setStudentProfile] = useState<StudentLearningProfile>(() => {
    try {
      return safeParseStudentProfile(localStorage.getItem(STORAGE_KEYS.studentProfile));
    } catch {
      return DEFAULT_STUDENT_PROFILE;
    }
  });

  const hydratedProfileUidRef = useRef<string | null>(null);
  const profileDirtyRef = useRef(false);
  const sawSignedOutRef = useRef(false);

  useEffect(() => {
    if (!authReady) return;
    if (!user) {
      sawSignedOutRef.current = true;
      hydratedProfileUidRef.current = null;
      profileDirtyRef.current = false;
      setStudentProfile(DEFAULT_STUDENT_PROFILE);
      try {
        localStorage.removeItem(STORAGE_KEYS.studentProfile);
      } catch {
        // ignore
      }
      return;
    }
    if (sawSignedOutRef.current) {
      sawSignedOutRef.current = false;
      notifySpecialOccasion('signin');
    }
  }, [authReady, user, notifySpecialOccasion]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.studentProfile, JSON.stringify(studentProfile));
    } catch {
      // ignore
    }
  }, [studentProfile]);

  useEffect(() => {
    if (!user || !emailVerified) {
      hydratedProfileUidRef.current = null;
      return;
    }
    if (hydratedProfileUidRef.current === user.uid) return;
    hydratedProfileUidRef.current = user.uid;

    loadOrInitUserProfile(studentProfile)
      .then((cloudProfile) => {
        if (cloudProfile) {
          profileDirtyRef.current = false;
          setStudentProfile(cloudProfile);
        }
      })
      .catch(() => {
        // Keep local profile active without crashing if cloud sync fails
      });
  }, [user, emailVerified, loadOrInitUserProfile]);

  useEffect(() => {
    if (!user || !profileReady || !profileDirtyRef.current) return;
    const timer = window.setTimeout(() => {
      profileDirtyRef.current = false;
      saveUserProfile(studentProfile).catch(() => {
        // Keep local state safe if cloud write fails transiently
      });
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [studentProfile, user, profileReady, saveUserProfile]);

  const handleUpdateStudentProfile = useCallback(
    (updater: React.SetStateAction<StudentLearningProfile>) => {
      profileDirtyRef.current = true;
      setStudentProfile(updater);
    },
    []
  );

  // Sarang AI Conversations
  const [conversations, setConversations] = useState<SarangConversation[]>(() => {
    try {
      return safeParseConversations(localStorage.getItem(STORAGE_KEYS.conversations));
    } catch {
      return [createDefaultConversation()];
    }
  });

  const [activeConversationId, setActiveConversationId] = useState<string>(
    () => conversations[0]?.id || ''
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.conversations, JSON.stringify(conversations));
    } catch {
      // ignore
    }
  }, [conversations]);

  // Generated Sarang AI Topical Practice Papers
  const [generatedPapers, setGeneratedPapers] = useState<PastPaper[]>(() => {
    try {
      return safeParseArray(
        sessionStorage.getItem(STORAGE_KEYS.generatedPapers),
        isValidPastPaperRecord
      );
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(
        STORAGE_KEYS.generatedPapers,
        JSON.stringify(generatedPapers.slice(0, 15))
      );
    } catch {
      // ignore
    }
  }, [generatedPapers]);

  const allPapers = [...generatedPapers, ...customPapers, ...INITIAL_PAST_PAPERS];
  const allKnowledgeDocs = [...customDocs, ...CAMBRIDGE_KNOWLEDGE_BASE];

  // Navigation & Active Paper State
  const [activeView, setActiveView] = useState<AppView>('home');
  const [navigationNonce, setNavigationNonce] = useState(0);
  const [topicsInitialTab, setTopicsInitialTab] = useState<
    'directory' | 'topics' | 'knowledge'
  >('directory');
  const [topicsInitialSubject, setTopicsInitialSubject] = useState<string | null>(null);
  const [librarySubjectFilter, setLibrarySubjectFilter] = useState<string>('All');
  const [libraryStartWithPicker, setLibraryStartWithPicker] = useState<boolean>(true);
  const [selectedPaper, setSelectedPaper] = useState<PastPaper>(allPapers[0]);
  const [selectedQuestionIndex, setSelectedQuestionIndex] = useState<number>(0);
  const [timedPaperMode, setTimedPaperMode] = useState<boolean>(false);
  const [selectedSolvingMode, setSelectedSolvingMode] =
    useState<SolvingModePreference>('single');
  const [prefillUploadPaper, setPrefillUploadPaper] =
    useState<CataloguePaperEntry | null>(null);

  // Sign-In Modal State
  const [signInModalOpen, setSignInModalOpen] = useState(false);
  const [signInModalReason, setSignInModalReason] = useState<string | undefined>(undefined);
  const [verificationFeedback, setVerificationFeedback] = useState<string | null>(null);
  const [verificationDismissed, setVerificationDismissed] = useState(false);
  const pendingAuthActionRef = useRef<(() => void) | null>(null);

  // Contextual Ask Sarang Drawer
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerContext, setDrawerContext] = useState<SarangDrawerContext | null>(null);

  useEffect(() => {
    setVerificationFeedback(null);
    setVerificationDismissed(false);
  }, [user?.uid, emailVerified]);

  useEffect(() => {
    if (user?.displayName && studentProfile.studentName === DEFAULT_STUDENT_PROFILE.studentName) {
      setStudentProfile((prev) => ({
        ...prev,
        studentName: user.displayName || prev.studentName,
      }));
    }
  }, [user?.displayName, studentProfile.studentName]);

  const handleOpenPaper = (
    paper: PastPaper,
    questionIndex = 0,
    timed = false,
    solvingMode: SolvingModePreference = 'single'
  ) => {
    if (paper.sourceStatus === 'Sarang AI Exam-Standard Topical Practice') {
      setGeneratedPapers((prev) =>
        prev.some((p) => p.id === paper.id) ? prev : [paper, ...prev.slice(0, 14)]
      );
    }
    setSelectedPaper(paper);
    setSelectedQuestionIndex(questionIndex);
    setTimedPaperMode(timed);
    setSelectedSolvingMode(solvingMode);
    setActiveView('practice');
    const hour = new Date().getHours();
    if (hour >= 22 || hour < 5) {
      notifySpecialOccasion('night_owl');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAnswerSheet = (paper?: PastPaper) => {
    if (paper) setSelectedPaper(paper);
    setActiveView('answersheets');
    notifySpecialOccasion('answer_key_first');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreTopicals = (subject?: string) => {
    setTopicsInitialTab('directory');
    setTopicsInitialSubject(subject || null);
    setNavigationNonce((n) => n + 1);
    setActiveView('topics');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBrowsePastPapers = (subject?: string) => {
    if (subject && subject !== 'All') {
      setLibrarySubjectFilter(subject);
      setLibraryStartWithPicker(false);
    } else {
      setLibrarySubjectFilter('All');
      setLibraryStartWithPicker(true);
    }
    setNavigationNonce((n) => n + 1);
    setActiveView('library');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSarangAI = (subject?: string) => {
    if (subject) {
      const existing = conversations.find((c) => c.subject === subject);
      if (existing) {
        setActiveConversationId(existing.id);
      } else {
        const fresh = createDefaultConversation(subject);
        setConversations((prev) => [fresh, ...prev]);
        setActiveConversationId(fresh.id);
      }
    }
    setActiveView('sarang');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewConversation = (subject = 'Any Cambridge Subject') => {
    const fresh = createDefaultConversation(subject);
    setConversations((prev) => [fresh, ...prev]);
    setActiveConversationId(fresh.id);
  };

  const handleDeleteConversation = (id: string) => {
    setConversations((prev) => {
      const remaining = prev.filter((c) => c.id !== id);
      if (remaining.length === 0) {
        const fallback = createDefaultConversation();
        setActiveConversationId(fallback.id);
        return [fallback];
      }
      if (activeConversationId === id) {
        setActiveConversationId(remaining[0].id);
      }
      return remaining;
    });
  };

  const handleUpdateConversation = (updated: SarangConversation) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === updated.id ? updated : c))
    );
  };

  const handleAddPaper = (paper: PastPaper) => {
    const next = [paper, ...customPapers];
    setCustomPapers(next);
    try {
      localStorage.setItem(STORAGE_KEYS.customPapers, JSON.stringify(next));
    } catch {
      try {
        const lightweight = next.map((p) => ({
          ...p,
          pdfDataUrl: undefined,
          markSchemePdfDataUrl: undefined,
        }));
        localStorage.setItem(STORAGE_KEYS.customPapers, JSON.stringify(lightweight));
      } catch {
        // ignore
      }
    }
    setSelectedPaper(paper);
  };

  const handleAddKnowledgeDoc = (doc: KnowledgeDocument) => {
    const next = [doc, ...customDocs];
    setCustomDocs(next);
    try {
      localStorage.setItem(STORAGE_KEYS.customDocs, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleRecordMarkingResult = (params: {
    subject: string;
    topic: string;
    awarded: number;
    total: number;
    missingSummary: string;
  }) => {
    const nextSolved = studentProfile.questionsSolvedCount + 1;
    if (nextSolved === 5 || nextSolved === 10 || nextSolved === 25 || nextSolved === 50 || nextSolved === 100) {
      window.setTimeout(() => {
        notifySpecialOccasion('milestone', { count: nextSolved });
      }, 250);
    }

    const ratio = params.total > 0 ? params.awarded / params.total : 1;
    handleUpdateStudentProfile((prev) => {
      const nextCount = prev.questionsSolvedCount + 1;
      if (ratio >= 0.85) {
        const topicTag = `${params.subject}: ${params.topic}`;
        return {
          ...prev,
          questionsSolvedCount: nextCount,
          completedTopics: Array.from(new Set([...prev.completedTopics, topicTag])).slice(0, 120),
        };
      }
      const existingIdx = prev.weakTopics.findIndex(
        (w) => w.topic === params.topic && w.subject === params.subject
      );
      const updatedWeak = [...prev.weakTopics];
      if (existingIdx >= 0) {
        updatedWeak[existingIdx] = {
          ...updatedWeak[existingIdx],
          mistakesCount: updatedWeak[existingIdx].mistakesCount + 1,
          lastMistakeNote: params.missingSummary || updatedWeak[existingIdx].lastMistakeNote,
        };
      } else {
        updatedWeak.unshift({
          topic: params.topic,
          subject: params.subject,
          mistakesCount: 1,
          lastMistakeNote: params.missingSummary,
        });
      }
      return {
        ...prev,
        questionsSolvedCount: nextCount,
        weakTopics: updatedWeak.slice(0, 8),
        recentMistakes: params.missingSummary
          ? [...prev.recentMistakes.slice(-5), `${params.subject}: ${params.missingSummary}`]
          : prev.recentMistakes,
      };
    });
  };

  const handleAskSarangContextual = (ctx: SarangDrawerContext) => {
    setDrawerContext(ctx);
    setDrawerOpen(true);
  };

  const navigateTo = (view: AppView) => {
    if (view === 'topics') {
      handleExploreTopicals();
      return;
    }
    if (view === 'library') {
      handleBrowsePastPapers();
      return;
    }
    if (view === 'answersheets') {
      handleOpenAnswerSheet();
      return;
    }
    if (view === 'knowledge') {
      setTopicsInitialTab('knowledge');
      setTopicsInitialSubject('All');
      setNavigationNonce((n) => n + 1);
      setActiveView('knowledge');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (view === 'upload') setPrefillUploadPaper(null);
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-academy-aura-light dark:bg-academy-aura-dark text-slate-900 dark:text-slate-100 p-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="w-12 h-12 rounded-2xl overflow-hidden border border-amber-300/45 shadow-md bg-[#071122]">
            <img
              src="/src/assets/images/heaven_celestial_crest_1796472221606.jpg"
              alt="Heaven"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex items-center gap-2.5 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Loader2 className="w-4 h-4 animate-spin text-[#064E3B] dark:text-sky-400" />
            <span>Preparing Heaven...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <AuthWelcomeGate
        founderPhoto={founderPhoto}
        theme={theme}
        onToggleTheme={handleThemeChange}
        onAuthenticated={(studentName) => {
          sawSignedOutRef.current = false;
          if (studentName) {
            setStudentProfile((prev) =>
              prev.studentName === DEFAULT_STUDENT_PROFILE.studentName
                ? { ...prev, studentName }
                : prev
            );
          }
          notifySpecialOccasion('signin');
        }}
      />
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col bg-academy-aura-light dark:bg-academy-aura-dark text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Subtle fixed ambient architectural texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-academic-grid opacity-45 z-0"
      />

      <div className="relative z-10 flex-1 flex flex-col">
        <TopNav
          activeView={activeView}
          onNavigate={navigateTo}
          onOpenSignIn={() => {
            pendingAuthActionRef.current = null;
            setSignInModalReason(undefined);
            setSignInModalOpen(true);
          }}
        />

        {!emailVerified && !verificationDismissed && (
          <div className="no-print border-b border-amber-200/80 dark:border-amber-900/60 bg-amber-50/90 dark:bg-amber-950/35 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-amber-950 dark:text-amber-100">
                <MailCheck className="w-4 h-4 text-amber-700 dark:text-amber-300 shrink-0" />
                <span>
                  {verificationFeedback ||
                    `Signed in as ${user.email}. Studying is saved on this device — verify your email link to enable Cloud Sync across devices.`}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={signingIn}
                  onClick={async () => {
                    const ok = await refreshEmailVerification();
                    if (ok) {
                      setVerificationFeedback('Email verified! Cloud Sync is now active.');
                    } else {
                      setVerificationFeedback(
                        `Not verified yet — open the link sent to ${user.email}, then tap again.`
                      );
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#064E3B] dark:bg-sky-500 text-white dark:text-slate-950 font-semibold hover:opacity-90 cursor-pointer disabled:opacity-60"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>I Verified My Email</span>
                </button>
                <button
                  type="button"
                  disabled={signingIn}
                  onClick={async () => {
                    const resent = await resendVerification();
                    if (resent) {
                      setVerificationFeedback(`Verification link resent to ${user.email}.`);
                    }
                  }}
                  className="px-2.5 py-1 rounded-lg border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 font-medium hover:bg-amber-100/80 dark:hover:bg-amber-900/40 cursor-pointer disabled:opacity-60"
                >
                  Resend Link
                </button>
                <button
                  type="button"
                  onClick={() => setVerificationDismissed(true)}
                  className="px-2 py-1 text-amber-800 dark:text-amber-300 hover:underline cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        )}

        <main className="flex-1">
        {activeView === 'home' && (
          <HomeLandingView
            founderPhoto={founderPhoto}
            papers={allPapers}
            theme={theme}
            onToggleTheme={handleThemeChange}
            onExploreTopicals={handleExploreTopicals}
            onBrowsePastPapers={handleBrowsePastPapers}
            onOpenSarangAI={handleOpenSarangAI}
            onOpenPaper={(paper) => handleOpenPaper(paper, 0, false, 'single')}
            onOpenAnswerSheets={() => handleOpenAnswerSheet()}
            onOpenUpload={() => navigateTo('upload')}
            onOpenAbout={() => navigateTo('about')}
            onPromptSignIn={() => {
              pendingAuthActionRef.current = null;
              setSignInModalReason(undefined);
              setSignInModalOpen(true);
            }}
          />
        )}

        {activeView === 'sarang' && (
          <SarangAIPage
            founderPhoto={founderPhoto}
            theme={theme}
            onToggleTheme={handleThemeChange}
            studentProfile={studentProfile}
            onUpdateProfile={handleUpdateStudentProfile}
            conversations={conversations}
            activeConversationId={activeConversationId}
            onSelectConversation={setActiveConversationId}
            onNewConversation={handleNewConversation}
            onDeleteConversation={handleDeleteConversation}
            onUpdateConversation={handleUpdateConversation}
            customDocs={customDocs}
            customPapers={[...generatedPapers, ...customPapers]}
            onOpenKnowledgeBase={() => navigateTo('knowledge')}
          />
        )}

        {activeView === 'library' && (
          <PastPaperLibrary
            papers={allPapers}
            initialSubjectFilter={librarySubjectFilter}
            startWithSubjectPicker={libraryStartWithPicker}
            navigationNonce={navigationNonce}
            theme={theme}
            onToggleTheme={handleThemeChange}
            onOpenPaper={handleOpenPaper}
            onOpenAnswerSheet={(p) => handleOpenAnswerSheet(p)}
            onOpenUpload={(prefill) => {
              setPrefillUploadPaper(prefill || null);
              setActiveView('upload');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenTopics={(sub) => handleExploreTopicals(sub)}
            onOpenKnowledgeBase={() => navigateTo('knowledge')}
            onAskSarang={handleAskSarangContextual}
          />
        )}

        {(activeView === 'topics' || activeView === 'knowledge') && (
          <TopicPracticeView
            papers={allPapers}
            knowledgeDocs={allKnowledgeDocs}
            initialTab={topicsInitialTab}
            initialSubject={topicsInitialSubject}
            navigationNonce={navigationNonce}
            theme={theme}
            onToggleTheme={handleThemeChange}
            onOpenQuestion={(paper, qIdx, mode) =>
              handleOpenPaper(paper, qIdx, false, mode || 'single')
            }
            onOpenUpload={() => navigateTo('upload')}
            onAskSarang={handleAskSarangContextual}
          />
        )}

        {activeView === 'practice' && (
          <QuestionSolverWorkspace
            paper={selectedPaper}
            initialQuestionIndex={selectedQuestionIndex}
            initialTimedMode={timedPaperMode}
            initialSolvingMode={selectedSolvingMode}
            theme={theme}
            onToggleTheme={handleThemeChange}
            onBackToLibrary={() => handleBrowsePastPapers(selectedPaper.subject)}
            onOpenAnswerSheet={(p) => handleOpenAnswerSheet(p)}
            onAskSarang={handleAskSarangContextual}
            onOpenSignIn={() => {
              pendingAuthActionRef.current = null;
              setSignInModalReason(undefined);
              setSignInModalOpen(true);
            }}
            onRecordMarkingResult={handleRecordMarkingResult}
          />
        )}

        {activeView === 'answersheets' && (
          <AnswerSheetView
            papers={allPapers}
            selectedPaper={selectedPaper}
            theme={theme}
            onToggleTheme={handleThemeChange}
            onSelectPaper={setSelectedPaper}
            onOpenQuestionInSolver={(paper, qIdx) =>
              handleOpenPaper(paper, qIdx, false, 'single')
            }
            onBackToLibrary={() => handleBrowsePastPapers(selectedPaper.subject)}
            onAskSarang={handleAskSarangContextual}
          />
        )}

        {activeView === 'upload' && (
          <UploadPaperView
            theme={theme}
            prefillPaper={prefillUploadPaper}
            onToggleTheme={handleThemeChange}
            onAddPaper={handleAddPaper}
            onAddKnowledgeDoc={handleAddKnowledgeDoc}
            onBackToLibrary={() => handleBrowsePastPapers()}
          />
        )}

        {activeView === 'about' && (
          <AboutUsView
            founderPhoto={founderPhoto}
            onUpdateFounderPhoto={(dataUrl) => {
              setCustomFounderPhoto(dataUrl);
              try {
                localStorage.setItem(STORAGE_KEYS.founderPhoto, dataUrl);
              } catch {
                // ignore
              }
            }}
            onResetFounderPhoto={() => {
              setCustomFounderPhoto(null);
              try {
                localStorage.removeItem(STORAGE_KEYS.founderPhoto);
              } catch {
                // ignore
              }
            }}
            hasCustomPhoto={Boolean(customFounderPhoto)}
            theme={theme}
            onToggleTheme={handleThemeChange}
            onStartPractising={() => handleBrowsePastPapers()}
            onOpenSarangAI={() => handleOpenSarangAI()}
          />
        )}
      </main>

      {/* Clean Academic Footer */}
      <footer className="no-print border-t border-slate-200/80 dark:border-slate-800/90 bg-white/80 dark:bg-[#0B1324]/85 backdrop-blur-md py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="space-y-1 text-center sm:text-left">
            <p className="font-semibold text-slate-800 dark:text-slate-200">
              Heaven · Built by Sarang Kiyani
            </p>
            <p>
              {FOUNDER_PROFILE.domain} · Cambridge O Level &amp; IGCSE Preparation &amp; Sarang AI
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => handleOpenSarangAI()}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              Sarang AI
            </button>
            <button
              type="button"
              onClick={() => navigateTo('library')}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              Past Papers
            </button>
            <button
              type="button"
              onClick={() => navigateTo('topics')}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              Topicals
            </button>
            <button
              type="button"
              onClick={() => navigateTo('answersheets')}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              Answer Sheets
            </button>
            <button
              type="button"
              onClick={() => navigateTo('about')}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              About Us
            </button>
            <ThemeToggle theme={theme} onToggle={handleThemeChange} compact />
          </div>
        </div>
      </footer>

      {/* Sign-In / Verification Modal */}
      <SignInGateModal
        open={signInModalOpen}
        reason={signInModalReason}
        onClose={() => {
          pendingAuthActionRef.current = null;
          setSignInModalOpen(false);
        }}
        onSuccess={() => {
          setSignInModalOpen(false);
          sawSignedOutRef.current = false;
          notifySpecialOccasion('signin');
          const pending = pendingAuthActionRef.current;
          pendingAuthActionRef.current = null;
          if (pending) pending();
        }}
      />

      {/* Global Contextual Sarang AI Drawer */}
      <SarangAIDrawer
        open={drawerOpen}
        context={drawerContext}
        founderPhoto={founderPhoto}
        studentProfile={studentProfile}
        customDocs={customDocs}
        customPapers={[...generatedPapers, ...customPapers]}
        onClose={() => setDrawerOpen(false)}
        onOpenFullSarang={(sub) => handleOpenSarangAI(sub)}
      />

      {/* Tiny Cartoon Sir Sarang Buddy */}
      <FloatingMiniSarangBuddy />
      </div>
    </div>
  );
}
