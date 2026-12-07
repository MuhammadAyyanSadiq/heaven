import 'dotenv/config';
import express, { NextFunction, Request, Response } from 'express';
import { GenerateContentResponse, GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { retrieveCambridgeContext } from './src/utils/ragRetriever';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const PRIMARY_GEMINI_MODEL = 'gemini-4-hydrogen';
const FALLBACK_GEMINI_MODEL = 'gemini-3.1-flash-lite';
const RESILIENCE_GEMINI_MODEL = 'gemini-4-neon';
const MODEL_COOLDOWN_MS = 45_000;
const modelCooldownUntil = new Map<string, number>();

const ALLOWED_INLINE_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/gif',
  'image/heic',
  'image/heif',
  'application/pdf',
]);

function normalizeMimeType(rawMime: unknown, fileName?: unknown): string | null {
  let mime = typeof rawMime === 'string' ? rawMime.trim().toLowerCase() : '';
  if (mime === 'image/jpg') mime = 'image/jpeg';
  if (ALLOWED_INLINE_MIME_TYPES.has(mime)) return mime;

  if (typeof fileName === 'string') {
    const lower = fileName.trim().toLowerCase();
    if (lower.endsWith('.png')) return 'image/png';
    if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
    if (lower.endsWith('.webp')) return 'image/webp';
    if (lower.endsWith('.gif')) return 'image/gif';
    if (lower.endsWith('.heic')) return 'image/heic';
    if (lower.endsWith('.heif')) return 'image/heif';
    if (lower.endsWith('.pdf')) return 'application/pdf';
  }
  return null;
}

function cleanBase64Payload(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  const commaIdx = trimmed.indexOf(',');
  if (trimmed.startsWith('data:') && commaIdx !== -1) {
    return trimmed.slice(commaIdx + 1).trim();
  }
  return trimmed;
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in environment secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getGeminiStatusFromError(error: unknown): number {
  const raw = (error instanceof Error ? error.message : String(error || '')).toLowerCase();
  if (
    raw.includes('"code":503') ||
    raw.includes('unavailable') ||
    raw.includes('high demand') ||
    raw.includes('timeout') ||
    raw.includes('aborted')
  ) {
    return 503;
  }
  if (raw.includes('"code":429') || raw.includes('resource_exhausted')) {
    return 429;
  }
  if (raw.includes('"code":400') || raw.includes('invalid_argument')) {
    return 400;
  }
  return 500;
}

function formatGeminiError(error: unknown): string {
  const raw = error instanceof Error ? error.message : String(error || 'Unexpected AI error.');
  const lower = raw.toLowerCase();
  if (
    lower.includes('"code":503') ||
    lower.includes('unavailable') ||
    lower.includes('high demand') ||
    lower.includes('overloaded') ||
    lower.includes('timeout') ||
    lower.includes('aborted')
  ) {
    return 'Sarang AI is experiencing temporary high demand from the AI service. Please try again in a few seconds.';
  }
  if (lower.includes('"code":429') || lower.includes('resource_exhausted')) {
    return 'Rate limit reached temporarily. Please wait a moment and try again.';
  }
  if (lower.includes('permission_denied') || lower.includes('api_key_invalid')) {
    return 'The AI service key in Settings > Secrets could not be verified. Please check your Gemini API key.';
  }
  try {
    const parsed = JSON.parse(raw);
    if (parsed?.error?.message) return String(parsed.error.message);
  } catch {
    // not JSON
  }
  return raw;
}

function safeParseGeminiJson<T>(rawText: string | undefined, endpointLabel: string): T {
  const cleaned = (rawText ?? '')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();

  if (!cleaned) {
    throw new Error(`Sarang AI returned an empty response for ${endpointLabel}. Please try again.`);
  }

  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      try {
        return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1)) as T;
      } catch {
        // fall through
      }
    }
    throw new Error(`Unable to parse structured AI response for ${endpointLabel}. Please retry.`);
  }
}

function isRetryableGeminiError(err: unknown): boolean {
  const msg = (err instanceof Error ? err.message : String(err || '')).toLowerCase();
  return (
    msg.includes('503') ||
    msg.includes('unavailable') ||
    msg.includes('high demand') ||
    msg.includes('overloaded') ||
    msg.includes('429') ||
    msg.includes('resource_exhausted') ||
    msg.includes('quota') ||
    msg.includes('rate limit') ||
    msg.includes('500') ||
    msg.includes('internal') ||
    msg.includes('404') ||
    msg.includes('not_found') ||
    msg.includes('econnreset') ||
    msg.includes('etimedout') ||
    msg.includes('timeout') ||
    msg.includes('aborted') ||
    msg.includes('fetch failed') ||
    msg.includes('socket hang up')
  );
}

async function callGeminiWithFallback<T>(
  runner: (model: string, isFallback: boolean, signal: AbortSignal) => Promise<T>,
  timeoutMs = 9500
): Promise<T> {
  const basePlan: Array<{ model: string; isFallback: boolean; attempts: number }> = [
    { model: PRIMARY_GEMINI_MODEL, isFallback: false, attempts: 1 },
    { model: FALLBACK_GEMINI_MODEL, isFallback: true, attempts: 1 },
    { model: RESILIENCE_GEMINI_MODEL, isFallback: true, attempts: 2 },
  ];

  const now = Date.now();
  const activePlan = basePlan.filter(
    (step) => (modelCooldownUntil.get(step.model) ?? 0) <= now
  );
  const plan = activePlan.length > 0 ? activePlan : basePlan;

  let lastError: unknown;
  for (const step of plan) {
    for (let attempt = 1; attempt <= step.attempts; attempt++) {
      try {
        const result = await runner(step.model, step.isFallback, AbortSignal.timeout(timeoutMs));
        modelCooldownUntil.delete(step.model);
        return result;
      } catch (err: unknown) {
        lastError = err;
        if (!isRetryableGeminiError(err)) {
          throw err;
        }
        modelCooldownUntil.set(step.model, Date.now() + MODEL_COOLDOWN_MS);
        if (attempt < step.attempts) {
          await new Promise((resolve) => setTimeout(resolve, 400));
        }
      }
    }
  }
  throw lastError;
}

