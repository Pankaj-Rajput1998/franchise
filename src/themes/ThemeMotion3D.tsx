import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Code2,
  MousePointer2,
  Orbit,
  Sparkles,
  SunMedium,
} from 'lucide-react';
import {
  FRANCHISE_PROCESS_STEPS,
  LUXOX_ASSETS,
  OFFICIAL_PAGE_URL,
  PARTNER_EMAIL,
} from '../data/luxoxData';
import { LuxoxLogo } from '../components/LuxoxLogo';
import { ContactSection } from '../components/ContactSection';
import {
  StickyChairCanvas,
  type ChairAnimationMode,
} from '../three/StickyChairCanvas';
import type { UpholsteryFinish } from '../three/chairBuilder';

gsap.registerPlugin(ScrollTrigger);

interface ThemeMotion3DProps {
  onNavigate: (id: string) => void;
  onInquireTopic: (topic: string) => void;
  selectedTopic: string | null;
  onClearTopic: () => void;
  onOpenExport: () => void;
}

const ANIMATION_MODES: {
  id: ChairAnimationMode;
  label: string;
  icon: typeof Sparkles;
}[] = [
  { id: 'float', label: 'Float', icon: Sparkles },
  { id: 'orbit', label: 'Orbit 360°', icon: Orbit },
  { id: 'tilt', label: 'Cursor Tilt', icon: MousePointer2 },
  { id: 'spotlight', label: 'Spotlight', icon: SunMedium },
];

const UPHOLSTERY_OPTIONS: {
  id: UpholsteryFinish;
  label: string;
  swatch: string;
}[] = [
  { id: 'ivory', label: 'Ivory Bouclé', swatch: '#F5F0E7' },
  { id: 'camel', label: 'Camel Leather', swatch: '#B78C63' },
  { id: 'charcoal', label: 'Slate Wool', swatch: '#3E3936' },
];

const COLLECTION_PIECES = [
  {
    id: 'luxury-sofa',
    index: '01',
    category: 'Living Room',
    title: 'Luxury Sofa',
    subtitle: 'Modular low-profile ivory bouclé sculpted over solid walnut plinths.',
    image: LUXOX_ASSETS.luxurySofa,
    bgTint: '#F7F5F0',
  },
  {
    id: 'designer-chair',
    index: '02',
    category: 'Lounge Seating',
    title: 'Designer Chair',
    subtitle: 'Steam-bent American walnut cross-frame cradling plush bouclé curves.',
    image: LUXOX_ASSETS.brandChair,
    bgTint: '#EFEAE0',
  },
  {
    id: 'modern-dining',
    index: '03',
    category: 'Dining Pavilion',
    title: 'Modern Dining Table',
    subtitle: 'Monolithic solid timber planes balanced for architectural gatherings.',
    image: LUXOX_ASSETS.diningTable,
    bgTint: '#EAE5DC',
  },
  {
    id: 'premium-bedroom',
    index: '04',
    category: 'Private Suite',
    title: 'Premium Bedroom Furniture',
    subtitle: 'Calm upholstered platforms with floating solid walnut joinery.',
    image: LUXOX_ASSETS.modernBedroom,
    bgTint: '#F3EFE7',
  },
] as const;

const FRANCHISE_PILLARS = [
  {
    num: '01',
    title: 'Exclusive Brand Partnership',
    detail: 'Authorized flagship rights with curated city territory alignment.',
  },
  {
    num: '02',
    title: 'Premium Furniture Collection',
    detail: 'Full residential living, dining, bedroom, and outdoor wicker range.',
  },
  {
    num: '03',
    title: 'Showroom Development',
    detail: 'Gallery-grade floorplan zoning, architectural lighting, and material libraries.',
  },
  {
    num: '04',
    title: 'Marketing Support',
    detail: 'Editorial campaigns, architectural lookbooks, and local launch storytelling.',
  },
  {
    num: '05',
    title: 'Business Guidance',
    detail: 'Staff training, custom sizing desk, and client consultation workflows.',
  },
] as const;

