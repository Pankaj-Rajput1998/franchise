import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LUXOX_ASSETS } from '../data/luxoxData';

interface FranchiseEditorialSplitProps {
  onSelectPillar: (title: string) => void;
}

const FRANCHISE_PILLARS = [
  {
    num: '01',
    title: 'Franchise Partnership',
    text: 'Own a destination luxury furniture showroom aligned with modern Italian architectural sensibilities.',
  },
  {
    num: '02',
    title: 'Showroom Development',
    text: 'Spatial zoning, limewash & walnut finish guidance, lighting direction, and curated floor vignettes.',
  },
  {
    num: '03',
    title: 'Brand Support',
    text: 'Direct partnership desk assistance covering collections, bespoke specifications, and client presentations.',
  },
  {
    num: '04',
    title: 'Marketing Assistance',
    text: 'Campaign photography, lookbooks, launch event direction, and architect outreach materials.',
  },
  {
    num: '05',
    title: 'Business Growth',
    text: 'Structured onboarding, seasonal range refreshes, and long-term territory collaboration.',
  },
] as const;

export function FranchiseEditorialSplit({ onSelectPillar }: FranchiseEditorialSplitProps) {
  return (
    <section
      id="franchise"
      className="bg-[#F7F5F0] py-20 text-[#24211E] md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="mb-14 max-w-4xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#A47C52]">
            Franchise Concept
          </p>
          <h2 className="text-[clamp(2.5rem,5.4vw,4.9rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#24211E]">
            OWN THE SPACE.{' '}
            <span className="font-serif-accent block italic font-normal text-[#A47C52] sm:inline">
              BUILD THE FUTURE.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Large Architectural Showroom Photograph */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="relative aspect-[4/4.5] w-full overflow-hidden bg-[#211C19]">
              <img
                src={LUXOX_ASSETS.contemporaryInterior}
                alt="Large minimalist flagship architectural showroom with soaring walnut timber slats"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211C19]/70 via-transparent to-transparent"
              />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-[#F7F5F0]">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EAE5DC]">
                    Flagship Format
                  </p>
                  <p className="mt-1 text-xl font-bold">Architectural Gallery Concept</p>
                </div>
                <span className="text-4xl font-extrabold tabular-nums text-[#EAE5DC]/70">
                  01–05
                </span>
              </div>
            </div>
          </div>

          {/* Right Oversized Numbered Typography Rows (No Repetitive Cards) */}
          <div className="divide-y divide-[#DBD3C6] border-y border-[#DBD3C6] lg:col-span-6">
            {FRANCHISE_PILLARS.map((item, idx) => (
              <motion.button
                key={item.num}
                type="button"
                onClick={() => onSelectPillar(item.title)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group flex w-full items-start justify-between gap-6 py-8 text-left transition-colors hover:bg-[#EAE5DC]/55 md:px-4 md:py-10"
              >
                <div className="flex items-start gap-6 md:gap-8">
                  <span className="text-4xl font-extrabold tabular-nums leading-none text-[#A47C52] md:text-5xl">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-[#24211E] transition-colors group-hover:text-[#A47C52] md:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#5C5650] md:text-base">
                      {item.text}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="mt-1.5 h-5 w-5 shrink-0 text-[#24211E]/50 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#A47C52]"
                  aria-hidden="true"
                />
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
