import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  reloadCurrentUser,
  resendVerificationEmail,
  sendHeavenPasswordReset,
  signInWithEmail,
  signInWithGooglePopup,
  signOutUser,
  signUpWithEmail,
  toFirestoreSafeId,
} from '../firebase';
import { StudentLearningProfile, StudentLevel } from '../types/sarang';

export type SolvingModePreference = 'single' | 'sheet';

export interface SavedPaperAttempt {
  exists: boolean;
  paperId: string;
  paperCode: string;
  subject: string;
  preferredMode: SolvingModePreference;
  answers: Record<string, string>;
  marks: Record<string, number>;
}

interface AuthContextValue {
  user: User | null;
  emailVerified: boolean;
  authReady: boolean;
  profileReady: boolean;
  signingIn: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<User | null>;
  signInWithEmailPassword: (email: string, password: string) => Promise<User | null>;
  signUpWithEmailPassword: (
    fullName: string,
    email: string,
    password: string
  ) => Promise<User | null>;
  sendPasswordReset: (email: string) => Promise<boolean>;
  resendVerification: () => Promise<boolean>;
  refreshEmailVerification: () => Promise<boolean>;
  logout: () => Promise<void>;
  clearAuthError: () => void;
  loadOrInitUserProfile: (
    fallbackProfile: StudentLearningProfile
  ) => Promise<StudentLearningProfile | null>;
  saveUserProfile: (profile: StudentLearningProfile) => Promise<void>;
  loadPaperAttempt: (paperId: string) => Promise<SavedPaperAttempt | null>;
  savePaperAttempt: (params: {
    paperId: string;
    paperCode: string;
    subject: string;
    preferredMode: SolvingModePreference;
    answers: Record<string, string>;
    marks: Record<string, number>;
  }) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function formatAuthError(err: unknown): string | null {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code || '')
      : '';
  const rawMessage = err instanceof Error ? err.message : String(err || '');

  if (code === 'auth/popup-closed-by-user' || rawMessage.includes('popup-closed-by-user')) {
    return null;
  }
  if (code === 'auth/cancelled-popup-request' || rawMessage.includes('cancelled-popup-request')) {
    return 'Sign-in window was superseded. Please try again.';
  }
  if (code === 'auth/popup-blocked' || rawMessage.includes('popup-blocked')) {
    return 'Popup blocked by browser. Please allow popups for this site and try again.';
  }
  if (code === 'auth/unauthorized-domain' || rawMessage.includes('unauthorized-domain')) {
    return 'This site domain is not yet authorised in Authentication settings.';
  }
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Incorrect email or password. Please check your details or use Forgot password.';
  }
  if (code === 'auth/email-already-in-use') {
    return 'An account with this email already exists in Heaven. Switch to Sign In instead.';
  }
  if (code === 'auth/weak-password') {
    return 'Please choose a stronger password (at least 6 characters).';
  }
  if (code === 'auth/invalid-email') {
    return 'Please enter a valid email address.';
  }
  if (code === 'auth/too-many-requests') {
    return 'Too many attempts. Please wait a minute before trying again.';
  }
  if (code === 'auth/operation-not-allowed') {
    return 'Email & Password sign-in needs to be enabled in Firebase Console → Authentication → Sign-in method.';
  }
  if (code === 'auth/network-request-failed' || rawMessage.includes('network-request-failed')) {
    return 'Network error while signing in to Heaven. Check your connection and try again.';
  }
  return rawMessage || 'Sign-in could not complete.';
}

function sanitizeStringList(items: unknown, maxItems: number, maxLen = 160): string[] {
  if (!Array.isArray(items)) return [];
  return items
    .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    .map((item) => item.trim().slice(0, maxLen))
    .slice(0, maxItems);
}

function sanitizeWeakTopics(
  items: unknown
): StudentLearningProfile['weakTopics'] {
  if (!Array.isArray(items)) return [];
  return items
    .filter((w): w is Record<string, unknown> => Boolean(w) && typeof w === 'object')
    .slice(0, 20)
    .map((w) => ({
      topic: String(w.topic || '').slice(0, 120),
      subject: String(w.subject || '').slice(0, 100),
      mistakesCount: Math.max(0, Math.min(1000, Number(w.mistakesCount) || 0)),
      lastMistakeNote: String(w.lastMistakeNote || '').slice(0, 300),
    }));
}

