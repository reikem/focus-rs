import {useEffect, useRef, useState} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {ASSETS, type CarColorOption} from '../data/focusRsData';
import {EASE_OUT_EXPO} from '../lib/motion';
import {SafeImage} from './SafeImage';

export const USE_IMAGE_SEQUENCE = false;

interface ScrollyStageProps {
  selectedColor: CarColorOption;
  isDark: boolean;
  sequenceUrls?: string[];
  children: (scrollYProgress: MotionValue<number>) => React.ReactNode;
}

export function ScrollyStage({
  selectedColor,
  isDark,
  sequenceUrls,
  children,
}: ScrollyStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [sequenceReady, setSequenceReady] = useState(false);

  const {scrollYProgress} = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Smooth scroll-linked camera rotation & zoom between Hero (lights on/off & color) and Engine close-up
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25, 0.56], [1, 1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.56], [1.01, 1.12]);
  const heroRotateY = useTransform(scrollYProgress, [0, 0.56], [0, -5]);

  const detailOpacity = useTransform(scrollYProgress, [0.34, 0.58, 0.78, 1], [0, 0.9, 1, 1]);
  const detailScale = useTransform(scrollYProgress, [0.34, 1], [1.1, 1.0]);
  const detailRotateY = useTransform(scrollYProgress, [0.34, 1], [4, 0]);

  const scrimOpacity = useTransform(scrollYProgress, [0, 0.4, 0.72, 1], [0.1, 0.36, 0.55, 0.76]);

  const heroSrc = isDark ? selectedColor.darkImage : selectedColor.lightImage;

  useEffect(() => {
    if (!USE_IMAGE_SEQUENCE || !sequenceUrls || sequenceUrls.length === 0) return;
    let cancelled = false;
    let loaded = 0;
    const preloaded: HTMLImageElement[] = [];

    sequenceUrls.forEach((url, index) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        loaded += 1;
        if (!cancelled && loaded === sequenceUrls.length) setSequenceReady(true);
      };
      img.src = url;
      preloaded[index] = img;
    });

    imagesRef.current = preloaded;
    return () => {
      cancelled = true;
    };
  }, [sequenceUrls]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!USE_IMAGE_SEQUENCE || !sequenceReady || !canvasRef.current) return;
    const imgs = imagesRef.current;
    if (!imgs.length) return;
    const frameIndex = Math.min(
      imgs.length - 1,
      Math.max(0, Math.round(latest * (imgs.length - 1)))
    );
    const img = imgs[frameIndex];
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx || !img?.complete) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = width / height;
    let drawW = width;
    let drawH = height;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > canvasRatio) {
      drawW = height * imgRatio;
      offsetX = (width - drawW) / 2;
    } else {
      drawH = width / imgRatio;
      offsetY = (height - drawH) / 2;
    }
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  });

  return (
    <div ref={containerRef} className="relative w-full">
      <div
        className="sticky top-0 z-0 h-[100svh] w-full overflow-hidden bg-[#f4f5f7] transition-colors duration-300 dark:bg-[#0a0a0c]"
        style={{perspective: '1200px'}}
      >
        {USE_IMAGE_SEQUENCE && sequenceUrls?.length ? (
          <canvas
            ref={canvasRef}
            className="h-full w-full"
            aria-label="Secuencia interactiva del Ford Focus RS 2018"
          />
        ) : (
          <>
            {/* Hero layer: switches between headlights-ON dark studio & bright daylight studio + active paint color */}
            <motion.div
              className="absolute inset-0 will-change-transform"
              style={{opacity: heroOpacity, scale: heroScale, rotateY: heroRotateY}}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedColor.id}-${isDark ? 'dark' : 'light'}`}
                  initial={{opacity: 0}}
                  animate={{opacity: 1}}
                  exit={{opacity: 0}}
                  transition={{duration: 0.45, ease: EASE_OUT_EXPO}}
                  className="absolute inset-0"
                >
                  <SafeImage
                    src={heroSrc}
                    alt={`Ford Focus RS 2018 ${selectedColor.name}`}
                    className="h-full w-full object-cover object-[70%_48%] md:object-[62%_52%]"
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Front intake close-up zoom layer */}
            <motion.div
              className="absolute inset-0 will-change-transform"
              style={{opacity: detailOpacity, scale: detailScale, rotateY: detailRotateY}}
            >
              <SafeImage
                src={ASSETS.engineDetail}
                alt="Detalle frontal 2.3L EcoBoost del Ford Focus RS 2018"
                className="h-full w-full object-cover object-center"
              />
            </motion.div>
          </>
        )}

        {/* Measured contrast scrims adapted to Light vs Dark studio and narrow mobile screens */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f4f5f7]/88 via-[#f4f5f7]/35 to-transparent dark:from-[#0a0a0c]/88 dark:via-[#0a0a0c]/32 dark:to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#f4f5f7] via-[#f4f5f7]/45 to-[#f4f5f7]/25 md:via-transparent dark:from-[#0a0a0c] dark:via-[#0a0a0c]/42 dark:to-[#0a0a0c]/25 md:dark:via-transparent"
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#0a0a0c]"
          style={{opacity: scrimOpacity}}
        />
      </div>

      <div className="relative z-10 -mt-[100svh]">{children(scrollYProgress)}</div>
    </div>
  );
}
