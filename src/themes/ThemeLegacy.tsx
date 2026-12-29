import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  Compass,
  Globe2,
  GraduationCap,
  Layers,
  Megaphone,
  Palette,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { LUXOX_ASSETS } from '../data/luxoxData';
import { LuxoxLogo } from '../components/LuxoxLogo';
import { MagneticButton, TiltCard } from '../components/MotionPrimitives';
import { ContactSection } from '../components/ContactSection';

interface ThemeLegacyProps {
  onNavigate: (id: string) => void;
  onInquireTopic: (topic: string) => void;
  selectedTopic: string | null;
  onClearTopic: () => void;
  onOpenExport: () => void;
}

const LEGACY_CARDS = [
  { num: '01', title: 'Become a Franchise Partner', desc: 'Own a flagship showroom displaying architectural living and outdoor furniture.', icon: Building2 },
  { num: '02', title: 'Investment Opportunities', desc: 'Collaborate on regional showroom development and trade distribution growth.', icon: Briefcase },
  { num: '03', title: 'Business Support', desc: 'Direct partnership desk guidance on client quotes, custom finishes, and curation.', icon: Compass },
  { num: '04', title: 'Store Setup Assistance', desc: 'Spatial zoning, lighting rhythm, and warm material display architecture.', icon: Layers },
  { num: '05', title: 'Marketing Support', desc: 'Editorial photography, catalogues, launch visuals, and architect outreach.', icon: Sparkles },
  { num: '06', title: 'Training & Operations', desc: 'Hands-on material knowledge, care guidance, and consultation playbooks.', icon: GraduationCap },
] as const;

const LEGACY_STEPS = [
  { num: '01', title: 'Submit Application' },
  { num: '02', title: 'Initial Discussion' },
  { num: '03', title: 'Location Selection' },
  { num: '04', title: 'Store Development' },
  { num: '05', title: 'Launch Your Showroom' },
] as const;

