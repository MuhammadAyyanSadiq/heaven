import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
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

export interface HeavenUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  emailVerified: boolean;
  authSource: 'firebase' | 'heaven-server';
}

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
  user: HeavenUser | null;
  emailVerified: boolean;
  authReady: boolean;
  profileReady: boolean;
  signingIn: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<HeavenUser | null>;
  signInWithEmailPassword: (email: string, password: string) => Promise<HeavenUser | null>;
  signUpWithEmailPassword: (
    fullName: string,
    email: string,
    password: string
  ) => Promise<HeavenUser | null>;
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

function toHeavenUserFromFirebase(fbUser: User): HeavenUser {
  return {
    uid: fbUser.uid,
    email: fbUser.email,
    displayName: fbUser.displayName,
    photoURL: fbUser.photoURL,
    emailVerified: Boolean(fbUser.emailVerified),
    authSource: 'firebase',
  };
}

function getErrorCode(err: unknown): string {
  if (typeof err === 'object' && err !== null && 'code' in err) {
    return String((err as { code?: unknown }).code || '');
  }
  return '';
}

function shouldFallbackToHeavenServer(err: unknown): boolean {
  const code = getErrorCode(err);
  const raw = err instanceof Error ? err.message : String(err || '');
  return (
    code === 'auth/operation-not-allowed' ||
    code === 'auth/configuration-not-found' ||
    raw.includes('operation-not-allowed') ||
    raw.includes('configuration-not-found')
  );
}

