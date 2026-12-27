import {useEffect, useState} from 'react';
import {motion, AnimatePresence} from 'framer-motion';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {GALLERY_ITEMS} from '../data/focusRsData';
import type {TranslationContent} from '../data/translations';
import {EASE_OUT_EXPO, TRANSITION_FAST} from '../lib/motion';
import {SafeImage} from './SafeImage';

interface GalleryModalProps {
  open: boolean;
  onClose: () => void;
  t: TranslationContent;
}

export function GalleryModal({open, onClose, t}: GalleryModalProps) {
  const [index, setIndex] = useState(0);
  const current = GALLERY_ITEMS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
  };

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') {
        setIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
      if (event.key === 'ArrowRight') {
        setIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t.gallery.title}
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.22, ease: EASE_OUT_EXPO}}
          className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#060709]/96 p-4 backdrop-blur-xl sm:p-8"
        >
          <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-[13px] text-[#9fa6b2]">
              <span className="font-display font-medium text-white">{t.gallery.title}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">
                {String(index + 1).padStart(2, '0')} / {String(GALLERY_ITEMS.length).padStart(2, '0')}
              </span>
            </div>

            <motion.button
              type="button"
              onClick={onClose}
              whileTap={{scale: 0.94}}
              transition={TRANSITION_FAST}
              aria-label={t.gallery.close}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#00a8e8]/70 hover:bg-[#00a8e8]/15"
            >
              <X className="h-4 w-4" />
            </motion.button>
          </div>

          <div className="relative mx-auto my-4 flex min-h-0 w-full max-w-[1200px] flex-1 items-center justify-center">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={t.gallery.prev}
              className="absolute left-0 z-10 flex h-11 w-11 cursor-pointer items-center justify-center border border-white/15 bg-[#0a0a0c]/80 text-white backdrop-blur-sm transition-colors hover:border-[#00a8e8] hover:text-[#00a8e8] sm:left-3"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <AnimatePresence mode="wait">
              <motion.figure
                key={current.id}
                initial={{opacity: 0, scale: 0.98}}
                animate={{opacity: 1, scale: 1}}
                exit={{opacity: 0, scale: 0.98}}
                transition={{duration: 0.25, ease: EASE_OUT_EXPO}}
                className="flex h-full max-h-[66svh] w-full flex-col items-center justify-center px-2 sm:px-16"
              >
                <SafeImage
                  src={current.src}
                  alt={current.title}
                  className="max-h-full w-auto max-w-full border border-white/15 object-contain"
                />
                <figcaption className="mt-4 text-center">
                  <p className="font-display text-[16px] font-medium text-white">{current.title}</p>
                  <p className="mt-1 text-[13px] text-[#9fa6b2]">{current.caption}</p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <button
              type="button"
              onClick={handleNext}
              aria-label={t.gallery.next}
              className="absolute right-0 z-10 flex h-11 w-11 cursor-pointer items-center justify-center border border-white/15 bg-[#0a0a0c]/80 text-white backdrop-blur-sm transition-colors hover:border-[#00a8e8] hover:text-[#00a8e8] sm:right-3"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mx-auto flex w-full max-w-[1160px] items-center justify-center gap-2 overflow-x-auto pb-1">
            {GALLERY_ITEMS.map((item, idx) => {
              const active = idx === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={item.title}
                  className={`relative h-14 w-24 shrink-0 cursor-pointer overflow-hidden border transition-opacity duration-150 ${
                    active ? 'border-[#00a8e8] opacity-100' : 'border-white/15 opacity-45 hover:opacity-80'
                  }`}
                >
                  <SafeImage src={item.src} alt={item.title} className="h-full w-full object-cover" />
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
