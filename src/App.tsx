import {useCallback, useEffect, useRef, useState} from 'react';
import Lenis from 'lenis';
import {MotionConfig} from 'framer-motion';
import {CAR_COLORS, type CarColorId} from './data/focusRsData';
import {TRANSLATIONS, type LanguageCode} from './data/translations';
import {DRIFT_REEL_COPY, EASTER_EGG_COPY} from './data/extrasTranslations';
import {Navbar} from './components/Navbar';
import {ScrollyStage} from './components/ScrollyStage';
import {HeroSection} from './components/HeroSection';
import {EngineSection} from './components/EngineSection';
import {ColorPickerSection} from './components/ColorPickerSection';
import {OrbitRotationSection} from './components/OrbitRotationSection';
import {AeroSection} from './components/AeroSection';
import {DriftMotionSection} from './components/DriftMotionSection';
import {DriveModesSection} from './components/DriveModesSection';
import {InteriorSection} from './components/InteriorSection';
import {SpecsFooterSection} from './components/SpecsFooterSection';
import {GalleryModal} from './components/GalleryModal';
import {EasterEggModal} from './components/EasterEggModal';
import {FloatingControls} from './components/FloatingControls';
import {NotFoundView} from './components/NotFoundView';

function is404Route() {
  const hash = window.location.hash.toLowerCase();
  return hash === '#404' || hash === '#/404';
}

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [easterEggOpen, setEasterEggOpen] = useState(false);
  const [show404, setShow404] = useState(() => is404Route());
  const [isDark, setIsDark] = useState(true);
  const [language, setLanguage] = useState<LanguageCode>('es');
  const [colorId, setColorId] = useState<CarColorId>('nitrous-blue');

  const selectedColor = CAR_COLORS.find((c) => c.id === colorId) ?? CAR_COLORS[0];
  const t = TRANSLATIONS[language];
  const driftCopy = DRIFT_REEL_COPY[language];
  const easterEggCopy = EASTER_EGG_COPY[language];

  useEffect(() => {
    const onHashChange = () => setShow404(is404Route());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.style.setProperty(
      '--accent-color',
      isDark ? selectedColor.accentDark : selectedColor.accentLight
    );
  }, [isDark, selectedColor]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    if (show404) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.08,
      easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;
    let rafId = 0;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [show404]);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (galleryOpen || easterEggOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [galleryOpen, easterEggOpen]);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'hero') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, {duration: 1.05});
      } else {
        window.scrollTo({top: 0, behavior: 'smooth'});
      }
      return;
    }
    const element = document.getElementById(sectionId);
    if (!element) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(element, {offset: -24, duration: 1.05});
    } else {
      element.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  const open404 = () => {
    window.location.hash = '#/404';
    setShow404(true);
    window.scrollTo(0, 0);
  };

  const backHomeFrom404 = () => {
    if (window.location.hash) {
      window.history.pushState('', document.title, window.location.pathname + window.location.search);
    }
    setShow404(false);
    window.scrollTo(0, 0);
  };

  if (show404) {
    return (
      <MotionConfig reducedMotion="user">
        <NotFoundView onBackHome={backHomeFrom404} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#f4f5f7] text-[#0f131a] transition-colors duration-300 dark:bg-[#0a0a0c] dark:text-[#f4f4f6]">
        <Navbar
          onNavigate={scrollToSection}
          onOpenGallery={() => setGalleryOpen(true)}
          t={t}
        />

        <main className="w-full">
          <ScrollyStage selectedColor={selectedColor} isDark={isDark}>
            {(scrollProgress) => (
              <>
                <HeroSection
                  scrollProgress={scrollProgress}
                  selectedColor={selectedColor}
                  isDark={isDark}
                  onScrollNext={() => scrollToSection('motor')}
                  onTriggerEasterEgg={() => setEasterEggOpen(true)}
                  t={t}
                />
                <EngineSection t={t} />
              </>
            )}
          </ScrollyStage>

          <ColorPickerSection
            selectedColor={selectedColor}
            onSelectColor={setColorId}
            isDark={isDark}
            t={t}
          />
          <OrbitRotationSection
            selectedColor={selectedColor}
            isDark={isDark}
            t={t}
          />
          <AeroSection t={t} />
          <DriftMotionSection
            copy={driftCopy}
            onTriggerEasterEgg={() => setEasterEggOpen(true)}
          />
          <DriveModesSection t={t} />
          <InteriorSection t={t} />
          <SpecsFooterSection
            selectedColor={selectedColor}
            onRestart={() => scrollToSection('hero')}
            onOpenGallery={() => setGalleryOpen(true)}
            onNavigate={scrollToSection}
            onPreview404={open404}
            t={t}
          />
        </main>

        <FloatingControls
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          language={language}
          onSelectLanguage={setLanguage}
          t={t}
        />

        <GalleryModal open={galleryOpen} onClose={() => setGalleryOpen(false)} t={t} />
        <EasterEggModal
          open={easterEggOpen}
          onClose={() => setEasterEggOpen(false)}
          copy={easterEggCopy}
        />
      </div>
    </MotionConfig>
  );
}
