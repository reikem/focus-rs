import {motion} from 'framer-motion';
import {ArrowLeft} from 'lucide-react';
import tokyoNightImg from '../assets/images/focus_rs_tokyo_night_404_1798339464592.jpg';
import {EASE_OUT_EXPO, TRANSITION_FAST} from '../lib/motion';
import {SafeImage} from './SafeImage';

interface NotFoundViewProps {
  onBackHome: () => void;
}

export function NotFoundView({onBackHome}: NotFoundViewProps) {
  return (
    <div className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0a0a0c] px-5 py-7 text-white sm:px-10 sm:py-10">
      <SafeImage
        src={tokyoNightImg}
        alt="Ford Focus RS 2018 en las calles de Tokio de noche"
        className="pointer-events-none fixed inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-gradient-to-t from-[#0a0a0c]/92 via-[#0a0a0c]/52 to-[#0a0a0c]/65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-gradient-to-r from-[#0a0a0c]/80 via-[#0a0a0c]/25 to-transparent"
      />

      <header className="relative z-10 mx-auto w-full max-w-[1440px]">
        <button
          type="button"
          onClick={onBackHome}
          className="font-display cursor-pointer text-[17px] font-semibold tracking-[-0.02em] text-white transition-opacity hover:opacity-75"
        >
          Focus RS
        </button>
      </header>

      <main className="relative z-10 mx-auto my-auto w-full max-w-[1440px] py-12">
        <motion.p
          initial={{opacity: 0, y: 12}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.45, ease: EASE_OUT_EXPO}}
          className="font-mono-tabular mb-3 text-[13px] tracking-[0.06em] text-[#38bdf8]"
        >
          Error 404 · Tokio · Noche
        </motion.p>
        <motion.h1
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO}}
          className="font-display text-balance max-w-[13ch] text-[clamp(2.35rem,6vw,4.75rem)] leading-[0.98] font-semibold tracking-[-0.03em] text-white"
        >
          Te saliste de la trazada
        </motion.h1>
        <motion.p
          initial={{opacity: 0, y: 12}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.5, delay: 0.16, ease: EASE_OUT_EXPO}}
          className="mt-4 max-w-[44ch] text-[15px] leading-[1.65] text-[#c7ccd4]"
        >
          La página que buscas no existe o fue movida. El Ford Focus RS sigue esperando en las
          calles húmedas de Tokio para regresar al inicio.
        </motion.p>

        <motion.button
          type="button"
          onClick={onBackHome}
          initial={{opacity: 0, y: 10}}
          animate={{opacity: 1, y: 0}}
          whileTap={{scale: 0.97}}
          transition={{...TRANSITION_FAST, delay: 0.22}}
          className="mt-8 inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 bg-[#0077b6] px-6 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#00a8e8]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.9} />
          <span>Volver al inicio</span>
        </motion.button>
      </main>

      <footer className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-2 font-mono-tabular text-[12px] text-[#9fa6b2]">
        <span>Ford Focus RS 2018 · Nitrous Blue</span>
        <span>35.6762° N, 139.6503° E</span>
      </footer>
    </div>
  );
}
