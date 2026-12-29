import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { LUXOX_ASSETS } from '../data/luxoxData';
import { MagneticButton } from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface ClosingCtaSectionProps {
  onStartJourney: () => void;
}

export function ClosingCtaSection({ onStartJourney }: ClosingCtaSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.15, yPercent: -8 },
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="closing"
      ref={sectionRef}
      className="relative flex min-h-[92svh] items-center justify-center overflow-hidden bg-[#211C19] py-28 text-center text-[#F7F5F0]"
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          ref={bgRef}
          src={LUXOX_ASSETS.contemporaryInterior}
          alt="Enormous luxury architectural furniture showroom interior with walnut slats and ivory seating"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center will-change-transform"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[#211C19]/72"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 md:px-10">
        <p className="mb-6 text-xs font-bold uppercase tracking-[0.24em] text-[#A47C52]">
          Open Territories Across India
        </p>

        <h2 className="text-[clamp(2.6rem,6.4vw,5.8rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#FFFFFF]">
          YOUR CITY. YOUR VISION.{' '}
          <span className="font-serif-accent block italic font-normal text-[#EAE5DC]">
            YOUR LEGACY.
          </span>
        </h2>

        <p className="mx-auto mt-7 max-w-xl text-base font-medium leading-relaxed text-[#EAE5DC] md:text-lg">
          Establish an unforgettable architectural furniture destination guided by timeless
          design and dedicated partnership support.
        </p>

        <div className="mt-12 flex justify-center">
          <MagneticButton
            onClick={onStartJourney}
            strength={0.22}
            className="group inline-flex items-center gap-3 bg-[#F7F5F0] px-9 py-5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#211C19] transition-colors duration-200 hover:bg-[#A47C52] hover:text-[#FFFFFF] whitespace-nowrap"
          >
            <span>Start Your Franchise Journey</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
