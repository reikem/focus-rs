import {useEffect, useState} from 'react';
import {motion, useScroll, useSpring, AnimatePresence} from 'framer-motion';
import {Menu, X} from 'lucide-react';
import type {TranslationContent} from '../data/translations';
import {EASE_OUT_EXPO, TRANSITION_FAST} from '../lib/motion';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onOpenGallery: () => void;
  t: TranslationContent;
}

export function Navbar({onNavigate, onOpenGallery, t}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const navLinks = [
    {id: 'motor', label: t.nav.motor},
    {id: 'colores', label: t.nav.colors},
    {id: 'aerodinamica', label: t.nav.aero},
    {id: 'traccion', label: t.nav.drive},
    {id: 'cabina', label: t.nav.cabin},
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'bg-white/90 text-[#0f131a] backdrop-blur-md hairline-b dark:bg-[#0a0a0c]/88 dark:text-white'
            : 'bg-gradient-to-b from-[#f4f5f7]/80 to-transparent text-[#0f131a] dark:from-[#0a0a0c]/80 dark:text-white'
        }`}
      >
        <motion.div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[2px] origin-left bg-[var(--accent-color)]"
          style={{scaleX}}
        />

        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-8 px-6 md:h-16 md:px-10">
          {/* Zone 1: Single clean wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className="font-display cursor-pointer text-[17px] font-semibold tracking-[-0.02em] transition-opacity duration-150 hover:opacity-75 whitespace-nowrap shrink-0"
          >
            Focus RS
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-7 md:flex"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className="group relative cursor-pointer py-1 text-[13px] font-medium text-[#434b59] transition-colors duration-150 hover:text-[#0f131a] dark:text-[#b8bec9] dark:hover:text-white whitespace-nowrap shrink-0"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-[var(--accent-color)] transition-transform duration-200 ease-out group-hover:scale-x-100"
                />
              </button>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenGallery}
              className="hidden cursor-pointer items-center justify-center border border-black/15 bg-black/[0.04] px-4 py-2 text-[13px] font-medium text-[#0f131a] transition-colors duration-150 hover:border-[var(--accent-color)] hover:text-[var(--accent-color)] dark:border-white/20 dark:bg-white/[0.06] dark:text-white md:inline-flex whitespace-nowrap shrink-0"
            >
              {t.nav.gallery}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, y: -12}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -12}}
            transition={{duration: 0.22, ease: EASE_OUT_EXPO}}
            className="fixed inset-x-0 top-14 z-40 border-b border-black/10 bg-white/96 px-6 py-6 backdrop-blur-xl dark:border-white/10 dark:bg-[#0a0a0c]/96 md:hidden"
          >
            <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className="flex min-h-[44px] w-full cursor-pointer items-center border-b border-black/[0.06] text-left text-[15px] font-medium text-[#2c3340] transition-colors hover:text-[#0f131a] dark:border-white/[0.06] dark:text-[#d2d7df] dark:hover:text-white"
                >
                  {link.label}
                </button>
              ))}
              <motion.button
                type="button"
                whileTap={{scale: 0.98}}
                transition={TRANSITION_FAST}
                onClick={() => {
                  setMobileOpen(false);
                  onOpenGallery();
                }}
                className="mt-4 flex min-h-[44px] w-full cursor-pointer items-center justify-center bg-[var(--accent-color)] px-4 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                {t.nav.gallery}
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
