import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { LUXOX_ASSETS } from '../data/luxoxData';

gsap.registerPlugin(ScrollTrigger);

interface HeroCoverSectionProps {
  onScrollDown: () => void;
  onInquire: () => void;
}

export function HeroCoverSection({ onScrollDown, onInquire }: HeroCoverSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const floatPhotoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 14,
          scale: 1.09,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (floatPhotoRef.current) {
        gsap.to(floatPhotoRef.current, {
          yPercent: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#211C19] pt-20 text-[#F7F5F0]"
    >
      {/* Full-bleed luxury living room background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          ref={bgRef}
          src={LUXOX_ASSETS.heroLiving}
          alt="Full-bleed luxury architectural living room with sculptural walnut and ivory sectional sofa"
          referrerPolicy="no-referrer"
          initial={{ scale: 1.12, opacity: 0.78 }}
          animate={{ scale: 1.02, opacity: 1 }}
          transition={{ duration: 1.45, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full object-cover object-center will-change-transform"
        />
      </div>

      {/* Measured contrast scrim so giant typography pops cleanly across the frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#211C19]/88 via-[#211C19]/42 to-[#211C19]/45"
      />

      {/* Top Architectural Coordinates Bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 pt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#EAE5DC] md:px-10 lg:px-14">
        <span>The Art of Living · Exhibition 01</span>
        <span className="hidden tabular-nums sm:inline">19.0760° N · 72.8777° E</span>
      </div>

      {/* Center Magazine-Cover Asymmetrical Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 py-12 md:px-10 lg:px-14">
        {/* Massive Oversized Headline Across the Image */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-[1200px]"
        >
          <h1 className="text-[clamp(3.3rem,10.5vw,9.4rem)] font-extrabold leading-[0.88] tracking-[-0.035em] text-[#FFFFFF]">
            <span className="block">LIVE</span>
            <span className="font-serif-accent block italic font-normal leading-[0.9] text-[#EAE5DC] sm:pl-[8%]">
              BEYOND
            </span>
            <span className="block">ORDINARY.</span>
          </h1>
        </motion.div>

        {/* Second Floating Furniture Photograph overlapping main image */}
        <div
          ref={floatPhotoRef}
          className="relative z-20 mt-10 hidden w-[210px] border-2 border-[#F7F5F0] bg-[#211C19] shadow-2xl md:block lg:absolute lg:bottom-8 lg:right-20 lg:mt-0 xl:w-[245px]"
        >
          <div className="aspect-[3/4] overflow-hidden">
            <img
              src={LUXOX_ASSETS.brandChair}
              alt="Sculptural walnut and woven cane lounge chair"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="bg-[#F7F5F0] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#24211E]">
            Fig. 02 · Walnut &amp; Cane
          </div>
        </div>
      </div>

      {/* Bottom Floating Editorial Info Block + Large Circular Scroll Indicator */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-8 px-6 pb-10 md:flex-row md:items-end md:px-10 md:pb-12 lg:px-14">
        {/* Sharp solid architectural editorial plaque (no cheap glassmorphism) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-md bg-[#F7F5F0] p-6 text-[#24211E] md:p-7"
        >
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A47C52]">
            Flagship Franchise Program
          </p>
          <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#5C5650] md:text-[15px]">
            Bring Italian-inspired modern architecture and heirloom furniture experiences
            to discerning clients in your city.
          </p>
          <button
            type="button"
            onClick={onInquire}
            className="mt-4 border-b-2 border-[#24211E] pb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#24211E] transition-colors hover:border-[#A47C52] hover:text-[#A47C52]"
          >
            Request Franchise Brief
          </button>
        </motion.div>

        {/* Large Circular Scroll Indicator */}
        <button
          type="button"
          onClick={onScrollDown}
          aria-label="Scroll to explore"
          className="group inline-flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border border-[#F7F5F0]/65 text-[#F7F5F0] transition-colors duration-300 hover:border-[#A47C52] hover:bg-[#A47C52] md:h-28 md:w-28 lg:mr-36"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Scroll</span>
          <ArrowDown className="mt-1.5 h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
