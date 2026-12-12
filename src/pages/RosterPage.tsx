import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpCircle,
  Check,
  Coins,
  Crown,
  Eye,
  Heart,
  Lock,
  Search,
  Sparkles,
  Swords,
  Users,
  X,
} from 'lucide-react';
import { CHARACTER_MAP, CHARACTERS } from '../data/characters';
import { UI_TEXT } from '../data/i18n';
import { INTERACTION_PROFILES } from '../data/interactions';
import { CharacterDef, PageId, RoleType, SaveState } from '../types/game';
import { CharacterArt } from '../components/CharacterArt';
import { EnemyBestiary } from '../components/EnemyBestiary';
import { UltimateCutIn } from '../components/UltimateCutIn';
import { getCharacterStats } from '../utils/storage';
import { soundFX } from '../utils/sound';

interface RosterPageProps {
  save: SaveState;
  onToggleSquadMember: (charId: string) => void;
  onSetLead: (charId: string) => void;
  onLevelUp: (charId: string, costGold: number) => void;
  onEquipCostume: (charId: string, costumeId: string | null) => void;
  onOpenInteraction: (charId: string) => void;
  isInteractionOpen?: boolean;
  onNavigate: (page: PageId) => void;
}

function SkillPatternPreview({ char }: { char: CharacterDef }) {
  // Visualize pattern around center cell (1,1) on a 3x3 mini grid
  const hitSet = new Set(char.skillPattern.map((p) => `${1 + p.dr}-${1 + p.dc}`));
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
                  ? 'border-[#E5B85B] bg-[#E5B85B]/35 text-[#E5B85B]'
                  : isHit
                  ? char.isHealer
                    ? 'border-emerald-400/70 bg-emerald-400/25 text-emerald-300'
                    : 'border-rose-400/70 bg-rose-500/25 text-rose-300'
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

export const RosterPage: React.FC<RosterPageProps> = ({
  save,
  onToggleSquadMember,
  onSetLead,
  onLevelUp,
  onEquipCostume,
  onOpenInteraction,
  isInteractionOpen = false,
  onNavigate,
}) => {
  const lang = save.settings.language;
  const t = UI_TEXT[lang];

  const [rosterTab, setRosterTab] = useState<'allies' | 'enemies'>('allies');
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | RoleType>('all');
  const [selectedCharId, setSelectedCharId] = useState<string | null>(null);
  const [previewCostume, setPreviewCostume] = useState(false);
  const [previewUltChar, setPreviewUltChar] = useState<CharacterDef | null>(null);
  const [squadWarning, setSquadWarning] = useState(false);

  useEffect(() => {
    setPreviewCostume(false);
  }, [selectedCharId]);

  useEffect(() => {
    if (!selectedCharId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !previewUltChar && !isInteractionOpen) {
        setSelectedCharId(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCharId, previewUltChar, isInteractionOpen]);

  const filteredChars = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CHARACTERS.filter((c) => {
      if (roleFilter !== 'all' && c.role !== roleFilter) return false;
      if (!q) return true;
      return (
        c.name.zh.toLowerCase().includes(q) ||
        c.name.en.toLowerCase().includes(q) ||
        c.title.zh.toLowerCase().includes(q) ||
        c.title.en.toLowerCase().includes(q) ||
        c.skillName.zh.toLowerCase().includes(q) ||
        c.skillName.en.toLowerCase().includes(q)
      );
    });
  }, [search, roleFilter]);

  const unlockedList = filteredChars.filter((c) => save.owned[c.id]?.unlocked);
  const lockedList = filteredChars.filter((c) => !save.owned[c.id]?.unlocked);

  const selectedChar = selectedCharId ? CHARACTER_MAP[selectedCharId] : null;
  const selectedOwned = selectedChar ? save.owned[selectedChar.id] : null;
  const selectedStats = selectedChar ? getCharacterStats(selectedChar.id, save) : null;
  const inSquad = selectedChar ? save.squad.some((s) => s.characterId === selectedChar.id) : false;
  const isLead = selectedChar ? save.leadCharacterId === selectedChar.id : false;

  const levelUpCost = selectedOwned ? selectedOwned.level * 300 : 300;
  const hasCostume = selectedChar
    ? save.unlockedCostumes.includes(selectedChar.costume.id)
    : false;

  const renderShowcaseCard = (char: CharacterDef, unlocked: boolean) => {
    const owned = save.owned[char.id];
    const deployed = save.squad.some((s) => s.characterId === char.id);
    const isSelected = selectedCharId === char.id;

    return (
      <button
        key={char.id}
        type="button"
        onClick={() => {
          soundFX.playClick();
          setSquadWarning(false);
          setSelectedCharId(isSelected ? null : char.id);
        }}
        className={`group select-none relative flex flex-col rounded-xl border overflow-hidden text-left transition-all cursor-pointer ${
          isSelected
            ? 'border-[#E5B85B] ring-2 ring-[#E5B85B]/45 bg-[#1B1926]'
            : unlocked
            ? 'border-white/10 bg-[#14131B] hover:border-white/30'
            : 'border-white/5 bg-[#100F16] opacity-75 hover:opacity-100'
        }`}
      >
        {/* Clean Card Artwork */}
        <div className="relative aspect-[3/4] w-full overflow-hidden">
          <CharacterArt
            character={char}
            showImage={save.settings.showCharacterImages}
            equippedCostumeId={owned?.equippedCostumeId}
            language={lang}
            className={`w-full h-full group-hover:scale-[1.03] transition-transform duration-300 ${
              !unlocked ? 'grayscale contrast-75 brightness-75' : ''
            }`}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0B10] via-transparent to-black/30" />

          {/* Minimal Corner Indicators only */}
          <span
            className={`absolute top-2.5 left-2.5 text-xs font-display font-bold tracking-wider ${
              char.rarity === 'SSR'
                ? 'text-[#F5C451]'
                : char.rarity === 'SR'
                ? 'text-violet-300'
                : 'text-sky-300'
            }`}
          >
            {char.rarity}
          </span>

          {!unlocked && (
            <span className="absolute top-2.5 right-2.5 text-white/70">
              <Lock className="w-4 h-4" />
            </span>
          )}

          {unlocked && deployed && (
            <span className="absolute top-2.5 right-2.5 px-1.5 py-0.5 rounded bg-[#E11D48] text-[10px] font-semibold text-white">
              {lang === 'zh' ? '出戰中' : 'IN SQUAD'}
            </span>
          )}

          {INTERACTION_PROFILES[char.id] && (
            <span className="absolute bottom-2 left-2.5 inline-flex items-center gap-1 rounded bg-black/75 px-1.5 py-0.5 text-[10px] font-medium text-rose-300">
              <Heart className="w-2.5 h-2.5 fill-rose-400 text-rose-400" />
              <span>{t.interaction.badgeShort}</span>
            </span>
          )}
        </div>

        {/* Clean Card Footer (Only Name & Quiet Metadata) */}
        <div className="p-2.5">
          <h3 className="text-xs sm:text-sm font-semibold text-[#F4F1EA] truncate">
            {char.name[lang]}
          </h3>
          <p className="text-[11px] text-white/55 truncate mt-0.5">
            {char.title[lang]}
            {unlocked ? ` · Lv.${owned.level}` : ''}
          </p>
        </div>
      </button>
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-6 pb-24 md:pb-12 space-y-7">
      {previewUltChar && (
        <UltimateCutIn
          key={`${previewUltChar.id}-${previewCostume ? 'preview' : 'equip'}`}
          character={previewUltChar}
          equippedCostumeId={
            previewCostume && previewUltChar.id === selectedCharId
              ? previewUltChar.costume.id
              : save.owned[previewUltChar.id]?.equippedCostumeId
          }
          showImage={save.settings.showCharacterImages}
          language={lang}
          onComplete={() => setPreviewUltChar(null)}
        />
      )}

      {/* Header + Sub-Tab + Search + Filter Bar */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
              {rosterTab === 'allies' ? t.roster.title : t.bestiary.title}
            </h1>
            <p className="text-xs sm:text-sm text-white/60 mt-1">
              {rosterTab === 'allies' ? t.roster.subtitle : t.bestiary.subtitle}
            </p>
          </div>

          <div className="inline-flex rounded-lg border border-white/10 bg-[#14131B] p-1 self-start">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setRosterTab('allies');
              }}
              className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                rosterTab === 'allies'
                  ? 'bg-[#E5B85B] text-[#0C0B10]'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              {t.bestiary.squadTab}
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setRosterTab('enemies');
              }}
              className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                rosterTab === 'enemies'
                  ? 'bg-rose-600 text-white'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              {t.bestiary.bestiaryTab}
            </button>
          </div>
        </div>

        {rosterTab === 'allies' && (
        <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-white/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.roster.searchPlaceholder}
              className="w-full rounded-lg border border-white/15 bg-[#14131B] pl-10 pr-4 py-2 text-sm text-[#F4F1EA] placeholder:text-white/40 focus:outline-none focus:border-[#E5B85B]"
            />
          </div>

          {/* Interactive Role Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#14131B] p-1">
            {(['all', 'warrior', 'mage', 'assassin', 'healer', 'archer'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setRoleFilter(r);
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  roleFilter === r
                    ? 'bg-[#E5B85B] text-[#0C0B10] font-semibold'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                {r === 'all' ? t.roster.allRoles : t.roles[r]}
              </button>
            ))}
          </div>
        </div>
        )}
      </div>

      {rosterTab === 'enemies' ? (
        <EnemyBestiary save={save} hideHeader />
      ) : (
        <>

      {/* Expandable Detail & Action Modal — opens cleanly in viewport center on any card click */}
      {selectedChar && selectedOwned && selectedStats && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
          onClick={() => setSelectedCharId(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedChar.name[lang]}
        >
          <section
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl my-auto rounded-xl border border-[#E5B85B]/45 bg-[#171521] p-5 sm:p-7 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs text-[#E5B85B] font-medium">
                  {selectedChar.rarity} · {t.roles[selectedChar.role]} · {t.elements[selectedChar.element]}
                </p>
                <h2 className="font-display text-2xl font-bold text-[#F4F1EA] mt-0.5">
                  {selectedChar.name[lang]} — {selectedChar.title[lang]}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCharId(null)}
                className="inline-flex items-center gap-1 rounded-md border border-white/15 px-3 py-1.5 text-xs text-white/75 hover:text-white cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
                <span>{t.roster.closeDetail}</span>
              </button>
            </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Portrait Preview */}
            <div className="lg:col-span-3 flex flex-col items-center gap-2.5">
              <div className="w-36 sm:w-44 lg:w-full max-w-[190px] aspect-[3/4] rounded-lg overflow-hidden border border-white/10">
                <CharacterArt
                  key={`${selectedChar.id}-${previewCostume ? 'preview' : 'equip'}`}
                  character={selectedChar}
                  showImage={save.settings.showCharacterImages}
                  equippedCostumeId={
                    previewCostume ? selectedChar.costume.id : selectedOwned.equippedCostumeId
                  }
                  language={lang}
                  className="w-full h-full"
                />
              </div>
              {selectedChar.costume.imagePath && (
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setPreviewCostume((p) => !p);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    previewCostume
                      ? 'border-[#E5B85B] bg-[#E5B85B]/15 text-[#E5B85B]'
                      : 'border-white/15 bg-white/5 text-white/75 hover:text-white'
                  }`}
                >
                  <Eye className="w-3 h-3" />
                  <span>
                    {previewCostume
                      ? lang === 'zh'
                        ? '顯示原裝立繪'
                        : 'Show Default'
                      : `${lang === 'zh' ? '試穿：' : 'Preview: '}${selectedChar.costume.name[lang]}`}
                  </span>
                </button>
              )}
            </div>

            {/* Stats + Skill Grid Pattern */}
            <div className="lg:col-span-5 space-y-5">
              <div className="grid grid-cols-3 gap-3 text-xs font-mono-num">
                <div className="rounded-lg border border-white/10 bg-[#100F16] p-3">
                  <p className="text-white/50">{t.roster.levelLabel}</p>
                  <p className="text-base font-semibold text-white mt-0.5">
                    Lv.{selectedOwned.level}
                  </p>
                </div>
                <div className="rounded-lg border border-white/10 bg-[#100F16] p-3">
                  <p className="text-white/50">{t.roster.awakeningLabel}</p>
                  <p className="text-base font-semibold text-[#E5B85B] mt-0.5">
                    +{selectedOwned.awakening}
                  </p>
                </div>
                <div className="rounded-lg border border-white/10 bg-[#100F16] p-3">
                  <p className="text-white/50">{t.roster.critLabel}</p>
                  <p className="text-base font-semibold text-white mt-0.5">
                    {Math.round(selectedChar.critRate * 100)}%
                  </p>
                </div>
                <div className="rounded-lg border border-white/10 bg-[#100F16] p-3">
                  <p className="text-white/50">{t.roster.hpLabel}</p>
                  <p className="text-base font-semibold text-emerald-400 mt-0.5">
                    {selectedStats.hp}
                  </p>
                </div>
                <div className="rounded-lg border border-white/10 bg-[#100F16] p-3">
                  <p className="text-white/50">{t.roster.atkLabel}</p>
                  <p className="text-base font-semibold text-rose-400 mt-0.5">
                    {selectedStats.atk}
                  </p>
                </div>
                <div className="rounded-lg border border-white/10 bg-[#100F16] p-3">
                  <p className="text-white/50">{t.roster.defLabel}</p>
                  <p className="text-base font-semibold text-sky-300 mt-0.5">
                    {selectedStats.def}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-lg border border-white/10 bg-[#100F16] p-4">
                <div className="shrink-0">
                  <p className="text-[11px] text-white/50 mb-1.5">{t.roster.skillPatternLabel}</p>
                  <SkillPatternPreview char={selectedChar} />
                </div>
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#E5B85B]">
                    {selectedChar.skillName[lang]}
                  </p>
                  <p className="text-xs text-white/75 leading-relaxed">
                    {selectedChar.skillDesc[lang]}
                  </p>
                  <p className="text-[11px] text-rose-300 pt-1">
                    ULT ({selectedChar.spCost} SP): {selectedChar.ultimateName[lang]}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Controls & Costumes */}
            <div className="lg:col-span-4 space-y-4">
              {selectedOwned.unlocked ? (
                <>
                  <div className="grid grid-cols-1 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        if (!inSquad && save.squad.length >= 4) {
                          setSquadWarning(true);
                          return;
                        }
                        setSquadWarning(false);
                        onToggleSquadMember(selectedChar.id);
                      }}
                      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold cursor-pointer transition-colors ${
                        inSquad
                          ? 'border border-rose-500/50 bg-rose-500/15 text-rose-300 hover:bg-rose-500/25'
                          : 'bg-[#E11D48] text-white hover:bg-[#BE123C]'
                      }`}
                    >
                      <Users className="w-4 h-4" />
                      <span>{inSquad ? t.roster.removeSquadBtn : t.roster.deployBtn}</span>
                    </button>

                    {squadWarning && (
                      <p className="text-xs text-rose-400">{t.roster.squadFull}</p>
                    )}

                    <button
                      type="button"
                      disabled={save.gold < levelUpCost}
                      onClick={() => {
                        soundFX.playFlip();
                        onLevelUp(selectedChar.id, levelUpCost);
                      }}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E5B85B]/45 bg-[#E5B85B]/15 px-4 py-2.5 text-xs font-semibold text-[#E5B85B] hover:bg-[#E5B85B]/25 disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowUpCircle className="w-4 h-4" />
                      <span>{t.roster.levelUpBtn}</span>
                      <span className="font-mono-num inline-flex items-center gap-1">
                        (<Coins className="w-3 h-3" /> {levelUpCost})
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={isLead}
                      onClick={() => {
                        soundFX.playClick();
                        onSetLead(selectedChar.id);
                      }}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-white hover:bg-white/10 disabled:opacity-50 cursor-pointer"
                    >
                      <Crown className="w-4 h-4 text-[#E5B85B]" />
                      <span>{isLead ? t.roster.currentLead : t.roster.setLeadBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPreviewUltChar(selectedChar)}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-white hover:bg-white/10 cursor-pointer"
                    >
                      <Swords className="w-4 h-4 text-rose-400" />
                      <span>{t.roster.previewUltimateBtn}</span>
                    </button>

                    {(() => {
                      const intProfile = INTERACTION_PROFILES[selectedChar.id];
                      if (!intProfile) return null;
                      const unlockedInt = selectedOwned.level >= intProfile.unlockLevel;
                      return (
                        <div className="space-y-1">
                          <button
                            type="button"
                            disabled={!unlockedInt}
                            onClick={() => {
                              soundFX.playClick();
                              onOpenInteraction(selectedChar.id);
                            }}
                            className={`w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors ${
                              unlockedInt
                                ? 'bg-gradient-to-r from-rose-600 to-pink-600 text-white hover:from-rose-500 hover:to-pink-500 cursor-pointer shadow-lg'
                                : 'border border-white/10 bg-white/[0.03] text-white/40 cursor-not-allowed'
                            }`}
                          >
                            {unlockedInt ? (
                              <Heart className="w-4 h-4 fill-white" />
                            ) : (
                              <Lock className="w-4 h-4" />
                            )}
                            <span>
                              {unlockedInt
                                ? t.interaction.buttonLabel
                                : `${t.interaction.lockedLabel} · Lv.${selectedOwned.level}/${intProfile.unlockLevel}`}
                            </span>
                          </button>
                          {!unlockedInt && (
                            <p className="text-[11px] text-white/45 text-center">
                              {t.interaction.lvRequiredHint}
                            </p>
                          )}
                        </div>
                      );
                    })()}
                  </div>

                  {/* Costume Selector */}
                  <div className="rounded-lg border border-white/10 bg-[#100F16] p-4 space-y-2.5">
                    <p className="text-xs font-semibold text-white/80">
                      {t.roster.costumeSection}
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          soundFX.playClick();
                          onEquipCostume(selectedChar.id, null);
                        }}
                        className={`flex items-center justify-between rounded-md border px-3 py-2 text-xs cursor-pointer ${
                          selectedOwned.equippedCostumeId === null
                            ? 'border-[#E5B85B] bg-[#E5B85B]/15 text-[#E5B85B]'
                            : 'border-white/10 text-white/70 hover:border-white/25'
                        }`}
                      >
                        <span>{t.roster.defaultOutfit}</span>
                        {selectedOwned.equippedCostumeId === null && <Check className="w-3.5 h-3.5" />}
                      </button>

                      <button
                        type="button"
                        disabled={!hasCostume}
                        onClick={() => {
                          soundFX.playClick();
                          onEquipCostume(selectedChar.id, selectedChar.costume.id);
                        }}
                        className={`flex items-center justify-between rounded-md border px-3 py-2 text-xs cursor-pointer disabled:opacity-45 ${
                          selectedOwned.equippedCostumeId === selectedChar.costume.id
                            ? 'border-[#E5B85B] bg-[#E5B85B]/15 text-[#E5B85B]'
                            : 'border-white/10 text-white/80 hover:border-white/25'
                        }`}
                      >
                        <div className="text-left">
                          <p className="font-semibold">{selectedChar.costume.name[lang]}</p>
                          <p className="text-[11px] text-white/55 font-mono-num">
                            ATK +{selectedChar.costume.atkBonusPct}% · HP +{selectedChar.costume.hpBonusPct}%
                          </p>
                        </div>
                        {selectedOwned.equippedCostumeId === selectedChar.costume.id ? (
                          <Check className="w-3.5 h-3.5 shrink-0" />
                        ) : !hasCostume ? (
                          <Lock className="w-3.5 h-3.5 shrink-0 text-white/45" />
                        ) : null}
                      </button>
                      {!hasCostume && (
                        <p className="text-[11px] text-white/45">{t.roster.costumeLocked}</p>
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-3 rounded-lg border border-white/10 bg-[#100F16] p-4">
                  <p className="text-xs text-white/70">
                    {lang === 'zh'
                      ? '此角色尚未招募，請前往酒館抽卡解鎖！'
                      : 'This heroine is not yet recruited. Summon her at the Tavern!'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setPreviewUltChar(selectedChar)}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-white hover:bg-white/10 cursor-pointer"
                  >
                    <Swords className="w-4 h-4 text-rose-400" />
                    <span>{t.roster.previewUltimateBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      onNavigate('tavern');
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#E5B85B] px-4 py-2.5 text-xs font-semibold text-[#0C0B10] hover:bg-[#F5D07A] cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{t.roster.goTavern}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
        </div>
      )}

      {/* Unlocked Heroines Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <h2 className="font-display text-lg font-semibold text-[#F4F1EA]">
            {t.roster.unlockedSection}
          </h2>
          <span className="text-xs font-mono-num text-white/55">
            {unlockedList.length}
          </span>
        </div>

        {unlockedList.length > 0 ? (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
            {unlockedList.map((c) => renderShowcaseCard(c, true))}
          </div>
        ) : (
          <p className="text-xs text-white/50 py-4">{t.roster.noMatch}</p>
        )}
      </section>

      {/* Locked Heroines Section (Separated!) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <h2 className="font-display text-lg font-semibold text-white/70">
            {t.roster.lockedSection}
          </h2>
          <span className="text-xs font-mono-num text-white/45">
            {lockedList.length}
          </span>
        </div>

        {lockedList.length > 0 ? (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
            {lockedList.map((c) => renderShowcaseCard(c, false))}
          </div>
        ) : (
          <p className="text-xs text-white/50 py-4">{t.roster.noMatch}</p>
        )}
      </section>
        </>
      )}
    </div>
  );
};
