import {motion} from 'framer-motion';
import {ASSETS} from '../data/focusRsData';
import type {TranslationContent} from '../data/translations';
import {EASE_OUT_EXPO, VIEWPORT_ONCE} from '../lib/motion';
import {SafeImage} from './SafeImage';

interface InteriorSectionProps {
  t: TranslationContent;
}

export function InteriorSection({t}: InteriorSectionProps) {
  return (
    <section
      id="cabina"
      className="relative w-full bg-[#f4f5f7] px-6 py-24 transition-colors duration-300 dark:bg-[#0a0a0c] hairline-t md:px-10 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={VIEWPORT_ONCE}
          transition={{duration: 0.6, ease: EASE_OUT_EXPO}}
          className="max-w-2xl"
        >
          <p className="mb-3 text-[13px] font-medium text-[var(--accent-color)]">
            {t.cabin.kicker}
          </p>
          <h2 className="font-display text-balance text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.06] font-semibold tracking-[-0.025em] text-[#0f131a] dark:text-white">
            {t.cabin.title}
          </h2>
          <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.7] text-[#434b59] dark:text-[#b4bac6]">
            {t.cabin.description}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{opacity: 0, y: 22}}
            whileInView={{opacity: 1, y: 0}}
            viewport={VIEWPORT_ONCE}
            transition={{duration: 0.65, ease: EASE_OUT_EXPO}}
            className="overflow-hidden bg-[#111216] hairline-box lg:col-span-8"
          >
            <SafeImage
              src={ASSETS.interiorRecaro}
              alt="Ford Focus RS 2018 Recaro interior"
              className="aspect-[16/9] h-full w-full object-cover object-center"
            />
          </motion.div>

          <div className="flex flex-col justify-between gap-8 lg:col-span-4">
            {t.cabin.highlights.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={VIEWPORT_ONCE}
                transition={{duration: 0.5, delay: idx * 0.08, ease: EASE_OUT_EXPO}}
                className="hairline-t pt-5"
              >
                <p className="font-mono-tabular text-[12px] text-[var(--accent-color)]">
                  0{idx + 1}
                </p>
                <h3 className="font-display mt-2 text-[18px] font-medium tracking-[-0.015em] text-[#0f131a] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-[#434b59] dark:text-[#a9b0bc]">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
