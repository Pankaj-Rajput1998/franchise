import { useState } from 'react';
import { ChevronDown, ChevronUp, Layers } from 'lucide-react';

export type DesignThemeId = 'legacy' | 'avantgarde' | 'modern' | 'exhibition' | 'moves';

export interface DesignThemeOption {
  id: DesignThemeId;
  num: string;
  shortLabel: string;
  fullName: string;
  accent: string;
}

export const DESIGN_THEMES: DesignThemeOption[] = [
  {
    id: 'legacy',
    num: '01',
    shortLabel: 'Legacy',
    fullName: 'Futuristic Beige & Walnut',
    accent: '#B99A62',
  },
  {
    id: 'avantgarde',
    num: '02',
    shortLabel: 'Avant-Garde',
    fullName: 'Italian Editorial Bodoni',
    accent: '#68452F',
  },
  {
    id: 'modern',
    num: '03',
    shortLabel: 'Modern',
    fullName: 'Ultra-Readable Manrope',
    accent: '#A47C52',
  },
  {
    id: 'exhibition',
    num: '04',
    shortLabel: 'Exhibition',
    fullName: 'Art of Living Architectural',
    accent: '#A47C52',
  },
  {
    id: 'moves',
    num: '05',
    shortLabel: '3D Motion',
    fullName: 'Furniture That Moves You (3D)',
    accent: '#A47C52',
  },
];

interface ThemeSwitcherProps {
  activeTheme: DesignThemeId;
  onChangeTheme: (id: DesignThemeId) => void;
}

export function ThemeSwitcher({ activeTheme, onChangeTheme }: ThemeSwitcherProps) {
  const [collapsed, setCollapsed] = useState(false);
  const current = DESIGN_THEMES.find((t) => t.id === activeTheme) ?? DESIGN_THEMES[4];

  if (collapsed) {
    return (
      <div className="fixed bottom-4 right-4 z-[80]">
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className="inline-flex items-center gap-2 rounded-full border border-[#3A322C] bg-[#211C19] px-4 py-2.5 text-xs font-bold text-[#F7F5F0] shadow-2xl transition-colors hover:border-[#B99A62]"
          aria-label="Open design theme switcher"
        >
          <Layers className="h-3.5 w-3.5 text-[#B99A62]" aria-hidden="true" />
          <span>
            {current.num} {current.shortLabel}
          </span>
          <ChevronUp className="h-3.5 w-3.5 text-[#C9C0B5]" aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-label="Client Design Theme Switcher"
      className="fixed bottom-3 left-1/2 z-[80] w-[calc(100%-1.5rem)] max-w-[780px] -translate-x-1/2 sm:bottom-5"
    >
      <div className="flex items-center gap-1.5 rounded-full border border-[#3D332B] bg-[#211C19] p-1.5 text-[#F7F5F0] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.65)]">
        <span className="hidden items-center gap-1.5 pl-3 pr-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#B99A62] md:inline-flex whitespace-nowrap shrink-0">
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Theme</span>
        </span>

        <div className="flex flex-1 items-center gap-1 overflow-x-auto no-scrollbar">
          {DESIGN_THEMES.map((theme) => {
            const isActive = theme.id === activeTheme;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => onChangeTheme(theme.id)}
                title={theme.fullName}
                aria-pressed={isActive}
                className={`flex-1 rounded-full px-3 py-2 text-center text-[11px] font-bold transition-all duration-200 whitespace-nowrap shrink-0 sm:px-3.5 sm:text-xs ${
                  isActive
                    ? 'bg-[#F7F5F0] text-[#211C19] shadow-sm'
                    : 'text-[#C9C0B5] hover:bg-[#2E2722] hover:text-[#F7F5F0]'
                }`}
              >
                <span className="mr-1 tabular-nums opacity-70">{theme.num}</span>
                <span>{theme.shortLabel}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setCollapsed(true)}
          aria-label="Minimize theme switcher"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#C9C0B5] transition-colors hover:bg-[#2E2722] hover:text-[#F7F5F0]"
        >
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
