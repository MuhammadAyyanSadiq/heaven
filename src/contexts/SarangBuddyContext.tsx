import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  BuddyLanguageMode,
  BuddyMood,
  BuddyQuipItem,
  buildSpecialOccasionQuip,
  formatQuipText,
  HIGH_SCORE_QUIPS,
  MEDIUM_SCORE_QUIPS,
  pickRandom,
  RUSHED_OR_LOW_MARK_QUIPS,
  SpecialOccasionType,
} from '../data/sarangQuips';

export interface BuddyBubbleState {
  text: string;
  mood: BuddyMood;
  tag: string;
  quipItem?: BuddyQuipItem;
}

interface SarangBuddyContextValue {
  bubble: BuddyBubbleState | null;
  isVisible: boolean;
  languageMode: BuddyLanguageMode;
  setLanguageMode: (lang: BuddyLanguageMode) => void;
  dismissBuddy: () => void;
  pauseAutoHide: (paused: boolean) => void;
  notifySpecialOccasion: (
    occasion: SpecialOccasionType,
    meta?: { count?: number; awarded?: number; total?: number; label?: string }
  ) => void;
  notifyMarkingResult: (params: {
    subject: string;
    awarded: number;
    total: number;
    elapsedSeconds?: number;
    attemptLength?: number;
  }) => void;
  notifySheetSaved: (attemptedCount: number, totalQuestions: number) => void;
}

const STORAGE_LANG_KEY = 'heaven_buddy_lang';
const AUTO_DISMISS_MS = 9000;

const SESSION_ONCE_OCCASIONS = new Set<SpecialOccasionType>([
  'night_owl',
  'dark_mode',
  'answer_key_first',
]);

const SarangBuddyContext = createContext<SarangBuddyContextValue | undefined>(undefined);

