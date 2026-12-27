import {useState} from 'react';
import {motion, AnimatePresence} from 'framer-motion';
import {Plus, X} from 'lucide-react';
import {AERO_HOTSPOT_META, ASSETS} from '../data/focusRsData';
import type {TranslationContent} from '../data/translations';
import {EASE_OUT_EXPO, SPRING_TACTILE, TRANSITION_FAST, VIEWPORT_ONCE} from '../lib/motion';
import {SafeImage} from './SafeImage';

interface AeroSectionProps {
  t: TranslationContent;
}

export function AeroSection({t}: AeroSectionProps) {
  const [activeId, setActiveId] = useState<string>('spoiler');

  const hotspots = AERO_HOTSPOT_META.map((meta, index) => ({
    ...meta,
    ...t.aero.hotspots[index],
  }));

  const activeHotspot = hotspots.find((h) => h.id === activeId) ?? null;

  return (
    <section
      id="aerodinamica"
      className="relative w-full bg-[#f4f5f7] px-6 py-24 transition-colors duration-300 dark:bg-[#0a0a0c] hairline-t md:px-10 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={VIEWPORT_ONCE}
          transition={{duration: 0.6, ease: EASE_OUT_EXPO}}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="mb-3 text-[13px] font-medium text-[var(--accent-color)]">
              {t.aero.kicker}
            </p>
            <h2 className="font-display text-balance text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.06] font-semibold tracking-[-0.025em] text-[#0f131a] dark:text-white">
              {t.aero.title}
            </h2>
          </div>
          <p className="max-w-[40ch] text-[14px] leading-[1.65] text-[#4d5666] dark:text-[#9fa6b2]">
            {t.aero.description}
          </p>
        </motion.div>

        <motion.div
          initial={{opacity: 0, y: 22}}
          whileInView={{opacity: 1, y: 0}}
          viewport={VIEWPORT_ONCE}
          transition={{duration: 0.65, ease: EASE_OUT_EXPO}}
          className="relative mt-12 w-full overflow-hidden bg-white hairline-box dark:bg-[#111216]"
        >
          <div className="relative aspect-[16/9] w-full">
            <SafeImage
              src={ASSETS.sideProfile}
              alt="Ford Focus RS 2018 lateral profile"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/55 via-transparent to-[#0a0a0c]/20"
            />

            {hotspots.map((spot) => {
              const isActive = activeId === spot.id;
              return (
                <div
                  key={spot.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{left: `${spot.x}%`, top: `${spot.y}%`}}
                  onMouseEnter={() => setActiveId(spot.id)}
                >
                  <motion.button
                    type="button"
                    onClick={() => setActiveId(isActive ? '' : spot.id)}
                    whileHover={{scale: 1.08}}
                    whileTap={{scale: 0.94}}
                    transition={SPRING_TACTILE}
                    aria-label={spot.title}
                    aria-expanded={isActive}
                    className={`relative flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border text-[10px] font-medium transition-colors duration-150 sm:h-8 sm:w-8 sm:text-[11px] md:h-10 md:w-10 md:text-[12px] ${
                      isActive
                        ? 'border-[var(--accent-color)] bg-[var(--accent-color)] text-white shadow-[0_0_24px_rgba(0,168,232,0.45)]'
                        : 'border-white/75 bg-[#0a0a0c]/85 text-white backdrop-blur-sm hover:border-[#00a8e8]'
                    }`}
                  >
                    <span className="font-mono-tabular">{spot.number}</span>
                  </motion.button>

                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{opacity: 0, y: 6, scale: 0.97}}
                        animate={{opacity: 1, y: 0, scale: 1}}
                        exit={{opacity: 0, y: 4, scale: 0.97}}
                        transition={{duration: 0.2, ease: EASE_OUT_EXPO}}
                        className={`hidden md:block absolute top-1/2 z-20 w-[290px] -translate-y-1/2 bg-[#0a0a0c]/92 p-5 text-white backdrop-blur-md border border-white/15 ${
                          spot.align === 'left' ? 'right-14' : 'left-14'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-[12px] font-medium text-[#38bdf8]">
                              {spot.subtitle}
                            </p>
                            <h3 className="font-display mt-1 text-[16px] font-semibold text-white">
                              {spot.title}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveId('');
                            }}
                            aria-label={t.aero.closeCard}
                            className="cursor-pointer p-1 text-[#9fa6b2] transition-colors hover:text-white"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="mt-2.5 text-[13px] leading-[1.6] text-[#c7ccd4]">
                          {spot.description}
                        </p>
                        <div className="mt-3.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-mono-tabular text-[#9fa6b2]">
                          <span>{spot.specs[0]}</span>
                          <span aria-hidden="true">·</span>
                          <span>{spot.specs[1]}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="hairline-t grid grid-cols-2 divide-x divide-y divide-black/[0.08] dark:divide-white/[0.08] md:grid-cols-4 md:divide-y-0">
            {hotspots.map((spot) => {
              const isActive = activeId === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveId(spot.id)}
                  className={`flex min-h-[48px] cursor-pointer items-center justify-between gap-2 px-3 py-2.5 text-left transition-colors duration-150 md:min-h-[54px] md:gap-3 md:px-5 md:py-3 ${
                    isActive
                      ? 'bg-[var(--accent-color)]/10 text-[#0f131a] dark:text-white'
                      : 'bg-white text-[#4d5666] hover:bg-black/[0.03] dark:bg-[#0e0f13] dark:text-[#9fa6b2] dark:hover:bg-white/[0.04] dark:hover:text-white'
                  }`}
                >
                  <div className="flex min-w-0 items-center">
                    <span className="font-mono-tabular mr-1.5 text-[11px] text-[var(--accent-color)] shrink-0">
                      0{spot.number}
                    </span>
                    <span className="truncate text-[12px] font-medium sm:text-[13px]">{spot.title}</span>
                  </div>
                  <Plus
                    className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                      isActive ? 'rotate-45 text-[var(--accent-color)]' : 'opacity-50'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {activeHotspot && (
              <motion.div
                key={activeHotspot.id}
                initial={{opacity: 0, y: 6}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -4}}
                transition={TRANSITION_FAST}
                className="hairline-t bg-white p-5 dark:bg-[#111216] md:hidden"
              >
                <p className="text-[12px] font-medium text-[var(--accent-color)]">
                  {activeHotspot.subtitle}
                </p>
                <h3 className="font-display mt-1 text-[17px] font-semibold text-[#0f131a] dark:text-white">
                  {activeHotspot.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#434b59] dark:text-[#c7ccd4]">
                  {activeHotspot.description}
                </p>
                <p className="font-mono-tabular mt-3 text-[12px] text-[#5d6676] dark:text-[#9fa6b2]">
                  {activeHotspot.specs.join(' · ')}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={VIEWPORT_ONCE}
            transition={{duration: 0.6, ease: EASE_OUT_EXPO}}
            className="overflow-hidden bg-[#111216] hairline-box lg:col-span-7"
          >
            <SafeImage
              src={ASSETS.rearAero}
              alt="Ford Focus RS rear wing and diffuser"
              className="aspect-[16/9] h-full w-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={VIEWPORT_ONCE}
            transition={{duration: 0.6, delay: 0.08, ease: EASE_OUT_EXPO}}
            className="flex flex-col justify-center lg:col-span-5"
          >
            <p className="text-[13px] font-medium text-[#5d6676] dark:text-[#9fa6b2]">
              {t.aero.rearProofKicker}
            </p>
            <h3 className="font-display text-balance mt-3 text-[clamp(1.5rem,2.4vw,2.1rem)] leading-[1.15] font-semibold tracking-[-0.02em] text-[#0f131a] dark:text-white">
              {t.aero.rearProofTitle}
            </h3>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#434b59] dark:text-[#b4bac6]">
              {t.aero.rearProofDescription}
            </p>
            <div className="hairline-t mt-8 grid grid-cols-2 gap-6 pt-6">
              <div>
                <span className="font-mono-tabular block text-[22px] font-medium text-[#0f131a] dark:text-white">
                  350 mm
                </span>
                <span className="mt-1 block text-[13px] text-[#5d6676] dark:text-[#9fa6b2]">
                  {t.aero.rotorsLabel}
                </span>
              </div>
              <div>
                <span className="font-mono-tabular block text-[22px] font-medium text-[#0f131a] dark:text-white">
                  19 in
                </span>
                <span className="mt-1 block text-[13px] text-[#5d6676] dark:text-[#9fa6b2]">
                  {t.aero.wheelsLabel}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