const SOLVE_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    finalAnswer: { type: Type.STRING },
    confidence: { type: Type.STRING },
    isUncertain: { type: Type.BOOLEAN },
    uncertaintyNote: { type: Type.STRING },
    keyFormulas: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    steps: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          stepNumber: { type: Type.INTEGER },
          stepTitle: { type: Type.STRING },
          workingMath: { type: Type.STRING },
          explanation: { type: Type.STRING },
          markTag: { type: Type.STRING },
        },
        required: ['stepNumber', 'stepTitle', 'workingMath', 'explanation'],
      },
    },
    visualDiagramDescription: { type: Type.STRING },
    diagramSvg: { type: Type.STRING },
    examinerNotes: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
  },
  required: [
    'finalAnswer',
    'confidence',
    'isUncertain',
    'uncertaintyNote',
    'keyFormulas',
    'steps',
    'visualDiagramDescription',
    'diagramSvg',
    'examinerNotes',
  ],
};

const MARKING_EVALUATION_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    markingSourceStatus: { type: Type.STRING },
    awardedMarks: { type: Type.INTEGER },
    totalMarks: { type: Type.INTEGER },
    earnedPoints: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          markCode: { type: Type.STRING },
          criterion: { type: Type.STRING },
          reason: { type: Type.STRING },
        },
        required: ['markCode', 'criterion', 'reason'],
      },
    },
    missingPoints: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          markCode: { type: Type.STRING },
          criterion: { type: Type.STRING },
          whatWasMissing: { type: Type.STRING },
        },
        required: ['markCode', 'criterion', 'whatWasMissing'],
      },
    },
    modelAnswer: { type: Type.STRING },
    improvementAdvice: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    detectedWeakTopic: { type: Type.STRING },
    uncertaintyFlag: { type: Type.BOOLEAN },
    uncertaintyReason: { type: Type.STRING },
  },
  required: [
    'markingSourceStatus',
    'awardedMarks',
    'totalMarks',
    'earnedPoints',
    'missingPoints',
    'modelAnswer',
    'improvementAdvice',
    'detectedWeakTopic',
    'uncertaintyFlag',
    'uncertaintyReason',
  ],
};

const PRACTICE_QUESTION_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    subject: { type: Type.STRING },
    syllabusCode: { type: Type.STRING },
    topic: { type: Type.STRING },
    marks: { type: Type.INTEGER },
    commandWord: { type: Type.STRING },
    questionPrompt: { type: Type.STRING },
    hint: { type: Type.STRING },
    expectedKeyPoints: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
  },
  required: [
    'title',
    'subject',
    'syllabusCode',
    'topic',
    'marks',
    'commandWord',
    'questionPrompt',
    'hint',
    'expectedKeyPoints',
  ],
};

const EXTRACT_PAPER_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    qualification: { type: Type.STRING },
    subject: { type: Type.STRING },
    syllabusCode: { type: Type.STRING },
    year: { type: Type.INTEGER },
    session: { type: Type.STRING },
    paperNumber: { type: Type.STRING },
    variant: { type: Type.STRING },
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          number: { type: Type.STRING },
          topic: { type: Type.STRING },
          marks: { type: Type.INTEGER },
          prompt: { type: Type.STRING },
          commandWord: { type: Type.STRING },
          subparts: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                text: { type: Type.STRING },
                marks: { type: Type.INTEGER },
              },
              required: ['label', 'text', 'marks'],
            },
          },
        },
        required: ['number', 'topic', 'marks', 'prompt'],
      },
    },
  },
  required: [
    'title',
    'qualification',
    'subject',
    'syllabusCode',
    'year',
    'session',
    'paperNumber',
    'variant',
    'questions',
  ],
};

const TOPICAL_WORKSHEET_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    paperTitle: { type: Type.STRING },
    totalMarks: { type: Type.INTEGER },
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          number: { type: Type.STRING },
          topic: { type: Type.STRING },
          commandWord: { type: Type.STRING },
          marks: { type: Type.INTEGER },
          prompt: { type: Type.STRING },
          subparts: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                text: { type: Type.STRING },
                marks: { type: Type.INTEGER },
              },
              required: ['label', 'text', 'marks'],
            },
          },
          conciseAnswer: { type: Type.STRING },
          stepByStepWorking: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: [
          'number',
          'topic',
          'commandWord',
          'marks',
          'prompt',
          'conciseAnswer',
          'stepByStepWorking',
        ],
      },
    },
  },
  required: ['paperTitle', 'totalMarks', 'questions'],
};

const TEACHING_STYLE_DIRECTIVES: Record<string, string> = {
  'Explain Simply':
    'Use warm, crystal-clear everyday language, intuitive analogies, and gentle scaffolding before introducing formal notation.',
  'Cambridge Standard':
    'Teach using the exact terminology, command-word precision, significant figures (3 s.f.), units, and depth expected by CAIE examiners.',
  'Deep Explanation':
    'Unpack the complete underlying theory, first principles, derivations, and conceptual connections across syllabus chapters.',
  'Exam Technique':
    'Focus sharply on how marks are awarded (M1/A1/B1), command words (State vs Explain vs Discuss), common examiner traps, and time management.',
  'Step-by-Step':
    'Break the problem into clearly numbered logical stages, showing every formula substitution, rearrangement, and unit conversion.',
  'Quick Revision':
    'Deliver a crisp, high-yield summary with core definitions, key formulas, and 3 high-frequency exam takeaways.',
};

const DATA_DIR = path.resolve(__dirname, '.data');
const ACCOUNTS_FILE = path.join(DATA_DIR, 'heaven-accounts.json');
const SESSION_COOKIE_NAME = 'heaven_session';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

interface StoredWeakTopic {
  topic: string;
  subject: string;
  mistakesCount: number;
  lastMistakeNote: string;
}

interface StoredStudentProfile {
  studentName: string;
  qualification: 'O Level' | 'IGCSE';
  level: 'Foundation' | 'Intermediate' | 'A* Distinction';
  targetSubjects: string[];
  completedTopics: string[];
  weakTopics: StoredWeakTopic[];
  recentMistakes: string[];
  questionsSolvedCount: number;
}

interface StoredPaperAttempt {
  paperId: string;
  paperCode: string;
  subject: string;
  preferredMode: 'single' | 'sheet';
  answers: Record<string, string>;
  marks: Record<string, number>;
  updatedAt: string;
}

interface StoredHeavenAccount {
  uid: string;
  email: string;
  displayName: string;
  passwordSalt: string;
  passwordHash: string;
  createdAt: string;
  profile: StoredStudentProfile;
  attempts: Record<string, StoredPaperAttempt>;
}

