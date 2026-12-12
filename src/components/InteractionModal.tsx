import React, { useEffect, useRef, useState } from 'react';
import { Coins, Eye, EyeOff, Gift, Heart, Lock, Sparkles, X } from 'lucide-react';
import { CharacterInteractionProfile, InteractionZoneDef } from '../data/interactions';
import { UI_TEXT } from '../data/i18n';
import { CharacterDef, Language } from '../types/game';
import { CharacterArt } from './CharacterArt';
import { soundFX } from '../utils/sound';

interface InteractionModalProps {
  character: CharacterDef;
  profile: CharacterInteractionProfile;
  affection: number;
  gold: number;
  language: Language;
  showImages: boolean;
  onTouchGain: (delta: number) => void;
  onGiftGain: (delta: number, goldCost: number) => void;
  onClose: () => void;
}

interface TouchBurst {
  id: string;
  xPct: number;
  yPct: number;
  gain: number;
}

export const InteractionModal: React.FC<InteractionModalProps> = ({
  character,
  profile,
  affection,
  gold,
  language,
  showImages,
  onTouchGain,
  onGiftGain,
  onClose,
}) => {
  const t = UI_TEXT[language].interaction;

  const highestUnlockedStage = (
    [...profile.stages].reverse().find((s) => affection >= s.minAffection)?.stage || 1
  ) as 1 | 2 | 3;

  const [viewedStage, setViewedStage] = useState<1 | 2 | 3>(highestUnlockedStage);
  const [showZones, setShowZones] = useState(false);
  const [activeZoneLabel, setActiveZoneLabel] = useState<string | null>(null);
  const [dialogue, setDialogue] = useState<string>(
    profile.introQuote[highestUnlockedStage][language]
  );
  const [reactionAnim, setReactionAnim] = useState<string>('');
  const [stageUnlockBanner, setStageUnlockBanner] = useState<string | null>(null);
  const [goldWarning, setGoldWarning] = useState(false);
  const [bursts, setBursts] = useState<TouchBurst[]>([]);

  const prevHighestRef = useRef<1 | 2 | 3>(highestUnlockedStage);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (highestUnlockedStage > prevHighestRef.current) {
      setViewedStage(highestUnlockedStage);
      const unlockedDef = profile.stages.find((s) => s.stage === highestUnlockedStage);
      setStageUnlockBanner(
        `${t.stageUnlockedToast} · ${unlockedDef ? unlockedDef.title[language] : ''}`
      );
      soundFX.playVictory();
      const timer = window.setTimeout(() => setStageUnlockBanner(null), 3200);
      prevHighestRef.current = highestUnlockedStage;
      return () => window.clearTimeout(timer);
    }
    prevHighestRef.current = highestUnlockedStage;
  }, [highestUnlockedStage, language, profile.stages, t.stageUnlockedToast]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const activeStageDef =
    profile.stages.find((s) => s.stage === viewedStage) || profile.stages[0];

  const triggerZoneReaction = (
    zone: InteractionZoneDef,
    xPct = 50,
    yPct = 50
  ) => {
    setGoldWarning(false);

    if (zone.reaction === 'happy' || zone.reaction === 'shy') {
      soundFX.playHeal();
    } else {
      soundFX.playFlip();
    }

    const lines = zone.responses[viewedStage][language];
    const pickedLine = lines[Math.floor(Math.random() * lines.length)];
    setActiveZoneLabel(zone.label[language]);
    setDialogue(pickedLine);

    const animClass =
      zone.reaction === 'flustered'
        ? 'scale-[1.03] -translate-y-0.5'
        : zone.reaction === 'shy'
        ? 'scale-[0.985] translate-y-0.5'
        : 'scale-[1.02]';
    setReactionAnim(animClass);
    window.setTimeout(() => setReactionAnim(''), 280);

    const burstId = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setBursts((prev) => [...prev, { id: burstId, xPct, yPct, gain: zone.affectionGain }]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== burstId));
    }, 850);

    onTouchGain(zone.affectionGain);
  };

  const handleGift = () => {
    if (gold < 200) {
      soundFX.playClick();
      setGoldWarning(true);
      return;
    }
    setGoldWarning(false);
    soundFX.playHeal();
    const lines = profile.giftQuotes[language];
    setActiveZoneLabel(language === 'zh' ? '星輝甜禮' : 'Sweet Gift');
    setDialogue(lines[Math.floor(Math.random() * lines.length)]);
    setReactionAnim('scale-[1.025]');
    window.setTimeout(() => setReactionAnim(''), 300);

    const burstId = `${Date.now()}_gift`;
    setBursts((prev) => [...prev, { id: burstId, xPct: 50, yPct: 35, gain: 15 }]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== burstId));
    }, 900);

    onGiftGain(15, 200);
  };

  return (
    <div
      className="fixed inset-0 z-[65] flex items-center justify-center bg-black/85 backdrop-blur-sm p-3 sm:p-5 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${character.name[language]} ${t.badgeShort}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl my-auto rounded-xl border border-rose-400/35 bg-[#14131B] p-4 sm:p-6 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3">
          <div>
            <div className="flex items-center gap-2 text-xs text-rose-300 font-medium">
              <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
              <span>{t.modalSubtitle}</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F4F1EA] mt-0.5">
              {character.name[language]} — {activeStageDef.title[language]}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/80 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
            <span>{t.closeBtn}</span>
          </button>
        </div>

        {stageUnlockBanner && (
          <div className="flex items-center gap-2 rounded-lg border border-[#E5B85B]/50 bg-[#E5B85B]/15 px-4 py-2 text-xs font-semibold text-[#F5D07A]">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{stageUnlockBanner}</span>
          </div>
        )}

        {/* Main Split: Compact Interactive Portrait + Controls/Dialogue */}
        <div className="flex flex-col md:flex-row gap-5 items-center md:items-start">
          {/* Left: Interactive Portrait with Anatomical Touch Zones */}
          <div className="flex flex-col items-center gap-2.5 shrink-0">
            <div
              ref={portraitRef}
              className="relative w-64 sm:w-72 aspect-[3/4] rounded-xl border border-rose-400/35 bg-[#0C0B10] overflow-hidden shadow-2xl select-none"
            >
              {showImages ? (
                <img
                  src={activeStageDef.imagePath}
                  alt={`${character.name[language]} ${activeStageDef.title[language]}`}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className={`w-full h-full object-cover object-top transition-transform duration-300 ${reactionAnim}`}
                />
              ) : (
                <CharacterArt
                  character={character}
                  showImage={false}
                  language={language}
                  className="w-full h-full"
                />
              )}

              {/* Subtle Vignette */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />

              {/* Interactive Anatomical Hitboxes */}
              {profile.zones.map((zone) =>
                zone.rects.map((rect, idx) => (
                  <button
                    key={`${zone.id}-${idx}`}
                    type="button"
                    aria-label={zone.label[language]}
                    onClick={(e) => {
                      const box = portraitRef.current?.getBoundingClientRect();
                      const xPct = box
                        ? Math.max(8, Math.min(92, ((e.clientX - box.left) / box.width) * 100))
                        : rect.x + rect.w / 2;
                      const yPct = box
                        ? Math.max(8, Math.min(92, ((e.clientY - box.top) / box.height) * 100))
                        : rect.y + rect.h / 2;
                      triggerZoneReaction(zone, xPct, yPct);
                    }}
                    style={{
                      left: `${rect.x}%`,
                      top: `${rect.y}%`,
                      width: `${rect.w}%`,
                      height: `${rect.h}%`,
                    }}
                    className={`group absolute cursor-pointer transition-colors focus:outline-none ${
                      showZones
                        ? 'border border-dashed border-rose-300/75 bg-rose-500/15 hover:bg-rose-500/30'
                        : 'hover:bg-white/[0.04]'
                    }`}
                  >
                    {showZones && idx === 0 && (
                      <span className="pointer-events-none inline-block rounded bg-black/75 px-1.5 py-0.5 text-[10px] font-medium text-rose-200">
                        {zone.label[language]}
                      </span>
                    )}
                  </button>
                ))
              )}

              {/* Floating Heart / Affection Bursts */}
              {bursts.map((burst) => (
                <div
                  key={burst.id}
                  style={{ left: `${burst.xPct}%`, top: `${burst.yPct}%` }}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-20 flex items-center gap-1 rounded bg-rose-600/90 px-2 py-0.5 text-[11px] font-bold text-white shadow-lg animate-bounce"
                >
                  <Heart className="w-3 h-3 fill-white" />
                  <span>+{burst.gain}</span>
                </div>
              ))}
            </div>

            {/* Zone Hint Toggle */}
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setShowZones((prev) => !prev);
              }}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                showZones
                  ? 'border-rose-400/60 bg-rose-500/15 text-rose-200'
                  : 'border-white/15 bg-white/5 text-white/70 hover:text-white'
              }`}
            >
              {showZones ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showZones ? t.hideZones : t.showZones}</span>
            </button>
          </div>

          {/* Right: Affection Progress, Stage Selector, Dialogue & Quick Zones */}
          <div className="flex-1 w-full space-y-4">
            {/* Affection Gauge */}
            <div className="rounded-lg border border-white/10 bg-[#100F16] p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-rose-300">
                  <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
                  {t.affectionLabel}
                </span>
                <span className="font-mono-num font-bold text-[#F4F1EA]">
                  {affection} / 100
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-rose-500 via-pink-400 to-[#E5B85B] transition-all duration-300"
                  style={{ width: `${Math.min(100, affection)}%` }}
                />
              </div>

              {/* 3 Stage Tabs */}
              <div className="grid grid-cols-3 gap-2 pt-1">
                {profile.stages.map((st) => {
                  const unlocked = affection >= st.minAffection;
                  const active = viewedStage === st.stage;
                  return (
                    <button
                      key={st.stage}
                      type="button"
                      disabled={!unlocked}
                      onClick={() => {
                        soundFX.playClick();
                        setViewedStage(st.stage);
                        setActiveZoneLabel(null);
                        setDialogue(profile.introQuote[st.stage][language]);
                      }}
                      className={`rounded-md border px-2 py-2 text-left transition-colors ${
                        active
                          ? 'border-[#E5B85B] bg-[#E5B85B]/15 text-[#F5D07A] cursor-pointer'
                          : unlocked
                          ? 'border-white/15 bg-white/5 text-white/80 hover:border-white/30 cursor-pointer'
                          : 'border-white/5 bg-white/[0.02] text-white/35 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-semibold">
                        <span>
                          {language === 'zh' ? `階段 ${st.stage}` : `Stage ${st.stage}`}
                        </span>
                        {!unlocked && <Lock className="w-3 h-3 shrink-0" />}
                      </div>
                      <p className="text-[10px] font-mono-num mt-0.5 opacity-80">
                        {t.stageReqLabel} {st.minAffection}+
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dialogue Box */}
            <div className="rounded-lg border border-rose-400/25 bg-[#1C1A26] p-4 space-y-2 min-h-[112px]">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#E5B85B]">
                  {character.name[language]}
                </span>
                {activeZoneLabel && (
                  <span className="rounded border border-rose-400/40 bg-rose-500/15 px-2 py-0.5 text-[11px] text-rose-200">
                    {activeZoneLabel}
                  </span>
                )}
              </div>
              <p className="text-sm text-[#F4F1EA] leading-relaxed">
                {dialogue}
              </p>
              <p className="text-[11px] text-white/45 pt-1">
                {activeStageDef.moodDesc[language]}
              </p>
            </div>

            {/* Quick Interactive Body Zones */}
            <div className="rounded-lg border border-white/10 bg-[#100F16] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-white/80">{t.quickTouchLabel}</p>
                <p className="text-[11px] text-white/45">{t.touchPrompt}</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {profile.zones.map((zone) => {
                  const firstRect = zone.rects[0];
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() =>
                        triggerZoneReaction(
                          zone,
                          firstRect.x + firstRect.w / 2,
                          firstRect.y + firstRect.h / 2
                        )
                      }
                      className="flex items-center justify-between rounded-md border border-white/15 bg-white/5 px-3 py-2 text-xs text-white/85 hover:border-rose-400/50 hover:bg-rose-500/15 transition-colors cursor-pointer"
                    >
                      <span className="truncate">{zone.label[language]}</span>
                      <span className="text-[10px] font-mono-num text-rose-300 shrink-0 ml-1">
                        +{zone.affectionGain}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Gift Action */}
            <div className="space-y-1.5">
              <button
                type="button"
                onClick={handleGift}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[#E5B85B]/45 bg-[#E5B85B]/15 px-4 py-2.5 text-xs font-semibold text-[#F5D07A] hover:bg-[#E5B85B]/25 transition-colors cursor-pointer"
              >
                <Gift className="w-4 h-4" />
                <span>{t.giftBtn}</span>
                <Coins className="w-3.5 h-3.5 ml-1" />
              </button>
              {goldWarning && (
                <p className="text-xs text-rose-400 text-center">{t.insufficientGold}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