function formatAuthError(err: unknown): string | null {
  const code = getErrorCode(err);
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
    return 'This domain could not complete external verification. Please use Email & Password inside Heaven.';
  }
  if (
    code === 'auth/invalid-credential' ||
    code === 'auth/wrong-password' ||
    code === 'auth/user-not-found'
  ) {
    return 'Incorrect email or password. Please check your details and try again.';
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
  if (code === 'auth/operation-not-allowed' || code === 'auth/configuration-not-found') {
    return 'Password reset emails are unavailable in this preview. Please sign in with your password or create a new Heaven account.';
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
    email: cleanEmail.length >= 3 ? cleanEmail : 'student@heaven-app.com',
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

async function readApiJson<T>(res: Response, fallbackMsg: string): Promise<T> {
  const text = await res.text();
  let parsed: Record<string, unknown> = {};
  if (text) {
    try {
      parsed = JSON.parse(text) as Record<string, unknown>;
    } catch {
      if (!res.ok) throw new Error(fallbackMsg);
      throw new Error('Received an unexpected server response.');
    }
  }
  if (!res.ok) {
    const err = new Error(typeof parsed.error === 'string' ? parsed.error : fallbackMsg) as Error & {
      code?: string;
    };
    if (typeof parsed.code === 'string') err.code = parsed.code;
    throw err;
  }
  return parsed as T;
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<HeavenUser | null>(null);
  const [heavenServerUser, setHeavenServerUser] = useState<HeavenUser | null>(null);
  const [firebaseChecked, setFirebaseChecked] = useState(false);
  const [serverChecked, setServerChecked] = useState(false);
  const [profileReady, setProfileReady] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // In-memory session bearer token for Heaven server sessions (never persisted to localStorage)
  const serverTokenRef = useRef<string | null>(null);

  const user = heavenServerUser ?? firebaseUser;
  const emailVerified = Boolean(user?.emailVerified);
  const authReady = firebaseChecked && serverChecked;

  const getServerAuthHeaders = useCallback((): Record<string, string> => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
    };
    if (serverTokenRef.current) {
      headers.Authorization = `Bearer ${serverTokenRef.current}`;
    }
    return headers;
  }, []);

  useEffect(() => {
    let active = true;
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (!active) return;
      setFirebaseUser(fbUser ? toHeavenUserFromFirebase(fbUser) : null);
      setFirebaseChecked(true);
    });

    fetch('/api/auth/session', {
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
    })
      .then((res) =>
        readApiJson<{ authenticated?: boolean; user?: HeavenUser | null; token?: string | null }>(
          res,
          'Unable to check Heaven session.'
        )
      )
      .then((data) => {
        if (!active) return;
        if (data.authenticated && data.user) {
          serverTokenRef.current = data.token || null;
          setHeavenServerUser({
            ...data.user,
            emailVerified: true,
            authSource: 'heaven-server',
          });
        } else {
          serverTokenRef.current = null;
          setHeavenServerUser(null);
        }
      })
      .catch(() => {
        if (!active) return;
        serverTokenRef.current = null;
        setHeavenServerUser(null);
      })
      .finally(() => {
        if (active) setServerChecked(true);
      });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!user || !user.emailVerified) {
      setProfileReady(false);
    }
  }, [user]);

  const signInWithGoogle = useCallback(async (): Promise<HeavenUser | null> => {
    setSigningIn(true);
    setAuthError(null);
    try {
      const cred = await signInWithGooglePopup();
      const mapped = toHeavenUserFromFirebase(cred.user);
      setHeavenServerUser(null);
      serverTokenRef.current = null;
      setFirebaseUser(mapped);
      return mapped;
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

  const signInWithHeavenServer = useCallback(
    async (email: string, password: string): Promise<HeavenUser> => {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await readApiJson<{ user: HeavenUser; token: string }>(
        res,
        'Incorrect email or password. Please check your details.'
      );
      serverTokenRef.current = data.token;
      const cleanUser: HeavenUser = {
        ...data.user,
        emailVerified: true,
        authSource: 'heaven-server',
      };
      setHeavenServerUser(cleanUser);
      return cleanUser;
    },
    []
  );

  const signUpWithHeavenServer = useCallback(
    async (fullName: string, email: string, password: string): Promise<HeavenUser> => {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          password,
        }),
      });
      const data = await readApiJson<{ user: HeavenUser; token: string }>(
        res,
        'Unable to create your Heaven account.'
      );
      serverTokenRef.current = data.token;
      const cleanUser: HeavenUser = {
        ...data.user,
        emailVerified: true,
        authSource: 'heaven-server',
      };
      setHeavenServerUser(cleanUser);
      return cleanUser;
    },
    []
  );

  const signInWithEmailPassword = useCallback(
    async (email: string, password: string): Promise<HeavenUser | null> => {
      if (!email.trim() || !password) {
        setAuthError('Please enter both your email address and password.');
        return null;
      }
      setSigningIn(true);
      setAuthError(null);
      try {
        try {
          const cred = await signInWithEmail(email, password);
          serverTokenRef.current = null;
          setHeavenServerUser(null);
          const mapped = toHeavenUserFromFirebase(cred.user);
          setFirebaseUser(mapped);
          return mapped;
        } catch (fbErr: unknown) {
          if (shouldFallbackToHeavenServer(fbErr) || getErrorCode(fbErr) === 'auth/user-not-found') {
            return await signInWithHeavenServer(email, password);
          }
          throw fbErr;
        }
      } catch (err: unknown) {
        const friendly = formatAuthError(err);
        if (friendly) setAuthError(friendly);
        return null;
      } finally {
        setSigningIn(false);
      }
    },
    [signInWithHeavenServer]
  );

  const signUpWithEmailPassword = useCallback(
    async (fullName: string, email: string, password: string): Promise<HeavenUser | null> => {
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
        try {
          const cred = await signUpWithEmail(fullName, email, password);
          serverTokenRef.current = null;
          setHeavenServerUser(null);
          const mapped = toHeavenUserFromFirebase(cred.user);
          setFirebaseUser(mapped);
          return mapped;
        } catch (fbErr: unknown) {
          if (shouldFallbackToHeavenServer(fbErr)) {
            return await signUpWithHeavenServer(fullName, email, password);
          }
          throw fbErr;
        }
      } catch (err: unknown) {
        const friendly = formatAuthError(err);
        if (friendly) setAuthError(friendly);
        return null;
      } finally {
        setSigningIn(false);
      }
    },
    [signUpWithHeavenServer]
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
    if (heavenServerUser) return true;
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
  }, [heavenServerUser]);

  const refreshEmailVerification = useCallback(async () => {
    if (heavenServerUser) return true;
    setSigningIn(true);
    setAuthError(null);
    try {
      const refreshed = await reloadCurrentUser();
      const verified = Boolean(refreshed?.emailVerified);
      if (refreshed) {
        setFirebaseUser(toHeavenUserFromFirebase(refreshed));
      }
      return verified;
    } catch (err: unknown) {
      const friendly = formatAuthError(err);
      if (friendly) setAuthError(friendly);
      return false;
    } finally {
      setSigningIn(false);
    }
  }, [heavenServerUser]);

  const logout = useCallback(async () => {
    setProfileReady(false);
    const hadServer = Boolean(heavenServerUser || serverTokenRef.current);
    serverTokenRef.current = null;
    setHeavenServerUser(null);
    if (hadServer) {
      try {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { 'X-Requested-With': 'XMLHttpRequest' },
        });
      } catch {
        // ignore logout cleanup network errors
      }
    }
    if (auth.currentUser) {
      await signOutUser();
    }
    setFirebaseUser(null);
  }, [heavenServerUser]);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const loadOrInitUserProfile = useCallback(
    async (fallbackProfile: StudentLearningProfile): Promise<StudentLearningProfile | null> => {
      if (heavenServerUser) {
        try {
          const res = await fetch('/api/account/profile', {
            headers: getServerAuthHeaders(),
          });
          const data = await readApiJson<{ profile?: StudentLearningProfile }>(
            res,
            'Unable to load your Heaven profile.'
          );
          const loaded = data.profile || fallbackProfile;
          setProfileReady(true);
          return loaded;
        } catch {
          setProfileReady(true);
          return fallbackProfile;
        }
      }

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
          targetSubjects: Array.isArray(data.targetSubjects)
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

        if (typeof data.ownerId !== 'string' || !data.createdAt || typeof data.email !== 'string') {
          const normalized = sanitizeProfilePayload(
            current.uid,
            current.email || (typeof data.email === 'string' ? data.email : 'student@heaven-app.com'),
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
        current.email || 'student@heaven-app.com',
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
    [heavenServerUser, getServerAuthHeaders]
  );

  const saveUserProfile = useCallback(
    async (profile: StudentLearningProfile) => {
      if (!profileReady) return;

      if (heavenServerUser) {
        await fetch('/api/account/profile', {
          method: 'PUT',
          headers: getServerAuthHeaders(),
          body: JSON.stringify({ profile }),
        });
        return;
      }

      const current = auth.currentUser;
      if (!current || !current.emailVerified) return;
      const userPath = `users/${current.uid}`;
      const userRef = doc(db, 'users', current.uid);
      const payload = sanitizeProfilePayload(
        current.uid,
        current.email || 'student@heaven-app.com',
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
    [heavenServerUser, profileReady, getServerAuthHeaders]
  );

  const loadPaperAttempt = useCallback(
    async (paperId: string): Promise<SavedPaperAttempt | null> => {
      if (!profileReady) return null;
      const safeId = toFirestoreSafeId(paperId);

      if (heavenServerUser) {
        const res = await fetch(`/api/account/attempts/${encodeURIComponent(safeId)}`, {
          headers: getServerAuthHeaders(),
        });
        const data = await readApiJson<{ attempt?: SavedPaperAttempt }>(
          res,
          'Unable to load saved paper attempt.'
        );
        return data.attempt || null;
      }

      const current = auth.currentUser;
      if (!current || !current.emailVerified) return null;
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
    [heavenServerUser, profileReady, getServerAuthHeaders]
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
      if (!profileReady) return;
      const safeId = toFirestoreSafeId(params.paperId);
      const cleanAnswers = sanitizeAnswersMap(params.answers);
      const cleanMarks = sanitizeMarksMap(params.marks);
      const cleanMode: SolvingModePreference =
        params.preferredMode === 'sheet' ? 'sheet' : 'single';

      if (heavenServerUser) {
        const res = await fetch(`/api/account/attempts/${encodeURIComponent(safeId)}`, {
          method: 'PUT',
          headers: getServerAuthHeaders(),
          body: JSON.stringify({
            paperCode: (params.paperCode || 'PRACTICE').trim().slice(0, 64),
            subject: (params.subject || 'Cambridge').trim().slice(0, 100),
            preferredMode: cleanMode,
            answers: cleanAnswers,
            marks: cleanMarks,
          }),
        });
        await readApiJson<{ ok?: boolean }>(res, 'Unable to save paper attempt.');
        return;
      }

      const current = auth.currentUser;
      if (!current || !current.emailVerified) return;
      const attemptPath = `users/${current.uid}/attempts/${safeId}`;
      const attemptRef = doc(db, 'users', current.uid, 'attempts', safeId);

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
    [heavenServerUser, profileReady, getServerAuthHeaders]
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