interface AccountsStore {
  accountsByEmail: Record<string, StoredHeavenAccount>;
}

interface HeavenSessionClaims {
  uid: string;
  email: string;
  displayName: string;
  exp: number;
}

let accountsWriteQueue: Promise<void> = Promise.resolve();

function ensureAccountsStore(): AccountsStore {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(ACCOUNTS_FILE)) {
      return { accountsByEmail: {} };
    }
    const raw = fs.readFileSync(ACCOUNTS_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<AccountsStore>;
    if (parsed && typeof parsed.accountsByEmail === 'object' && parsed.accountsByEmail) {
      return { accountsByEmail: parsed.accountsByEmail };
    }
  } catch (err) {
    console.error('Failed to read Heaven accounts store:', err);
  }
  return { accountsByEmail: {} };
}

function persistAccountsStore(store: AccountsStore): Promise<void> {
  accountsWriteQueue = accountsWriteQueue.then(() => {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tempFile = `${ACCOUNTS_FILE}.${crypto.randomBytes(6).toString('hex')}.tmp`;
    fs.writeFileSync(tempFile, JSON.stringify(store, null, 2), 'utf8');
    fs.renameSync(tempFile, ACCOUNTS_FILE);
  });
  return accountsWriteQueue;
}

function hashPassword(password: string): { salt: string; hash: string } {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash };
}

