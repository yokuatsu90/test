import React, { useEffect, useRef } from 'react';
import { CharacterDef, Language } from '../types/game';
import { CharacterArt } from './CharacterArt';
import { soundFX } from '../utils/sound';

interface UltimateCutInProps {
  character: CharacterDef;
  equippedCostumeId?: string | null;
  showImage: boolean;
  language: Language;
  durationMs?: number;
  onComplete: () => void;
}

export const UltimateCutIn: React.FC<UltimateCutInProps> = ({
  character,
  equippedCostumeId,
  showImage,
  language,
  durationMs = 1850,
  onComplete,
}) => {
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const completedRef = useRef(false);

  const triggerComplete = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onCompleteRef.current();
  };

  useEffect(() => {
    completedRef.current = false;
    soundFX.playUltimate();
    const timer = setTimeout(() => {
      if (!completedRef.current) {
        completedRef.current = true;
        onCompleteRef.current();
      }
    }, durationMs);
    return () => clearTimeout(timer);
  }, [character.id, equippedCostumeId, durationMs]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden bg-black/85 backdrop-blur-sm select-none"
      onClick={triggerComplete}
      role="dialog"
      aria-label={character.ultimateName[language]}
    >
      {/* Dramatic Cut-In Banner */}
      <div
        className="animate-cutin-slash relative w-full max-w-4xl h-[240px] sm:h-[300px] border-y-2 border-[#E5B85B] shadow-2xl overflow-hidden"
        style={{
          background: `linear-gradient(125deg, #0C0B10 0%, ${character.accentColor}44 48%, #14131B 100%)`,
        }}
      >
        {/* Decorative diagonal slash accent (isolated from content transform) */}
        <div
          className="pointer-events-none absolute -inset-y-12 right-16 w-72 -skew-x-12 opacity-30"
          style={{
            background: `linear-gradient(180deg, transparent, ${character.accentColor}, transparent)`,
          }}
        />

        {/* Speed lines */}
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'repeating-linear-gradient(-15deg, transparent, transparent 18px, rgba(255,255,255,0.12) 18px, rgba(255,255,255,0.12) 20px)',
          }}
        />

        <div className="relative z-10 flex h-full items-center justify-between gap-6 px-6 sm:px-12">
          {/* Left Side: Skill Calligraphy & Quote */}
          <div className="max-w-md space-y-2.5">
            <p className="text-xs font-semibold tracking-widest text-[#E5B85B] uppercase">
              {character.name[language]} · {character.title[language]}
            </p>
            <h2 className="font-display text-xl sm:text-3xl lg:text-4xl font-bold text-white drop-shadow-lg leading-tight">
              {character.ultimateName[language]}
            </h2>
            <p className="text-xs sm:text-sm text-white/85 italic leading-relaxed">
              {character.ultimateQuote[language]}
            </p>
          </div>

          {/* Right Side: Upright Un-skewed 3:4 Character Cut-In Art */}
          <div className="animate-cutin-portrait aspect-[3/4] h-[200px] sm:h-[260px] shrink-0 overflow-hidden rounded-lg border border-white/25 shadow-2xl">
            <CharacterArt
              key={`${character.id}-${equippedCostumeId || 'default'}`}
              character={character}
              showImage={showImage}
              equippedCostumeId={equippedCostumeId}
              language={language}
              className="w-full h-full"
            />
          </div>
        </div>
      </div>

      <span className="absolute bottom-6 right-8 text-xs text-white/50">
        {language === 'zh' ? '點擊任意處略過特寫' : 'Click anywhere to skip'}
      </span>
    </div>
  );
};
