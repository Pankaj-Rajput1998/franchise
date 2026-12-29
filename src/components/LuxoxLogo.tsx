import { LUXOX_ASSETS } from '../data/luxoxData';

interface LuxoxLogoProps {
  /** 'original' keeps burnished bronze logo for light backgrounds; 'light' renders crisp white for dark backgrounds */
  tone?: 'original' | 'light';
  className?: string;
}

export function LuxoxLogo({ tone = 'original', className = 'h-8 md:h-9' }: LuxoxLogoProps) {
  return (
    <img
      src={LUXOX_ASSETS.logo}
      alt="LUXOX — Luxury Beyond Walls"
      referrerPolicy="no-referrer"
      className={`w-auto object-contain select-none transition-all duration-300 ${
        tone === 'light' ? 'brightness-0 invert opacity-95' : ''
      } ${className}`}
    />
  );
}