export const SarangBuddyProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [languageMode, setLanguageModeState] = useState<BuddyLanguageMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === 'mix' || saved === 'roman_urdu' || saved === 'english') return saved;
    } catch {
      // ignore
    }
    return 'mix';
  });

  // Mini Sir Sarang starts completely hidden and ONLY appears on real special occasions
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [bubble, setBubble] = useState<BuddyBubbleState | null>(null);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const shownSessionOccasionsRef = useRef<Set<string>>(new Set());
  const dismissTimerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (dismissTimerRef.current !== null) {
      window.clearTimeout(dismissTimerRef.current);
      dismissTimerRef.current = null;
    }
  }, []);

  const dismissBuddy = useCallback(() => {
    clearTimer();
    setIsVisible(false);
  }, [clearTimer]);

  useEffect(() => {
    clearTimer();
    if (!isVisible || isPaused) return;
    dismissTimerRef.current = window.setTimeout(() => {
      setIsVisible(false);
    }, AUTO_DISMISS_MS);
    return clearTimer;
  }, [isVisible, isPaused, bubble, clearTimer]);

  const setLanguageMode = useCallback((lang: BuddyLanguageMode) => {
    setLanguageModeState(lang);
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // ignore
    }
    setBubble((prev) =>
      prev && prev.quipItem
        ? { ...prev, text: formatQuipText(prev.quipItem, lang) }
        : prev
    );
  }, []);

  const showQuipForOccasion = useCallback(
    (item: BuddyQuipItem, tag: string) => {
      setBubble({
        text: formatQuipText(item, languageMode),
        mood: item.mood,
        tag,
        quipItem: item,
      });
      setIsVisible(true);
    },
    [languageMode]
  );

  const notifySpecialOccasion = useCallback(
    (
      occasion: SpecialOccasionType,
      meta?: { count?: number; awarded?: number; total?: number; label?: string }
    ) => {
      if (SESSION_ONCE_OCCASIONS.has(occasion)) {
        if (shownSessionOccasionsRef.current.has(occasion)) return;
        shownSessionOccasionsRef.current.add(occasion);
      }
      if (occasion === 'milestone' && meta?.count !== undefined) {
        const milestoneKey = `milestone-${meta.count}`;
        if (shownSessionOccasionsRef.current.has(milestoneKey)) return;
        shownSessionOccasionsRef.current.add(milestoneKey);
      }

      const { quip, tag } = buildSpecialOccasionQuip(occasion, meta);
      showQuipForOccasion(quip, tag);
    },
    [showQuipForOccasion]
  );

  const notifyMarkingResult = useCallback(
    ({
      awarded,
      total,
      elapsedSeconds = 60,
      attemptLength = 100,
    }: {
      subject: string;
      awarded: number;
      total: number;
      elapsedSeconds?: number;
      attemptLength?: number;
    }) => {
      const ratio = total > 0 ? awarded / total : 0;
      const isRushed = elapsedSeconds < 18 || attemptLength < 28;
      const isLowMark = awarded <= 4 && ratio < 0.55;
      const prevText = bubble?.text;

      if (isRushed || isLowMark || ratio < 0.45) {
        const item =
          awarded === 0 || (isRushed && ratio < 0.5)
            ? RUSHED_OR_LOW_MARK_QUIPS[0]
            : pickRandom(RUSHED_OR_LOW_MARK_QUIPS, prevText, languageMode);
        showQuipForOccasion(item, `Sir Sarang · ${awarded}/${total} Marks`);
        return;
      }

      if (ratio >= 0.8) {
        const item = pickRandom(HIGH_SCORE_QUIPS, prevText, languageMode);
        showQuipForOccasion(item, `Sir Sarang · ${awarded}/${total} A*!`);
        return;
      }

      const item = pickRandom(MEDIUM_SCORE_QUIPS, prevText, languageMode);
      showQuipForOccasion(item, `Sir Sarang · ${awarded}/${total} Marks`);
    },
    [bubble?.text, languageMode, showQuipForOccasion]
  );

  const notifySheetSaved = useCallback(
    (attemptedCount: number, totalQuestions: number) => {
      if (attemptedCount === 0 || attemptedCount < Math.ceil(totalQuestions / 3)) {
        const item: BuddyQuipItem = {
          id: 'sheet-rushed',
          mood: 'teasing',
          romanUrdu:
            'Aray putar sirf 1–2 sawal likh ke sheet save kar di? Zyada sihana na ban, baqi bhi solve karo!',
          english:
            'Saving the sheet with most questions blank? Nice try — finish the rest before clocking out!',
          mix: 'Zyada sihana na ban putar! Adhi sheet khali chhor ke save kar rahe ho — baqi sawal bhi solve karo!',
        };
        showQuipForOccasion(item, 'Sir Sarang · Sheet Check');
      } else {
        const item: BuddyQuipItem = {
          id: 'sheet-good',
          mood: 'cheering',
          romanUrdu:
            'Zabardast! Poori sheet mehnat se save ki — ab Mark My Answer aur Answer Key se compare karo!',
          english:
            'Great discipline saving your sheet! Compare each response against the official marking scheme.',
          mix: 'Shabash! Sheet save ho gayi — ab ek baar official Answer Key ke sath apni working match zaroor karna!',
        };
        showQuipForOccasion(item, 'Sir Sarang · Saved');
      }
    },
    [showQuipForOccasion]
  );

  return (
    <SarangBuddyContext.Provider
      value={{
        bubble,
        isVisible,
        languageMode,
        setLanguageMode,
        dismissBuddy,
        pauseAutoHide: setIsPaused,
        notifySpecialOccasion,
        notifyMarkingResult,
        notifySheetSaved,
      }}
    >
      {children}
    </SarangBuddyContext.Provider>
  );
};

export function useSarangBuddy(): SarangBuddyContextValue {
  const ctx = useContext(SarangBuddyContext);
  if (!ctx) {
    throw new Error('useSarangBuddy must be used inside a SarangBuddyProvider');
  }
  return ctx;
}