function sanitizeProfilePayload(
  uid: string,
  email: string,
  profile: StudentLearningProfile
) {
  const qualification: 'O Level' | 'IGCSE' =
    profile.qualification === 'IGCSE' ? 'IGCSE' : 'O Level';
  const level: StudentLevel =
    profile.level === 'Foundation' || profile.level === 'A* Distinction'
      ? profile.level
      : 'Intermediate';
  const cleanEmail = email.trim().slice(0, 254);

  return {
    ownerId: uid,
    studentName:
      (profile.studentName || 'Cambridge Scholar').trim().slice(0, 120) || 'Cambridge Scholar',
    email: cleanEmail.length >= 3 ? cleanEmail : 'student@custom.com',
    qualification,
    level,
    targetSubjects: sanitizeStringList(profile.targetSubjects, 30, 120),
    completedTopics: sanitizeStringList(profile.completedTopics, 120, 160),
    weakTopics: sanitizeWeakTopics(profile.weakTopics),
    recentMistakes: sanitizeStringList(profile.recentMistakes, 20, 160),
    questionsSolvedCount: Math.max(
      0,
      Math.min(100000, Math.floor(Number(profile.questionsSolvedCount) || 0))
    ),
  };
}

function sanitizeAnswersMap(raw: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  const entries = Object.entries(raw || {}).slice(0, 250);
  for (const [k, v] of entries) {
    const key = String(k).slice(0, 100);
    if (!key) continue;
    out[key] = typeof v === 'string' ? v.slice(0, 8000) : '';
  }
  return out;
}

