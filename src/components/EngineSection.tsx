import {motion} from 'framer-motion';
import {ENGINE_METRIC_NUMBERS} from '../data/focusRsData';
import type {TranslationContent} from '../data/translations';
import {EASE_OUT_EXPO, VIEWPORT_ONCE} from '../lib/motion';

interface EngineSectionProps {
  t: TranslationContent;
}

export function EngineSection({t}: EngineSectionProps) {
  return (
    <section
      id="motor"
      className="relative flex min-h-[120svh] w-full flex-col justify-center px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={VIEWPORT_ONCE}
          transition={{duration: 0.6, ease: EASE_OUT_EXPO}}
          className="max-w-xl"
        >
          <p className="mb-3 text-[13px] font-medium text-[#38bdf8]">
            {t.engine.kicker}
          </p>
          <h2 className="font-display text-balance text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.06] font-semibold tracking-[-0.025em] text-white">
            {t.engine.title}
          </h2>
          <p className="mt-5 max-w-[54ch] text-[15px] leading-[1.7] text-[#d2d7df] md:text-[16px]">
            {t.engine.description}
          </p>
        </motion.div>

        {/* Key performance metrics strip over dark zoomed EcoBoost photo */}
        <div className="mt-10 grid grid-cols-2 gap-px bg-white/12 sm:mt-14 lg:grid-cols-4">
          {ENGINE_METRIC_NUMBERS.map((metric, idx) => {
            const copy = t.engine.metrics[idx];
            return (
              <motion.div
                key={copy.label}
                initial={{opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: EASE_OUT_EXPO,
                }}
                className="flex flex-col justify-between bg-[#0a0a0c]/84 p-4 sm:p-7 md:p-8 backdrop-blur-md"
              >
                <div className="flex flex-wrap items-baseline gap-1 sm:gap-1.5">
                  <span className="font-mono-tabular text-[clamp(1.65rem,3.2vw,3rem)] leading-none font-medium tracking-[-0.03em] text-white">
                    {metric.value}
                  </span>
                  <span className="font-mono-tabular text-[12px] font-medium text-[#38bdf8] sm:text-[14px]">
                    {metric.unit}
                  </span>
                </div>
                <div className="mt-4 sm:mt-6">
                  <p className="text-[13px] font-medium text-white sm:text-[14px]">{copy.label}</p>
                  <p className="mt-1 text-[11.5px] leading-[1.45] text-[#9fa6b2] sm:text-[13px] sm:leading-[1.55]">
                    {copy.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mechanical notes */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {t.engine.notes.map((note, idx) => (
            <motion.div
              key={note.title}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.5,
                delay: 0.1 + idx * 0.06,
                ease: EASE_OUT_EXPO,
              }}
              className="border-t border-white/15 pt-6"
            >
              <p className="font-mono-tabular text-[12px] text-[#38bdf8]">0{idx + 1}</p>
              <h3 className="font-display mt-2.5 text-[18px] font-medium tracking-[-0.015em] text-white">
                {note.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#c7ccd4]">
                {note.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
