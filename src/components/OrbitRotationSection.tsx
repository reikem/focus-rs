import {useRef, useState} from 'react';
import {motion, useMotionValueEvent, useScroll, useTransform} from 'framer-motion';
import {RotateCw} from 'lucide-react';
import {ASSETS, type CarColorOption} from '../data/focusRsData';
import type {TranslationContent} from '../data/translations';
import {EASE_OUT_EXPO} from '../lib/motion';
import {SafeImage} from './SafeImage';

interface OrbitRotationSectionProps {
  selectedColor: CarColorOption;
  isDark: boolean;
  t: TranslationContent;
}

export function OrbitRotationSection({
  selectedColor,
  isDark,
  t,
}: OrbitRotationSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [manualAngle, setManualAngle] = useState<number | null>(null);
  const [displayAngle, setDisplayAngle] = useState(0);

  const {scrollYProgress} = useScroll({
    target: trackRef,
    offset: ['start end', 'end start'],
  });

  // Sync smooth scroll angle readout (0 -> 360°)
  const scrollDeg = useTransform(scrollYProgress, [0.18, 0.82], [0, 360]);

  useMotionValueEvent(scrollDeg, 'change', (latest) => {
    if (manualAngle === null) {
      setDisplayAngle(Math.round(Math.min(360, Math.max(0, latest))));
    }
  });

  const activeAngle = manualAngle ?? displayAngle;
  const normalized = activeAngle / 360;

  const frontSrc = isDark ? selectedColor.darkImage : selectedColor.lightImage;

  const views = [
    {id: 'front', src: frontSrc, label: t.orbit.frontLabel, center: 0, angle: 0},
    {id: 'side', src: ASSETS.sideProfile, label: t.orbit.sideLabel, center: 0.33, angle: 120},
    {id: 'rear', src: ASSETS.rearAero, label: t.orbit.rearLabel, center: 0.66, angle: 240},
    {id: 'detail', src: ASSETS.engineDetail, label: t.orbit.detailLabel, center: 1, angle: 360},
  ];

  // Smooth triangular weight per view for silky 360° crossfade rotation
  const getViewOpacity = (center: number) => {
    const distance = Math.abs(normalized - center);
    if (distance >= 0.34) return 0;
    return Math.max(0, Math.cos((distance / 0.34) * (Math.PI / 2)));
  };

  // Subtle 3D perspective tilt matching rotational travel
  const tiltY = Math.sin(normalized * Math.PI * 2) * 5.5;
  const scaleDepth = 1.01 + Math.abs(Math.sin(normalized * Math.PI * 2)) * 0.03;

  const activeLabel =
    views.reduce((best, v) =>
      Math.abs(normalized - v.center) < Math.abs(normalized - best.center) ? v : best
    ).label;

  return (
    <section
      id="rotacion"
      ref={trackRef}
      className="relative w-full bg-[#ebedf2] px-6 py-24 transition-colors duration-300 dark:bg-[#0e1015] hairline-t md:px-10 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.55, ease: EASE_OUT_EXPO}}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="mb-3 text-[13px] font-medium text-[var(--accent-color)]">
              {t.orbit.kicker}
            </p>
            <h2 className="font-display text-balance text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.06] font-semibold tracking-[-0.025em] text-[#0f131a] dark:text-white">
              {t.orbit.title}
            </h2>
          </div>

          <div className="flex items-center gap-3 text-[13px] text-[#4d5666] dark:text-[#9fa6b2]">
            <RotateCw className="h-4 w-4 text-[var(--accent-color)]" strokeWidth={1.75} />
            <span>{manualAngle === null ? t.orbit.autoHint : activeLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular font-medium text-[#0f131a] dark:text-white">
              {activeAngle}°
            </span>
          </div>
        </motion.div>

        {/* 3D Perspective Multi-Angle Rotation Stage */}
        <div
          className="relative mt-10 overflow-hidden bg-white hairline-box dark:bg-[#0a0a0c]"
          style={{perspective: '1200px'}}
        >
          <motion.div
            animate={{
              rotateY: tiltY,
              scale: scaleDepth,
            }}
            transition={{duration: 0.25, ease: EASE_OUT_EXPO}}
            className="relative aspect-[16/9] w-full overflow-hidden will-change-transform"
          >
            {views.map((view) => {
              const opacity = getViewOpacity(view.center);
              return (
                <div
                  key={view.id}
                  className="pointer-events-none absolute inset-0 transition-opacity duration-200 ease-out"
                  style={{opacity}}
                >
                  <SafeImage
                    src={view.src}
                    alt={`Ford Focus RS 2018 — ${view.label}`}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              );
            })}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent p-5 sm:p-6"
            >
              <div className="flex items-center justify-between text-[13px] text-white">
                <span className="font-display font-medium">{activeLabel}</span>
                <span className="font-mono-tabular opacity-85">{activeAngle}° / 360°</span>
              </div>
            </div>
          </motion.div>

          {/* Interactive scrubber + angle quick-jumps */}
          <div className="hairline-t bg-white px-5 py-5 dark:bg-[#111216] sm:px-7">
            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                <label
                  htmlFor="orbit-scrubber"
                  className="text-[12px] font-medium text-[#5d6676] dark:text-[#9fa6b2] whitespace-nowrap"
                >
                  {t.orbit.dragHint}
                </label>
                <input
                  id="orbit-scrubber"
                  type="range"
                  min={0}
                  max={360}
                  step={1}
                  value={activeAngle}
                  onChange={(e) => setManualAngle(Number(e.target.value))}
                  onDoubleClick={() => setManualAngle(null)}
                  className="rs-slider w-full"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                {views.map((view) => {
                  const isCurrent = Math.abs(activeAngle - view.angle) < 40;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => setManualAngle(view.angle)}
                      className={`min-h-[34px] cursor-pointer px-3 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isCurrent
                          ? 'bg-[var(--accent-color)] text-white'
                          : 'bg-black/[0.04] text-[#4d5666] hover:text-[#0f131a] dark:bg-white/[0.06] dark:text-[#9fa6b2] dark:hover:text-white'
                      }`}
                    >
                      {view.label}
                    </button>
                  );
                })}
                {manualAngle !== null && (
                  <button
                    type="button"
                    onClick={() => setManualAngle(null)}
                    className="min-h-[34px] cursor-pointer px-2.5 text-[12px] font-medium text-[var(--accent-color)] hover:underline whitespace-nowrap"
                  >
                    Sync
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
