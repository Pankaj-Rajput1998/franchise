import React, { useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

/* ── 1. Letter-by-Letter Masked Entrance Animation ────────────────────────── */
interface CharRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'span' | 'p';
  className?: string;
  immediate?: boolean;
  delay?: number;
  stagger?: number;
}

export function CharReveal({
  text,
  as = 'span',
  className = '',
  immediate = false,
  delay = 0,
  stagger = 0.024,
}: CharRevealProps) {
  const Tag = as;
  const words = text.split(' ');
  let charCounter = 0;

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
          {Array.from(word).map((ch, cIdx) => {
            const idx = charCounter++;
            return (
              <span
                key={`${ch}-${wIdx}-${cIdx}`}
                aria-hidden="true"
                className="inline-block overflow-hidden align-top pb-[0.09em] -mb-[0.09em]"
              >
                <motion.span
                  initial={{ y: '112%', rotateZ: 3, opacity: 0 }}
                  {...(immediate
                    ? { animate: { y: '0%', rotateZ: 0, opacity: 1 } }
                    : {
                        whileInView: { y: '0%', rotateZ: 0, opacity: 1 },
                        viewport: { once: true, amount: 'some' },
                      })}
                  transition={{
                    duration: 0.78,
                    delay: delay + idx * stagger,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block will-change-transform"
                >
                  {ch}
                </motion.span>
              </span>
            );
          })}
          {wIdx < words.length - 1 ? <span aria-hidden="true">&nbsp;</span> : null}
        </span>
      ))}
    </Tag>
  );
}

/* ── 2. Masked Split-Text Word Reveal ─────────────────────────────────────── */
interface SplitTextRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
  immediate?: boolean;
  stagger?: number;
}

export function SplitTextReveal({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  immediate = false,
  stagger = 0.055,
}: SplitTextRevealProps) {
  const words = text.split(' ');
  const Tag = as;

  return (
    <Tag className={className} aria-label={text}>
      <motion.span
        initial="hidden"
        {...(immediate
          ? { animate: 'visible' }
          : { whileInView: 'visible', viewport: { once: true, amount: 'some' } })}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
        }}
        className="inline"
      >
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-top pb-[0.08em] -mb-[0.08em]"
            aria-hidden="true"
          >
            <motion.span
              variants={{
                hidden: { y: '108%', opacity: 0 },
                visible: {
                  y: '0%',
                  opacity: 1,
                  transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="inline-block"
            >
              {word}
            </motion.span>
            {idx < words.length - 1 ? <span>&nbsp;</span> : null}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/* ── 3. Scroll-Velocity Reactive Giant Marquee ────────────────────────────── */
interface VelocityMarqueeProps {
  text: string;
  baseVelocity?: number;
  className?: string;
}

export function VelocityMarquee({
  text,
  baseVelocity = -1.6,
  className = '',
}: VelocityMarqueeProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 55,
    stiffness: 380,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  });
  const skewX = useTransform(smoothVelocity, [-1200, 0, 1200], [-5, 0, 5]);
  const directionFactor = useRef(1);

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 50);
    let moveBy = directionFactor.current * baseVelocity * (dt / 1000);
    const vf = velocityFactor.get();

    if (vf < 0) directionFactor.current = -1;
    else if (vf > 0) directionFactor.current = 1;

    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(vf), 4);
    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next >= 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div className="w-full overflow-hidden" aria-hidden="true">
      <motion.div
        style={{ x, skewX }}
        className={`flex w-max items-center will-change-transform ${className}`}
      >
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="whitespace-nowrap pr-10">
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ── 4. Small Rotating Circular Editorial Seal ────────────────────────────── */
interface RotatingSealProps {
  label?: string;
  size?: number;
  className?: string;
  color?: string;
  onClick?: () => void;
}

export function RotatingSeal({
  label = 'LUXOX • ART OF LIVING • FRANCHISE • ',
  size = 104,
  className = '',
  color = '#B9A17D',
  onClick,
}: RotatingSealProps) {
  const id = `lux-seal-${label.length}-${size}`;
  const Wrapper = onClick ? 'button' : 'div';

  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      aria-label={onClick ? 'Explore franchise section' : undefined}
      className={`group relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 120 120"
        className="lux-rotate-seal h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <path
            id={id}
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          fill={color}
          fontSize="9.2"
          fontFamily="Space Grotesk, sans-serif"
          letterSpacing="2.4"
        >
          <textPath href={`#${id}`} startOffset="0%">
            {label}
          </textPath>
        </text>
      </svg>
      <span
        className="absolute h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-150"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      />
    </Wrapper>
  );
}

/* ── 5. Magnetic CTA Button ───────────────────────────────────────────────── */
interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit';
  className?: string;
  strength?: number;
  cursorLabel?: string;
  disabled?: boolean;
}

export function MagneticButton({
  children,
  onClick,
  href,
  type = 'button',
  className = '',
  strength = 0.28,
  cursorLabel,
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    rawX.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    rawY.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="inline-block"
    >
      <motion.div style={{ x, y }}>
        {href ? (
          <a href={href} onClick={onClick} data-cursor={cursorLabel} className={className}>
            {children}
          </a>
        ) : (
          <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            data-cursor={cursorLabel}
            className={className}
          >
            {children}
          </button>
        )}
      </motion.div>
    </div>
  );
}

/* ── 6. 3D Perspective Tilt Card ──────────────────────────────────────────── */
interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  cursorLabel?: string;
  maxTilt?: number;
}

export function TiltCard({
  children,
  className = '',
  onClick,
  cursorLabel = 'Open',
  maxTilt = 6,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const smoothX = useSpring(px, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(py, { stiffness: 220, damping: 24 });

  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const sheenBg = useTransform(
    [smoothX, smoothY],
    ([lx, ly]) =>
      `radial-gradient(380px circle at ${(lx as number) * 100}% ${(ly as number) * 100}%, rgba(185, 161, 125, 0.16), transparent 65%)`
  );

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          px.set(0.5);
          py.set(0.5);
        }}
        onClick={onClick}
        data-cursor={cursorLabel}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`relative h-full ${className}`}
      >
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBg }}
          className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-300 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        />
        {children}
      </motion.div>
    </div>
  );
}

/* ── 7. Curtain Mask Image Reveal ─────────────────────────────────────────── */
interface ParallaxRevealImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  delay?: number;
}

export function ParallaxRevealImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0,
}: ParallaxRevealImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <motion.div
      initial={{ clipPath: 'inset(14% 0% 0% 0%)', opacity: 0.35 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 1.05, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden bg-[#241B17] ${className}`}
    >
      {!failed ? (
        <motion.img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          initial={{ scale: 1.12 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 1.35, delay, ease: [0.16, 1, 0.3, 1] }}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#241B17] p-6 text-center">
          <span className="font-bodoni text-2xl italic text-[#F2EFE8]">{alt}</span>
        </div>
      )}
    </motion.div>
  );
}
