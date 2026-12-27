import {useCallback, useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {Flame, X} from 'lucide-react';
import {ASSETS} from '../data/focusRsData';
import type {EasterEggCopy} from '../data/extrasTranslations';
import {EASE_OUT_EXPO, TRANSITION_FAST} from '../lib/motion';
import {SafeImage} from './SafeImage';

interface EasterEggModalProps {
  open: boolean;
  onClose: () => void;
  copy: EasterEggCopy;
}

const SHIFT_LEDS = ['#22c55e', '#22c55e', '#22c55e', '#facc15', '#facc15', '#ef4444', '#ef4444', '#38bdf8'];

function playOverboostSound() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.22, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.35);

    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(90, now);
    osc.frequency.exponentialRampToValueAtTime(245, now + 0.72);
    osc.frequency.exponentialRampToValueAtTime(115, now + 1.3);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(320, now);
    filter.frequency.exponentialRampToValueAtTime(1600, now + 0.72);
    filter.frequency.exponentialRampToValueAtTime(340, now + 1.3);

    // Subtle blow-off valve chirp after peak
    const bov = ctx.createOscillator();
    bov.type = 'sine';
    const bovGain = ctx.createGain();
    bov.frequency.setValueAtTime(2600, now + 0.75);
    bov.frequency.exponentialRampToValueAtTime(950, now + 1.05);
    bovGain.gain.setValueAtTime(0.0001, now);
    bovGain.gain.setValueAtTime(0.045, now + 0.75);
    bovGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.08);

    osc.connect(filter);
    filter.connect(gain);
    bov.connect(bovGain);
    bovGain.connect(ctx.destination);
    gain.connect(ctx.destination);

    osc.start(now);
    bov.start(now);
    osc.stop(now + 1.4);
    bov.stop(now + 1.4);
    setTimeout(() => ctx.close(), 1600);
  } catch {
    // Audio silently skipped if blocked
  }
}

export function EasterEggModal({open, onClose, copy}: EasterEggModalProps) {
  const [stage, setStage] = useState<'idle' | 'spool' | 'launched'>('idle');
  const [litCount, setLitCount] = useState(0);

  const fireLaunch = useCallback(() => {
    setStage('spool');
    setLitCount(0);
    playOverboostSound();

    let step = 0;
    const interval = window.setInterval(() => {
      step += 1;
      setLitCount(step);
      if (step >= SHIFT_LEDS.length) {
        window.clearInterval(interval);
        setStage('launched');
      }
    }, 95);
  }, []);

  useEffect(() => {
    if (!open) {
      setStage('idle');
      setLitCount(0);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={copy.title}
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.22, ease: EASE_OUT_EXPO}}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#06070a]/92 p-4 backdrop-blur-xl sm:p-6"
        >
          <motion.div
            initial={{opacity: 0, y: 18, scale: 0.96}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 12, scale: 0.97}}
            transition={{duration: 0.3, ease: EASE_OUT_EXPO}}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90svh] w-full max-w-3xl overflow-y-auto border border-white/15 bg-[#0c0e13] text-white shadow-2xl"
          >
            {/* Header banner image */}
            <div className="relative aspect-[21/9] w-full overflow-hidden bg-[#07080a]">
              <SafeImage
                src={ASSETS.darkLightsOn}
                alt="Ford Focus RS 2018 headlights on"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c0e13] via-[#0c0e13]/45 to-transparent"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label={copy.close}
                className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center border border-white/20 bg-[#0a0a0c]/80 text-white backdrop-blur-sm transition-colors hover:border-[#00a8e8] hover:text-[#00a8e8]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-[12px] font-medium text-[#38bdf8]">{copy.kicker}</p>
                <h2 className="font-display mt-1 text-[clamp(1.65rem,3vw,2.4rem)] leading-tight font-semibold tracking-[-0.02em] text-white">
                  {copy.title}
                </h2>
              </div>
            </div>

            <div className="p-6 pt-3 sm:p-8 sm:pt-4">
              <p className="max-w-[60ch] text-[14px] leading-[1.65] text-[#c7ccd4]">
                {copy.subtitle}
              </p>

              {/* Shift-Light LED bar */}
              <div className="mt-6 flex items-center gap-2 border border-white/10 bg-[#080a0e] p-3">
                {SHIFT_LEDS.map((color, idx) => {
                  const active = idx < litCount;
                  return (
                    <motion.span
                      key={idx}
                      animate={{
                        opacity: active ? 1 : 0.16,
                        scale: active ? 1.08 : 1,
                        boxShadow: active ? `0 0 18px ${color}` : 'none',
                      }}
                      transition={{duration: 0.12}}
                      className="h-3 flex-1"
                      style={{backgroundColor: color}}
                    />
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <motion.button
                  type="button"
                  whileTap={{scale: 0.96}}
                  transition={TRANSITION_FAST}
                  onClick={fireLaunch}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 bg-[#0077b6] px-6 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#00a8e8]"
                >
                  <Flame className="h-4 w-4" strokeWidth={1.9} />
                  <span>
                    {stage === 'spool'
                      ? copy.launching
                      : stage === 'launched'
                        ? copy.launched
                        : copy.launchBtn}
                  </span>
                </motion.button>

                <span className="font-mono-tabular text-[12px] text-[#7e8694]">
                  {copy.hint}
                </span>
              </div>

              {/* Secret RS Heritage facts */}
              <div className="mt-8 grid grid-cols-1 gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
                {copy.facts.map((fact) => (
                  <div key={fact.label} className="bg-[#0c0e13] p-5">
                    <p className="text-[12px] text-[#9fa6b2]">{fact.label}</p>
                    <p className="font-display mt-1 text-[19px] font-semibold text-[#38bdf8]">
                      {fact.value}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-[#b4bac6]">
                      {fact.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
