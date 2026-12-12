import React from 'react';
import { Coins, Gem, Swords } from 'lucide-react';
import { Language, PageId } from '../types/game';
import { UI_TEXT } from '../data/i18n';
import { soundFX } from '../utils/sound';

interface TopNavProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  gold: number;
  diamonds: number;
  language: Language;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentPage,
  onNavigate,
  gold,
  diamonds,
  language,
}) => {
  const t = UI_TEXT[language];
  const pages: Array<{ id: PageId; label: string }> = [
    { id: 'home', label: t.nav.home },
    { id: 'play', label: t.nav.play },
    { id: 'roster', label: t.nav.roster },
    { id: 'tavern', label: t.nav.tavern },
    { id: 'settings', label: t.nav.settings },
  ];

  const handleNav = (page: PageId) => {
    soundFX.playClick();
    onNavigate(page);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0C0B10]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 py-3.5">
          {/* Zone 1: Brand Title */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="font-display text-lg sm:text-xl font-bold tracking-wider text-[#E5B85B] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#F5D07A] transition-colors"
          >
            {t.brand}
          </button>

          {/* Zone 2: 5 Single-Line Navigation Links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
            {pages.map((p) => {
              const active = currentPage === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleNav(p.id)}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'text-[#F4F1EA]'
                      : 'text-white/60 hover:text-[#F4F1EA]'
                  }`}
                >
                  {p.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#E5B85B]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Currencies + Primary Action */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="flex items-center gap-3 text-xs sm:text-sm font-mono-num text-[#F4F1EA]">
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <Coins className="w-4 h-4 text-[#E5B85B]" />
                <span>{gold.toLocaleString()}</span>
              </span>
              <span className="text-white/20" aria-hidden="true">/</span>
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <Gem className="w-4 h-4 text-sky-400" />
                <span>{diamonds.toLocaleString()}</span>
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleNav('play')}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-[#E11D48] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#BE123C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Swords className="w-3.5 h-3.5" />
              <span>{t.home.enterBattle}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation (compact <= 15% viewport height) */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/10 bg-[#0C0B10]/95 backdrop-blur-md grid grid-cols-5"
        aria-label="Mobile Navigation"
      >
        {pages.map((p) => {
          const active = currentPage === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => handleNav(p.id)}
              className={`py-3 text-xs font-medium text-center whitespace-nowrap truncate px-1 cursor-pointer transition-colors ${
                active ? 'text-[#E5B85B] bg-white/5' : 'text-white/60'
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </nav>
    </>
  );
};
