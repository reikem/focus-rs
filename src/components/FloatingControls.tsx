import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {Check, Globe, Moon, Sun} from 'lucide-react';
import {LANGUAGES, type LanguageCode, type TranslationContent} from '../data/translations';
import {EASE_OUT_EXPO, TRANSITION_FAST} from '../lib/motion';

interface FloatingControlsProps {
  isDark: boolean;
  onToggleTheme: () => void;
  language: LanguageCode;
  onSelectLanguage: (code: LanguageCode) => void;
  t: TranslationContent;
}

export function FloatingControls({
  isDark,
  onToggleTheme,
  language,
  onSelectLanguage,
  t,
}: FloatingControlsProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const currentLang = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <div
      ref={wrapperRef}
      className="fixed right-4 bottom-4 z-40 flex items-center gap-1.5 sm:right-6 sm:bottom-6"
    >
      {/* Language popover */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="menu"
            aria-label={t.controls.language}
            initial={{opacity: 0, y: 8, scale: 0.96}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 6, scale: 0.96}}
            transition={{duration: 0.18, ease: EASE_OUT_EXPO}}
            className="absolute right-0 bottom-12 w-44 overflow-hidden border border-black/12 bg-white/95 p-1 shadow-xl backdrop-blur-xl dark:border-white/15 dark:bg-[#111216]/95"
          >
            {LANGUAGES.map((lang) => {
              const active = lang.code === language;
              return (
                <button
                  key={lang.code}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => {
                    onSelectLanguage(lang.code);
                    setMenuOpen(false);
                  }}
                  className={`flex min-h-[38px] w-full cursor-pointer items-center justify-between px-3 py-1.5 text-left text-[13px] transition-colors ${
                    active
                      ? 'bg-[var(--accent-color)]/12 font-medium text-[var(--accent-color)]'
                      : 'text-[#313845] hover:bg-black/[0.05] dark:text-[#c7ccd4] dark:hover:bg-white/[0.06] dark:hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="font-mono-tabular w-5 text-[11px] opacity-70">
                      {lang.short}
                    </span>
                    <span>{lang.nativeName}</span>
                  </span>
                  {active && <Check className="h-3.5 w-3.5" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact single-row utility dock (<= 40px high) */}
      <div className="flex h-10 items-center border border-black/12 bg-white/90 shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-[#111216]/90">
        <motion.button
          type="button"
          whileTap={{scale: 0.96}}
          transition={TRANSITION_FAST}
          onClick={onToggleTheme}
          aria-label={isDark ? t.controls.switchToLight : t.controls.switchToDark}
          title={isDark ? t.controls.switchToLight : t.controls.switchToDark}
          className="flex h-full cursor-pointer items-center gap-2 px-3 text-[12px] font-medium text-[#0f131a] transition-colors hover:bg-black/[0.05] dark:text-[#f4f4f6] dark:hover:bg-white/[0.07] whitespace-nowrap shrink-0"
        >
          {isDark ? (
            <Sun className="h-3.5 w-3.5 text-[#38bdf8]" strokeWidth={1.9} />
          ) : (
            <Moon className="h-3.5 w-3.5 text-[#0077b6]" strokeWidth={1.9} />
          )}
          <span className="hidden sm:inline">
            {isDark ? t.controls.lightsOn : t.controls.daylight}
          </span>
        </motion.button>

        <span aria-hidden="true" className="h-5 w-px bg-black/12 dark:bg-white/15" />

        <motion.button
          type="button"
          whileTap={{scale: 0.96}}
          transition={TRANSITION_FAST}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-haspopup="menu"
          aria-label={t.controls.language}
          className="flex h-full cursor-pointer items-center gap-1.5 px-3 text-[12px] font-medium text-[#0f131a] transition-colors hover:bg-black/[0.05] dark:text-[#f4f4f6] dark:hover:bg-white/[0.07] whitespace-nowrap shrink-0"
        >
          <Globe className="h-3.5 w-3.5 text-[var(--accent-color)]" strokeWidth={1.85} />
          <span className="font-mono-tabular">{currentLang.short}</span>
        </motion.button>
      </div>
    </div>
  );
}
