import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, Code2 } from 'lucide-react';
import { OFFICIAL_PAGE_URL, PARTNER_EMAIL } from './data/luxoxData';
import { LuxoxLogo } from './components/LuxoxLogo';
import { ThemeSwitcher, type DesignThemeId } from './components/ThemeSwitcher';
import { ThemeLegacy } from './themes/ThemeLegacy';
import { ThemeAvantGarde } from './themes/ThemeAvantGarde';
import { ThemeModern } from './themes/ThemeModern';
import { ThemeMotion3D } from './themes/ThemeMotion3D';
import { Navbar } from './components/Navbar';
import { HeroCoverSection } from './components/HeroCoverSection';
import { TypographicTransition } from './components/TypographicTransition';
import { EditorialComposition } from './components/EditorialComposition';
import { CinematicExperience } from './components/CinematicExperience';
import { FranchiseEditorialSplit } from './components/FranchiseEditorialSplit';
import { ShowroomHorizontalGallery } from './components/ShowroomHorizontalGallery';
import { FranchiseJourneySection } from './components/FranchiseJourneySection';
import { ClosingCtaSection } from './components/ClosingCtaSection';
import { ContactSection } from './components/ContactSection';
import { ShopifyExportDrawer } from './components/ShopifyExportDrawer';

gsap.registerPlugin(ScrollTrigger);

const STORAGE_KEY = 'luxox_client_theme_v2';

export default function App() {
  const [activeTheme, setActiveTheme] = useState<DesignThemeId>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as DesignThemeId | null;
      if (
        saved === 'legacy' ||
        saved === 'avantgarde' ||
        saved === 'modern' ||
        saved === 'exhibition' ||
        saved === 'moves'
      ) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 'moves';
  });

  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, activeTheme);
    } catch {
      // ignore storage errors
    }
  }, [activeTheme]);

  // Re-initialize Lenis cleanly whenever switching between the 4 designs
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (reduced) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 160);

    return () => {
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(onTick);
      ScrollTrigger.getAll().forEach((st) => st.kill());
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [activeTheme]);

  const handleNavigate = useCallback((sectionId: string) => {
    if (sectionId === 'hero') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 0.95 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64, duration: 0.95 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleInquireTopic = useCallback(
    (topic: string) => {
      setSelectedTopic(topic);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  const handleChangeTheme = useCallback((next: DesignThemeId) => {
    if (next === activeTheme) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    ScrollTrigger.getAll().forEach((st) => st.kill());
    setActiveTheme(next);
  }, [activeTheme]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F5F0] text-[#24211E]">
        {activeTheme === 'legacy' && (
          <ThemeLegacy
            key="theme-legacy"
            onNavigate={handleNavigate}
            onInquireTopic={handleInquireTopic}
            selectedTopic={selectedTopic}
            onClearTopic={() => setSelectedTopic(null)}
            onOpenExport={() => setExportOpen(true)}
          />
        )}

        {activeTheme === 'avantgarde' && (
          <ThemeAvantGarde
            key="theme-avantgarde"
            onNavigate={handleNavigate}
            onInquireTopic={handleInquireTopic}
            selectedTopic={selectedTopic}
            onClearTopic={() => setSelectedTopic(null)}
            onOpenExport={() => setExportOpen(true)}
          />
        )}

        {activeTheme === 'modern' && (
          <ThemeModern
            key="theme-modern"
            onNavigate={handleNavigate}
            onInquireTopic={handleInquireTopic}
            selectedTopic={selectedTopic}
            onClearTopic={() => setSelectedTopic(null)}
            onOpenExport={() => setExportOpen(true)}
          />
        )}

        {activeTheme === 'exhibition' && (
          <div key="theme-exhibition" className="pb-16">
            <Navbar onNavigate={handleNavigate} />

            <main>
              <HeroCoverSection
                onScrollDown={() => handleNavigate('editorial')}
                onInquire={() => handleNavigate('contact')}
              />

              <TypographicTransition />

              <EditorialComposition />

              <CinematicExperience />

              <FranchiseEditorialSplit onSelectPillar={handleInquireTopic} />

              <ShowroomHorizontalGallery />

              <FranchiseJourneySection />

              <ClosingCtaSection onStartJourney={() => handleNavigate('contact')} />

              <ContactSection
                selectedTopic={selectedTopic}
                onClearTopic={() => setSelectedTopic(null)}
              />
            </main>

            <footer className="bg-[#211C19] text-[#F7F5F0]">
              <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 lg:px-14">
                <div className="grid grid-cols-1 gap-10 border-b border-[#3A322C] pb-12 sm:grid-cols-2 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <LuxoxLogo tone="light" className="h-9 md:h-10" />
                    <p className="mt-4 max-w-sm text-sm font-medium leading-relaxed text-[#C9C0B5]">
                      The Art of Living — an architectural furniture franchise uniting Italian
                      minimalism, solid walnut craftsmanship, and bespoke showroom curation.
                    </p>
                  </div>

                  <div className="lg:col-span-3">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A47C52]">
                      Chapters
                    </p>
                    <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#C9C0B5]">
                      {[
                        { id: 'editorial', label: '01 · Editorial Composition' },
                        { id: 'franchise', label: '02 · Franchise Concept' },
                        { id: 'gallery', label: '03 · Showroom Gallery' },
                        { id: 'journey', label: '04 · Franchise Journey' },
                        { id: 'contact', label: '05 · Enquiry' },
                      ].map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => handleNavigate(item.id)}
                            className="transition-colors hover:text-[#FFFFFF]"
                          >
                            {item.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-4">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A47C52]">
                      Partnerships
                    </p>
                    <div className="mt-4 space-y-3 text-sm font-medium text-[#C9C0B5]">
                      <p>
                        <a
                          href={`mailto:${PARTNER_EMAIL}`}
                          className="text-base font-bold text-[#FFFFFF] transition-colors hover:text-[#A47C52]"
                        >
                          {PARTNER_EMAIL}
                        </a>
                      </p>
                      <p>
                        <a
                          href={OFFICIAL_PAGE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-[#3A322C] underline-offset-4 transition-colors hover:text-[#FFFFFF] hover:decoration-[#A47C52]"
                        >
                          Official Partnership Portal
                        </a>
                      </p>
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => setExportOpen(true)}
                          className="inline-flex items-center gap-2 border border-[#3A322C] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#F7F5F0] transition-colors hover:border-[#A47C52] hover:text-[#A47C52]"
                        >
                          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Shopify Dawn Export</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs font-medium text-[#C9C0B5] sm:flex-row sm:items-center">
                  <p>© {new Date().getFullYear()} LUXOX. All rights reserved.</p>
                  <button
                    type="button"
                    onClick={() => handleNavigate('hero')}
                    className="inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors hover:text-[#A47C52]"
                  >
                    <span>Back to Top</span>
                    <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </footer>
          </div>
        )}

        {activeTheme === 'moves' && (
          <ThemeMotion3D
            key="theme-moves"
            onNavigate={handleNavigate}
            onInquireTopic={handleInquireTopic}
            selectedTopic={selectedTopic}
            onClearTopic={() => setSelectedTopic(null)}
            onOpenExport={() => setExportOpen(true)}
          />
        )}

        {/* Always-accessible floating Client Theme Switcher */}
        <ThemeSwitcher activeTheme={activeTheme} onChangeTheme={handleChangeTheme} />

        <ShopifyExportDrawer open={exportOpen} onClose={() => setExportOpen(false)} />
      </div>
    </MotionConfig>
  );
}
