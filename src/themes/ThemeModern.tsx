import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  FRANCHISE_BENEFITS,
  FRANCHISE_PROCESS_STEPS,
  FURNITURE_COLLECTION,
  LUXOX_ASSETS,
} from '../data/luxoxData';
import { LuxoxLogo } from '../components/LuxoxLogo';
import { ContactSection } from '../components/ContactSection';

interface ThemeModernProps {
  onNavigate: (id: string) => void;
  onInquireTopic: (topic: string) => void;
  selectedTopic: string | null;
  onClearTopic: () => void;
  onOpenExport: () => void;
}

export function ThemeModern({
  onNavigate,
  onInquireTopic,
  selectedTopic,
  onClearTopic,
  onOpenExport,
}: ThemeModernProps) {
  return (
    <div className="bg-[#F7F5F0] text-[#24211E] pb-16">
      {/* Crisp Light Header with Uploaded LUXOX Logo */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#DBD3C6] bg-[#F7F5F0]/95 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-6 md:h-[76px] md:px-10">
          <button type="button" onClick={() => onNavigate('hero')} aria-label="LUXOX Home" className="shrink-0">
            <LuxoxLogo tone="original" className="h-8 md:h-9" />
          </button>
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#24211E]">
            <button type="button" onClick={() => onNavigate('mod-brand')} className="hover:text-[#A47C52]">Brand</button>
            <button type="button" onClick={() => onNavigate('mod-collection')} className="hover:text-[#A47C52]">Collection</button>
            <button type="button" onClick={() => onNavigate('mod-franchise')} className="hover:text-[#A47C52]">Franchise</button>
            <button type="button" onClick={() => onNavigate('mod-process')} className="hover:text-[#A47C52]">Process</button>
          </nav>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#211C19] px-5 py-2.5 text-sm font-bold text-[#F7F5F0] hover:bg-[#A47C52]"
          >
            <span>Apply Now</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Split 2-Column Ultra-Readable Hero */}
      <section id="hero" className="bg-[#F7F5F0] pb-20 pt-28 md:pt-36">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#A47C52]">
              Theme 03 · Modern Readable Luxury
            </p>
            <h1 className="text-[clamp(3rem,6vw,5.4rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#24211E]">
              DESIGN YOUR{' '}
              <span className="font-serif-accent block italic font-normal text-[#A47C52]">
                WORLD.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base font-medium leading-[1.7] text-[#5C5650] md:text-lg">
              Bring exceptional furniture experiences to your city. Build your business with a brand inspired by timeless design.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('mod-franchise')}
                className="inline-flex items-center gap-2 rounded-full bg-[#211C19] px-7 py-4 text-sm font-bold text-[#F7F5F0] hover:bg-[#A47C52]"
              >
                <span>Explore Franchise</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('mod-collection')}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#24211E] px-7 py-3.5 text-sm font-bold text-[#24211E] hover:bg-[#EAE5DC]"
              >
                <span>Our Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="aspect-[4/4.2] overflow-hidden rounded-bl-2xl rounded-br-[64px] rounded-tl-[110px] rounded-tr-2xl bg-[#EAE5DC] shadow-xl">
              <img src={LUXOX_ASSETS.heroLiving} alt="Luxury living room" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
            </div>
            <div className="lux-soft-float-a absolute -left-5 top-10 hidden rounded-lg border border-[#DBD3C6] bg-[#F7F5F0] px-4 py-2 text-xs font-bold shadow-md lg:block">
              Crafted for Living
            </div>
            <div className="lux-soft-float-b absolute -right-4 top-1/2 hidden rounded-lg bg-[#211C19] px-4 py-2 text-xs font-bold text-[#F7F5F0] shadow-md lg:block">
              Premium Interiors
            </div>
            <div className="lux-soft-float-c absolute -bottom-4 left-12 hidden rounded-lg border border-[#DBD3C6] bg-[#EAE5DC] px-4 py-2 text-xs font-bold shadow-md lg:block">
              Timeless Design
            </div>
          </div>
        </div>
      </section>

      {/* Brand Section */}
      <section id="mod-brand" className="bg-[#EAE5DC] py-20 md:py-28">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="grid grid-cols-12 items-end gap-4 lg:col-span-6">
            <img src={LUXOX_ASSETS.brandChair} alt="Walnut chair" referrerPolicy="no-referrer" className="col-span-7 aspect-[3/4] w-full rounded-xl object-cover" />
            <img src={LUXOX_ASSETS.materialSamples} alt="Materials" referrerPolicy="no-referrer" className="col-span-5 mb-6 aspect-[4/4.5] w-full rounded-xl object-cover" />
          </div>
          <div className="lg:col-span-6">
            <h2 className="text-[clamp(2.2rem,4.2vw,3.8rem)] font-extrabold leading-[1.06] text-[#24211E]">
              BEAUTY LIVES IN EVERY <span className="font-serif-accent italic font-normal text-[#A47C52]">DETAIL.</span>
            </h2>
            <p className="mt-5 text-base font-medium leading-relaxed text-[#5C5650]">
              Clean Italian silhouettes paired with warm walnut, natural cane, travertine, and tactile upholstery designed for modern architectural homes.
            </p>
          </div>
        </div>
      </section>

      {/* Furniture Showcase */}
      <section id="mod-collection" className="bg-[#F7F5F0] py-20 md:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <h2 className="mb-12 text-[clamp(2.2rem,4vw,3.5rem)] font-extrabold text-[#24211E]">
            Signature <span className="font-serif-accent italic font-normal text-[#A47C52]">Collections</span>
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            {FURNITURE_COLLECTION.map((item, i) => (
              <motion.article
                key={item.id}
                onClick={() => onInquireTopic(item.title)}
                whileHover={{ y: -4 }}
                className={`group cursor-pointer ${i === 0 || i === 3 ? 'md:col-span-7' : 'md:col-span-5'}`}
              >
                <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#EAE5DC]">
                  <img src={item.image} alt={item.alt} referrerPolicy="no-referrer" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-[#A47C52]">{item.category}</p>
                <h3 className="mt-1 text-2xl font-bold text-[#24211E]">{item.title}</h3>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Franchise Section */}
      <section id="mod-franchise" className="bg-[#211C19] py-20 text-[#F7F5F0] md:py-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <h2 className="mb-12 text-[clamp(2.3rem,4.5vw,4rem)] font-extrabold">
            YOUR AMBITION. OUR <span className="font-serif-accent italic font-normal text-[#A47C52]">EXPERTISE.</span>
          </h2>
          <div className="divide-y divide-[#3A322C] border-y border-[#3A322C]">
            {FRANCHISE_BENEFITS.map((b) => (
              <button
                key={b.number}
                type="button"
                onClick={() => onInquireTopic(b.title)}
                className="grid w-full grid-cols-1 gap-3 py-7 text-left hover:bg-[#2B2521] md:grid-cols-12 md:items-baseline md:px-4"
              >
                <span className="text-3xl font-extrabold text-[#A47C52] md:col-span-2">{b.number}</span>
                <span className="text-2xl font-bold md:col-span-4">{b.title}</span>
                <span className="text-sm text-[#C9C0B5] md:col-span-6">{b.description}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Immersive Showroom Banner */}
      <section className="relative flex min-h-[60svh] items-center justify-center overflow-hidden bg-[#211C19] text-center text-[#FFFFFF]">
        <img src={LUXOX_ASSETS.contemporaryInterior} alt="Showroom" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div className="relative z-10 max-w-3xl px-6">
          <h2 className="text-[clamp(2.4rem,5vw,4.5rem)] font-extrabold leading-tight">
            EXPERIENCE DESIGN <span className="font-serif-accent italic font-normal text-[#EAE5DC]">DIFFERENTLY.</span>
          </h2>
        </div>
      </section>

      {/* 5-Step Horizontal Process */}
      <section id="mod-process" className="bg-[#EAE5DC] py-20">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <h2 className="mb-10 text-4xl font-extrabold text-[#24211E]">Franchise Process</h2>
          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {FRANCHISE_PROCESS_STEPS.map((st) => (
              <li key={st.number} className="border-t-2 border-[#A47C52] pt-5">
                <span className="text-5xl font-extrabold tabular-nums text-[#A47C52]">{st.number}</span>
                <h3 className="mt-3 text-xl font-bold text-[#24211E]">{st.title}</h3>
                <p className="mt-2 text-sm text-[#5C5650]">{st.summary}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactSection selectedTopic={selectedTopic} onClearTopic={onClearTopic} />

      <footer className="bg-[#211C19] px-6 py-12 text-[#C9C0B5]">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <LuxoxLogo tone="light" className="h-8" />
          <div className="flex flex-wrap items-center gap-6 text-xs">
            <a href="mailto:partner@luxox.com" className="text-[#FFFFFF] hover:text-[#A47C52]">partner@luxox.com</a>
            <button type="button" onClick={onOpenExport} className="underline hover:text-[#FFFFFF]">Shopify Dawn Export</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