const JOURNEY_IMAGES = [
  LUXOX_ASSETS.brandChair,
  LUXOX_ASSETS.materialSamples,
  LUXOX_ASSETS.contemporaryInterior,
  LUXOX_ASSETS.heroLiving,
  LUXOX_ASSETS.outdoorPavilion,
] as const;

function TiltCollectionCard({
  item,
  onSelect,
}: {
  item: (typeof COLLECTION_PIECES)[number];
  onSelect: () => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    }
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onSelect}
      className="group relative flex w-[84vw] shrink-0 cursor-pointer flex-col border border-[#DBD3C6] bg-[#FFFFFF] p-4 transition-transform duration-300 ease-out sm:w-[420px] md:p-5 lg:w-[460px]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE5DC]">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 bg-[#1A1613] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#F7F5F0]">
          {item.index} · {item.category}
        </span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-extrabold tracking-[-0.02em] text-[#24211E] md:text-2xl">
            {item.title}
          </h3>
          <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#5C5650]">
            {item.subtitle}
          </p>
        </div>
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#DBD3C6] text-[#24211E] transition-colors group-hover:border-[#A47C52] group-hover:bg-[#1A1613] group-hover:text-[#F7F5F0]">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}

export function ThemeMotion3D({
  onNavigate,
  onInquireTopic,
  selectedTopic,
  onClearTopic,
  onOpenExport,
}: ThemeMotion3DProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const storyWrapRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const cursorRingRef = useRef<HTMLDivElement | null>(null);

  const collectionSectionRef = useRef<HTMLElement | null>(null);
  const collectionTrackRef = useRef<HTMLDivElement | null>(null);
  const showroomImgRef = useRef<HTMLImageElement | null>(null);
  const designWatermarkRef = useRef<HTMLDivElement | null>(null);
  const journeyLineRef = useRef<HTMLDivElement | null>(null);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [activeCollectionTint, setActiveCollectionTint] = useState<string>('#F7F5F0');
  const [activeJourneyStep, setActiveJourneyStep] = useState<number>(0);

  // Interactive 3D chair animation & material controls
  const [chairMode, setChairMode] = useState<ChairAnimationMode>('float');
  const [upholstery, setUpholstery] = useState<UpholsteryFinish>('ivory');

  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(rm);
    if (rm) {
      setIntroDone(true);
      return;
    }
    const timer = window.setTimeout(() => setIntroDone(true), 820);
    return () => window.clearTimeout(timer);
  }, []);

  // Desktop mouse tracking for 3D chair tilt & custom cursor ring
  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (!isFine) return;

    const handleMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${e.clientX - 18}px, ${e.clientY - 18}px, 0)`;
        cursorRingRef.current.style.opacity = '1';
      }
    };

    const handleLeave = () => {
      if (cursorRingRef.current) cursorRingRef.current.style.opacity = '0';
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  // GSAP ScrollTrigger choreography driving continuous 3D chair progress + section motion
  useEffect(() => {
    const root = rootRef.current;
    const storyWrap = storyWrapRef.current;
    if (!root || !storyWrap) return;

    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: storyWrap,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.35,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      if (rm) return;

      gsap.utils.toArray<HTMLElement>('.m3d-clip-line').forEach((line) => {
        gsap.fromTo(
          line,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: line,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      if (designWatermarkRef.current) {
        gsap.fromTo(
          designWatermarkRef.current,
          { xPercent: 8 },
          {
            xPercent: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: '#typography-stage',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      }

      // Section 04 Horizontal Collection Pin (Desktop) — strictly above z-20 chair canvas
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const sec = collectionSectionRef.current;
        const track = collectionTrackRef.current;
        if (!sec || !track) return;

        const scrollDistance = Math.max(0, track.scrollWidth - window.innerWidth + 120);
        if (scrollDistance <= 0) return;

        gsap.to(track, {
          x: -scrollDistance,
          ease: 'none',
          scrollTrigger: {
            trigger: sec,
            pin: true,
            scrub: 0.9,
            start: 'top top',
            end: () => `+=${scrollDistance}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(
                COLLECTION_PIECES.length - 1,
                Math.floor(self.progress * COLLECTION_PIECES.length)
              );
              setActiveCollectionTint(COLLECTION_PIECES[idx].bgTint);
            },
          },
        });
      });

      if (showroomImgRef.current) {
        gsap.fromTo(
          showroomImgRef.current,
          { scale: 1.2 },
          {
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: '#showroom',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      }

      if (journeyLineRef.current) {
        gsap.fromTo(
          journeyLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '#journey',
              start: 'top 65%',
              end: 'bottom 70%',
              scrub: 0.5,
              onUpdate: (self) => {
                const idx = Math.min(
                  FRANCHISE_PROCESS_STEPS.length - 1,
                  Math.floor(self.progress * FRANCHISE_PROCESS_STEPS.length)
                );
                setActiveJourneyStep(idx);
              },
            },
          }
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  const heroTitleChars = 'DESIGN YOUR '.split('');
  const heroAccentChars = 'REALITY.'.split('');

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen bg-[#14110F] text-[#24211E] selection:bg-[#A47C52] selection:text-[#F7F5F0]"
    >
      {/* Desktop Custom Cursor Ring */}
      <div
        ref={cursorRingRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[75] hidden h-9 w-9 rounded-full border border-[#CFA978]/85 opacity-0 transition-opacity duration-300 md:block"
      />

      {/* Animated Page Curtain Reveal */}
      {!introDone && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#14110F] transition-opacity duration-700"
        >
          <LuxoxLogo tone="light" className="h-10 md:h-12" />
          <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.28em] text-[#CFA978]">
            Furniture That Moves You
          </p>
        </div>
      )}

      {/* Minimal Dark Architectural Header (crisp contrast over dark hero image) */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-[#2E2722] bg-[#14110F]">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:h-[72px] md:px-10 lg:px-14">
          <button
            type="button"
            onClick={() => onNavigate('hero')}
            aria-label="LUXOX Home"
            className="focus:outline-none"
          >
            <LuxoxLogo tone="light" className="h-8 md:h-9" />
          </button>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
            {[
              { id: 'collection', label: 'Collection' },
              { id: 'showroom', label: 'Showroom' },
              { id: 'franchise', label: 'Franchise' },
              { id: 'journey', label: 'Journey' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#E6DDD1] transition-colors hover:text-[#CFA978]"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 bg-[#A47C52] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#14110F] transition-colors hover:bg-[#F7F5F0]"
          >
            <span>Partner</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Continuous Sticky 3D WebGL Storytelling Stage (z-20, fades out cleanly over collection cards) */}
      <StickyChairCanvas
        scrollProgressRef={scrollProgressRef}
        mouseRef={mouseRef}
        introReady={introDone}
        reducedMotion={reducedMotion}
        animationMode={chairMode}
        upholsteryFinish={upholstery}
      />

      {/* Storytelling Chapters */}
      <div ref={storyWrapRef} className="relative">
        {/* 01. HERO — FULL-BLEED BACKGROUND IMAGE + DARK BLACKISH OVERLAY + FLOATING 3D CHAIR */}
        <section
          id="hero"
          className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#120F0D] px-6 pb-24 pt-20 text-[#F7F5F0] sm:pb-28 md:px-10 md:pt-24 lg:px-14"
        >
          {/* Background Image Layer */}
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
            <img
              src={LUXOX_ASSETS.heroLiving}
              alt=""
              className={`h-full w-full object-cover object-center transition-transform duration-[2600ms] ease-out ${
                introDone ? 'scale-105' : 'scale-115'
              }`}
            />
            {/* Blackish luxury scrim overlay on top of background image */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0A0807]/84 via-[#0F0C0A]/70 to-[#0B0908]/90" />
            {/* Subtle warm spotlight halo behind center 3D chair */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_58%,rgba(164,124,82,0.2)_0%,rgba(10,8,7,0)_48%)]" />
          </div>

          {/* Architectural hairline frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-20 bottom-6 border border-[#F7F5F0]/12 md:inset-x-10 lg:inset-x-14"
          />

          {/* Top Editorial Coordinates + Headline cleanly ABOVE the 3D Chair */}
          <div className="relative z-30 mx-auto w-full max-w-[1440px] pt-2">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#CFA978]">
                  01 / Sculptural Spatial Edition
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#D5CBC0]">
                  Furniture That Moves You — Luxury Franchise Experience
                </p>
              </div>

              <div className="hidden text-right sm:block">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F7F5F0]">
                  Milan · Mumbai · Bengaluru
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#C2B7AA]">
                  19.0760° N, 72.8777° E
                </p>
              </div>
            </div>

            <div className="mt-4 text-center md:mt-5">
              <h1 className="mx-auto max-w-5xl text-[clamp(2.25rem,5.2vw,4.5rem)] font-extrabold leading-[1.0] tracking-[-0.03em] text-[#F7F5F0] drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)]">
                <span className="inline-block">
                  {heroTitleChars.map((ch, idx) => (
                    <span
                      key={`h-${idx}`}
                      className="inline-block transition-all duration-700"
                      style={{
                        opacity: introDone ? 1 : 0,
                        transform: introDone ? 'translateY(0)' : 'translateY(22px)',
                        transitionDelay: `${idx * 20}ms`,
                      }}
                    >
                      {ch === ' ' ? '\u00A0' : ch}
                    </span>
                  ))}
                </span>
                <span className="font-serif-accent inline-block italic font-normal text-[#CFA978]">
                  {heroAccentChars.map((ch, idx) => (
                    <span
                      key={`a-${idx}`}
                      className="inline-block transition-all duration-700"
                      style={{
                        opacity: introDone ? 1 : 0,
                        transform: introDone ? 'translateY(0)' : 'translateY(22px)',
                        transitionDelay: `${(heroTitleChars.length + idx) * 22}ms`,
                      }}
                    >
                      {ch}
                    </span>
                  ))}
                </span>
              </h1>
            </div>
          </div>

          {/* Dedicated Unobstructed Center Stage for the 3D Chair */}
          <div className="relative z-30 mx-auto my-auto flex min-h-[34vh] w-full max-w-6xl items-center justify-between py-2 md:min-h-[42vh]">
            <div className="lux-soft-float-a hidden max-w-[215px] border-l-2 border-[#CFA978] bg-[#14110F]/92 p-3.5 text-left md:block">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#CFA978]">
                Steam-Bent Walnut
              </p>
              <p className="mt-1 text-xs font-medium leading-relaxed text-[#D5CBC0]">
                Continuous cross-frame cradle with brushed champagne-brass joinery.
              </p>
            </div>

            <div className="lux-soft-float-b hidden max-w-[215px] border-r-2 border-[#CFA978] bg-[#14110F]/92 p-3.5 text-right md:block">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#CFA978]">
                Sculpted Bouclé
              </p>
              <p className="mt-1 text-xs font-medium leading-relaxed text-[#D5CBC0]">
                Deep rounded seat &amp; arched backrest tailored for flagship lounges.
              </p>
            </div>
          </div>

          {/* Bottom Hero Row: CTAs + Interactive Chair Effect/Finish Bar + Scroll Seal (all cleanly ABOVE ThemeSwitcher) */}
          <div className="relative z-30 mx-auto flex w-full max-w-[1440px] flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('franchise')}
                className="inline-flex items-center gap-2 bg-[#F7F5F0] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.15em] text-[#14110F] transition-colors hover:bg-[#A47C52]"
              >
                <span>Explore Franchise</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('collection')}
                className="inline-flex items-center gap-2 border border-[#F7F5F0]/45 bg-[#14110F]/90 px-5 py-3 text-xs font-extrabold uppercase tracking-[0.15em] text-[#F7F5F0] transition-colors hover:border-[#CFA978] hover:text-[#CFA978]"
              >
                <span>Collection</span>
              </button>
            </div>

            {/* Chair Animation Mode & Finish Controls — cleanly visible above bottom switcher */}
            <div className="flex flex-wrap items-center gap-2.5 lg:justify-center">
              <div
                role="group"
                aria-label="3D Chair Animation Mode"
                className="flex flex-wrap items-center gap-1 border border-[#3B312A] bg-[#171310] p-1"
              >
                <span className="hidden px-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#CFA978] xl:inline">
                  Effect
                </span>
                {ANIMATION_MODES.map(({ id, label, icon: Icon }) => {
                  const active = chairMode === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setChairMode(id)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors ${
                        active
                          ? 'bg-[#A47C52] text-[#14110F]'
                          : 'text-[#D5CBC0] hover:bg-[#26201C] hover:text-[#F7F5F0]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>

              <div
                role="group"
                aria-label="Chair Upholstery Finish"
                className="flex items-center gap-2 border border-[#3B312A] bg-[#171310] px-3 py-2"
              >
                <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#C2B7AA]">
                  Finish
                </span>
                {UPHOLSTERY_OPTIONS.map((opt) => {
                  const active = upholstery === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      title={opt.label}
                      aria-label={opt.label}
                      aria-pressed={active}
                      onClick={() => setUpholstery(opt.id)}
                      style={{ backgroundColor: opt.swatch }}
                      className={`h-4 w-4 rounded-full border transition-transform ${
                        active
                          ? 'scale-110 border-[#CFA978] ring-2 ring-[#CFA978]/50'
                          : 'border-[#5C5147] opacity-80 hover:opacity-100'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('typography-stage')}
              aria-label="Scroll to story"
              className="group relative hidden h-20 w-20 shrink-0 items-center justify-center rounded-full border border-[#F7F5F0]/25 bg-[#14110F]/90 transition-colors hover:border-[#CFA978] lg:flex"
            >
              <svg
                viewBox="0 0 100 100"
                className="lux-rotate-seal absolute inset-0 h-full w-full p-1"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="m3dScrollCircle"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text className="fill-[#D5CBC0] text-[9px] font-bold uppercase tracking-[0.24em]">
                  <textPath href="#m3dScrollCircle">
                    SCROLL TO EXPLORE • 3D STORY •
                  </textPath>
                </text>
              </svg>
              <ArrowDown
                className="h-4 w-4 text-[#F7F5F0] transition-transform duration-300 group-hover:translate-y-1 group-hover:text-[#CFA978]"
                aria-hidden="true"
              />
            </button>
          </div>
        </section>

        {/* 02 & 03. MASSIVE TYPOGRAPHY EXPERIENCE (3D Chair moves Right & rotates 90°) */}
        <section
          id="typography-stage"
          className="relative flex min-h-screen items-center overflow-hidden border-t border-[#DBD3C6] bg-[#F7F5F0] py-28 md:py-36"
        >
          <div
            ref={designWatermarkRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[22vw] font-extrabold leading-none tracking-[-0.05em] text-[#EAE5DC]"
          >
            DESIGN DESIGN
          </div>

          <div className="relative z-30 mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
            <div className="max-w-2xl bg-[#F7F5F0]/88 p-4 md:bg-transparent md:p-0">
              <p className="mb-5 text-xs font-extrabold uppercase tracking-[0.24em] text-[#A47C52]">
                02 / Architectural Presence
              </p>

              <h2 className="text-[clamp(2.8rem,6.5vw,5.8rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#24211E]">
                <span className="block overflow-hidden">
                  <span className="m3d-clip-line block">NOT JUST A CHAIR.</span>
                </span>
                <span className="mt-2 block overflow-hidden">
                  <span className="m3d-clip-line block">
                    A{' '}
                    <span className="font-serif-accent italic font-normal text-[#A47C52]">
                      STATEMENT.
                    </span>
                  </span>
                </span>
              </h2>

              <p className="mt-8 max-w-lg text-base font-medium leading-[1.75] text-[#5C5650] md:text-lg">
                Every curve is engineered like contemporary architecture. Watch how our signature
                walnut silhouette anchors a room from every angle—transforming showrooms into
                living exhibitions that command regional prestige.
              </p>
            </div>
          </div>
        </section>

        {/* 04. COLLECTION CARDS — STRICTLY z-[35] WITH OPAQUE BG SO CHAIR NEVER OVERLAPS CARDS */}
        <section
          ref={collectionSectionRef}
          id="collection"
          style={{ backgroundColor: activeCollectionTint }}
          className="relative z-[35] overflow-hidden border-t border-[#DBD3C6] py-20 transition-colors duration-700 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-24"
        >
          <div className="relative z-10 mx-auto mb-10 w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#A47C52]">
                  03 / Signature Collection
                </p>
                <h2 className="mt-2 text-[clamp(2.2rem,4.4vw,3.8rem)] font-extrabold leading-[1.04] tracking-[-0.025em] text-[#24211E]">
                  Crafted for every{' '}
                  <span className="font-serif-accent italic font-normal text-[#A47C52]">
                    elevation.
                  </span>
                </h2>
              </div>
              <p className="max-w-sm text-sm font-medium leading-relaxed text-[#5C5650]">
                Scroll horizontally through our four flagship product pillars—designed for homes,
                penthouses, and architectural hospitality suites.
              </p>
            </div>
          </div>

          <div className="relative z-10 w-full overflow-x-auto no-scrollbar lg:overflow-visible">
            <div
              ref={collectionTrackRef}
              className="flex gap-6 px-6 md:px-10 lg:gap-8 lg:px-14 lg:pr-24"
            >
              {COLLECTION_PIECES.map((piece) => (
                <TiltCollectionCard
                  key={piece.id}
                  item={piece}
                  onSelect={() => onInquireTopic(`Collection Interest: ${piece.title}`)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 05. IMMERSIVE SHOWROOM — 3D Chair cleanly re-enters room on right */}
        <section
          id="showroom"
          className="relative flex min-h-screen items-center overflow-hidden bg-[#1D1815] py-28 text-[#F7F5F0]"
        >
          <div className="absolute inset-0 overflow-hidden">
            <img
              ref={showroomImgRef}
              src={LUXOX_ASSETS.contemporaryInterior}
              alt="LUXOX architectural flagship furniture showroom interior"
              className="h-full w-full object-cover opacity-55"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#14110F]/94 via-[#14110F]/58 to-[#14110F]/38"
            />
          </div>

          <div className="relative z-30 mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
            <div className="max-w-xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#CFA978]">
                04 / Immersive Showroom
              </p>
              <h2 className="mt-4 text-[clamp(2.5rem,5.2vw,4.6rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#F7F5F0]">
                STEP INTO THE WORLD OF{' '}
                <span className="font-serif-accent italic font-normal text-[#CFA978]">
                  DESIGN.
                </span>
              </h2>
              <p className="mt-6 text-base font-medium leading-[1.75] text-[#D5CBC0] md:text-lg">
                Your flagship showroom is staged like a private architectural gallery—balancing
                dramatic sightlines, warm timber walls, and acoustic calm so clients immediately
                feel the value of bespoke craft.
              </p>

              <div className="mt-10 flex max-w-md items-center gap-4 border border-[#3A322C] bg-[#14110F]/92 p-4">
                <img
                  src={LUXOX_ASSETS.materialSamples}
                  alt="Natural walnut, linen, and bouclé finish swatches"
                  className="h-20 w-24 shrink-0 object-cover"
                />
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#CFA978]">
                    Material Library
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#F7F5F0]">
                    Curated Finish Studio
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#C9C0B5]">
                    Complete timber, stone, and upholstery swatch walls.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 06. FRANCHISE OPPORTUNITY — Opaque z-[35] so editorial typography stays pristine */}
        <section
          id="franchise"
          className="relative z-[35] overflow-hidden border-t border-[#DBD3C6] bg-[#EAE5DC] py-24 md:py-32"
        >
          <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
            <div className="relative mb-20 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="overflow-hidden border border-[#DBD3C6] bg-[#211C19]">
                  <img
                    src={LUXOX_ASSETS.heroLiving}
                    alt="Flagship LUXOX franchise gallery interior"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>

              <div className="border-t-2 border-[#211C19] bg-[#F7F5F0] p-8 lg:col-span-5 lg:-ml-16 lg:mb-8 lg:p-10">
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#A47C52]">
                  05 / Franchise Opportunity
                </p>
                <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#24211E]">
                  YOUR CITY. YOUR SHOWROOM. YOUR{' '}
                  <span className="font-serif-accent italic font-normal text-[#A47C52]">
                    SUCCESS.
                  </span>
                </h2>
                <p className="mt-4 text-base font-medium leading-relaxed text-[#5C5650]">
                  Bring India&apos;s finest architectural furniture showroom experience to your
                  metropolitan market with end-to-end brand and design backing.
                </p>
              </div>
            </div>

            <div className="border-t border-[#DBD3C6] bg-[#F7F5F0] px-6 md:px-10">
              {FRANCHISE_PILLARS.map((pillar) => (
                <div
                  key={pillar.num}
                  onClick={() => onInquireTopic(`Franchise Pillar: ${pillar.title}`)}
                  className="group flex cursor-pointer flex-col justify-between gap-4 border-b border-[#DBD3C6] py-7 transition-colors hover:border-[#A47C52] md:flex-row md:items-center"
                >
                  <div className="flex items-baseline gap-6 md:gap-10">
                    <span className="text-sm font-extrabold tabular-nums text-[#A47C52]">
                      {pillar.num}
                    </span>
                    <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-[#24211E] transition-colors group-hover:text-[#A47C52] md:text-3xl">
                      {pillar.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between gap-6 md:max-w-md">
                    <p className="text-sm font-medium leading-relaxed text-[#5C5650]">
                      {pillar.detail}
                    </p>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-[#A47C52] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 07. INTERACTIVE FRANCHISE JOURNEY — z-[35] opaque surface */}
        <section
          id="journey"
          className="relative z-[35] overflow-hidden border-t border-[#DBD3C6] bg-[#F7F5F0] py-24 md:py-32"
        >
          <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
            <div className="mb-14 max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#A47C52]">
                06 / Partnership Roadmap
              </p>
              <h2 className="mt-3 text-[clamp(2.2rem,4.5vw,3.8rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#24211E]">
                From enquiry to{' '}
                <span className="font-serif-accent italic font-normal text-[#A47C52]">
                  grand opening.
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
              <div className="relative pl-8 lg:col-span-7">
                <div
                  aria-hidden="true"
                  className="absolute bottom-4 left-2 top-4 w-[2px] bg-[#DBD3C6]"
                />
                <div
                  ref={journeyLineRef}
                  aria-hidden="true"
                  className="absolute bottom-4 left-2 top-4 w-[2px] origin-top bg-[#A47C52]"
                />

                <div className="space-y-4">
                  {FRANCHISE_PROCESS_STEPS.map((step, index) => {
                    const isActive = activeJourneyStep === index;
                    return (
                      <button
                        key={step.number}
                        type="button"
                        onClick={() => setActiveJourneyStep(index)}
                        className={`relative block w-full border p-6 text-left transition-all ${
                          isActive
                            ? 'border-[#A47C52] bg-[#EAE5DC]'
                            : 'border-[#DBD3C6] bg-[#F7F5F0] hover:border-[#A47C52]/60'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[29px] top-7 h-3 w-3 rounded-full border-2 transition-colors ${
                            isActive
                              ? 'border-[#A47C52] bg-[#A47C52]'
                              : 'border-[#DBD3C6] bg-[#F7F5F0]'
                          }`}
                        />
                        <div className="flex items-baseline gap-4">
                          <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#A47C52]">
                            {step.number}
                          </span>
                          <h3 className="text-xl font-extrabold uppercase tracking-[0.04em] text-[#24211E] md:text-2xl">
                            {step.title}
                          </h3>
                        </div>
                        <p className="mt-2 text-sm font-medium leading-relaxed text-[#5C5650]">
                          {step.summary}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:sticky lg:top-28 lg:col-span-5">
                <div className="border border-[#DBD3C6] bg-[#EAE5DC] p-4">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#211C19]">
                    {JOURNEY_IMAGES.map((imgSrc, idx) => (
                      <img
                        key={imgSrc}
                        src={imgSrc}
                        alt={`LUXOX franchise milestone ${FRANCHISE_PROCESS_STEPS[idx].title}`}
                        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                          activeJourneyStep === idx ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between px-1">
                    <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#A47C52]">
                      Stage {FRANCHISE_PROCESS_STEPS[activeJourneyStep].number}
                    </span>
                    <span className="text-sm font-bold text-[#24211E]">
                      {FRANCHISE_PROCESS_STEPS[activeJourneyStep].title}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 08. FINAL CINEMATIC DARK CTA — 3D Chair returns centered under warm spotlight */}
        <section
          id="cta-spotlight"
          className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-[#14110F] px-6 py-24 text-center text-[#F7F5F0] md:px-10 lg:px-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_52%,rgba(164,124,82,0.3)_0%,rgba(20,17,15,0.92)_58%,#14110F_100%)]"
          />

          <div className="relative z-30 mx-auto max-w-4xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.26em] text-[#CFA978]">
              07 / Final Invitation
            </p>
            <h2 className="mt-4 text-[clamp(2.5rem,5.8vw,5.2rem)] font-extrabold leading-[1.0] tracking-[-0.03em] text-[#F7F5F0]">
              MAKE SPACE FOR SOMETHING{' '}
              <span className="font-serif-accent italic font-normal text-[#CFA978]">
                EXTRAORDINARY.
              </span>
            </h2>
          </div>

          <div className="h-[38vh] w-full md:h-[44vh]" aria-hidden="true" />

          <div className="relative z-30 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-3 bg-[#A47C52] px-9 py-4 text-xs font-extrabold uppercase tracking-[0.18em] text-[#14110F] transition-colors hover:bg-[#F7F5F0]"
            >
              <span>Become a Franchise Partner</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C9C0B5]">
              Flagship City Opportunities Open Across India
            </p>
          </div>
        </section>
      </div>

      {/* Contact Section & Dark Espresso Footer — z-[35] opaque surface */}
      <div className="relative z-[35] bg-[#F7F5F0]">
        <ContactSection selectedTopic={selectedTopic} onClearTopic={onClearTopic} />
      </div>

      <footer className="relative z-[35] bg-[#14110F] pb-20 text-[#F7F5F0]">
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-10 border-b border-[#2E2722] pb-12 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <LuxoxLogo tone="light" className="h-9 md:h-10" />
              <p className="mt-4 max-w-sm text-sm font-medium leading-relaxed text-[#C9C0B5]">
                Furniture That Moves You — architectural luxury franchise uniting Italian
                design precision, sculpted solid walnut joinery, and flagship showroom experiences.
              </p>
            </div>

            <div className="lg:col-span-3">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#CFA978]">
                Navigation
              </p>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#C9C0B5]">
                {[
                  { id: 'hero', label: '01 · 3D Reality' },
                  { id: 'collection', label: '02 · Collection' },
                  { id: 'showroom', label: '03 · Showroom' },
                  { id: 'franchise', label: '04 · Franchise' },
                  { id: 'journey', label: '05 · Journey' },
                ].map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className="transition-colors hover:text-[#FFFFFF]"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#CFA978]">
                Partnerships
              </p>
              <div className="mt-4 space-y-3 text-sm font-medium text-[#C9C0B5]">
                <p>
                  <a
                    href={`mailto:${PARTNER_EMAIL}`}
                    className="text-base font-bold text-[#FFFFFF] transition-colors hover:text-[#CFA978]"
                  >
                    {PARTNER_EMAIL}
                  </a>
                </p>
                <p>
                  <a
                    href={OFFICIAL_PAGE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#3A322C] underline-offset-4 transition-colors hover:text-[#FFFFFF] hover:decoration-[#CFA978]"
                  >
                    Official Partnership Portal
                  </a>
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onOpenExport}
                    className="inline-flex items-center gap-2 border border-[#3A322C] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#F7F5F0] transition-colors hover:border-[#CFA978] hover:text-[#CFA978]"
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
              onClick={() => onNavigate('hero')}
              className="inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors hover:text-[#CFA978]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
