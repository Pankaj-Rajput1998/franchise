import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function TypographicTransition() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineOneRef = useRef<HTMLParagraphElement>(null);
  const lineTwoRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (lineOneRef.current) {
        gsap.fromTo(
          lineOneRef.current,
          { xPercent: -4 },
          {
            xPercent: 4,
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

      if (lineTwoRef.current) {
        gsap.fromTo(
          lineTwoRef.current,
          { xPercent: 4 },
          {
            xPercent: -4,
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
      className="overflow-hidden bg-[#F7F5F0] py-24 text-[#24211E] md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <h2 className="text-center text-[clamp(2.6rem,7.8vw,7.2rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.035em] text-[#24211E]">
          <span ref={lineOneRef} className="block will-change-transform">
            WE DON&apos;T JUST
          </span>
          <span ref={lineTwoRef} className="block will-change-transform text-[#A47C52]">
            MAKE FURNITURE.
          </span>
        </h2>

        <p className="font-serif-accent mx-auto mt-10 max-w-2xl text-center text-2xl italic leading-snug text-[#5C5650] md:mt-14 md:text-4xl">
          We create spaces that become part of your story.
        </p>
      </div>
    </section>
  );
}
