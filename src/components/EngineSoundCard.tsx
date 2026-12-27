import {useCallback, useEffect, useRef, useState} from 'react';
import {motion} from 'framer-motion';
import {Gauge, Power, Volume2} from 'lucide-react';
import type {TranslationContent} from '../data/translations';
import {TRANSITION_FAST} from '../lib/motion';

interface EngineSoundCardProps {
  t: TranslationContent;
}

const IDLE_RPM = 880;
const REDLINE_RPM = 6800;

export function EngineSoundCard({t}: EngineSoundCardProps) {
  const [running, setRunning] = useState(false);
  const [revving, setRevving] = useState(false);
  const [rpm, setRpm] = useState(IDLE_RPM);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const oscMainRef = useRef<OscillatorNode | null>(null);
  const oscSubRef = useRef<OscillatorNode | null>(null);
  const oscHarmRef = useRef<OscillatorNode | null>(null);
  const turboOscRef = useRef<OscillatorNode | null>(null);
  const turboGainRef = useRef<GainNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const targetRpmRef = useRef(IDLE_RPM);
  const currentRpmRef = useRef(IDLE_RPM);
  const rafRef = useRef<number | null>(null);
  const runningRef = useRef(false);
  const lastRevRef = useRef(false);

  const triggerOverrunPop = useCallback(() => {
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master || !runningRef.current) return;

    const popCount = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < popCount; i++) {
      const startTime = ctx.currentTime + i * (0.09 + Math.random() * 0.08);
      const bufferSize = Math.floor(ctx.sampleRate * 0.045);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let j = 0; j < bufferSize; j++) {
        data[j] = (Math.random() * 2 - 1) * Math.exp(-j / (bufferSize * 0.28));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(190 + Math.random() * 140, startTime);
      bandpass.Q.setValueAtTime(1.8, startTime);

      const popGain = ctx.createGain();
      popGain.gain.setValueAtTime(0.32, startTime);
      popGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.055);

      noise.connect(bandpass);
      bandpass.connect(popGain);
      popGain.connect(master);
      noise.start(startTime);
    }
  }, []);

  const stopEngine = useCallback(() => {
    runningRef.current = false;
    setRunning(false);
    setRevving(false);
    targetRpmRef.current = IDLE_RPM;
    currentRpmRef.current = IDLE_RPM;
    setRpm(IDLE_RPM);

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const ctx = audioCtxRef.current;
    if (ctx && masterGainRef.current) {
      try {
        masterGainRef.current.gain.cancelScheduledValues(ctx.currentTime);
        masterGainRef.current.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
      } catch {
        // Ignore stopped context
      }
    }

    setTimeout(() => {
      try {
        oscMainRef.current?.stop();
        oscSubRef.current?.stop();
        oscHarmRef.current?.stop();
        turboOscRef.current?.stop();
        audioCtxRef.current?.close();
      } catch {
        // Safe cleanup
      }
      audioCtxRef.current = null;
      masterGainRef.current = null;
      oscMainRef.current = null;
      oscSubRef.current = null;
      oscHarmRef.current = null;
      turboOscRef.current = null;
      turboGainRef.current = null;
      filterRef.current = null;
    }, 180);
  }, []);

  const startEngine = useCallback(() => {
    if (runningRef.current) return;

    const AudioCtx = window.AudioContext || (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    audioCtxRef.current = ctx;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.24, ctx.currentTime + 0.35);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(340, ctx.currentTime);
    lowpass.Q.setValueAtTime(2.6, ctx.currentTime);

    const waveshaper = ctx.createWaveShaper();
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = (i * 2) / 256 - 1;
      curve[i] = Math.tanh(x * 2.2);
    }
    waveshaper.curve = curve;

    // Inline-4 firing frequency stack (2 firing events per revolution)
    const oscMain = ctx.createOscillator();
    oscMain.type = 'sawtooth';
    oscMain.frequency.setValueAtTime((IDLE_RPM / 60) * 2, ctx.currentTime);

    const oscSub = ctx.createOscillator();
    oscSub.type = 'triangle';
    oscSub.frequency.setValueAtTime(IDLE_RPM / 60, ctx.currentTime);

    const oscHarm = ctx.createOscillator();
    oscHarm.type = 'square';
    oscHarm.frequency.setValueAtTime((IDLE_RPM / 60) * 4, ctx.currentTime);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.55, ctx.currentTime);
    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.14, ctx.currentTime);

    // Subtle twin-scroll turbo spool whistle
    const turboOsc = ctx.createOscillator();
    turboOsc.type = 'sine';
    turboOsc.frequency.setValueAtTime(1100, ctx.currentTime);
    const turboGain = ctx.createGain();
    turboGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    oscMain.connect(waveshaper);
    oscSub.connect(subGain);
    subGain.connect(waveshaper);
    oscHarm.connect(harmGain);
    harmGain.connect(waveshaper);

    waveshaper.connect(lowpass);
    lowpass.connect(master);

    turboOsc.connect(turboGain);
    turboGain.connect(master);
    master.connect(ctx.destination);

    // Quick startup flare
    currentRpmRef.current = 1950;
    targetRpmRef.current = IDLE_RPM;

    oscMain.start();
    oscSub.start();
    oscHarm.start();
    turboOsc.start();

    masterGainRef.current = master;
    oscMainRef.current = oscMain;
    oscSubRef.current = oscSub;
    oscHarmRef.current = oscHarm;
    turboOscRef.current = turboOsc;
    turboGainRef.current = turboGain;
    filterRef.current = lowpass;

    runningRef.current = true;
    setRunning(true);

    const tick = () => {
      if (!runningRef.current || !audioCtxRef.current) return;
      const now = audioCtxRef.current.currentTime;
      const target = targetRpmRef.current;
      const current = currentRpmRef.current;
      const rate = target > current ? 0.11 : 0.065;
      const nextRpm = current + (target - current) * rate;
      currentRpmRef.current = nextRpm;

      // Subtle organic idle rumble modulation
      const rumble = Math.sin(now * 24) * 14 + Math.cos(now * 11) * 9;
      const effectiveRpm = Math.max(760, nextRpm + (target < 1200 ? rumble : rumble * 0.25));

      const firingHz = (effectiveRpm / 60) * 2;
      oscMain.frequency.setTargetAtTime(firingHz, now, 0.025);
      oscSub.frequency.setTargetAtTime(firingHz * 0.5, now, 0.025);
      oscHarm.frequency.setTargetAtTime(firingHz * 2.0, now, 0.025);

      const cutoff = 260 + ((effectiveRpm - IDLE_RPM) / (REDLINE_RPM - IDLE_RPM)) * 1650;
      lowpass.frequency.setTargetAtTime(Math.max(220, cutoff), now, 0.03);

      const turboAmount = Math.max(0, (effectiveRpm - 2200) / (REDLINE_RPM - 2200));
      turboOsc.frequency.setTargetAtTime(1050 + turboAmount * 2200, now, 0.04);
      turboGain.gain.setTargetAtTime(turboAmount * 0.028, now, 0.04);

      setRpm(Math.round(effectiveRpm));
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const handleRevStart = () => {
    if (!runningRef.current) startEngine();
    setRevving(true);
    lastRevRef.current = true;
    targetRpmRef.current = 6400;
  };

  const handleRevEnd = () => {
    if (lastRevRef.current && currentRpmRef.current > 3200) {
      triggerOverrunPop();
    }
    setRevving(false);
    lastRevRef.current = false;
    targetRpmRef.current = IDLE_RPM;
  };

  useEffect(() => {
    return () => {
      runningRef.current = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      try {
        audioCtxRef.current?.close();
      } catch {
        // Ignore
      }
    };
  }, []);

  const rpmFraction = Math.min(1, Math.max(0, (rpm - IDLE_RPM) / (REDLINE_RPM - IDLE_RPM)));
  const statusLabel = !running
    ? t.sound.offState
    : revving || rpm > 1400
      ? t.sound.revState
      : t.sound.idleState;

  return (
    <div className="bg-white p-6 hairline-box transition-colors duration-300 dark:bg-[#111216] md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[12px] font-medium text-[var(--accent-color)]">{t.sound.kicker}</p>
          <h3 className="font-display mt-1.5 text-[22px] font-semibold tracking-[-0.02em] text-[#0f131a] dark:text-white">
            {t.sound.title}
          </h3>
          <p className="mt-1.5 max-w-[46ch] text-[13px] leading-[1.6] text-[#4d5666] dark:text-[#9fa6b2]">
            {t.sound.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 text-[12px] font-medium text-[#4d5666] dark:text-[#9fa6b2]">
          <Volume2
            className={`h-4 w-4 ${running ? 'text-[var(--accent-color)]' : 'opacity-50'}`}
            strokeWidth={1.75}
          />
          <span>{statusLabel}</span>
        </div>
      </div>

      {/* Live tachometer bar */}
      <div className="mt-7">
        <div className="mb-2 flex items-baseline justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono-tabular text-[32px] leading-none font-medium text-[#0f131a] dark:text-white">
              {running ? rpm.toLocaleString() : '0'}
            </span>
            <span className="font-mono-tabular text-[12px] text-[#5d6676] dark:text-[#9fa6b2]">
              RPM
            </span>
          </div>
          <span className="font-mono-tabular text-[12px] text-[#5d6676] dark:text-[#9fa6b2]">
            Redline 6,800
          </span>
        </div>

        <div className="h-2 w-full overflow-hidden bg-black/10 dark:bg-white/10">
          <motion.div
            className="h-full w-full origin-left will-change-transform"
            animate={{
              scaleX: running ? Math.max(0.06, rpmFraction) : 0,
              backgroundColor: rpm > 5600 ? '#ef4444' : 'var(--accent-color)',
            }}
            transition={{duration: 0.08, ease: 'linear'}}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <motion.button
          type="button"
          whileTap={{scale: 0.97}}
          transition={TRANSITION_FAST}
          onClick={running ? stopEngine : startEngine}
          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 px-5 py-2.5 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
            running
              ? 'border border-black/20 bg-transparent text-[#0f131a] hover:bg-black/[0.05] dark:border-white/25 dark:text-white dark:hover:bg-white/[0.08]'
              : 'bg-[var(--accent-color)] text-white hover:opacity-90'
          }`}
        >
          <Power className="h-4 w-4" strokeWidth={1.9} />
          <span>{running ? t.sound.stopEngine : t.sound.startEngine}</span>
        </motion.button>

        <motion.button
          type="button"
          whileTap={{scale: 0.96}}
          transition={TRANSITION_FAST}
          onPointerDown={handleRevStart}
          onPointerUp={handleRevEnd}
          onPointerLeave={handleRevEnd}
          onPointerCancel={handleRevEnd}
          className="inline-flex min-h-[44px] cursor-pointer select-none items-center gap-2 border border-black/15 bg-black/[0.04] px-5 py-2.5 text-[13px] font-medium text-[#0f131a] transition-colors hover:border-[var(--accent-color)] hover:text-[var(--accent-color)] dark:border-white/20 dark:bg-white/[0.05] dark:text-white whitespace-nowrap shrink-0"
        >
          <Gauge className="h-4 w-4" strokeWidth={1.85} />
          <span>{t.sound.revHold}</span>
        </motion.button>
      </div>

      {/* Manual RPM slider */}
      <div className="hairline-t mt-6 flex flex-col gap-2 pt-4 sm:flex-row sm:items-center sm:gap-4">
        <label
          htmlFor="rpm-slider"
          className="text-[12px] text-[#5d6676] dark:text-[#9fa6b2] whitespace-nowrap"
        >
          {t.sound.rpmSliderLabel}
        </label>
        <input
          id="rpm-slider"
          type="range"
          min={IDLE_RPM}
          max={REDLINE_RPM}
          step={50}
          value={rpm}
          onChange={(e) => {
            const val = Number(e.target.value);
            if (!runningRef.current) startEngine();
            targetRpmRef.current = val;
            setRpm(val);
          }}
          className="rs-slider w-full"
        />
      </div>

      <p className="mt-3 text-[11px] text-[#5d6676] dark:text-[#7e8694]">{t.sound.audioNote}</p>
    </div>
  );
}
