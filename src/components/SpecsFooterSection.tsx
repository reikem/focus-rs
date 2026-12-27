import {motion} from 'framer-motion';
import {ArrowUp, Images} from 'lucide-react';
import type {CarColorOption} from '../data/focusRsData';
import type {TranslationContent} from '../data/translations';
import {EASE_OUT_EXPO, TRANSITION_FAST, VIEWPORT_ONCE} from '../lib/motion';
import {EngineSoundCard} from './EngineSoundCard';

interface SpecsFooterSectionProps {
  selectedColor: CarColorOption;
  onRestart: () => void;
  onOpenGallery: () => void;
  onNavigate: (id: string) => void;
  onPreview404?: () => void;
  t: TranslationContent;
}

export function SpecsFooterSection({
  selectedColor,
  onRestart,
  onOpenGallery,
  onNavigate,
  onPreview404,
  t,
}: SpecsFooterSectionProps) {
  return (
    <section
      id="especificaciones"
      className="relative w-full bg-[#ebedf2] px-5 pt-20 pb-24 transition-colors duration-300 dark:bg-[#0a0a0c] hairline-t sm:px-6 md:px-10 md:pt-32 md:pb-16"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        {/* Interactive 2.3L EcoBoost Engine Sound Synthesizer */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={VIEWPORT_ONCE}
          transition={{duration: 0.6, ease: EASE_OUT_EXPO}}
          className="mb-16 sm:mb-20"
        >
          <EngineSoundCard t={t} />
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={VIEWPORT_ONCE}
            transition={{duration: 0.6, ease: EASE_OUT_EXPO}}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="mb-3 text-[13px] font-medium text-[var(--accent-color)]">
                {t.specs.kicker}
              </p>
              <h2 className="font-display text-balance text-[clamp(2rem,3.4vw,3rem)] leading-[1.06] font-semibold tracking-[-0.025em] text-[#0f131a] dark:text-white">
                {t.specs.title}
              </h2>
              <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.7] text-[#434b59] dark:text-[#a9b0bc]">
                {t.specs.description}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  onClick={onOpenGallery}
                  whileTap={{scale: 0.97}}
                  transition={TRANSITION_FAST}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 bg-[var(--accent-color)] px-6 py-2.5 text-[14px] font-medium text-white transition-opacity duration-150 hover:opacity-90 whitespace-nowrap shrink-0"
                >
                  <Images className="h-4 w-4" strokeWidth={1.75} />
                  <span>{t.specs.exploreGallery}</span>
                </motion.button>

                <motion.button
                  type="button"
                  onClick={onRestart}
                  whileTap={{scale: 0.97}}
                  transition={TRANSITION_FAST}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 border border-black/15 bg-white px-5 py-2.5 text-[14px] font-medium text-[#0f131a] transition-colors duration-150 hover:border-[var(--accent-color)] dark:border-white/20 dark:bg-white/[0.04] dark:text-[#d2d7df] dark:hover:text-white whitespace-nowrap shrink-0"
                >
                  <ArrowUp className="h-4 w-4" strokeWidth={1.75} />
                  <span>{t.specs.restart}</span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          <motion.dl
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={VIEWPORT_ONCE}
            transition={{duration: 0.6, delay: 0.08, ease: EASE_OUT_EXPO}}
            className="hairline-t lg:col-span-7"
          >
            {t.specs.rows.map(([label, value]) => (
              <div
                key={label}
                className="hairline-b grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <dt className="text-[13px] font-medium text-[#5d6676] dark:text-[#9fa6b2] sm:col-span-5">
                  {label}
                </dt>
                <dd className="font-mono-tabular text-[14px] text-[#0f131a] dark:text-white sm:col-span-7">
                  {value}
                </dd>
              </div>
            ))}
            <div className="hairline-b grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-6">
              <dt className="text-[13px] font-medium text-[#5d6676] dark:text-[#9fa6b2] sm:col-span-5">
                {t.colors.activeLabel}
              </dt>
              <dd className="flex items-center gap-2 font-mono-tabular text-[14px] text-[#0f131a] dark:text-white sm:col-span-7">
                <span
                  aria-hidden="true"
                  className="inline-block h-3 w-3 rounded-full border border-black/15 dark:border-white/25"
                  style={{backgroundColor: selectedColor.swatchHex}}
                />
                <span>
                  {selectedColor.name} ({selectedColor.code})
                </span>
              </dd>
            </div>
          </motion.dl>
        </div>

        <footer className="hairline-t mt-20 flex flex-col items-start justify-between gap-6 pt-8 text-[13px] text-[#5d6676] dark:text-[#9fa6b2] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-display font-medium text-[#0f131a] dark:text-white">
              Focus RS
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.specs.footerEdition}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedColor.name}</span>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button type="button" onClick={() => onNavigate('motor')} className="cursor-pointer transition-colors hover:text-[#0f131a] dark:hover:text-white">
              {t.nav.motor}
            </button>
            <button type="button" onClick={() => onNavigate('colores')} className="cursor-pointer transition-colors hover:text-[#0f131a] dark:hover:text-white">
              {t.nav.colors}
            </button>
            <button type="button" onClick={() => onNavigate('aerodinamica')} className="cursor-pointer transition-colors hover:text-[#0f131a] dark:hover:text-white">
              {t.nav.aero}
            </button>
            <button type="button" onClick={() => onNavigate('traccion')} className="cursor-pointer transition-colors hover:text-[#0f131a] dark:hover:text-white">
              {t.nav.drive}
            </button>
            <button type="button" onClick={() => onNavigate('cabina')} className="cursor-pointer transition-colors hover:text-[#0f131a] dark:hover:text-white">
              {t.nav.cabin}
            </button>
            {onPreview404 && (
              <button
                type="button"
                onClick={onPreview404}
                className="font-mono-tabular cursor-pointer transition-colors hover:text-[var(--accent-color)]"
              >
                404
              </button>
            )}
          </nav>
        </footer>
      </div>
    </section>
  );
}
