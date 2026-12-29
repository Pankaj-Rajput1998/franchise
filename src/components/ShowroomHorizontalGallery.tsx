import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { LUXOX_ASSETS } from '../data/luxoxData';

gsap.registerPlugin(ScrollTrigger);

const GALLERY_FRAMES = [
  {
    num: '01',
    label: 'Living Gallery',
    title: 'Modular Bouclé Sofa',
    image: LUXOX_ASSETS.luxurySofa,
    alt: 'Modular ivory boucle sofa grounded on dark walnut plinth',
    sizeClass: 'w-[54vw] max-w-[740px]',
    aspectClass: 'aspect-[16/10]',
  },
  {
    num: '02',
    label: 'Dining Pavilion',
    title: 'Sculptural Walnut Table',
    image: LUXOX_ASSETS.diningTable,
    alt: 'Designer sculptural walnut dining table with ivory chairs',
    sizeClass: 'w-[34vw] max-w-[460px]',
    aspectClass: 'aspect-[3/4]',
  },
  {
    num: '03',
    label: 'Private Suite',
    title: 'Linen Platform Bed',
    image: LUXOX_ASSETS.modernBedroom,
    alt: 'Serene modern bedroom suite with warm plaster walls and walnut nightstands',
    sizeClass: 'w-[48vw] max-w-[660px]',
    aspectClass: 'aspect-[4/3]',
  },
  {
    num: '04',
    label: 'Courtyard Wing',
    title: 'Outdoor Pavilion',
    image: LUXOX_ASSETS.outdoorPavilion,
    alt: 'Architectural concrete and timber outdoor terrace pavilion with woven seating',
    sizeClass: 'w-[38vw] max-w-[520px]',
    aspectClass: 'aspect-[4/5]',
  },
  {
    num: '05',
    label: 'Artisan Atelier',
    title: 'Hand-Woven Craft',
    image: LUXOX_ASSETS.oemCraftsmanship,
    alt: 'Artisan hand-weaving natural outdoor wicker onto a bronze lounge frame',
    sizeClass: 'w-[50vw] max-w-[700px]',
    aspectClass: 'aspect-[16/10]',
  },
] as const;

export function ShowroomHorizontalGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const getDist = () => Math.max(track.scrollWidth - window.innerWidth + 112, 0);

      const tween = gsap.to(track, {
        x: () => -getDist(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getDist() + 260}`,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
            setActiveIdx(
              Math.min(
                GALLERY_FRAMES.length - 1,
                Math.floor(self.progress * GALLERY_FRAMES.length)
              )
            );
          },
        },
      });

      return () => tween.kill();
    });

    return () => mm.revert();
  }, []);

  const shiftMobile = (dir: -1 | 1) => {
    if (!mobileRef.current) return;
    mobileRef.current.scrollBy({
      left: dir * mobileRef.current.clientWidth * 0.85,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#211C19] text-[#F7F5F0]"
    >
      <div className="flex min-h-[100svh] flex-col justify-between py-20 lg:h-[100svh] lg:py-12">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-6 px-6 md:px-10 lg:flex-row lg:items-end lg:px-14">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#A47C52]">
              Showroom Gallery
            </p>
            <h2 className="text-[clamp(2.2rem,4vw,3.5rem)] font-extrabold leading-tight tracking-[-0.025em] text-[#FFFFFF]">
              Curated{' '}
              <span className="font-serif-accent italic font-normal text-[#EAE5DC]">
                Spaces
              </span>
            </h2>
          </div>

          <div className="flex items-center justify-between gap-6 lg:justify-end">
            <span className="text-sm font-bold tabular-nums text-[#EAE5DC]">
              {String(activeIdx + 1).padStart(2, '0')} / 0{GALLERY_FRAMES.length}
            </span>

            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => shiftMobile(-1)}
                aria-label="Previous gallery item"
                className="flex h-10 w-10 items-center justify-center border border-[#3A322C] text-[#F7F5F0]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => shiftMobile(1)}
                aria-label="Next gallery item"
                className="flex h-10 w-10 items-center justify-center border border-[#3A322C] text-[#F7F5F0]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop GSAP Horizontal Track with Varied Sizes & Heights */}
        <div className="mt-8 hidden w-full overflow-hidden lg:block">
          <div
            ref={trackRef}
            className="flex items-end gap-10 pl-14 pr-16 will-change-transform"
          >
            {GALLERY_FRAMES.map((frame) => (
              <article key={frame.num} className={`group shrink-0 ${frame.sizeClass}`}>
                <div className={`relative overflow-hidden bg-[#2B2521] ${frame.aspectClass}`}>
                  <img
                    src={frame.image}
                    alt={frame.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                  />
                  <span className="absolute left-4 top-4 bg-[#211C19]/85 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F7F5F0]">
                    {frame.num} · {frame.label}
                  </span>
                </div>
                <div className="mt-3 flex items-baseline justify-between border-t border-[#3A322C] pt-3">
                  <h3 className="text-xl font-bold text-[#F7F5F0]">{frame.title}</h3>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A47C52]">
                    {frame.label}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet Snap Track */}
        <div
          ref={mobileRef}
          onScroll={(e) => {
            const el = e.currentTarget;
            const slideW = el.clientWidth * 0.85;
            setActiveIdx(
              Math.min(
                GALLERY_FRAMES.length - 1,
                Math.max(0, Math.round(el.scrollLeft / Math.max(slideW, 1)))
              )
            );
          }}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2 md:px-10 lg:hidden"
        >
          {GALLERY_FRAMES.map((frame) => (
            <article key={frame.num} className="w-[84vw] shrink-0 snap-center sm:w-[68vw]">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#2B2521]">
                <img
                  src={frame.image}
                  alt={frame.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-3 top-3 bg-[#211C19]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F7F5F0]">
                  {frame.num} · {frame.label}
                </span>
              </div>
              <h3 className="mt-3 text-xl font-bold text-[#F7F5F0]">{frame.title}</h3>
            </article>
          ))}
        </div>

        {/* Progress Indicator */}
        <div className="mx-auto mt-8 w-full max-w-[1440px] px-6 md:px-10 lg:mt-4 lg:px-14">
          <div className="relative h-[2px] w-full bg-[#3A322C]">
            <div
              ref={progressRef}
              className="absolute inset-y-0 left-0 w-full origin-left bg-[#A47C52]"
              style={{ transform: `scaleX(${(activeIdx + 1) / GALLERY_FRAMES.length})` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
