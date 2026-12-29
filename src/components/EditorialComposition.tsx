import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LUXOX_ASSETS } from '../data/luxoxData';
import { ParallaxRevealImage } from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export function EditorialComposition() {
  const sectionRef = useRef<HTMLElement>(null);
  const overlapRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (overlapRef.current) {
        gsap.fromTo(
          overlapRef.current,
          { y: 40 },
          {
            y: -32,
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

      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { y: -24 },
          {
            y: 36,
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
      id="editorial"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#EAE5DC] py-20 text-[#24211E] md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Intro Editorial Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#DBD3C6] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A47C52]">
              Editorial Composition · 01
            </p>
            <h2 className="mt-2 text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-tight tracking-[-0.025em] text-[#24211E]">
              Architecture shaped for{' '}
              <span className="font-serif-accent italic font-normal text-[#A47C52]">
                quiet living.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm font-medium leading-relaxed text-[#5C5650]">
            Unexpected proportions, raw mineral textures, and warm solid walnut brought
            together across living, material, and dining studies.
          </p>
        </div>

        {/* Non-Grid Artistic 3-Photo Composition */}
        <div className="relative flex flex-col gap-12 lg:block lg:min-h-[680px]">
          {/* Massive Primary Image (65% width) */}
          <div className="relative z-10 w-full lg:w-[65%]">
            <ParallaxRevealImage
              src={LUXOX_ASSETS.luxurySofa}
              alt="Iconic low-profile modular ivory boucle sofa resting on a dark walnut plinth"
              className="aspect-[16/10] w-full"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#A47C52]">
                01 / Living Architecture
              </span>
              <span className="text-sm font-semibold text-[#24211E]">
                Modular Bouclé &amp; Solid Walnut Plinth
              </span>
            </div>
          </div>

          {/* Small Overlapping Image on Bottom Left Edge */}
          <div
            ref={overlapRef}
            className="relative z-20 w-full max-w-[300px] border-4 border-[#EAE5DC] bg-[#F7F5F0] shadow-xl lg:absolute lg:bottom-4 lg:left-[8%] lg:w-[260px]"
          >
            <ParallaxRevealImage
              src={LUXOX_ASSETS.materialSamples}
              alt="Macro study of oiled walnut, woven cane, honed travertine, brushed bronze, and cream linen"
              delay={0.14}
              className="aspect-[4/3] w-full"
            />
            <div className="p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A47C52]">
                Material Library
              </p>
              <p className="mt-1 text-xs font-medium leading-relaxed text-[#5C5650]">
                Walnut, cane, honed stone, and brushed bronze paired for lasting patina.
              </p>
            </div>
          </div>

          {/* Vertical Portrait-Style Image in Offset Right Space */}
          <div
            ref={portraitRef}
            className="relative z-10 ml-auto w-full max-w-[380px] lg:absolute lg:right-0 lg:top-[8%] lg:w-[29%]"
          >
            <ParallaxRevealImage
              src={LUXOX_ASSETS.modernBedroom}
              alt="Calm modern bedroom suite with warm upholstered bed and floating walnut nightstands"
              delay={0.22}
              className="aspect-[3/4] w-full"
            />
            <div className="mt-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#A47C52]">
                02 / Private Sanctuary
              </p>
              <p className="mt-1 text-sm font-medium leading-relaxed text-[#5C5650]">
                Softly tailored linen suites framed in architectural daylight and warm sconces.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