export function ThemeLegacy({
  onNavigate,
  onInquireTopic,
  selectedTopic,
  onClearTopic,
  onOpenExport,
}: ThemeLegacyProps) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 90, damping: 22 });
  const smy = useSpring(my, { stiffness: 90, damping: 22 });
  const cardX = useTransform(smx, [-1, 1], [16, -16]);
  const cardY = useTransform(smy, [-1, 1], [14, -14]);

  return (
    <div className="bg-[#F6F2EB] text-[#23201D] pb-16">
      {/* Transparent Glass Header with LUXOX Logo */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-[#141312]/40 text-[#F6F2EB] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-6 md:h-[74px] md:px-10 lg:px-14">
          <button type="button" onClick={() => onNavigate('hero')} aria-label="LUXOX Home" className="shrink-0">
            <LuxoxLogo tone="light" className="h-8 md:h-9" />
          </button>
          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold uppercase tracking-[0.12em]">
            <button type="button" onClick={() => onNavigate('legacy-brand')} className="hover:text-[#B99A62] transition-colors">Brand</button>
            <button type="button" onClick={() => onNavigate('legacy-franchise')} className="hover:text-[#B99A62] transition-colors">Franchise</button>
            <button type="button" onClick={() => onNavigate('legacy-bento')} className="hover:text-[#B99A62] transition-colors">Why Us</button>
            <button type="button" onClick={() => onNavigate('legacy-process')} className="hover:text-[#B99A62] transition-colors">Process</button>
          </nav>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-1.5 rounded-sm bg-[#F6F2EB] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#141312] transition-colors hover:bg-[#B99A62]"
          >
            <span>Apply</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Section 1: Hero with 3D Floating Furniture Cards */}
      <section
        id="hero"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
          my.set(((e.clientY - r.top) / r.height) * 2 - 1);
        }}
        className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#141312] text-[#F6F2EB]"
      >
        <motion.img
          src={LUXOX_ASSETS.heroLiving}
          alt="Luxury architectural walnut furniture interior"
          referrerPolicy="no-referrer"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141312]/90 via-[#141312]/40 to-[#141312]/35" />

        {/* Floating 3D Furniture Card */}
        <motion.div
          style={{ x: cardX, y: cardY }}
          className="lux-soft-float-a absolute right-[7%] top-[20%] z-10 hidden w-[230px] border border-[#F6F2EB]/25 bg-[#141312]/55 p-2 shadow-2xl backdrop-blur-md lg:block"
        >
          <div className="aspect-[3/4] overflow-hidden">
            <img src={LUXOX_ASSETS.brandChair} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
          </div>
          <p className="pt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#EAE2D6]">
            Walnut &amp; Cane · 01
          </p>
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-20 pt-32 md:px-10 lg:px-14 lg:pb-24">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#B99A62]">
              Theme 01 · Futuristic Beige, Walnut &amp; Charcoal
            </p>
            <h1 className="font-cormorant text-[clamp(3rem,6.5vw,6rem)] font-medium leading-[0.95] text-[#FFFFFF]">
              BUILD A BUSINESS. DESIGN A LEGACY.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#EAE2D6] md:text-lg">
              Bring world-class furniture experiences to your city.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <MagneticButton
                onClick={() => onNavigate('legacy-franchise')}
                className="inline-flex items-center gap-2 rounded-sm bg-[#F6F2EB] px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#141312] transition-colors hover:bg-[#B99A62]"
              >
                <span>Explore Franchise Opportunities</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <button
                type="button"
                onClick={() => onNavigate('legacy-brand')}
                className="border-b border-[#F6F2EB]/60 pb-1 text-xs font-bold uppercase tracking-[0.14em] text-[#F6F2EB] hover:border-[#B99A62] hover:text-[#B99A62]"
              >
                Discover Our Brand
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Brand Intro */}
      <section id="legacy-brand" className="bg-[#F6F2EB] py-20 md:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12 lg:px-14">
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] overflow-hidden bg-[#EAE2D6]">
              <img src={LUXOX_ASSETS.brandChair} alt="Sculptural walnut chair" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#4E3424]">Brand Introduction</p>
            <h2 className="font-cormorant mt-3 text-[clamp(2.5rem,4.5vw,4rem)] leading-[1.02] text-[#141312]">
              Furniture shaped like quiet architecture.
            </h2>
            <p className="mt-6 text-base leading-[1.75] text-[#5C5650]">
              LUXOX blends solid walnut joinery, woven cane, natural travertine, and tailored bouclé into flagship retail galleries built for homeowners and design professionals.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: 3D Hover Tilt Franchise Cards */}
      <section id="legacy-franchise" className="bg-[#EAE2D6] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#4E3424]">Franchise Opportunity</p>
          <h2 className="font-cormorant mt-3 max-w-2xl text-[clamp(2.5rem,4.5vw,4rem)] leading-[1.02] text-[#141312]">
            Interactive 3D partnership pillars.
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {LEGACY_CARDS.map((card, i) => {
              const Icon = card.icon;
              const featured = i === 0;
              return (
                <TiltCard
                  key={card.num}
                  onClick={() => onInquireTopic(card.title)}
                  className={`flex h-full cursor-pointer flex-col justify-between border p-8 ${
                    featured
                      ? 'border-[#4E3424] bg-[#4E3424] text-[#F6F2EB]'
                      : 'border-[#D9CFC0] bg-[#F6F2EB] text-[#141312]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-bold tabular-nums tracking-[0.16em] ${featured ? 'text-[#B99A62]' : 'text-[#4E3424]'}`}>
                        {card.num}
                      </span>
                      <Icon className={`h-5 w-5 ${featured ? 'text-[#B99A62]' : 'text-[#4E3424]'}`} aria-hidden="true" />
                    </div>
                    <h3 className="font-cormorant mt-6 text-3xl leading-tight">{card.title}</h3>
                    <p className={`mt-3 text-sm leading-relaxed ${featured ? 'text-[#EAE2D6]/90' : 'text-[#5C5650]'}`}>{card.desc}</p>
                  </div>
                  <span className={`mt-8 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.14em] ${featured ? 'text-[#B99A62]' : 'text-[#4E3424]'}`}>
                    Discuss <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Bento Grid Why Partner With Us */}
      <section id="legacy-bento" className="bg-[#F6F2EB] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <h2 className="font-cormorant mb-12 text-[clamp(2.5rem,4.5vw,4rem)] leading-[1.02] text-[#141312]">
            Why Partner With Us
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
            <div className="relative min-h-[300px] overflow-hidden md:col-span-7">
              <img src={LUXOX_ASSETS.diningTable} alt="Walnut dining room" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141312]/85 via-[#141312]/25 to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-between p-8 text-[#F6F2EB]">
                <Palette className="h-5 w-5 text-[#B99A62]" aria-hidden="true" />
                <div>
                  <h3 className="font-cormorant text-3xl">Premium Product Collection</h3>
                  <p className="mt-2 text-sm text-[#EAE2D6]">Living, dining, bedroom, and outdoor wicker curated under one aesthetic.</p>
                </div>
              </div>
            </div>
            <div className="flex min-h-[300px] flex-col justify-between bg-[#4E3424] p-8 text-[#F6F2EB] md:col-span-5">
              <Award className="h-5 w-5 text-[#B99A62]" aria-hidden="true" />
              <div>
                <h3 className="font-cormorant text-3xl">Strong Brand Identity</h3>
                <p className="mt-2 text-sm text-[#EAE2D6]/85">Distinct editorial guidelines and luxury gallery presence.</p>
              </div>
            </div>
            <div className="flex flex-col justify-between bg-[#EAE2D6] p-8 md:col-span-4">
              <TrendingUp className="h-5 w-5 text-[#4E3424]" aria-hidden="true" />
              <div className="mt-10">
                <h3 className="font-cormorant text-2xl text-[#141312]">Business Growth Support</h3>
                <p className="mt-2 text-sm text-[#5C5650]">Ongoing coordination for orders and custom projects.</p>
              </div>
            </div>
            <div className="flex flex-col justify-between border border-[#D9CFC0] bg-[#FFFFFF] p-8 md:col-span-4">
              <Megaphone className="h-5 w-5 text-[#4E3424]" aria-hidden="true" />
              <div className="mt-10">
                <h3 className="font-cormorant text-2xl text-[#141312]">Marketing Assistance</h3>
                <p className="mt-2 text-sm text-[#5C5650]">Campaign photography, lookbooks, and launch tools.</p>
              </div>
            </div>
            <div className="flex flex-col justify-between bg-[#141312] p-8 text-[#F6F2EB] md:col-span-4">
              <Globe2 className="h-5 w-5 text-[#B99A62]" aria-hidden="true" />
              <div className="mt-10">
                <h3 className="font-cormorant text-2xl">Exclusive Territory Opportunities</h3>
                <p className="mt-2 text-sm text-[#C9C0B5]">Open regional conversations across major Indian cities.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: 5-Step Process Strip */}
      <section id="legacy-process" className="bg-[#EAE2D6] py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <h2 className="font-cormorant mb-10 text-4xl text-[#141312]">Franchise Process</h2>
          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {LEGACY_STEPS.map((s) => (
              <li key={s.num} className="border-t-2 border-[#4E3424] pt-4">
                <span className="font-cormorant text-4xl font-semibold text-[#4E3424]">{s.num}</span>
                <p className="mt-2 text-base font-bold text-[#141312]">{s.title}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Section 6: Dark Cinematic Final CTA */}
      <section className="relative overflow-hidden bg-[#141312] py-24 text-center text-[#F6F2EB]">
        <img src={LUXOX_ASSETS.ctaDarkLounge} alt="" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <h2 className="font-cormorant text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.98] text-[#FFFFFF]">
            YOUR CITY. YOUR BUSINESS. OUR LEGACY.
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="mt-10 inline-flex items-center gap-2 bg-[#F6F2EB] px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#141312] hover:bg-[#B99A62]"
          >
            <span>Become a Franchise Partner</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      <ContactSection selectedTopic={selectedTopic} onClearTopic={onClearTopic} />

      <footer className="bg-[#141312] px-6 py-12 text-[#C9C0B5]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <LuxoxLogo tone="light" className="h-8" />
          <div className="flex flex-wrap items-center gap-6 text-xs">
            <a href="mailto:partner@luxox.com" className="text-[#F6F2EB] hover:text-[#B99A62]">partner@luxox.com</a>
            <button type="button" onClick={onOpenExport} className="underline hover:text-[#F6F2EB]">Shopify Dawn Export</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