function sanitizeMarksMap(raw: Record<string, number>): Record<string, number> {
  const out: Record<string, number> = {};
  const entries = Object.entries(raw || {}).slice(0, 250);
  for (const [k, v] of entries) {
    const key = String(k).slice(0, 100);
    if (!key) continue;
    const num = Number(v);
    out[key] = Number.isFinite(num) ? Math.max(0, Math.min(200, num)) : 0;
  }
  return out;
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [emailVerified, setEmailVerified] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [profileReady, setProfileReady] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setEmailVerified(Boolean(firebaseUser?.emailVerified));
      setAuthReady(true);
      if (!firebaseUser || !firebaseUser.emailVerified) {
        setProfileReady(false);
      }
    });
    return unsubscribe;
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setSigningIn(true);
    setAuthError(null);
    try {
      const cred = await signInWithGooglePopup();
      setEmailVerified(Boolean(cred.user.emailVerified));
      return cred.user;
    } catch (err: unknown) {
      const friendly = formatAuthError(err);
      if (friendly) {
        setAuthError(friendly);
      }
      return null;
    } finally {
      setSigningIn(false);
    }
  }, []);

  const signInWithEmailPassword = useCallback(async (email: string, password: string) => {
    if (!email.trim() || !password) {
      setAuthError('Please enter both your email address and password.');
      return null;
    }
    setSigningIn(true);
    setAuthError(null);
    try {
      const cred = await signInWithEmail(email, password);
      setUser(cred.user);
      setEmailVerified(Boolean(cred.user.emailVerified));
      return cred.user;
    } catch (err: unknown) {
      const friendly = formatAuthError(err);
      if (friendly) setAuthError(friendly);
      return null;
    } finally {
      setSigningIn(false);
    }
  }, []);

  const signUpWithEmailPassword = useCallback(
    async (fullName: string, email: string, password: string) => {
      if (!fullName.trim()) {
        setAuthError('Please enter your name for your Heaven student sheet.');
        return null;
      }
      if (!email.trim() || password.length < 6) {
        setAuthError('Please provide a valid email and a password with at least 6 characters.');
        return null;
      }
      setSigningIn(true);
      setAuthError(null);
      try {
        const cred = await signUpWithEmail(fullName, email, password);
        setUser(cred.user);
        setEmailVerified(Boolean(cred.user.emailVerified));
        return cred.user;
      } catch (err: unknown) {
        const friendly = formatAuthError(err);
        if (friendly) setAuthError(friendly);
        return null;
      } finally {
        setSigningIn(false);
      }
    },
    []
  );

  const sendPasswordReset = useCallback(async (email: string) => {
    if (!email.trim()) {
      setAuthError('Enter your email address first so we can send a reset link.');
      return false;
    }
    setSigningIn(true);
    setAuthError(null);
    try {
      await sendHeavenPasswordReset(email);
      return true;
    } catch (err: unknown) {
      const friendly = formatAuthError(err);
      if (friendly) setAuthError(friendly);
      return false;
    } finally {
      setSigningIn(false);
    }
  }, []);

  const resendVerification = useCallback(async () => {
    setSigningIn(true);
    setAuthError(null);
    try {
      await resendVerificationEmail();
      return true;
    } catch (err: unknown) {
      const friendly = formatAuthError(err);
      if (friendly) setAuthError(friendly);
      return false;
    } finally {
      setSigningIn(false);
    }
  }, []);

  const refreshEmailVerification = useCallback(async () => {
    setSigningIn(true);
    setAuthError(null);
    try {
      const refreshed = await reloadCurrentUser();
      const verified = Boolean(refreshed?.emailVerified);
      setEmailVerified(verified);
      return verified;
    } catch (err: unknown) {
      const friendly = formatAuthError(err);
      if (friendly) setAuthError(friendly);
      return false;
    } finally {
      setSigningIn(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setProfileReady(false);
    setEmailVerified(false);
    await signOutUser();
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const loadOrInitUserProfile = useCallback(
    async (fallbackProfile: StudentLearningProfile): Promise<StudentLearningProfile | null> => {
      const current = auth.currentUser;
      if (!current || !current.emailVerified) return null;
      const userPath = `users/${current.uid}`;
      const userRef = doc(db, 'users', current.uid);

      let snap;
      try {
        snap = await getDoc(userRef);
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, userPath);
      }

      if (snap.exists()) {
        const data = snap.data() as Record<string, unknown>;
        const loadedQualification: 'O Level' | 'IGCSE' =
          data.qualification === 'IGCSE' ? 'IGCSE' : 'O Level';
        const loadedLevel: StudentLevel =
          data.level === 'Foundation' || data.level === 'A* Distinction'
            ? data.level
            : 'Intermediate';

        const loadedProfile: StudentLearningProfile = {
          studentName:
            typeof data.studentName === 'string' && data.studentName.trim()
              ? data.studentName.trim().slice(0, 120)
              : current.displayName || fallbackProfile.studentName,
          qualification: loadedQualification,
          level: loadedLevel,
          targetSubjects:
            Array.isArray(data.targetSubjects)
              ? sanitizeStringList(data.targetSubjects, 30, 120)
              : sanitizeStringList(fallbackProfile.targetSubjects, 30, 120),
          completedTopics: sanitizeStringList(data.completedTopics, 120, 160),
          weakTopics: sanitizeWeakTopics(data.weakTopics),
          recentMistakes: sanitizeStringList(data.recentMistakes, 20, 160),
          questionsSolvedCount:
            typeof data.questionsSolvedCount === 'number' && Number.isFinite(data.questionsSolvedCount)
              ? Math.max(0, Math.min(100000, Math.floor(data.questionsSolvedCount)))
              : 0,
        };

        // Backfill legacy user docs that may lack ownerId, createdAt, or required fields
        if (typeof data.ownerId !== 'string' || !data.createdAt || typeof data.email !== 'string') {
          const normalized = sanitizeProfilePayload(
            current.uid,
            current.email || (typeof data.email === 'string' ? data.email : 'student@custom.com'),
            loadedProfile
          );
          try {
            await updateDoc(userRef, {
              ...normalized,
              createdAt: data.createdAt || serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          } catch (err) {
            handleFirestoreError(err, OperationType.UPDATE, userPath);
          }
        }

        setProfileReady(true);
        return loadedProfile;
      }

      const initialData = sanitizeProfilePayload(
        current.uid,
        current.email || 'student@custom.com',
        {
          ...fallbackProfile,
          studentName: current.displayName || fallbackProfile.studentName,
        }
      );

      try {
        await setDoc(userRef, {
          ...initialData,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, userPath);
      }

      setProfileReady(true);
      return {
        studentName: initialData.studentName,
        qualification: initialData.qualification,
        level: initialData.level,
        targetSubjects: initialData.targetSubjects,
        completedTopics: initialData.completedTopics,
        weakTopics: initialData.weakTopics,
        recentMistakes: initialData.recentMistakes,
        questionsSolvedCount: initialData.questionsSolvedCount,
      };
    },
    []
  );

  const saveUserProfile = useCallback(
    async (profile: StudentLearningProfile) => {
      const current = auth.currentUser;
      if (!current || !current.emailVerified || !profileReady) return;
      const userPath = `users/${current.uid}`;
      const userRef = doc(db, 'users', current.uid);
      const payload = sanitizeProfilePayload(
        current.uid,
        current.email || 'student@custom.com',
        profile
      );

      try {
        await updateDoc(userRef, {
          studentName: payload.studentName,
          qualification: payload.qualification,
          level: payload.level,
          targetSubjects: payload.targetSubjects,
          completedTopics: payload.completedTopics,
          weakTopics: payload.weakTopics,
          recentMistakes: payload.recentMistakes,
          questionsSolvedCount: payload.questionsSolvedCount,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes('No document to update') || msg.includes('not-found')) {
          try {
            await setDoc(userRef, {
              ...payload,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
            return;
          } catch (createErr) {
            handleFirestoreError(createErr, OperationType.CREATE, userPath);
          }
        }
        handleFirestoreError(err, OperationType.UPDATE, userPath);
      }
    },
    [profileReady]
  );

  const loadPaperAttempt = useCallback(
    async (paperId: string): Promise<SavedPaperAttempt | null> => {
      const current = auth.currentUser;
      if (!current || !current.emailVerified || !profileReady) return null;
      const safeId = toFirestoreSafeId(paperId);
      const attemptPath = `users/${current.uid}/attempts/${safeId}`;
      const attemptRef = doc(db, 'users', current.uid, 'attempts', safeId);

      try {
        const snap = await getDoc(attemptRef);
        if (!snap.exists()) {
          return {
            exists: false,
            paperId: safeId,
            paperCode: '',
            subject: '',
            preferredMode: 'single',
            answers: {},
            marks: {},
          };
        }
        const data = snap.data() as Record<string, unknown>;
        return {
          exists: true,
          paperId: safeId,
          paperCode: typeof data.paperCode === 'string' ? data.paperCode : '',
          subject: typeof data.subject === 'string' ? data.subject : '',
          preferredMode: data.preferredMode === 'sheet' ? 'sheet' : 'single',
          answers:
            data.answers && typeof data.answers === 'object'
              ? sanitizeAnswersMap(data.answers as Record<string, string>)
              : {},
          marks:
            data.marks && typeof data.marks === 'object'
              ? sanitizeMarksMap(data.marks as Record<string, number>)
              : {},
        };
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, attemptPath);
      }
    },
    [profileReady]
  );

  const savePaperAttempt = useCallback(
    async (params: {
      paperId: string;
      paperCode: string;
      subject: string;
      preferredMode: SolvingModePreference;
      answers: Record<string, string>;
      marks: Record<string, number>;
    }) => {
      const current = auth.currentUser;
      if (!current || !current.emailVerified || !profileReady) return;
      const safeId = toFirestoreSafeId(params.paperId);
      const attemptPath = `users/${current.uid}/attempts/${safeId}`;
      const attemptRef = doc(db, 'users', current.uid, 'attempts', safeId);

      const cleanAnswers = sanitizeAnswersMap(params.answers);
      const cleanMarks = sanitizeMarksMap(params.marks);
      const cleanMode: SolvingModePreference =
        params.preferredMode === 'sheet' ? 'sheet' : 'single';

      let existingSnap;
      try {
        existingSnap = await getDoc(attemptRef);
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, attemptPath);
      }

      if (!existingSnap.exists()) {
        try {
          await setDoc(attemptRef, {
            ownerId: current.uid,
            paperId: safeId,
            paperCode: (params.paperCode || 'PRACTICE').trim().slice(0, 64),
            subject: (params.subject || 'Cambridge').trim().slice(0, 100),
            preferredMode: cleanMode,
            answers: cleanAnswers,
            marks: cleanMarks,
            createdAt: serverTimestamp() as unknown as Timestamp,
            updatedAt: serverTimestamp() as unknown as Timestamp,
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, attemptPath);
        }
      } else {
        try {
          await updateDoc(attemptRef, {
            preferredMode: cleanMode,
            answers: cleanAnswers,
            marks: cleanMarks,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, attemptPath);
        }
      }
    },
    [profileReady]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        emailVerified,
        authReady,
        profileReady,
        signingIn,
        authError,
        signInWithGoogle,
        signInWithEmailPassword,
        signUpWithEmailPassword,
        sendPasswordReset,
        resendVerification,
        refreshEmailVerification,
        logout,
        clearAuthError,
        loadOrInitUserProfile,
        saveUserProfile,
        loadPaperAttempt,
        savePaperAttempt,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
