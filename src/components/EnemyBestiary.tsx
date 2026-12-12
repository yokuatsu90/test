import React, { useEffect, useMemo, useState } from 'react';
import { Check, Crosshair, Search, Shield, Skull, Sparkles, Swords, X } from 'lucide-react';
import { ENEMY_BESTIARY_ENTRIES, EnemyBestiaryEntry } from '../data/stages';
import { UI_TEXT } from '../data/i18n';
import { SaveState } from '../types/game';
import { soundFX } from '../utils/sound';

interface EnemyBestiaryProps {
  save: SaveState;
  hideHeader?: boolean;
}

type BestiaryFilter = 'all' | 'boss' | 'tank' | 'bruiser' | 'mage' | 'assassin';

function EnemyPatternPreview({ entry }: { entry: EnemyBestiaryEntry }) {
  // Mirror dc for enemy attacks onto the 3x3 ally formation
  const hitSet = new Set(entry.pattern.map((p) => `${1 + p.dr}-${1 - p.dc}`));
  return (
    <div className="grid grid-cols-3 gap-1 w-20 h-20">
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => {
          const isCenter = r === 1 && c === 1;
          const isHit = hitSet.has(`${r}-${c}`);
          return (
            <div
              key={`${r}-${c}`}
              className={`rounded-sm border flex items-center justify-center text-[10px] font-bold ${
                isCenter
                  ? 'border-rose-400 bg-rose-500/35 text-rose-200'
                  : isHit
                  ? 'border-amber-400/70 bg-amber-500/25 text-amber-300'
                  : 'border-white/10 bg-white/5'
              }`}
            >
              {isCenter ? '★' : isHit ? '•' : ''}
            </div>
          );
        })
      )}
    </div>
  );
}

