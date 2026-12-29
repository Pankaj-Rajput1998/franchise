import { motion } from 'framer-motion';
import { LUXOX_ASSETS } from '../data/luxoxData';
import { ParallaxRevealImage } from './MotionPrimitives';

const JOURNEY_ITEMS = [
  {
    num: '01',
    title: 'Discover',
    text: 'Explore our furniture philosophy, architectural materials, and share your franchise interest.',
    image: LUXOX_ASSETS.materialSamples,
    alt: 'Walnut, woven cane, travertine, and bronze material samples',
  },
  {
    num: '02',
    title: 'Connect',
    text: 'Meet directly with our expansion team to align on your city, background, and vision.',
    image: LUXOX_ASSETS.brandChair,
    alt: 'Sculptural walnut and cane chair on warm travertine plinth',
  },
  {
    num: '03',
    title: 'Plan',
    text: 'Evaluate showroom location, spatial layout, lighting plan, and opening display selections.',
    image: LUXOX_ASSETS.heroLiving,
    alt: 'Sunlit architectural living space with sectional walnut sofa',
  },
  {
    num: '04',
    title: 'Build',
    text: 'Complete showroom interiors, install signature vignettes, and prepare your consulting team.',
    image: LUXOX_ASSETS.diningTable,
    alt: 'Completed walnut dining pavilion interior',
  },
  {
    num: '05',
    title: 'Launch',
    text: 'Open your doors with coordinated campaign assets and architect preview gatherings.',
    image: LUXOX_ASSETS.ctaDarkLounge,
    alt: 'Illuminated luxury furniture lounge ready for evening launch event',
  },
] as const;

export function FranchiseJourneySection() {
  return (
    <section
      id="journey"
      className="bg-[#EAE5DC] py-20 text-[#24211E] md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="mb-16 max-w-3xl border-b border-[#DBD3C6] pb-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#A47C52]">
            Franchise Journey
          </p>
          <h2 className="text-[clamp(2.4rem,4.6vw,4.1rem)] font-extrabold leading-[1.03] tracking-[-0.025em] text-[#24211E]">
            Five stages to your{' '}
            <span className="font-serif-accent italic font-normal text-[#A47C52]">
              destination.
            </span>
          </h2>
        </div>

        {/* Alternating Asymmetric Vertical Timeline */}
        <div className="space-y-20 md:space-y-28">
          {JOURNEY_ITEMS.map((item, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <motion.article
                key={item.num}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                <div
                  className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <ParallaxRevealImage
                    src={item.image}
                    alt={item.alt}
                    className="aspect-[16/10] w-full"
                  />
                </div>

                <div
                  className={`lg:col-span-6 ${reverse ? 'lg:order-1 lg:pr-10' : 'lg:order-2 lg:pl-10'}`}
                >
                  <span className="block text-[clamp(3.8rem,7vw,6.2rem)] font-extrabold tabular-nums leading-none tracking-[-0.04em] text-[#A47C52]">
                    {item.num}
                  </span>
                  <h3 className="mt-3 text-3xl font-extrabold tracking-[-0.02em] text-[#24211E] md:text-4xl">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-md text-base font-medium leading-[1.7] text-[#5C5650] md:text-lg">
                    {item.text}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
