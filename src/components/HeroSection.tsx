import {motion, useTransform, type MotionValue} from 'framer-motion';
import {ArrowDown} from 'lucide-react';
import type {CarColorOption} from '../data/focusRsData';
import type {TranslationContent} from '../data/translations';
import {EASE_OUT_EXPO, TRANSITION_FAST} from '../lib/motion';

interface HeroSectionProps {
  scrollProgress: MotionValue<number>;
  selectedColor: CarColorOption;
  isDark: boolean;
  onScrollNext: () => void;
  onTriggerEasterEgg: () => void;
  t: TranslationContent;
}

export function HeroSection({
  scrollProgress,
  selectedColor,
  isDark,
  onScrollNext,
  onTriggerEasterEgg,
  t,
}: HeroSectionProps) {
  const yContent = useTransform(scrollProgress, [0, 0.35], ['0%', '-14%']);
  const opacityContent = useTransform(scrollProgress, [0, 0.28], [1, 0]);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-between px-6 pt-24 pb-10 md:px-10 md:pt-28 md:pb-12"
    >
      <div className="flex-1" />

      <motion.div
        style={{y: yContent, opacity: opacityContent}}
        className="mx-auto flex w-full max-w-[1440px] flex-col items-start will-change-transform"
      >
        <motion.div
          initial={{opacity: 0, y: 14}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO}}
          className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-medium text-[#4d5666] dark:text-[#9fa6b2]"
        >
          <span className="text-[var(--accent-color)]">{t.hero.edition}</span>
          <span aria-hidden="true">·</span>
          <span>{selectedColor.name}</span>
          <span aria-hidden="true">·</span>
          <span>{t.hero.awd}</span>
          {isDark && selectedColor.id === 'nitrous-blue' && (
            <>
              <span aria-hidden="true">·</span>
              <span>{t.controls.lightsOn}</span>
            </>
          )}
        </motion.div>

        <motion.h1
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.65, delay: 0.16, ease: EASE_OUT_EXPO}}
          className="font-display text-balance max-w-[13ch] text-[clamp(2.75rem,5.8vw,5.25rem)] leading-[0.98] font-semibold tracking-[-0.03em] text-[#0f131a] dark:text-white"
        >
          <button
            type="button"
            onClick={onTriggerEasterEgg}
            title="Ford Focus RS"
            className="cursor-pointer text-left transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-color)]"
          >
            {t.hero.headline}
          </button>
        </motion.h1>

        <motion.p
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.6, delay: 0.26, ease: EASE_OUT_EXPO}}
          className="mt-5 max-w-[44ch] text-[15px] leading-[1.65] text-[#2d3543] dark:text-[#c7ccd4] md:text-[16px]"
        >
          {t.hero.description}
        </motion.p>
      </motion.div>

      <div className="flex-1" />

      <motion.div
        initial={{opacity: 0, y: 12}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.55, delay: 0.38, ease: EASE_OUT_EXPO}}
        style={{opacity: opacityContent}}
        className="mx-auto flex w-full max-w-[1440px] items-end justify-between gap-6"
      >
        <div className="hidden items-center gap-6 text-[13px] text-[#4d5666] dark:text-[#9fa6b2] sm:flex">
          <div>
            <span className="font-mono-tabular block text-[15px] font-medium text-[#0f131a] dark:text-white">
              350 HP
            </span>
            <span>{t.hero.powerLabel}</span>
          </div>
          <span aria-hidden="true" className="h-6 w-px bg-black/15 dark:bg-white/15" />
          <div>
            <span className="font-mono-tabular block text-[15px] font-medium text-[#0f131a] dark:text-white">
              4.7 s
            </span>
            <span>{t.hero.accelLabel}</span>
          </div>
          <span aria-hidden="true" className="h-6 w-px bg-black/15 dark:bg-white/15" />
          <div>
            <span className="font-mono-tabular block text-[15px] font-medium text-[#0f131a] dark:text-white">
              {t.hero.gearboxValue}
            </span>
            <span>{t.hero.gearboxLabel}</span>
          </div>
        </div>

        <motion.button
          type="button"
          onClick={onScrollNext}
          whileTap={{scale: 0.97}}
          transition={TRANSITION_FAST}
          className="group ml-auto flex min-h-[44px] cursor-pointer items-center gap-3 text-[13px] font-medium text-[#2d3543] transition-colors duration-150 hover:text-[#0f131a] dark:text-[#d2d7df] dark:hover:text-white"
        >
          <span className="whitespace-nowrap">{t.hero.scrollPrompt}</span>
          <span className="flex h-9 w-9 items-center justify-center border border-black/20 bg-white/60 transition-colors duration-150 group-hover:border-[var(--accent-color)] dark:border-white/20 dark:bg-white/[0.04]">
            <motion.span
              animate={{y: [0, 3, 0]}}
              transition={{duration: 2.2, repeat: Infinity, ease: 'easeInOut'}}
              className="flex"
            >
              <ArrowDown className="h-4 w-4" strokeWidth={1.75} />
            </motion.span>
          </span>
        </motion.button>
      </motion.div>
    </section>
  );
}
