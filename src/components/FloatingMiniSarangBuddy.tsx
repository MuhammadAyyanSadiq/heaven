import React from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useSarangBuddy } from '../contexts/SarangBuddyContext';
import { BuddyLanguageMode } from '../data/sarangQuips';
import { SarangCartoonCharacter } from './SarangCartoonCharacter';

const LANG_OPTIONS: Array<{ id: BuddyLanguageMode; label: string }> = [
  { id: 'mix', label: 'Mix' },
  { id: 'roman_urdu', label: 'Urdu' },
  { id: 'english', label: 'EN' },
];

export const FloatingMiniSarangBuddy: React.FC = () => {
  const {
    bubble,
    isVisible,
    languageMode,
    setLanguageMode,
    dismissBuddy,
    pauseAutoHide,
  } = useSarangBuddy();

  return (
    <AnimatePresence>
      {isVisible && bubble && (
        <motion.aside
          key={`${bubble.tag}-${bubble.quipItem?.id || bubble.text}`}
          aria-live="polite"
          aria-label="Sir Sarang milestone and exam feedback"
          onMouseEnter={() => pauseAutoHide(true)}
          onMouseLeave={() => pauseAutoHide(false)}
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.94 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="no-print fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-30 flex flex-col items-end pointer-events-none max-w-[calc(100vw-1.5rem)]"
        >
          {/* Speech Bubble Above Mini Sir Sarang (Auto-triggered ONLY on special occasions) */}
          <div className="surface-prismatic-card pointer-events-auto relative mb-2 w-[276px] sm:w-[318px] rounded-2xl border border-slate-200/95 dark:border-sky-800/70 px-4 py-3.5 shadow-[0_22px_50px_-14px_rgba(2,132,199,0.28)] dark:shadow-[0_24px_56px_-14px_rgba(2,6,23,0.85)] overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-amber-400 via-sky-500 to-emerald-500"
            />
            <div className="flex items-center justify-between gap-2 pb-1.5">
              <span className="text-[11px] font-bold tracking-wider uppercase text-amber-700 dark:text-amber-400 truncate">
                {bubble.tag}
              </span>

              <div className="flex items-center gap-1 shrink-0">
                <div
                  role="group"
                  aria-label="Buddy language"
                  className="inline-flex items-center rounded-md bg-slate-100 dark:bg-slate-800 p-0.5"
                >
                  {LANG_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setLanguageMode(opt.id)}
                      className={`px-1.5 py-0.5 rounded text-[10px] font-semibold cursor-pointer transition-colors ${
                        languageMode === opt.id
                          ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs'
                          : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={dismissBuddy}
                  title="Dismiss"
                  aria-label="Dismiss Sir Sarang notification"
                  className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            </div>

            <p className="text-[13px] font-medium text-slate-800 dark:text-slate-100 leading-snug">
              {bubble.text}
            </p>

            {/* Speech Bubble Pointer Tail centered over non-interactive character */}
            <div
              aria-hidden="true"
              className="absolute -bottom-2 right-9 w-4 h-4 rotate-45 bg-white dark:bg-[#0D172B] border-r border-b border-slate-200/95 dark:border-slate-700/90"
            />
          </div>

          {/* Non-Interactive Tiny Cartoon Character (no button / no prompt triggers) */}
          <div className="pr-1 pointer-events-none select-none" aria-hidden="true">
            <div className="animate-buddy-bob">
              <SarangCartoonCharacter
                mood={bubble.mood}
                className="w-[74px] h-[102px] sm:w-[82px] sm:h-[112px] drop-shadow-[0_8px_14px_rgba(15,23,42,0.22)]"
              />
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
