import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LUXOX_ASSETS } from '../data/luxoxData';

gsap.registerPlugin(ScrollTrigger);

export function CinematicExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.18, yPercent: -8 },
          {
            scale: 1.0,
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (marqueeRef.current) {
        gsap.fromTo(
          marqueeRef.current,
          { xPercent: 8 },
          {
            xPercent: -26,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (layerRef.current) {
        gsap.fromTo(
          layerRef.current,
          { y: 64 },
          {
            y: -52,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[92svh] items-center overflow-hidden bg-[#211C19] py-24 text-[#F7F5F0]"
    >
      {/* Full-bleed dramatic background photograph */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          ref={bgRef}
          src={LUXOX_ASSETS.ctaDarkLounge}
          alt="Moody architectural luxury furniture lounge with dark plaster walls and warm amber glow"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center will-change-transform"
        />
      </div>

      {/* Deep cinematic scrim for crisp white legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#211C19]/92 via-[#211C19]/58 to-[#211C19]/75"
      />

      {/* Horizontal Moving Typography Strip */}
      <div
        ref={marqueeRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-10 z-[2] whitespace-nowrap will-change-transform"
      >
        <p className="text-[clamp(4rem,12vw,11rem)] font-extrabold uppercase leading-none tracking-[-0.04em] text-[#F7F5F0]/12">
          FORM MEETS FEELING · FORM MEETS FEELING ·
        </p>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12 lg:px-14">
        <div className="lg:col-span-7">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#A47C52]">
            Cinematic Materiality
          </p>
          <h2 className="text-[clamp(2.8rem,6.8vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-[#FFFFFF]">
            FORM MEETS{' '}
            <span className="font-serif-accent block italic font-normal text-[#EAE5DC]">
              FEELING.
            </span>
          </h2>
          <p className="mt-7 max-w-lg text-base font-medium leading-relaxed text-[#EAE5DC] md:text-lg">
            Deep evening shadows, sculpted walnut silhouettes, and amber gallery lighting
            turn every showroom visit into an emotional architectural experience.
          </p>
        </div>

        {/* Floating Layered Secondary Photograph */}
        <div
          ref={layerRef}
          className="relative z-20 ml-auto w-full max-w-[360px] border-2 border-[#F7F5F0]/25 bg-[#211C19] p-2 shadow-2xl lg:col-span-5 lg:max-w-[400px]"
        >
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src={LUXOX_ASSETS.diningTable}
              alt="Sculptural solid walnut dining table framed by curved ivory chairs"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex items-center justify-between px-1 pb-1 pt-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#EAE5DC]">
            <span>Dining Monolith</span>
            <span className="text-[#A47C52]">Walnut</span>
          </div>
        </div>
      </div>
    </section>
  );
}
