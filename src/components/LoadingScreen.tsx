import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Swords } from 'lucide-react';
import { CharacterDef, Language } from '../types/game';
import { CharacterArt } from './CharacterArt';

interface LoadingScreenProps {
  language: Language;
  showImages: boolean;
  variant?: 'boot' | 'battle';
  leadCharacter?: CharacterDef;
  equippedCostumeId?: string | null;
  stageCode?: string;
  stageTitle?: string;
  enemyPreviewPath?: string;
  durationMs?: number;
  onComplete: () => void;
}

const LOADING_TIPS: Record<Language, string[]> = {
  zh: [
    '戰術提示：將高防禦劍士置於最前排，可為後方魔導師與神官吸收大量正面傷害。',
    '戰術提示：擁有「跳躍」特性的刺客與遊俠會繞過前排，優先狙擊敵方後排核心！',
    '戰術提示：擊退技能若將敵人撞上後方單位或場地邊界，將觸發額外的碰撞傷害。',
    '戰術提示：高級精選卡池每 25 抽必定登場 SSR 女武神，別忘了常回酒館試試手氣。',
    '戰術提示：穿戴專屬限定造型不僅能替換全新日系立繪，還會賦予額外攻擊與生命加成！',
  ],
  en: [
    'Tactical Tip: Place a durable Warrior on the front column to shield your Mages and Healers.',
    'Tactical Tip: Units with Skip targeting bypass the enemy frontline to snipe backline threats.',
    'Tactical Tip: Knocking enemies into rear units or grid walls deals bonus collision damage.',
    'Tactical Tip: The Premium Banner guarantees an SSR heroine on or before your 25th pull.',
    'Tactical Tip: Equipping an exclusive costume unlocks new artwork plus bonus ATK and HP!',
  ],
};

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  language,
  showImages,
  variant = 'boot',
  leadCharacter,
  equippedCostumeId,
  stageCode,
  stageTitle,
  enemyPreviewPath,
  durationMs = variant === 'boot' ? 1600 : 650,
  onComplete,
}) => {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);
  const [tipIndex] = useState(() => Math.floor(Math.random() * LOADING_TIPS.zh.length));
  const finishedRef = useRef(false);

  useEffect(() => {
    const start = performance.now();
    let rafId = 0;
    let doneTimeout = 0;

    const tick = (now: number) => {
      if (finishedRef.current) return;
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / durationMs);
      // Smooth ease-out curve
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        finishedRef.current = true;
        setFading(true);
        doneTimeout = window.setTimeout(onComplete, 220);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (doneTimeout) window.clearTimeout(doneTimeout);
    };
  }, [durationMs, onComplete]);

  const tip = LOADING_TIPS[language][tipIndex % LOADING_TIPS[language].length];

  const handleSkip = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setProgress(100);
    setFading(true);
    window.setTimeout(onComplete, 120);
  };

  return (
    <div
      onClick={handleSkip}
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#0C0B10] px-6 select-none cursor-pointer transition-opacity duration-200 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle Radial Atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            variant === 'battle'
              ? 'radial-gradient(circle at 50% 42%, rgba(225,29,72,0.22), transparent 62%)'
              : 'radial-gradient(circle at 50% 42%, rgba(229,184,91,0.2), transparent 62%)',
        }}
      />

      <div className="relative z-10 w-full max-w-md flex flex-col items-center text-center space-y-6">
        {/* Compact Crest / Portrait Frame */}
        {variant === 'boot' && leadCharacter ? (
          <div className="w-24 sm:w-28 aspect-[3/4] rounded-xl border border-[#E5B85B]/45 bg-[#14131B] overflow-hidden shadow-2xl">
            <CharacterArt
              character={leadCharacter}
              showImage={showImages}
              equippedCostumeId={equippedCostumeId}
              language={language}
              compact
              className="w-full h-full"
            />
          </div>
        ) : variant === 'battle' && showImages && enemyPreviewPath ? (
          <div className="w-20 sm:w-24 aspect-[3/4] rounded-xl border border-rose-500/45 bg-[#14131B] overflow-hidden shadow-2xl">
            <img
              src={enemyPreviewPath}
              alt={stageTitle || 'Battle Preview'}
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-cover object-top"
            />
          </div>
        ) : (
          <div className="w-16 h-16 rounded-full border border-[#E5B85B]/50 bg-[#E5B85B]/10 flex items-center justify-center">
            {variant === 'battle' ? (
              <Swords className="w-7 h-7 text-rose-400" />
            ) : (
              <Sparkles className="w-7 h-7 text-[#E5B85B]" />
            )}
          </div>
        )}

        {/* Title */}
        <div className="space-y-1.5">
          {variant === 'battle' ? (
            <>
              <p className="font-mono-num text-xs font-semibold tracking-widest text-rose-400">
                {stageCode} · {language === 'zh' ? '戰場部署中' : 'PREPARING BATTLEFIELD'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
                {stageTitle}
              </h2>
            </>
          ) : (
            <>
              <p className="font-display text-xs tracking-[0.28em] text-[#E5B85B]/85 uppercase">
                ASTRA VELVET
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-wider text-[#F4F1EA]">
                {language === 'zh' ? '星輝戰紀' : 'ASTRA VELVET'}
              </h1>
              <p className="text-xs text-white/55">
                {language === 'zh' ? '九宮格戰術 RPG · 冒險啟程中' : 'Tactical Grid RPG · Loading Adventure'}
              </p>
            </>
          )}
        </div>

        {/* Sleek Gold / Crimson Progress Bar */}
        <div className="w-full space-y-2">
          <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className={`h-full transition-[width] duration-75 ${
                variant === 'battle'
                  ? 'bg-gradient-to-r from-[#E11D48] to-[#E5B85B]'
                  : 'bg-gradient-to-r from-[#E5B85B] via-[#F5D07A] to-[#E11D48]'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono-num text-white/50">
            <span>{language === 'zh' ? '載入中...' : 'LOADING...'}</span>
            <span className="text-[#E5B85B] font-semibold">{progress}%</span>
          </div>
        </div>

        {/* Tactical Tip */}
        <p className="text-xs text-white/65 leading-relaxed max-w-sm rounded-lg border border-white/10 bg-[#14131B]/80 px-4 py-3">
          {tip}
        </p>

        <span className="text-[11px] text-white/35">
          {language === 'zh' ? '點擊任意處快速進入' : 'Click anywhere to continue'}
        </span>
      </div>
    </div>
  );
};
