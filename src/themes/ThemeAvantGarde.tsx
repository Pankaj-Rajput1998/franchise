import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LUXOX_ASSETS } from '../data/luxoxData';
import { LuxoxLogo } from '../components/LuxoxLogo';
import { ContactSection } from '../components/ContactSection';

interface ThemeAvantGardeProps {
  onNavigate: (id: string) => void;
  onInquireTopic: (topic: string) => void;
  selectedTopic: string | null;
  onClearTopic: () => void;
  onOpenExport: () => void;
}

const CHAPTERS = [
  { num: '01', title: 'Business Opportunity', img: LUXOX_ASSETS.heroLiving, note: 'Own an iconic architectural showroom destination.' },
  { num: '02', title: 'Brand Partnership', img: LUXOX_ASSETS.brandChair, note: 'Curated collections across living, dining, and outdoor.' },
  { num: '03', title: 'Store Development', img: LUXOX_ASSETS.contemporaryInterior, note: 'Spatial concept, walnut slats, limewash, and lighting.' },
  { num: '04', title: 'Marketing Support', img: LUXOX_ASSETS.diningTable, note: 'Fashion-grade campaigns, lookbooks, and preview events.' },
  { num: '05', title: 'Operational Guidance', img: LUXOX_ASSETS.oemCraftsmanship, note: 'Material training and consultation playbooks.' },
  { num: '06', title: 'Franchise Inquiry', img: LUXOX_ASSETS.ctaDarkLounge, note: 'Confidential expansion conversation with our desk.' },
] as const;

