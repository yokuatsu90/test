import React, { useState } from 'react';
import { Swords, Sparkles, Users, SlidersHorizontal, MessageCircle, Heart, Lock } from 'lucide-react';
import { CHARACTER_MAP, CHARACTERS } from '../data/characters';
import { UI_TEXT } from '../data/i18n';
import { INTERACTION_PROFILES } from '../data/interactions';
import { PageId, SaveState } from '../types/game';
import { CharacterArt } from '../components/CharacterArt';
import { getCharacterStats } from '../utils/storage';
import { soundFX } from '../utils/sound';

interface HomePageProps {
  save: SaveState;
  onNavigate: (page: PageId) => void;
  onOpenInteraction?: (charId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ save, onNavigate, onOpenInteraction }) => {
  const lang = save.settings.language;
  const t = UI_TEXT[lang];
  const leadChar = CHARACTER_MAP[save.leadCharacterId] || CHARACTERS[0];
  const leadOwned = save.owned[leadChar.id];
  const leadStats = getCharacterStats(leadChar.id, save);

  const [quoteIdx, setQuoteIdx] = useState(0);
  const quotes = leadChar.lobbyQuotes[lang];

  const unlockedCount = Object.values(save.owned).filter((o) => o.unlocked).length;
  const pityLeft = Math.max(1, 25 - save.premiumPity);

  const handleTapLead = () => {
    soundFX.playClick();
    setQuoteIdx((prev) => (prev + 1) % quotes.length);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-6 pb-24 md:pb-12 space-y-10">
      {/* Main Hero Lobby Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Command Center & Actions */}
        <div className="lg:col-span-8 flex flex-col justify-between rounded-xl border border-white/10 bg-[#14131B] p-6 sm:p-8">
          <div className="space-y-4">
            <p className="text-xs font-medium tracking-wider text-[#E5B85B]">
              {t.home.kicker}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F1EA] leading-tight text-balance">
              {t.home.welcome}
            </h1>
            <p className="text-sm sm:text-base text-white/70 max-w-xl leading-relaxed">
              {t.home.storyDesc}
            </p>

            {/* Lead Heroine Interactive Dialogue Box */}
            <div className="mt-5 rounded-lg border border-white/10 bg-[#1C1A26] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-4 mb-2">
                <div className="text-xs text-white/60">
                  <span className="font-semibold text-[#E5B85B]">{leadChar.name[lang]}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{leadChar.title[lang]}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span className="font-mono-num">Lv.{leadOwned?.level || 1}</span>
                </div>
                <button
                  type="button"
                  onClick={handleTapLead}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5B85B] hover:text-[#F5D07A] cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{t.home.tapToInteract}</span>
                </button>
              </div>
              <p className="text-sm sm:text-base text-[#F4F1EA]/95 leading-relaxed">
                「{quotes[quoteIdx % quotes.length]}」
              </p>
              {(() => {
                const profile = INTERACTION_PROFILES[leadChar.id];
                if (!profile || !onOpenInteraction) return null;
                const unlockedInt = (leadOwned?.level || 1) >= profile.unlockLevel;
                return (
                  <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] text-white/55">
                      {unlockedInt
                        ? t.interaction.modalSubtitle
                        : t.interaction.lvRequiredHint}
                    </span>
                    <button
                      type="button"
                      disabled={!unlockedInt}
                      onClick={() => {
                        soundFX.playClick();
                        onOpenInteraction(leadChar.id);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                        unlockedInt
                          ? 'bg-rose-600 text-white hover:bg-rose-500 cursor-pointer'
                          : 'border border-white/10 bg-white/5 text-white/40 cursor-not-allowed'
                      }`}
                    >
                      {unlockedInt ? (
                        <Heart className="w-3.5 h-3.5 fill-white" />
                      ) : (
                        <Lock className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {unlockedInt ? t.interaction.buttonLabel : t.interaction.lockedLabel}
                      </span>
                    </button>
                  </div>
                );
              })()}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onNavigate('play');
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[#E11D48] px-6 py-3 text-sm font-semibold text-white hover:bg-[#BE123C] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Swords className="w-4 h-4" />
              <span>{t.home.enterBattle}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onNavigate('tavern');
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E5B85B]/40 bg-[#E5B85B]/10 px-5 py-3 text-sm font-semibold text-[#E5B85B] hover:bg-[#E5B85B]/20 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t.home.visitTavern}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onNavigate('roster');
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-[#F4F1EA] hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Users className="w-4 h-4" />
              <span>{t.home.manageSquad}</span>
            </button>
          </div>
        </div>

        {/* Right: Compact Featured Lead Heroine Card */}
        <button
          type="button"
          onClick={handleTapLead}
          className="lg:col-span-4 group flex flex-col items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#14131B] p-5 text-left hover:border-[#E5B85B]/40 transition-colors cursor-pointer"
        >
          <div className="w-40 sm:w-48 aspect-[3/4] rounded-lg border border-white/10 overflow-hidden shrink-0">
            <CharacterArt
              character={leadChar}
              showImage={save.settings.showCharacterImages}
              equippedCostumeId={leadOwned?.equippedCostumeId}
              language={lang}
              className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300"
            />
          </div>
          <div className="w-full flex items-end justify-between gap-3 border-t border-white/10 pt-3">
            <div className="min-w-0">
              <p className="text-[11px] text-[#E5B85B] font-medium">
                {t.home.leadRoleLabel}
              </p>
              <h2 className="font-display text-lg font-bold text-white truncate">
                {leadChar.name[lang]}
              </h2>
              <p className="text-xs text-white/65 truncate">
                {leadChar.rarity} · {t.roles[leadChar.role]} · {t.elements[leadChar.element]}
              </p>
            </div>
            <div className="text-right font-mono-num shrink-0">
              <p className="text-[11px] text-white/55">ATK / HP</p>
              <p className="text-xs font-semibold text-white">
                {leadStats.atk} / {leadStats.hp}
              </p>
            </div>
          </div>
        </button>
      </section>

      {/* 4-Column KPI Progress Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-lg border border-white/10 bg-[#14131B] p-5">
          <p className="text-xs text-white/55">{t.home.statsCleared}</p>
          <p className="font-mono-num text-2xl font-semibold text-[#F4F1EA] mt-1">
            {save.clearedStages.length} / 10
          </p>
        </div>
        <div className="rounded-lg border border-white/10 bg-[#14131B] p-5">
          <p className="text-xs text-white/55">{t.home.statsEndless}</p>
          <p className="font-mono-num text-2xl font-semibold text-[#E5B85B] mt-1">
            {save.endlessBestWave > 0 ? `Wave ${save.endlessBestWave}` : '—'}
          </p>
        </div>
        <div className="rounded-lg border border-white/10 bg-[#14131B] p-5">
          <p className="text-xs text-white/55">{t.home.statsHeroes}</p>
          <p className="font-mono-num text-2xl font-semibold text-[#F4F1EA] mt-1">
            {unlockedCount} / {CHARACTERS.length}
          </p>
        </div>
        <div className="rounded-lg border border-white/10 bg-[#14131B] p-5">
          <p className="text-xs text-white/55">{t.home.statsPity}</p>
          <p className="font-mono-num text-2xl font-semibold text-sky-400 mt-1">
            {pityLeft} / 25
          </p>
        </div>
      </section>

      {/* Facility Navigation Cards */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-semibold text-[#F4F1EA]">
          {t.home.quickEntriesTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { id: 'play' as PageId, title: t.nav.play, desc: t.home.storyDesc, icon: Swords, accent: 'text-rose-400' },
            { id: 'tavern' as PageId, title: t.nav.tavern, desc: t.home.tavernDesc, icon: Sparkles, accent: 'text-[#E5B85B]' },
            { id: 'roster' as PageId, title: t.nav.roster, desc: t.home.rosterDesc, icon: Users, accent: 'text-sky-400' },
            { id: 'settings' as PageId, title: t.nav.settings, desc: t.home.settingsDesc, icon: SlidersHorizontal, accent: 'text-emerald-400' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onNavigate(item.id);
                }}
                className="flex flex-col items-start justify-between rounded-xl border border-white/10 bg-[#14131B] p-5 text-left hover:border-[#E5B85B]/50 hover:bg-[#1A1824] transition-colors cursor-pointer"
              >
                <div>
                  <Icon className={`w-5 h-5 ${item.accent} mb-3`} />
                  <h3 className="text-base font-semibold text-[#F4F1EA]">{item.title}</h3>
                  <p className="text-xs text-white/60 mt-1.5 leading-relaxed">{item.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
