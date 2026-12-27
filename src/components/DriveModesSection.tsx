import {useState} from 'react';
import {motion, AnimatePresence} from 'framer-motion';
import {ASSETS, DRIVE_MODE_SPECS, type DriveModeId} from '../data/focusRsData';
import type {TranslationContent} from '../data/translations';
import {EASE_OUT_EXPO, SPRING_TACTILE, VIEWPORT_ONCE} from '../lib/motion';
import {SafeImage} from './SafeImage';

interface DriveModesSectionProps {
  t: TranslationContent;
}

export function DriveModesSection({t}: DriveModesSectionProps) {
  const [selectedId, setSelectedId] = useState<DriveModeId>('drift');
  const activeSpec = DRIVE_MODE_SPECS.find((m) => m.id === selectedId) ?? DRIVE_MODE_SPECS[3];
  const activeCopy = t.drive.modes[activeSpec.id];

  const isDrift = activeSpec.id === 'drift';
  const isTrack = activeSpec.id === 'track';

  return (
    <section
      id="traccion"
      className="relative w-full overflow-hidden bg-[#0a0a0c] hairline-t px-6 py-24 text-white md:px-10 md:py-32"
    >
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: isDrift ? 0.44 : isTrack ? 0.28 : 0.16,
          scale: isDrift ? 1.04 : 1.0,
        }}
        transition={{duration: 0.65, ease: EASE_OUT_EXPO}}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <SafeImage
          src={ASSETS.rearDrift}
          alt=""
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a0a0c] via-[#0a0a0c]/74 to-[#0a0a0c]"
      />
      <motion.div
        aria-hidden="true"
        animate={{opacity: isDrift ? 0.22 : isTrack ? 0.14 : 0.06}}
        transition={{duration: 0.45, ease: EASE_OUT_EXPO}}
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 60% 50% at 75% 45%, ${activeSpec.accentHex}, transparent 75%)`,
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={VIEWPORT_ONCE}
          transition={{duration: 0.6, ease: EASE_OUT_EXPO}}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p
              className="mb-3 text-[13px] font-medium transition-colors duration-300"
              style={{color: activeSpec.accentHex}}
            >
              {t.drive.kicker}
            </p>
            <h2 className="font-display text-balance text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.06] font-semibold tracking-[-0.025em] text-white">
              {t.drive.title}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={t.drive.kicker}
            className="grid w-full grid-cols-2 gap-1 border border-white/15 bg-[#0e1015]/90 p-1 backdrop-blur-md sm:inline-flex sm:w-auto sm:flex-nowrap"
          >
            {DRIVE_MODE_SPECS.map((mode) => {
              const isSelected = mode.id === selectedId;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(mode.id)}
                  className={`relative min-h-[40px] flex-1 cursor-pointer px-4 py-2 text-[13px] font-medium transition-colors duration-150 sm:flex-initial whitespace-nowrap shrink-0 ${
                    isSelected ? 'text-[#05080c]' : 'text-[#b4bac6] hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeDriveModePill"
                      transition={SPRING_TACTILE}
                      className="absolute inset-0"
                      style={{backgroundColor: mode.accentHex}}
                    />
                  )}
                  <span className="relative z-10">{mode.name}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between border border-white/12 bg-[#0d0f14]/88 p-7 backdrop-blur-md md:p-10 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpec.id}
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -8}}
                transition={{duration: 0.25, ease: EASE_OUT_EXPO}}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-none font-semibold tracking-[-0.02em] text-white">
                    {activeSpec.name}
                  </h3>
                  <span
                    className="font-mono-tabular text-[13px] font-medium"
                    style={{color: activeSpec.accentHex}}
                  >
                    {activeSpec.torqueFront}% / {activeSpec.torqueRear}%
                  </span>
                </div>
                <p className="mt-2 text-[14px] font-medium text-[#d2d7df]">
                  {activeCopy.tagline}
                </p>
                <p className="mt-4 max-w-[56ch] text-[15px] leading-[1.7] text-[#a9b0bc]">
                  {activeCopy.description}
                </p>

                <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-white/10 pt-7 sm:grid-cols-2">
                  {activeCopy.paramLabels.map((label, idx) => (
                    <div key={label} className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                      <dt className="text-[13px] text-[#9fa6b2]">{label}</dt>
                      <dd className="font-mono-tabular text-[13px] font-medium text-white">
                        {activeCopy.paramValues[idx]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col justify-between border border-white/12 bg-[#0d0f14]/88 p-7 backdrop-blur-md md:p-10 lg:col-span-5">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[13px] font-medium text-white">{t.drive.diagramTitle}</p>
              <span className="font-mono-tabular text-[12px] text-[#9fa6b2]">
                {t.drive.rduLabel}
              </span>
            </div>

            <div className="my-8 flex items-center justify-center">
              <svg
                viewBox="0 0 240 280"
                className="h-[220px] w-full max-w-[240px]"
                role="img"
                aria-label={`${activeSpec.name}: ${activeSpec.torqueFront}% / ${activeSpec.torqueRear}%`}
              >
                <rect
                  x="62"
                  y="24"
                  width="116"
                  height="232"
                  rx="24"
                  fill="rgba(255,255,255,0.025)"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1.2"
                />
                <line x1="120" y1="66" x2="120" y2="212" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
                <line x1="50" y1="66" x2="190" y2="66" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />
                <line x1="50" y1="212" x2="190" y2="212" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />

                <motion.circle
                  cx="120"
                  cy="66"
                  r="8"
                  fill="#0d0f14"
                  animate={{stroke: activeSpec.accentHex}}
                  transition={{duration: 0.35}}
                  strokeWidth="2.5"
                />
                <motion.rect
                  x="104"
                  y="202"
                  width="32"
                  height="20"
                  rx="4"
                  fill="#0d0f14"
                  animate={{stroke: activeSpec.accentHex}}
                  transition={{duration: 0.35}}
                  strokeWidth="2.5"
                />

                {[
                  {x: 34, y: 42, intensity: activeSpec.torqueFront / 140},
                  {x: 184, y: 42, intensity: activeSpec.torqueFront / 140},
                  {x: 34, y: 188, intensity: (activeSpec.torqueRear * activeSpec.rearLeftBias) / 5500},
                  {x: 184, y: 188, intensity: (activeSpec.torqueRear * activeSpec.rearRightBias) / 5500},
                ].map((wheel, idx) => (
                  <motion.rect
                    key={idx}
                    x={wheel.x}
                    y={wheel.y}
                    width="22"
                    height="48"
                    rx="5"
                    animate={{
                      fill: activeSpec.accentHex,
                      fillOpacity: Math.min(0.95, Math.max(0.14, wheel.intensity)),
                      stroke: activeSpec.accentHex,
                      strokeOpacity: Math.min(1, Math.max(0.35, wheel.intensity + 0.25)),
                    }}
                    transition={{duration: 0.4, ease: EASE_OUT_EXPO}}
                    strokeWidth="1.5"
                  />
                ))}

                <text x="120" y="14" textAnchor="middle" fill="#9fa6b2" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  {t.drive.frontAxis} · {activeSpec.torqueFront}%
                </text>
                <text x="120" y="273" textAnchor="middle" fill="#9fa6b2" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  {t.drive.rearAxis} · {activeSpec.torqueRear}%
                </text>
              </svg>
            </div>

            <div className="space-y-4">
              <div>
                <div className="mb-1.5 flex items-center justify-between text-[12px]">
                  <span className="text-[#9fa6b2]">{t.drive.frontTorque}</span>
                  <span className="font-mono-tabular text-white">{activeSpec.torqueFront}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden bg-white/10">
                  <motion.div
                    className="h-full w-full origin-left will-change-transform"
                    animate={{scaleX: activeSpec.torqueFront / 100, backgroundColor: activeSpec.accentHex}}
                    transition={{duration: 0.4, ease: EASE_OUT_EXPO}}
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between text-[12px]">
                  <span className="text-[#9fa6b2]">{t.drive.rearTorque}</span>
                  <span className="font-mono-tabular text-white">{activeSpec.torqueRear}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden bg-white/10">
                  <motion.div
                    className="h-full w-full origin-left will-change-transform"
                    animate={{scaleX: activeSpec.torqueRear / 100, backgroundColor: activeSpec.accentHex}}
                    transition={{duration: 0.4, ease: EASE_OUT_EXPO}}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