export function ThemeAvantGarde({
  onNavigate,
  onInquireTopic,
  selectedTopic,
  onClearTopic,
  onOpenExport,
}: ThemeAvantGardeProps) {
  const [active, setActive] = useState(0);
  const current = CHAPTERS[active];

  return (
    <div className="bg-[#F2EFE8] text-[#241B17] pb-16">
      {/* Header with LUXOX Logo */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#D7CFC2]/80 bg-[#F2EFE8]/90 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-6 md:h-[74px] md:px-10">
          <button type="button" onClick={() => onNavigate('hero')} aria-label="LUXOX Home" className="shrink-0">
            <LuxoxLogo tone="original" className="h-8 md:h-9" />
          </button>
          <nav className="font-grotesk hidden md:flex items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.2em]">
            <button type="button" onClick={() => onNavigate('ag-manifesto')} className="hover:text-[#68452F]">Manifesto</button>
            <button type="button" onClick={() => onNavigate('ag-franchise')} className="hover:text-[#68452F]">Vision</button>
            <button type="button" onClick={() => onNavigate('contact')} className="hover:text-[#68452F]">Inquire</button>
          </nav>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="font-grotesk inline-flex items-center gap-1.5 bg-[#241B17] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2EFE8] hover:bg-[#68452F]"
          >
            <span>Inquire</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Italian Fashion-Magazine Hero */}
      <section id="hero" className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#F2EFE8] pt-24">
        <div className="relative mx-auto w-full max-w-[1440px] px-6 py-12 md:px-10">
          <div className="relative ml-auto aspect-[4/3] w-full overflow-hidden bg-[#241B17] lg:absolute lg:right-10 lg:top-8 lg:bottom-8 lg:aspect-auto lg:w-[58%]">
            <img src={LUXOX_ASSETS.heroLiving} alt="Luxury interior" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#241B17]/40 to-transparent" />
          </div>

          <div className="relative z-10 -mt-10 lg:mt-0 lg:max-w-[75%]">
            <p className="font-grotesk mb-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#68452F]">
              Theme 02 · Italian Avant-Garde Editorial
            </p>
            <h1 className="font-bodoni text-[clamp(3.2rem,9.5vw,8.6rem)] font-normal leading-[0.88] tracking-[-0.03em] text-[#241B17]">
              <span className="block">FURNITURE</span>
              <span className="block italic text-[#68452F] lg:pl-12">is an ART</span>
              <span className="block">FORM.</span>
            </h1>

            <div className="mt-8 flex flex-wrap items-center gap-6 lg:pl-12">
              <button
                type="button"
                onClick={() => onNavigate('ag-franchise')}
                className="font-grotesk inline-flex items-center gap-2 bg-[#241B17] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2EFE8] hover:bg-[#68452F]"
              >
                <span>Explore Exhibition</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {/* Rotating Editorial Seal */}
              <div className="relative flex h-20 w-20 items-center justify-center">
                <svg viewBox="0 0 100 100" className="lux-rotate-seal h-full w-full" aria-hidden="true">
                  <defs>
                    <path id="ag-seal" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
                  </defs>
                  <text fill="#68452F" fontSize="8.5" fontFamily="Space Grotesk, sans-serif" letterSpacing="2">
                    <textPath href="#ag-seal">LUXOX • ART OF LIVING • EST. INDIA • </textPath>
                  </text>
                </svg>
                <span className="h-2 w-2 rounded-full bg-[#68452F]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Giant Scrolling Marquee */}
      <div className="overflow-hidden border-y border-[#3D3029] bg-[#241B17] py-5 text-[#F2EFE8]">
        <div className="lux-marquee-track font-bodoni text-[clamp(2.2rem,5.5vw,5rem)] italic">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="whitespace-nowrap pr-12">
              DESIGN YOUR SPACE • BUILD YOUR FUTURE •
            </span>
          ))}
        </div>
      </div>

      {/* Manifesto Spread */}
      <section id="ag-manifesto" className="bg-[#FFFFFF] py-20 md:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-bodoni text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.95] text-[#241B17]">
              Where architecture meets <span className="italic text-[#68452F]">tactile silence.</span>
            </h2>
            <p className="font-cormorant mt-6 text-2xl leading-relaxed text-[#5C5650]">
              Solid walnut joinery, woven cane, honed travertine, and brushed bronze shaped for enduring residences.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-5 lg:col-span-6">
            <img src={LUXOX_ASSETS.diningTable} alt="Dining table" referrerPolicy="no-referrer" className="aspect-[4/5] w-full object-cover" />
            <img src={LUXOX_ASSETS.materialSamples} alt="Materials" referrerPolicy="no-referrer" className="mt-8 aspect-[4/5] w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Interactive Broadsheet Franchise Index */}
      <section id="ag-franchise" className="bg-[#F2EFE8] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <h2 className="font-bodoni mb-12 text-[clamp(2.4rem,5.5vw,5rem)] leading-[0.92] text-[#241B17]">
            TURN YOUR VISION INTO A <span className="italic text-[#68452F]">DESTINATION.</span>
          </h2>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="divide-y divide-[#241B17]/20 border-y border-[#241B17]/20 lg:col-span-7">
              {CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.num}
                  type="button"
                  onClick={() => setActive(idx)}
                  className="flex w-full items-baseline justify-between gap-4 py-6 text-left transition-colors hover:bg-white/50"
                >
                  <div className="flex items-baseline gap-6">
                    <span className={`font-bodoni text-3xl italic ${active === idx ? 'text-[#68452F]' : 'text-[#B9A17D]'}`}>
                      {ch.num}
                    </span>
                    <span className={`font-bodoni text-2xl sm:text-4xl ${active === idx ? 'italic text-[#241B17]' : 'text-[#241B17]/70'}`}>
                      {ch.title}
                    </span>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[#68452F]" aria-hidden="true" />
                </button>
              ))}
            </div>

            <motion.div
              key={current.num}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-5"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#241B17]">
                <img src={current.img} alt={current.title} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
              </div>
              <p className="font-cormorant mt-5 text-2xl text-[#241B17]">{current.note}</p>
              <button
                type="button"
                onClick={() => onInquireTopic(current.title)}
                className="font-grotesk mt-5 inline-flex items-center gap-2 bg-[#241B17] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2EFE8] hover:bg-[#68452F]"
              >
                <span>Inquire Now</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      <ContactSection selectedTopic={selectedTopic} onClearTopic={onClearTopic} />

      {/* Giant Espresso Footer with Cropped luxox Wordmark */}
      <footer className="overflow-hidden bg-[#241B17] pt-20 text-[#F2EFE8]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="flex flex-col items-start justify-between gap-8 border-b border-[#3D3029] pb-14 lg:flex-row lg:items-end">
            <div>
              <LuxoxLogo tone="light" className="mb-8 h-9" />
              <h2 className="font-bodoni text-[clamp(2.6rem,6.5vw,6.2rem)] leading-[0.9] text-[#F2EFE8]">
                LET&apos;S BUILD SOMETHING <span className="italic text-[#B9A17D]">TIMELESS.</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenExport}
              className="font-grotesk border border-[#3D3029] px-5 py-3 text-[11px] uppercase tracking-[0.18em] text-[#C2B4A1] hover:border-[#B9A17D]"
            >
              Shopify Dawn Export
            </button>
          </div>
        </div>
        <p aria-hidden="true" className="font-bodoni -mb-[0.14em] select-none text-center text-[clamp(6rem,24vw,20rem)] italic leading-[0.74] text-[#F2EFE8]/90">
          luxox
        </p>
      </footer>
    </div>
  );
}
