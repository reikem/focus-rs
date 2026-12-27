import {useEffect, useRef, useState} from 'react';
import {motion, AnimatePresence} from 'framer-motion';
import {Pause, Play, Sparkles} from 'lucide-react';
import {ASSETS} from '../data/focusRsData';
import type {DriftReelCopy} from '../data/extrasTranslations';
import {EASE_OUT_EXPO, SPRING_TACTILE, TRANSITION_FAST, VIEWPORT_ONCE} from '../lib/motion';
import {SafeImage} from './SafeImage';

interface DriftMotionSectionProps {
  copy: DriftReelCopy;
  /** Opcional: ruta a un archivo MP4 propio (ej. ./videos/focus-rs-drift.mp4) */
  videoSrc?: string;
  onTriggerEasterEgg: () => void;
}

interface SmokeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
  tint: string;
}

export function DriftMotionSection({
  copy,
  videoSrc,
  onTriggerEasterEgg,
}: DriftMotionSectionProps) {
  const [playing, setPlaying] = useState(true);
  const [mode, setMode] = useState<'drift' | 'drive'>('drift');
  const [speed, setSpeed] = useState(96);
  const [slipAngle, setSlipAngle] = useState(24);
  const [gear, setGear] = useState(3);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Live telemetry oscillation matching driving/drifting feel
  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const id = window.setInterval(() => {
      frame += 1;
      if (mode === 'drift') {
        const s = Math.round(92 + Math.sin(frame * 0.14) * 18 + Math.cos(frame * 0.09) * 8);
        const a = Math.round(22 + Math.sin(frame * 0.19) * 11);
        setSpeed(s);
        setSlipAngle(Math.max(8, a));
        setGear(s > 105 ? 3 : 2);
      } else {
        const s = Math.round(168 + Math.sin(frame * 0.11) * 34);
        setSpeed(s);
        setSlipAngle(Math.round(Math.abs(Math.sin(frame * 0.15) * 4)));
        setGear(s > 188 ? 5 : 4);
      }
    }, 180);
    return () => window.clearInterval(id);
  }, [playing, mode]);

  // Real-time HTML5 Canvas tire smoke & wet speed-streak particle system
  useEffect(() => {
    if (videoSrc) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const particles: SmokeParticle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const spawnSmoke = (w: number, h: number) => {
      const count = mode === 'drift' ? 3 : 1;
      for (let i = 0; i < count; i++) {
        const originX = mode === 'drift' ? w * (0.44 + Math.random() * 0.34) : w * (0.1 + Math.random() * 0.7);
        const originY = mode === 'drift' ? h * (0.72 + Math.random() * 0.08) : h * (0.68 + Math.random() * 0.16);
        particles.push({
          x: originX,
          y: originY,
          vx: mode === 'drift' ? -1.4 - Math.random() * 2.2 : -6 - Math.random() * 5,
          vy: mode === 'drift' ? -0.45 - Math.random() * 0.9 : (Math.random() - 0.5) * 0.6,
          radius: mode === 'drift' ? 18 + Math.random() * 26 : 1.5 + Math.random() * 2.5,
          alpha: mode === 'drift' ? 0.16 + Math.random() * 0.12 : 0.22,
          life: 0,
          maxLife: mode === 'drift' ? 85 + Math.random() * 55 : 28 + Math.random() * 18,
          tint: i % 2 === 0 ? '200, 224, 244' : '168, 185, 206',
        });
      }
    };

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      if (playing) {
        spawnSmoke(w, h);
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        if (playing) {
          p.x += p.vx;
          p.y += p.vy;
          if (mode === 'drift') {
            p.radius += 0.52;
          }
          p.life += 1;
        }

        const progress = p.life / p.maxLife;
        if (progress >= 1) {
          particles.splice(i, 1);
          continue;
        }

        const fade = Math.sin(progress * Math.PI);
        if (mode === 'drift') {
          const grad = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, p.radius);
          grad.addColorStop(0, `rgba(${p.tint}, ${p.alpha * fade})`);
          grad.addColorStop(1, `rgba(${p.tint}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Sleek horizontal speed streaks during fast driving mode
          ctx.strokeStyle = `rgba(180, 220, 250, ${p.alpha * fade})`;
          ctx.lineWidth = p.radius * 0.65;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + 56, p.y);
          ctx.stroke();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [playing, mode, videoSrc]);

  const activePhoto = mode === 'drift' ? ASSETS.rearDrift : ASSETS.sideProfile;

  return (
    <section
      id="en-accion"
      className="relative w-full bg-[#0a0a0c] hairline-t px-6 py-24 text-white md:px-10 md:py-32"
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
            <p className="mb-3 text-[13px] font-medium text-[#38bdf8]">{copy.kicker}</p>
            <h2 className="font-display text-balance text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.06] font-semibold tracking-[-0.025em] text-white">
              {copy.title}
            </h2>
            <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.7] text-[#a9b0bc]">
              {copy.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Mode switch: Drift / Driving */}
            <div className="inline-flex border border-white/15 bg-[#111319] p-1">
              {(['drift', 'drive'] as const).map((item) => {
                const selected = mode === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setMode(item)}
                    className={`relative min-h-[38px] cursor-pointer px-4 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                      selected ? 'text-[#05080c]' : 'text-[#b4bac6] hover:text-white'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="driftReelModeTab"
                        transition={SPRING_TACTILE}
                        className="absolute inset-0 bg-[#00a8e8]"
                      />
                    )}
                    <span className="relative z-10">
                      {item === 'drift' ? copy.modeDrift : copy.modeDrive}
                    </span>
                  </button>
                );
              })}
            </div>

            <motion.button
              type="button"
              whileTap={{scale: 0.96}}
              transition={TRANSITION_FAST}
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 border border-white/20 bg-white/[0.06] px-4 text-[13px] font-medium text-white transition-colors hover:border-[#00a8e8]"
            >
              {playing ? (
                <Pause className="h-4 w-4" strokeWidth={1.9} />
              ) : (
                <Play className="h-4 w-4" strokeWidth={1.9} />
              )}
              <span>{playing ? copy.pause : copy.play}</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Cinematic 16:9 animated reel stage */}
        <div className="relative mt-10 overflow-hidden border border-white/12 bg-[#07080a]">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            {videoSrc ? (
              <video
                src={videoSrc}
                autoPlay={playing}
                muted
                loop
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={mode}
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    exit={{opacity: 0}}
                    transition={{duration: 0.45, ease: EASE_OUT_EXPO}}
                    className="absolute inset-0"
                  >
                    <motion.div
                      animate={
                        playing
                          ? mode === 'drift'
                            ? {
                                scale: [1.05, 1.12, 1.07],
                                x: ['0%', '-2.2%', '1.2%'],
                                y: ['0%', '-1%', '0.5%'],
                              }
                            : {
                                scale: [1.04, 1.1, 1.06],
                                x: ['1.5%', '-2.5%', '1.5%'],
                              }
                          : {scale: 1.04, x: '0%', y: '0%'}
                      }
                      transition={
                        playing
                          ? {duration: mode === 'drift' ? 7.5 : 5.5, repeat: Infinity, ease: 'easeInOut'}
                          : {duration: 0.4}
                      }
                      className="h-full w-full will-change-transform"
                    >
                      <SafeImage
                        src={activePhoto}
                        alt={mode === 'drift' ? 'Ford Focus RS drifting on wet track' : 'Ford Focus RS fast driving profile'}
                        className="h-full w-full object-cover object-center"
                      />
                    </motion.div>
                  </motion.div>
                </AnimatePresence>

                {/* Live particle smoke & speed-lines canvas */}
                <canvas
                  ref={canvasRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                />
              </>
            )}

            {/* Measured contrast scrim (desktop overlay) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-[#0a0a0c]/88 via-transparent to-[#0a0a0c]/20 sm:block"
            />
          </div>

          {/* Live animated telemetry strip: clean footer bar on mobile, overlay on desktop */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#101218] p-4 sm:border-t-0 sm:bg-gradient-to-t sm:from-[#0a0a0c]/90 sm:to-transparent sm:p-7 sm:absolute sm:inset-x-0 sm:bottom-0">
            <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-start sm:gap-10">
              <div>
                <span className="font-mono-tabular block text-[22px] leading-none font-medium text-white sm:text-[34px]">
                  {speed}
                </span>
                <span className="mt-1 block text-[11px] text-[#9fa6b2]">
                  {copy.speedLabel} · km/h
                </span>
              </div>
              <span aria-hidden="true" className="h-7 w-px bg-white/15" />
              <div>
                <span className="font-mono-tabular block text-[22px] leading-none font-medium text-[#38bdf8] sm:text-[34px]">
                  {slipAngle}°
                </span>
                <span className="mt-1 block text-[11px] text-[#9fa6b2]">{copy.angleLabel}</span>
              </div>
              <span aria-hidden="true" className="h-7 w-px bg-white/15" />
              <div>
                <span className="font-mono-tabular block text-[22px] leading-none font-medium text-white sm:text-[34px]">
                  {gear}
                </span>
                <span className="mt-1 block text-[11px] text-[#9fa6b2]">{copy.gearLabel}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onTriggerEasterEgg}
              className="hidden cursor-pointer items-center gap-2 text-[12px] text-[#c7ccd4] transition-colors hover:text-[#38bdf8] sm:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>{copy.hint}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