export const EnemyBestiary: React.FC<EnemyBestiaryProps> = ({ save, hideHeader = false }) => {
  const lang = save.settings.language;
  const t = UI_TEXT[lang];

  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<BestiaryFilter>('all');
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedKey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedKey(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedKey]);

  const isDefeated = (entry: EnemyBestiaryEntry) => {
    if (entry.stageId === 103) return save.endlessBestWave >= 3;
    return save.clearedStages.includes(entry.stageId);
  };

  const defeatedTotal = useMemo(
    () => ENEMY_BESTIARY_ENTRIES.filter((e) => isDefeated(e)).length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [save.clearedStages, save.endlessBestWave]
  );

  const filteredEntries = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ENEMY_BESTIARY_ENTRIES.filter((entry) => {
      const r = entry.role.toLowerCase();
      if (roleFilter === 'boss' && !entry.isBoss) return false;
      if (roleFilter === 'tank' && r !== 'tank') return false;
      if (roleFilter === 'bruiser' && r !== 'bruiser' && r !== 'vanguard') return false;
      if (roleFilter === 'mage' && r !== 'mage' && r !== 'caster') return false;
      if (roleFilter === 'assassin' && r !== 'assassin' && r !== 'ranger') return false;

      if (!q) return true;
      return (
        entry.name.zh.toLowerCase().includes(q) ||
        entry.name.en.toLowerCase().includes(q) ||
        entry.role.toLowerCase().includes(q) ||
        entry.stageCode.toLowerCase().includes(q) ||
        entry.stageName.zh.toLowerCase().includes(q) ||
        entry.stageName.en.toLowerCase().includes(q)
      );
    });
  }, [search, roleFilter]);

  const bossList = filteredEntries.filter((e) => e.isBoss);
  const regularList = filteredEntries.filter((e) => !e.isBoss);
  const selectedEntry = selectedKey
    ? ENEMY_BESTIARY_ENTRIES.find((e) => e.key === selectedKey) || null
    : null;

  const renderCard = (entry: EnemyBestiaryEntry) => {
    const cleared = isDefeated(entry);
    const active = selectedKey === entry.key;

    return (
      <button
        key={entry.key}
        type="button"
        onClick={() => {
          soundFX.playClick();
          setSelectedKey(active ? null : entry.key);
        }}
        className={`group select-none relative flex flex-col rounded-xl border overflow-hidden text-left transition-all cursor-pointer ${
          active
            ? 'border-rose-400 ring-2 ring-rose-400/45 bg-[#1E1622]'
            : entry.isBoss
            ? 'border-rose-500/35 bg-[#19131D] hover:border-rose-400/70'
            : 'border-white/10 bg-[#14131B] hover:border-white/30'
        }`}
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#100E16]">
          {save.settings.showCharacterImages ? (
            <img
              src={entry.portraitPath}
              alt={entry.name[lang]}
              referrerPolicy="no-referrer"
              draggable={false}
              className="pointer-events-none select-none w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
            />
          ) : (
            <div className="pointer-events-none w-full h-full flex items-center justify-center">
              {entry.isBoss ? (
                <Skull className="w-8 h-8 text-rose-400/75" />
              ) : (
                <Shield className="w-6 h-6 text-white/35" />
              )}
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0B10] via-transparent to-black/30" />

          <span
            className={`absolute top-2 left-2 px-1.5 py-0.5 rounded text-[10px] font-mono-num font-bold ${
              entry.isBoss
                ? 'bg-rose-600 text-white'
                : 'bg-black/75 text-[#E5B85B] border border-white/10'
            }`}
          >
            {entry.stageCode}
          </span>

          {cleared && (
            <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-emerald-500/90 text-white flex items-center justify-center">
              <Check className="w-3 h-3" />
            </span>
          )}
        </div>

        <div className="p-2.5">
          <h3 className="text-xs sm:text-sm font-semibold text-[#F4F1EA] truncate">
            {entry.name[lang]}
          </h3>
          <p className="text-[11px] text-white/55 truncate mt-0.5">
            {entry.isBoss ? 'BOSS' : entry.role} · {t.elements[entry.element]}
          </p>
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header & Progress */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        {!hideHeader && (
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F4F1EA]">
              {t.bestiary.title}
            </h2>
            <p className="text-xs sm:text-sm text-white/60 mt-1">{t.bestiary.subtitle}</p>
          </div>
        )}
        <span className="text-xs font-mono-num text-white/70">
          {t.bestiary.encounteredCount}:{' '}
          <strong className="text-[#E5B85B]">
            {defeatedTotal} / {ENEMY_BESTIARY_ENTRIES.length}
          </strong>
        </span>
      </div>

      {/* Search + Role Filter */}
      <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-white/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.bestiary.searchPlaceholder}
            className="w-full rounded-lg border border-white/15 bg-[#14131B] pl-10 pr-4 py-2 text-sm text-[#F4F1EA] placeholder:text-white/40 focus:outline-none focus:border-rose-400"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#14131B] p-1">
          {(
            [
              { id: 'all', label: t.bestiary.allRoles },
              { id: 'boss', label: t.bestiary.bossFilter },
              { id: 'tank', label: 'Tank' },
              { id: 'bruiser', label: 'Vanguard' },
              { id: 'mage', label: 'Mage' },
              { id: 'assassin', label: 'Assassin / Ranger' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                soundFX.playClick();
                setRoleFilter(tab.id);
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                roleFilter === tab.id
                  ? 'bg-rose-600 text-white font-semibold'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedEntry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
          onClick={() => setSelectedKey(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedEntry.name[lang]}
        >
          <section
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl my-auto rounded-xl border border-rose-500/45 bg-[#171521] p-5 sm:p-7 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs text-rose-400 font-medium font-mono-num">
                  {selectedEntry.isBoss ? 'BOSS' : selectedEntry.role} ·{' '}
                  {t.elements[selectedEntry.element]} · {selectedEntry.stageCode}{' '}
                  {selectedEntry.stageName[lang]}
                </p>
                <h3 className="font-display text-2xl font-bold text-[#F4F1EA] mt-0.5">
                  {selectedEntry.name[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedKey(null)}
                className="inline-flex items-center gap-1 rounded-md border border-white/15 px-3 py-1.5 text-xs text-white/75 hover:text-white cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
                <span>{t.roster.closeDetail}</span>
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
              {/* Compact Enemy Portrait */}
              <div className="w-36 sm:w-44 max-w-[180px] aspect-[3/4] shrink-0 rounded-lg overflow-hidden border border-white/10 bg-[#100E16]">
                {save.settings.showCharacterImages ? (
                  <img
                    src={selectedEntry.portraitPath}
                    alt={selectedEntry.name[lang]}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    {selectedEntry.isBoss ? (
                      <Skull className="w-10 h-10 text-rose-400" />
                    ) : (
                      <Shield className="w-8 h-8 text-white/45" />
                    )}
                  </div>
                )}
              </div>

              {/* Stats, Lore & Tactical Pattern */}
              <div className="flex-1 w-full space-y-4">
                <div className="grid grid-cols-3 gap-2.5 text-xs font-mono-num">
                  <div className="rounded-lg border border-white/10 bg-[#100F16] p-3">
                    <p className="text-white/50">{t.roster.hpLabel}</p>
                    <p className="text-base font-semibold text-emerald-400 mt-0.5">
                      {selectedEntry.hp.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-[#100F16] p-3">
                    <p className="text-white/50">{t.roster.atkLabel}</p>
                    <p className="text-base font-semibold text-rose-400 mt-0.5">
                      {selectedEntry.atk.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-[#100F16] p-3">
                    <p className="text-white/50">{t.roster.defLabel}</p>
                    <p className="text-base font-semibold text-sky-300 mt-0.5">
                      {selectedEntry.def.toLocaleString()}
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  {selectedEntry.lore[lang]}
                </p>

                <div className="flex items-start gap-4 rounded-lg border border-white/10 bg-[#100F16] p-4">
                  <div className="shrink-0">
                    <p className="text-[11px] text-white/50 mb-1.5">
                      {t.bestiary.attackPatternLabel}
                    </p>
                    <EnemyPatternPreview entry={selectedEntry} />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#E5B85B]">
                      {selectedEntry.targetMode === 'skip' ? (
                        <Crosshair className="w-3.5 h-3.5 text-rose-400" />
                      ) : (
                        <Swords className="w-3.5 h-3.5 text-[#E5B85B]" />
                      )}
                      <span>
                        {t.bestiary.targetModeLabel}:{' '}
                        {selectedEntry.targetMode === 'skip'
                          ? t.play.targetSkip
                          : t.play.targetFront}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-emerald-400 flex items-center gap-1 pt-0.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{t.bestiary.counterTipLabel}</span>
                    </p>
                    <p className="text-xs text-white/75 leading-relaxed">
                      {selectedEntry.counterTip[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-white/55 pt-1">
                  <span>
                    {t.bestiary.stageLabel}: {selectedEntry.stageCode}{' '}
                    {selectedEntry.stageName[lang]}
                  </span>
                  <span
                    className={
                      isDefeated(selectedEntry) ? 'text-emerald-400 font-semibold' : 'text-white/45'
                    }
                  >
                    {isDefeated(selectedEntry) ? t.bestiary.defeated : t.bestiary.undefeated}
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Bosses Section */}
      {bossList.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h3 className="font-display text-base sm:text-lg font-semibold text-rose-400">
              {t.bestiary.bossSection}
            </h3>
            <span className="text-xs font-mono-num text-white/55">{bossList.length}</span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
            {bossList.map(renderCard)}
          </div>
        </section>
      )}

      {/* Regular Enemies Section */}
      {regularList.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h3 className="font-display text-base sm:text-lg font-semibold text-[#F4F1EA]">
              {t.bestiary.regularSection}
            </h3>
            <span className="text-xs font-mono-num text-white/55">{regularList.length}</span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
            {regularList.map(renderCard)}
          </div>
        </section>
      )}

      {bossList.length === 0 && regularList.length === 0 && (
        <p className="text-xs text-white/50 py-6 text-center">{t.bestiary.noMatch}</p>
      )}
    </div>
  );
};
