import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { MagneticButton } from './MotionPrimitives';
import { LuxoxLogo } from './LuxoxLogo';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const LINKS = [
  { id: 'hero', num: '01', label: 'Cover' },
  { id: 'editorial', num: '02', label: 'Editorial' },
  { id: 'franchise', num: '03', label: 'Franchise' },
  { id: 'gallery', num: '04', label: 'Gallery' },
  { id: 'journey', num: '05', label: 'Journey' },
] as const;

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      setProgress(Math.min(y / max, 1));

      let current = 'hero';
      for (const link of LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) {
          current = link.id;
        }
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleGo = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#DBD3C6] bg-[#F7F5F0]/95 text-[#24211E]'
            : 'border-b border-white/15 bg-[#211C19]/55 text-[#F7F5F0]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 md:h-[74px] md:px-10 lg:px-14">
          {/* Zone 1: Uploaded LUXOX Logo */}
          <button
            type="button"
            onClick={() => handleGo('hero')}
            aria-label="LUXOX Home"
            className="inline-flex items-center whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
          >
            <LuxoxLogo tone={scrolled ? 'original' : 'light'} className="h-8 md:h-9" />
          </button>

          {/* Zone 2: Clean single-line links */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
            {LINKS.slice(1).map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleGo(link.id)}
                className="group relative py-1 text-xs font-bold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors hover:text-[#A47C52]"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-[#A47C52] transition-transform duration-200 ${
                    activeId === link.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Zone 3: Sharp architectural CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block">
              <MagneticButton
                onClick={() => handleGo('contact')}
                strength={0.18}
                className={`inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  scrolled
                    ? 'bg-[#211C19] text-[#F7F5F0] hover:bg-[#A47C52]'
                    : 'bg-[#F7F5F0] text-[#211C19] hover:bg-[#A47C52] hover:text-[#FFFFFF]'
                }`}
              >
                <span>Inquire</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              className={`inline-flex h-10 w-10 items-center justify-center border transition-colors md:hidden ${
                scrolled
                  ? 'border-[#24211E]/25 text-[#24211E]'
                  : 'border-white/30 text-[#F7F5F0]'
              }`}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Hairline scroll indicator */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full origin-left bg-[#A47C52] transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
      </header>

      {/* Architectural Vertical Navigation Detail (Desktop right edge) */}
      <aside
        aria-label="Chapter Index"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex"
      >
        {LINKS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleGo(item.id)}
              aria-label={`Jump to ${item.label}`}
              className={`flex flex-col items-center gap-1 text-[10px] font-bold tabular-nums tracking-[0.14em] transition-colors ${
                isActive ? 'text-[#A47C52]' : 'text-[#77716A] hover:text-[#24211E]'
              }`}
            >
              <span>{item.num}</span>
              <span
                aria-hidden="true"
                className={`block w-px transition-all duration-300 ${
                  isActive ? 'h-5 bg-[#A47C52]' : 'h-2 bg-[#77716A]/40'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Mobile full-width architectural drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-nav-panel"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-16 z-40 border-b border-[#3A322C] bg-[#211C19] px-6 pb-8 pt-6 text-[#F7F5F0] md:hidden"
          >
            <nav className="flex flex-col divide-y divide-[#3A322C]" aria-label="Mobile Navigation">
              {LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleGo(link.id)}
                  className="flex items-baseline justify-between py-4 text-left"
                >
                  <span className="text-xl font-bold text-[#F7F5F0]">{link.label}</span>
                  <span className="text-xs font-bold tabular-nums text-[#A47C52]">
                    {link.num}
                  </span>
                </button>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => handleGo('contact')}
              className="mt-6 flex w-full items-center justify-center gap-2 bg-[#F7F5F0] px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#211C19]"
            >
              <span>Start Your Franchise Journey</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
