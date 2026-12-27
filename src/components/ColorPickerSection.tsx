import {AnimatePresence, motion} from 'framer-motion';
import {Check} from 'lucide-react';
import {CAR_COLORS, type CarColorId, type CarColorOption} from '../data/focusRsData';
import type {TranslationContent} from '../data/translations';
import {EASE_OUT_EXPO, SPRING_TACTILE, VIEWPORT_ONCE} from '../lib/motion';
import {SafeImage} from './SafeImage';

interface ColorPickerSectionProps {
  selectedColor: CarColorOption;
  onSelectColor: (id: CarColorId) => void;
  isDark: boolean;
  t: TranslationContent;
}

export function ColorPickerSection({
  selectedColor,
  onSelectColor,
  isDark,
  t,
}: ColorPickerSectionProps) {
  const previewSrc = isDark ? selectedColor.darkImage : selectedColor.lightImage;

  return (
    <section
      id="colores"
      className="relative w-full bg-[#f4f5f7] px-6 py-24 transition-colors duration-300 dark:bg-[#0a0a0c] hairline-t md:px-10 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={VIEWPORT_ONCE}
          transition={{duration: 0.55, ease: EASE_OUT_EXPO}}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="mb-3 text-[13px] font-medium text-[var(--accent-color)]">
              {t.colors.kicker}
            </p>
            <h2 className="font-display text-balance text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.06] font-semibold tracking-[-0.025em] text-[#0f131a] dark:text-white">
              {t.colors.title}
            </h2>
          </div>
          <p className="max-w-[42ch] text-[14px] leading-[1.65] text-[#4d5666] dark:text-[#9fa6b2]">
            {t.colors.description}
          </p>
        </motion.div>

        {/* Preview Stage + Swatch Column */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Active color studio showcase */}
          <div className="relative overflow-hidden bg-[#ebedf2] hairline-box dark:bg-[#111216] lg:col-span-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedColor.id}-${isDark ? 'dark' : 'light'}`}
                  initial={{opacity: 0, scale: 1.025}}
                  animate={{opacity: 1, scale: 1}}
                  exit={{opacity: 0}}
                  transition={{duration: 0.38, ease: EASE_OUT_EXPO}}
                  className="absolute inset-0 will-change-transform"
                >
                  <SafeImage
                    src={previewSrc}
                    alt={`Ford Focus RS 2018 ${selectedColor.name}`}
                    className="h-full w-full object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Quiet lower metadata caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3.5 sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-white">
                  <div>
                    <p className="text-[11px] text-white/75 sm:text-[12px]">{t.colors.activeLabel}</p>
                    <p className="font-display text-[17px] font-semibold tracking-[-0.02em] sm:text-[22px]">
                      {selectedColor.name}
                    </p>
                  </div>
                  <p className="font-mono-tabular text-[11px] text-white/80 sm:text-[12px]">
                    {t.colors.finishes[selectedColor.finish]} · {selectedColor.code}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Tactile factory paint selector */}
          <div className="flex flex-col justify-between bg-white p-6 hairline-box transition-colors duration-300 dark:bg-[#111216] md:p-8 lg:col-span-4">
            <div className="flex flex-col divide-y divide-black/[0.08] dark:divide-white/[0.08]">
              {CAR_COLORS.map((color) => {
                const isSelected = color.id === selectedColor.id;
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => onSelectColor(color.id)}
                    aria-pressed={isSelected}
                    className={`group relative flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 py-3.5 px-2 text-left transition-colors ${
                      isSelected
                        ? 'text-[#0f131a] dark:text-white'
                        : 'text-[#4d5666] hover:text-[#0f131a] dark:text-[#9fa6b2] dark:hover:text-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="selectedColorRow"
                        transition={SPRING_TACTILE}
                        className="pointer-events-none absolute inset-x-0 inset-y-1 -z-0 bg-black/[0.04] dark:bg-white/[0.05]"
                      />
                    )}
                    <div className="relative z-10 flex items-center gap-3.5">
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/15 shadow-inner dark:border-white/20"
                        style={{backgroundColor: color.swatchHex}}
                      >
                        {isSelected && (
                          <Check
                            className={`h-3.5 w-3.5 ${
                              color.checkDark ? 'text-[#0a0a0c]' : 'text-white'
                            }`}
                            strokeWidth={2.5}
                          />
                        )}
                      </span>
                      <div>
                        <p className="font-display text-[15px] font-medium leading-tight">
                          {color.name}
                        </p>
                        <p className="mt-0.5 text-[12px] opacity-75">
                          {t.colors.finishes[color.finish]}
                        </p>
                      </div>
                    </div>

                    <span className="font-mono-tabular relative z-10 text-[12px] opacity-65">
                      {color.code}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="hairline-t mt-6 pt-4 text-[12px] text-[#5d6676] dark:text-[#9fa6b2]">
              {t.colors.appliedNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