function verifyPassword(password: string, salt: string, expectedHash: string): boolean {
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHash, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

function createSessionToken(claims: Omit<HeavenSessionClaims, 'exp'>): string {
  const payloadObj: HeavenSessionClaims = {
    ...claims,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const payload = Buffer.from(JSON.stringify(payloadObj), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string | undefined): HeavenSessionClaims | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  if (!payload || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as HeavenSessionClaims;
    if (
      !parsed ||
      typeof parsed.uid !== 'string' ||
      typeof parsed.email !== 'string' ||
      typeof parsed.exp !== 'number' ||
      parsed.exp <= Date.now()
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (!key) continue;
    try {
      out[key] = decodeURIComponent(val);
    } catch {
      out[key] = val;
    }
  }
  return out;
}

function extractRequestAuth(req: Request): {
  claims: HeavenSessionClaims | null;
  usedCookie: boolean;
  token: string | null;
} {
  const authHeader = req.headers.authorization;
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    const bearer = authHeader.slice(7).trim();
    const claims = verifySessionToken(bearer);
    return { claims, usedCookie: false, token: claims ? bearer : null };
  }
  const cookies = parseCookies(req.headers.cookie);
  const cookieToken = cookies[SESSION_COOKIE_NAME];
  const claims = verifySessionToken(cookieToken);
  return { claims, usedCookie: Boolean(claims), token: claims ? cookieToken : null };
}

function hasSafeCookieMutationOrigin(req: Request): boolean {
  if (req.headers['x-requested-with'] === 'XMLHttpRequest') {
    return true;
  }
  const origin = typeof req.headers.origin === 'string' ? req.headers.origin : '';
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function setHeavenSessionCookie(res: Response, token: string): void {
  res.cookie(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: true,
    sameSite: 'none',
    partitioned: true,
    maxAge: SESSION_TTL_MS,
    path: '/',
  });
}

function clearHeavenSessionCookie(res: Response): void {
  res.clearCookie(SESSION_COOKIE_NAME, {
    httpOnly: true,
    secure: true,
    sameSite: 'none',
    partitioned: true,
    path: '/',
  });
}

function normalizeEmail(raw: unknown): string {
  return typeof raw === 'string' ? raw.trim().toLowerCase().slice(0, 254) : '';
}

function isValidEmailFormat(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sanitizeStoredProfile(
  raw: unknown,
  fallbackName: string
): StoredStudentProfile {
  const obj = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const qualification: 'O Level' | 'IGCSE' = obj.qualification === 'IGCSE' ? 'IGCSE' : 'O Level';
  const level: 'Foundation' | 'Intermediate' | 'A* Distinction' =
    obj.level === 'Foundation' || obj.level === 'A* Distinction' ? obj.level : 'Intermediate';
  const sanitizeList = (arr: unknown, maxItems: number, maxLen: number) =>
    Array.isArray(arr)
      ? arr
          .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
          .map((item) => item.trim().slice(0, maxLen))
          .slice(0, maxItems)
      : [];

  const weakTopics: StoredWeakTopic[] = Array.isArray(obj.weakTopics)
    ? obj.weakTopics
        .filter((w): w is Record<string, unknown> => Boolean(w) && typeof w === 'object')
        .slice(0, 20)
        .map((w) => ({
          topic: String(w.topic || '').slice(0, 120),
          subject: String(w.subject || '').slice(0, 100),
          mistakesCount: Math.max(0, Math.min(1000, Math.floor(Number(w.mistakesCount) || 0))),
          lastMistakeNote: String(w.lastMistakeNote || '').slice(0, 300),
        }))
    : [];

  const targetSubjects = sanitizeList(obj.targetSubjects, 30, 120);

  return {
    studentName:
      (typeof obj.studentName === 'string' ? obj.studentName : fallbackName)
        .trim()
        .slice(0, 120) || 'Cambridge Scholar',
    qualification,
    level,
    targetSubjects:
      targetSubjects.length > 0 ? targetSubjects : ['Mathematics', 'Physics', 'Chemistry'],
    completedTopics: sanitizeList(obj.completedTopics, 120, 160),
    weakTopics,
    recentMistakes: sanitizeList(obj.recentMistakes, 20, 160),
    questionsSolvedCount: Math.max(
      0,
      Math.min(100000, Math.floor(Number(obj.questionsSolvedCount) || 0))
    ),
  };
}

function sanitizeSafePaperId(rawId: string): string {
  return rawId
    .trim()
    .replace(/[^a-zA-Z0-9_\-]/g, '_')
    .replace(/_+/g, '_')
    .slice(0, 128);
}

function toPublicHeavenUser(account: StoredHeavenAccount) {
  return {
    uid: account.uid,
    email: account.email,
    displayName: account.displayName,
    photoURL: null,
    emailVerified: true,
    authSource: 'heaven-server' as const,
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '25mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/auth/register', async (req: Request, res: Response) => {
    try {
      const fullName =
        typeof req.body?.fullName === 'string' ? req.body.fullName.trim().slice(0, 120) : '';
      const email = normalizeEmail(req.body?.email);
      const password = typeof req.body?.password === 'string' ? req.body.password : '';

      if (!fullName) {
        res.status(400).json({ error: 'Please enter your name for your Heaven student sheet.' });
        return;
      }
      if (!isValidEmailFormat(email)) {
        res.status(400).json({ error: 'Please enter a valid email address.' });
        return;
      }
      if (password.length < 6 || password.length > 200) {
        res.status(400).json({ error: 'Please choose a password with at least 6 characters.' });
        return;
      }

      const store = ensureAccountsStore();
      if (store.accountsByEmail[email]) {
        res.status(409).json({
          code: 'auth/email-already-in-use',
          error: 'An account with this email already exists in Heaven. Switch to Sign In instead.',
        });
        return;
      }

      const { salt, hash } = hashPassword(password);
      const uid = `hvn_${crypto.randomBytes(12).toString('hex')}`;
      const account: StoredHeavenAccount = {
        uid,
        email,
        displayName: fullName,
        passwordSalt: salt,
        passwordHash: hash,
        createdAt: new Date().toISOString(),
        profile: sanitizeStoredProfile(req.body?.initialProfile, fullName),
        attempts: {},
      };
      store.accountsByEmail[email] = account;
      await persistAccountsStore(store);

      const token = createSessionToken({
        uid: account.uid,
        email: account.email,
        displayName: account.displayName,
      });
      setHeavenSessionCookie(res, token);
      res.status(201).json({
        user: toPublicHeavenUser(account),
        token,
      });
    } catch (err) {
      console.error('Error in /api/auth/register:', err);
      res.status(500).json({ error: 'Unable to create your Heaven account right now.' });
    }
  });

  app.post('/api/auth/login', (req: Request, res: Response) => {
    try {
      const email = normalizeEmail(req.body?.email);
      const password = typeof req.body?.password === 'string' ? req.body.password : '';

      if (!isValidEmailFormat(email) || !password) {
        res.status(400).json({ error: 'Please enter both your email address and password.' });
        return;
      }

      const store = ensureAccountsStore();
      const account = store.accountsByEmail[email];
      if (!account || !verifyPassword(password, account.passwordSalt, account.passwordHash)) {
        res.status(401).json({
          code: 'auth/invalid-credential',
          error: 'Incorrect email or password. Please check your details.',
        });
        return;
      }

      const token = createSessionToken({
        uid: account.uid,
        email: account.email,
        displayName: account.displayName,
      });
      setHeavenSessionCookie(res, token);
      res.json({
        user: toPublicHeavenUser(account),
        token,
      });
    } catch (err) {
      console.error('Error in /api/auth/login:', err);
      res.status(500).json({ error: 'Sign-in could not complete right now.' });
    }
  });

  app.get('/api/auth/session', (req: Request, res: Response) => {
    const { claims, token } = extractRequestAuth(req);
    if (!claims) {
      res.json({ authenticated: false, user: null, token: null });
      return;
    }
    const store = ensureAccountsStore();
    const account = store.accountsByEmail[claims.email];
    if (!account || account.uid !== claims.uid) {
      clearHeavenSessionCookie(res);
      res.json({ authenticated: false, user: null, token: null });
      return;
    }
    res.json({
      authenticated: true,
      user: toPublicHeavenUser(account),
      token,
    });
  });

  app.post('/api/auth/logout', (req: Request, res: Response) => {
    const { usedCookie } = extractRequestAuth(req);
    if (usedCookie && !hasSafeCookieMutationOrigin(req)) {
      res.status(403).json({ error: 'Invalid request origin.' });
      return;
    }
    clearHeavenSessionCookie(res);
    res.json({ ok: true });
  });

  const requireHeavenAccount = (
    req: Request,
    res: Response,
    requireMutationOrigin = false
  ): { store: AccountsStore; account: StoredHeavenAccount } | null => {
    const { claims, usedCookie } = extractRequestAuth(req);
    if (!claims) {
      res.status(401).json({ error: 'Please sign in to Heaven first.' });
      return null;
    }
    if (requireMutationOrigin && usedCookie && !hasSafeCookieMutationOrigin(req)) {
      res.status(403).json({ error: 'Invalid request origin.' });
      return null;
    }
    const store = ensureAccountsStore();
    const account = store.accountsByEmail[claims.email];
    if (!account || account.uid !== claims.uid) {
      res.status(401).json({ error: 'Your Heaven session has expired. Please sign in again.' });
      return null;
    }
    return { store, account };
  };

  app.get('/api/account/profile', (req: Request, res: Response) => {
    const ctx = requireHeavenAccount(req, res, false);
    if (!ctx) return;
    res.json({ profile: ctx.account.profile });
  });

  app.put('/api/account/profile', async (req: Request, res: Response) => {
    const ctx = requireHeavenAccount(req, res, true);
    if (!ctx) return;
    try {
      const updatedProfile = sanitizeStoredProfile(req.body?.profile ?? req.body, ctx.account.displayName);
      ctx.account.profile = updatedProfile;
      await persistAccountsStore(ctx.store);
      res.json({ profile: updatedProfile });
    } catch (err) {
      console.error('Error in PUT /api/account/profile:', err);
      res.status(500).json({ error: 'Failed to save your Heaven profile.' });
    }
  });

  app.get('/api/account/attempts/:paperId', (req: Request, res: Response) => {
    const ctx = requireHeavenAccount(req, res, false);
    if (!ctx) return;
    const safeId = sanitizeSafePaperId(String(req.params.paperId || ''));
    if (!safeId) {
      res.status(400).json({ error: 'Invalid paper identifier.' });
      return;
    }
    const existing = ctx.account.attempts[safeId];
    if (!existing) {
      res.json({
        attempt: {
          exists: false,
          paperId: safeId,
          paperCode: '',
          subject: '',
          preferredMode: 'single',
          answers: {},
          marks: {},
        },
      });
      return;
    }
    res.json({
      attempt: {
        exists: true,
        ...existing,
      },
    });
  });

  app.put('/api/account/attempts/:paperId', async (req: Request, res: Response) => {
    const ctx = requireHeavenAccount(req, res, true);
    if (!ctx) return;
    try {
      const safeId = sanitizeSafePaperId(String(req.params.paperId || ''));
      if (!safeId) {
        res.status(400).json({ error: 'Invalid paper identifier.' });
        return;
      }

      const rawAnswers =
        req.body?.answers && typeof req.body.answers === 'object' ? req.body.answers : {};
      const cleanAnswers: Record<string, string> = {};
      for (const [k, v] of Object.entries(rawAnswers).slice(0, 250)) {
        const key = String(k).slice(0, 100);
        if (key) cleanAnswers[key] = typeof v === 'string' ? v.slice(0, 8000) : '';
      }

      const rawMarks = req.body?.marks && typeof req.body.marks === 'object' ? req.body.marks : {};
      const cleanMarks: Record<string, number> = {};
      for (const [k, v] of Object.entries(rawMarks).slice(0, 250)) {
        const key = String(k).slice(0, 100);
        if (!key) continue;
        const num = Number(v);
        cleanMarks[key] = Number.isFinite(num) ? Math.max(0, Math.min(200, num)) : 0;
      }

      const preferredMode: 'single' | 'sheet' =
        req.body?.preferredMode === 'sheet' ? 'sheet' : 'single';

      ctx.account.attempts[safeId] = {
        paperId: safeId,
        paperCode:
          typeof req.body?.paperCode === 'string'
            ? req.body.paperCode.trim().slice(0, 64)
            : 'PRACTICE',
        subject:
          typeof req.body?.subject === 'string'
            ? req.body.subject.trim().slice(0, 100)
            : 'Cambridge',
        preferredMode,
        answers: cleanAnswers,
        marks: cleanMarks,
        updatedAt: new Date().toISOString(),
      };
      await persistAccountsStore(ctx.store);
      res.json({ ok: true });
    } catch (err) {
      console.error('Error in PUT /api/account/attempts:', err);
      res.status(500).json({ error: 'Failed to save your paper attempt.' });
    }
  });

  // Streaming RAG-enabled SARANG AI Tutor Chat
  app.post('/api/sarang/chat', async (req: Request, res: Response) => {
    try {
      const {
        messages = [],
        subject = 'Any Cambridge Subject',
        teachingStyle = 'Cambridge Standard',
        studentProfile,
        attachments = [],
        customDocs = [],
        customPapers = [],
        activeQuestionContext,
      } = req.body ?? {};

      const safeMessages = Array.isArray(messages)
        ? messages.filter(
            (m: unknown): m is { role: string; content: string } =>
              Boolean(m) &&
              typeof m === 'object' &&
              typeof (m as { content?: unknown }).content === 'string'
          )
        : [];

      const safeAttachments = Array.isArray(attachments)
        ? attachments
            .map((att: { name?: unknown; mimeType?: unknown; base64?: unknown }) => {
              const mimeType = normalizeMimeType(att?.mimeType, att?.name);
              const data = cleanBase64Payload(att?.base64);
              if (!mimeType || !data) return null;
              return { mimeType, data };
            })
            .filter((x): x is { mimeType: string; data: string } => Boolean(x))
        : [];

      if (Array.isArray(attachments) && attachments.length > 0 && safeAttachments.length === 0) {
        res.status(400).json({
          error: 'Unsupported attachment format. Please upload a PNG, JPEG, WEBP, GIF, or PDF file.',
        });
        return;
      }

      const latestUserMessage =
        [...safeMessages].reverse().find((m) => m.role === 'user')?.content?.trim() || '';

      if (!latestUserMessage && safeAttachments.length === 0) {
        res.status(400).json({ error: 'Please enter a question or attach an image/PDF.' });
        return;
      }

      const rag = retrieveCambridgeContext({
        query: latestUserMessage,
        subject: subject === 'Any Cambridge Subject' ? undefined : subject,
        qualification: studentProfile?.qualification,
        customDocs,
        customPapers,
        activeQuestionContext,
      });

      const styleInstruction =
        TEACHING_STYLE_DIRECTIVES[teachingStyle] || TEACHING_STYLE_DIRECTIVES['Cambridge Standard'];

      const studentMemoryBlock = studentProfile
        ? `STUDENT LEARNING PROFILE:
- Name: ${studentProfile.studentName || 'Student'}
- Qualification: Cambridge ${studentProfile.qualification || 'O Level / IGCSE'}
- Current Mastery Level: ${studentProfile.level || 'Intermediate'}
- Completed Topics: ${(studentProfile.completedTopics || []).join(', ') || 'None recorded yet'}
- Weak Topics / Needs Revision: ${(studentProfile.weakTopics || []).map((w: { topic: string; subject: string; mistakesCount: number }) => `${w.subject}: ${w.topic} (${w.mistakesCount} flagged)`).join('; ') || 'None flagged yet'}
- Recent Mistakes: ${(studentProfile.recentMistakes || []).slice(-3).join(' | ') || 'None recorded yet'}`
        : '';

      const systemInstruction = `You are SARANG AI — the Advanced Cambridge O Level & IGCSE AI Teacher at Heaven (built by Founder & Master Tutor Sir Sarang Kiyani).
Personality: Brilliant, patient, deeply knowledgeable, encouraging, professional, and exceptionally skilled at teaching students from beginner to A* examination level.

SCOPE:
You teach ALL Cambridge O Level and IGCSE subjects (Mathematics 4024/0580, Additional Mathematics 4037/0606, Physics 5054/0625, Chemistry 5070/0620, Biology 5090/0610, English Language 1123/0500, Computer Science 2210/0478, ICT 0417, Accounting 7707/0452, Economics 2281/0455, Business Studies 7115/0450, Pakistan Studies 2059, Islamiyat 2058, Urdu 3247/3248/0539, and any other Cambridge subject). Never restrict yourself to a narrow list.

ACTIVE TEACHING MODE: "${teachingStyle}"
Directive: ${styleInstruction}

${studentMemoryBlock}

RETRIEVED CAMBRIDGE KNOWLEDGE & PAST PAPER CONTEXT (RAG):
${rag.contextPromptBlock || 'No exact local record matched.'}
${rag.missingResourceNotice ? `\nRAG RESOURCE NOTE: ${rag.missingResourceNotice}` : ''}

NON-NEGOTIABLE ACADEMIC INTEGRITY RULES:
1. Cite retrieved source documents, paper codes, years, variants, and question numbers whenever used (e.g., "Ref: 4024/22/M/J/24 Q1").
2. NEVER fabricate an official Cambridge marking scheme, past paper year/variant, or syllabus requirement. If an official mark scheme or source document is missing or an uploaded diagram is unclear, explicitly flag the uncertainty and advise verifying against the official Cambridge document.
3. Always distinguish clearly between Verified Official Mark Scheme points and AI Tutor teaching explanations.
4. Format mathematical equations cleanly using LaTeX ($...$ inline, $$...$$ display) and present clean structured sections, units, and significant figures.`;

      const ai = getGeminiClient();

      const nonEmptyMessages = safeMessages.filter(
        (m, idx) => m.content.trim().length > 0 || idx === safeMessages.length - 1
      );

      // Build multi-turn conversation history for Gemini
      let formattedContents = nonEmptyMessages.map((m, idx) => {
        const isLastUser = idx === nonEmptyMessages.length - 1 && m.role === 'user';
        const parts: Array<
          { text: string } | { inlineData: { mimeType: string; data: string } }
        > = [];

        if (isLastUser && safeAttachments.length > 0) {
          for (const att of safeAttachments) {
            parts.push({
              inlineData: {
                mimeType: att.mimeType,
                data: att.data,
              },
            });
          }
        }

        parts.push({
          text:
            m.content.trim() ||
            'Please examine the attached Cambridge past paper / question image and teach me how to solve it.',
        });

        return {
          role: m.role === 'assistant' ? 'model' : 'user',
          parts,
        };
      });

      if (formattedContents.length === 0) {
        formattedContents = [
          {
            role: 'user',
            parts: [
              ...safeAttachments.map((att) => ({
                inlineData: { mimeType: att.mimeType, data: att.data },
              })),
              {
                text:
                  latestUserMessage ||
                  'Please examine the attached Cambridge past paper / question image and teach me how to solve it.',
              },
            ],
          },
        ];
      }

      let clientClosed = false;
      const requestAbortController = new AbortController();
      res.on('close', () => {
        if (!res.writableEnded) {
          clientClosed = true;
          requestAbortController.abort();
        }
      });

      // Connect and prime the first stream chunk BEFORE opening SSE headers,
      // allowing transparent model fallback on 503/high demand without cutting off long streams.
      const primed = await callGeminiWithFallback(async (model, isFallback) => {
        const primeController = new AbortController();
        const onClientAbort = () => primeController.abort();
        requestAbortController.signal.addEventListener('abort', onClientAbort, { once: true });
        let timerId: ReturnType<typeof setTimeout> | undefined;
        try {
          timerId = setTimeout(() => primeController.abort(), 9500);
          const stream = await ai.models.generateContentStream({
            model,
            contents: formattedContents,
            config: isFallback
              ? { systemInstruction, abortSignal: primeController.signal }
              : {
                  systemInstruction,
                  thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
                  abortSignal: primeController.signal,
                },
          });
          const iterator = stream[Symbol.asyncIterator]();
          const firstChunk = await iterator.next();
          return { iterator, firstChunk };
        } finally {
          if (timerId !== undefined) clearTimeout(timerId);
          requestAbortController.signal.removeEventListener('abort', onClientAbort);
        }
      }, 9500);

      if (clientClosed) {
        if (!res.writableEnded) res.end();
        return;
      }

      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');

      // Send retrieved RAG citations upfront
      res.write(`data: ${JSON.stringify({ type: 'citations', citations: rag.citations })}\n\n`);

      if (!primed.firstChunk.done) {
        const firstText = (primed.firstChunk.value as GenerateContentResponse | undefined)?.text;
        if (firstText) {
          res.write(`data: ${JSON.stringify({ type: 'delta', text: firstText })}\n\n`);
        }

        while (!clientClosed && !res.writableEnded) {
          const next = await primed.iterator.next();
          if (next.done) break;
          const text = (next.value as GenerateContentResponse | undefined)?.text;
          if (text) {
            res.write(`data: ${JSON.stringify({ type: 'delta', text })}\n\n`);
          }
        }
      }

      if (!clientClosed && !res.writableEnded) {
        res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
        res.end();
      }
    } catch (error: unknown) {
      const message = formatGeminiError(error);
      const status = getGeminiStatusFromError(error);
      console.error('Error in /api/sarang/chat:', message);
      if (!res.headersSent) {
        res.status(status).json({ error: message });
      } else if (!res.writableEnded) {
        res.write(`data: ${JSON.stringify({ type: 'error', error: message })}\n\n`);
        res.end();
      }
    }
  });

  // Accurate Cambridge Answer Marking Endpoint
  app.post('/api/sarang/mark', async (req: Request, res: Response) => {
    try {
      const {
        subject,
        qualification,
        questionText,
        totalMarks,
        studentAnswer,
        officialMarkScheme,
      } = req.body ?? {};

      if (!questionText || !studentAnswer) {
        res
          .status(400)
          .json({ error: 'Both question text and student answer are required for marking.' });
        return;
      }

      const ai = getGeminiClient();
      const hasOfficialScheme =
        officialMarkScheme &&
        officialMarkScheme.available &&
        Array.isArray(officialMarkScheme.markingPoints) &&
        officialMarkScheme.markingPoints.length > 0;

      const schemeBlock = hasOfficialScheme
        ? `VERIFIED OFFICIAL MARK SCHEME (${officialMarkScheme.sourceReference}, Total ${officialMarkScheme.totalMarks} marks):\n` +
          officialMarkScheme.markingPoints
            .map(
              (pt: {
                part: string;
                markCode: string;
                answer: string;
                guidance: string;
                requiredTerms?: string[];
                alternativeAnswers?: string[];
              }) =>
                `- ${pt.part} [${pt.markCode}]: ${pt.answer} | Guidance: ${pt.guidance}${
                  pt.requiredTerms?.length ? ` | Required terms: ${pt.requiredTerms.join(', ')}` : ''
                }${pt.alternativeAnswers?.length ? ` | Accept: ${pt.alternativeAnswers.join(' / ')}` : ''}`
            )
            .join('\n')
        : 'NO OFFICIAL MARKING SCHEME ATTACHED. Perform transparent Estimated AI Marking according to standard Cambridge conventions, and set markingSourceStatus to "Estimated AI Marking (No Official Scheme Attached)".';

      const response = await callGeminiWithFallback(
        (model, isFallback, abortSignal) =>
          ai.models.generateContent({
            model,
            contents: `Qualification: ${qualification || 'O Level / IGCSE'}
Subject: ${subject || 'Cambridge Subject'}
Total Marks Available: ${totalMarks || officialMarkScheme?.totalMarks || 5}

Question:
${questionText}

${schemeBlock}

Student's Submitted Answer:
${studentAnswer}`,
            config: {
              systemInstruction: `You are SARANG AI acting as a strict yet encouraging Cambridge examiner.
Compare the student's submitted answer against the provided marking scheme (or standard Cambridge rubric if none attached).
Set "markingSourceStatus" to "${
                hasOfficialScheme
                  ? 'Verified Official Mark Scheme Comparison'
                  : 'Estimated AI Marking (No Official Scheme Attached)'
              }".
Never invent official mark scheme points if none were provided. Award M1/A1/B1 marks accurately, explain clearly which points earned marks, which points were missing, provide a crisp Cambridge model answer, and identify the topic for revision tracking.`,
              responseMimeType: 'application/json',
              responseSchema: MARKING_EVALUATION_SCHEMA,
              abortSignal,
              ...(isFallback ? {} : { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }),
            },
          }),
        15000
      );

      const maxAvailableMarks = Math.max(
        1,
        Number(totalMarks || officialMarkScheme?.totalMarks || 5) || 5
      );
      const evaluation = safeParseGeminiJson<Record<string, unknown>>(
        response.text,
        'answer marking'
      );
      evaluation.markingSourceStatus = hasOfficialScheme
        ? 'Verified Official Mark Scheme Comparison'
        : 'Estimated AI Marking (No Official Scheme Attached)';
      evaluation.totalMarks = maxAvailableMarks;
      evaluation.awardedMarks = Math.max(
        0,
        Math.min(maxAvailableMarks, Math.round(Number(evaluation.awardedMarks) || 0))
      );
      if (!Array.isArray(evaluation.earnedPoints)) evaluation.earnedPoints = [];
      if (!Array.isArray(evaluation.missingPoints)) evaluation.missingPoints = [];
      if (!Array.isArray(evaluation.improvementAdvice)) evaluation.improvementAdvice = [];
      res.json({ evaluation });
    } catch (error: unknown) {
      const message = formatGeminiError(error);
      const status = getGeminiStatusFromError(error);
      console.error('Error in /api/sarang/mark:', message);
      res.status(status).json({ error: message });
    }
  });

  // Personalised Practice Question Generator targeting weak topics
  app.post('/api/sarang/practice', async (req: Request, res: Response) => {
    try {
      const { subject, qualification, topic, level } = req.body ?? {};
      const ai = getGeminiClient();

      const response = await callGeminiWithFallback((model, isFallback, abortSignal) =>
        ai.models.generateContent({
          model,
          contents: `Generate 1 original, authentic Cambridge ${qualification || 'O Level / IGCSE'} practice question for Subject: ${subject || 'Mathematics'}, Topic: ${topic || 'Core Syllabus'}, Difficulty Level: ${level || 'Intermediate'}. Label clearly as a Sarang AI personalised practice question (not a historical past paper).`,
          config: {
            systemInstruction:
              'You are SARANG AI creating a realistic Cambridge O Level / IGCSE examination-style practice question with subparts, marks, LaTeX math ($...$), a helpful hint, and expected marking criteria.',
            responseMimeType: 'application/json',
            responseSchema: PRACTICE_QUESTION_SCHEMA,
            abortSignal,
            ...(isFallback ? {} : { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }),
          },
        })
      );

      const practiceQuestion = safeParseGeminiJson(response.text, 'practice question');
      res.json({ practiceQuestion });
    } catch (error: unknown) {
      const message = formatGeminiError(error);
      const status = getGeminiStatusFromError(error);
      console.error('Error in /api/sarang/practice:', message);
      res.status(status).json({ error: message });
    }
  });

  // Cambridge O Level Topical Practice Worksheet Generator
  app.post('/api/sarang/topical', async (req: Request, res: Response) => {
    try {
      const {
        subject = 'Mathematics',
        syllabusCode = '4024',
        qualification = 'O Level',
        topicName,
        keyConcepts = [],
        paperCode,
        paperNumber = 'Paper 2',
        year = 2024,
        session = 'May/June',
        questionCount = 3,
      } = req.body ?? {};

      if (!topicName && !paperCode) {
        res.status(400).json({ error: 'Provide a syllabus topic or paper reference.' });
        return;
      }

      const ai = getGeminiClient();
      const count = Math.min(Math.max(Number(questionCount) || 3, 1), 5);
      const conceptsLine =
        Array.isArray(keyConcepts) && keyConcepts.length > 0
          ? `Key syllabus concepts to assess: ${keyConcepts.join('; ')}.`
          : '';

      const prompt = paperCode
        ? `Create ${count} original, authentic Cambridge ${qualification} exam-standard practice questions modelled on ${subject} (${syllabusCode}) ${paperCode} (${session} ${year}, ${paperNumber}) covering: ${topicName}. ${conceptsLine} Clearly design these as Sarang AI exam-standard practice questions inspired by this component's syllabus topics (do NOT claim they are verbatim historical CAIE past paper text).`
        : `Create ${count} original, progressive Cambridge ${qualification} topical worksheet questions for ${subject} (${syllabusCode}), Topic: "${topicName}". ${conceptsLine} Order from foundational (2-3 marks) to challenging exam-standard multi-part question (5-8 marks).`;

      const response = await callGeminiWithFallback((model, isFallback, abortSignal) =>
        ai.models.generateContent({
          model,
          contents: prompt,
          config: {
            systemInstruction: `You are SARANG AI creating authentic Cambridge O Level / IGCSE topical practice worksheets.
1. Use authentic CAIE command words (Calculate, State, Explain, Show that, Deduce, Evaluate, Discuss).
2. Wrap all mathematical formulas and equations in LaTeX ($...$ or $$...$$).
3. Include realistic subparts ((a), (b), (c)) whose marks sum cleanly to each question's "marks".
4. Provide accurate "conciseAnswer" and complete "stepByStepWorking" arrays for the printable answer sheet.
5. Never claim these generated questions are an official historical CAIE paper or official mark scheme.`,
            responseMimeType: 'application/json',
            responseSchema: TOPICAL_WORKSHEET_SCHEMA,
            abortSignal,
            ...(isFallback ? {} : { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }),
          },
        })
      );

      const worksheet = safeParseGeminiJson(response.text, 'topical worksheet');
      res.json({ worksheet });
    } catch (error: unknown) {
      const message = formatGeminiError(error);
      const status = getGeminiStatusFromError(error);
      console.error('Error in /api/sarang/topical:', message);
      res.status(status).json({ error: message });
    }
  });

  // Individual Question Solver endpoint (structured JSON for workspace)
  app.post('/api/solve', async (req: Request, res: Response) => {
    try {
      const {
        subject,
        qualification,
        syllabusCode,
        paperLabel,
        questionNumber,
        questionText,
        marks,
        topic,
        studentAttempt,
        followUpQuestion,
        imageBase64,
        imageMimeType,
      } = req.body ?? {};

      const cleanImageBase64 = cleanBase64Payload(imageBase64);
      const normalizedImageMime = cleanImageBase64 ? normalizeMimeType(imageMimeType) : null;
      if (cleanImageBase64 && !normalizedImageMime) {
        res.status(400).json({ error: 'Unsupported image format. Please attach a PNG, JPEG, or WEBP image.' });
        return;
      }

      if (!questionText && !cleanImageBase64) {
        res.status(400).json({ error: 'Please provide a question prompt or image to solve.' });
        return;
      }

      const ai = getGeminiClient();

      const systemInstruction = `You are SARANG AI, master Cambridge O Level & IGCSE tutor at Heaven (built by Sir Sarang Kiyani).
Provide accurate, rigorous, step-by-step educational solutions tailored to Cambridge examination standards.
1. NEVER invent an answer if a diagram, graph, or value is missing—set "isUncertain": true and explain clearly in "uncertaintyNote".
2. Show full step-by-step workings, units, significant figures (3 s.f.), and exact syllabus terminology.
3. Wrap LaTeX math in $...$ or $$...$$.
4. Clearly distinguish this AI Tutor explanation from official Cambridge marking schemes.
5. Include a clean self-contained SVG in "diagramSvg" (viewBox="0 0 420 220", high-contrast sky-blue #0284c7 and slate #64748b strokes, no scripts) when visual intuition helps.`;

      const promptParts: Array<
        { text: string } | { inlineData: { mimeType: string; data: string } }
      > = [];

      if (cleanImageBase64 && normalizedImageMime) {
        promptParts.push({
          inlineData: {
            mimeType: normalizedImageMime,
            data: cleanImageBase64,
          },
        });
      }

      const contextText = [
        `Qualification: ${qualification || 'Cambridge O Level / IGCSE'}`,
        `Subject: ${subject || 'General'} (${syllabusCode || 'Cambridge Syllabus'})`,
        paperLabel ? `Paper Reference: ${paperLabel}` : '',
        questionNumber ? `Question: ${questionNumber}` : '',
        topic ? `Topic: ${topic}` : '',
        marks ? `Marks Available: ${marks}` : '',
        `\nQuestion Text:\n${questionText || '(See attached question image)'}`,
        studentAttempt ? `\nStudent's Working / Attempt:\n${studentAttempt}` : '',
        followUpQuestion ? `\nSpecific Student Question:\n${followUpQuestion}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      promptParts.push({ text: contextText });

      const response = await callGeminiWithFallback(
        (model, isFallback, abortSignal) =>
          ai.models.generateContent({
            model,
            contents: { parts: promptParts },
            config: {
              systemInstruction,
              responseMimeType: 'application/json',
              responseSchema: SOLVE_RESPONSE_SCHEMA,
              abortSignal,
              ...(isFallback ? {} : { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }),
            },
          }),
        15000
      );

      const parsed = safeParseGeminiJson(response.text, 'question solution');
      res.json({ solution: parsed });
    } catch (error: unknown) {
      const message = formatGeminiError(error);
      const status = getGeminiStatusFromError(error);
      console.error('Error in /api/solve:', message);
      res.status(status).json({ error: message });
    }
  });

  // Authorised Paper / Resource Extraction
  app.post('/api/papers/extract', async (req: Request, res: Response) => {
    try {
      const { rawText, fileBase64, fileMimeType, fileName } = req.body ?? {};
      const cleanFileBase64 = cleanBase64Payload(fileBase64);
      const normalizedFileMime = cleanFileBase64
        ? normalizeMimeType(fileMimeType, fileName)
        : null;

      if (cleanFileBase64 && !normalizedFileMime) {
        res.status(400).json({ error: 'Unsupported document format. Please upload a PDF or image.' });
        return;
      }

      if (!rawText && !cleanFileBase64) {
        res.status(400).json({ error: 'Provide extracted text or an authorised PDF/document.' });
        return;
      }

      const ai = getGeminiClient();
      const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];

      if (cleanFileBase64 && normalizedFileMime) {
        parts.push({
          inlineData: {
            mimeType: normalizedFileMime,
            data: cleanFileBase64,
          },
        });
      }

      parts.push({
        text: `Extract structured Cambridge past paper metadata and questions verbatim from this authorised document (${fileName || 'uploaded document'}). Do not invent questions not present in the source.\n\n${rawText || ''}`,
      });

      const response = await callGeminiWithFallback(
        (model, isFallback, abortSignal) =>
          ai.models.generateContent({
            model,
            contents: { parts },
            config: {
              systemInstruction:
                'Extract Cambridge O Level or IGCSE exam metadata and individual questions verbatim from the provided source. Preserve marks and subparts accurately.',
              responseMimeType: 'application/json',
              responseSchema: EXTRACT_PAPER_SCHEMA,
              abortSignal,
              ...(isFallback ? {} : { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }),
            },
          }),
        18000
      );

      const parsed = safeParseGeminiJson(response.text, 'paper extraction');
      res.json({ extracted: parsed });
    } catch (error: unknown) {
      const message = formatGeminiError(error);
      const status = getGeminiStatusFromError(error);
      console.error('Error in /api/papers/extract:', message);
      res.status(status).json({ error: message });
    }
  });

  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (!req.path.startsWith('/api/')) {
      next(err);
      return;
    }
    const status =
      typeof err === 'object' &&
      err !== null &&
      'status' in err &&
      typeof (err as { status?: unknown }).status === 'number'
        ? (err as { status: number }).status
        : 400;
    const message =
      status === 413
        ? 'Uploaded file or request is too large (limit 25 MB). Please try a smaller file.'
        : 'Invalid request payload.';
    res.status(status).json({ error: message });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Heaven (Built by Sarang Kiyani) running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
