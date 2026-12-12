import React, { useEffect, useState } from 'react';
import { Flame, Snowflake, Wind, Sun, Moon, Shield, Sparkles, Crosshair, Swords, Heart } from 'lucide-react';
import { CharacterDef, Language } from '../types/game';

interface CharacterArtProps {
  character: CharacterDef;
  showImage: boolean;
  equippedCostumeId?: string | null;
  language: Language;
  className?: string;
  compact?: boolean;
}

const ELEMENT_ICON_MAP = {
  fire: Flame,
  water: Snowflake,
  wind: Wind,
  light: Sun,
  dark: Moon,
};

const ROLE_ICON_MAP = {
  warrior: Swords,
  mage: Sparkles,
  assassin: Crosshair,
  healer: Heart,
  archer: Crosshair,
};

function BespokeAnimePortrait({
  variant,
  accent,
  costumeActive,
}: {
  variant: CharacterDef['svgVariant'];
  accent: string;
  costumeActive: boolean;
}) {
  // Bespoke cel-shaded Japanese anime bust portraits for heroines 6-10
  const configs = {
    beatrice: {
      bg1: '#0C1E35',
      bg2: '#163B5C',
      hair: '#CFE8FF',
      hairShadow: '#7AB4E8',
      eye: '#0EA5E9',
      outfit: '#1E293B',
      trim: '#38BDF8',
      accessory: 'crown',
    },
    lilith: {
      bg1: '#230820',
      bg2: '#4A123C',
      hair: '#2D102C',
      hairShadow: '#160516',
      eye: '#F43F5E',
      outfit: '#4C0519',
      trim: '#F472B6',
      accessory: 'horns',
    },
    yuki: {
      bg1: '#0A222E',
      bg2: '#134E5E',
      hair: '#F8FAFC',
      hairShadow: '#CBD5E1',
      eye: '#06B6D4',
      outfit: '#FFFFFF',
      trim: '#22D3EE',
      accessory: 'foxears',
    },
    valeria: {
      bg1: '#24180B',
      bg2: '#4B2F14',
      hair: '#D97706',
      hairShadow: '#92400E',
      eye: '#F59E0B',
      outfit: '#334155',
      trim: '#FBBF24',
      accessory: 'rose',
    },
    mina: {
      bg1: '#2A120B',
      bg2: '#5B2012',
      hair: '#FB7185',
      hairShadow: '#BE123C',
      eye: '#FB923C',
      outfit: '#18181B',
      trim: '#F97316',
      accessory: 'starclip',
    },
  };

  const c = configs[variant];

  return (
    <svg
      viewBox="0 0 300 400"
      className="w-full h-full object-cover"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`bg-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c.bg1} />
          <stop offset="100%" stopColor={c.bg2} />
        </linearGradient>
        <radialGradient id={`glow-${variant}`} cx="50%" cy="38%" r="55%">
          <stop offset="0%" stopColor={costumeActive ? '#F5C451' : accent} stopOpacity="0.45" />
          <stop offset="100%" stopColor={c.bg1} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`skin-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE8DB" />
          <stop offset="100%" stopColor="#F5CBB8" />
        </linearGradient>
      </defs>

      <rect width="300" height="400" fill={`url(#bg-${variant})`} />
      <rect width="300" height="400" fill={`url(#glow-${variant})`} />

      {/* Decorative arcane circle */}
      <circle cx="150" cy="155" r="108" fill="none" stroke={c.trim} strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="6 6" />
      <circle cx="150" cy="155" r="88" fill="none" stroke={c.trim} strokeOpacity="0.16" strokeWidth="1" />

      {/* Back Hair Silhouette */}
      <path
        d="M78,135 C68,200 62,275 82,350 L218,350 C238,275 232,200 222,135 C215,72 185,48 150,48 C115,48 85,72 78,135 Z"
        fill={c.hairShadow}
      />

      {/* Accessories behind head */}
      {c.accessory === 'foxears' && (
        <g>
          <path d="M90,92 L70,35 L122,68 Z" fill={c.hair} stroke={c.hairShadow} strokeWidth="2" />
          <path d="M88,83 L78,49 L111,70 Z" fill="#FDA4AF" opacity="0.7" />
          <path d="M210,92 L230,35 L178,68 Z" fill={c.hair} stroke={c.hairShadow} strokeWidth="2" />
          <path d="M212,83 L222,49 L189,70 Z" fill="#FDA4AF" opacity="0.7" />
          {/* Fluffy tails */}
          <path d="M40,390 C15,310 45,250 85,295 C70,340 75,380 80,400 Z" fill={c.hair} opacity="0.9" />
          <path d="M260,390 C285,310 255,250 215,295 C230,340 225,380 220,400 Z" fill={c.hair} opacity="0.9" />
        </g>
      )}
      {c.accessory === 'horns' && (
        <g>
          <path d="M96,88 C74,64 72,38 92,28 C84,48 94,68 112,78 Z" fill="#9F1239" stroke="#F472B6" strokeWidth="1.5" />
          <path d="M204,88 C226,64 228,38 208,28 C216,48 206,68 188,78 Z" fill="#9F1239" stroke="#F472B6" strokeWidth="1.5" />
        </g>
      )}

      {/* Shoulders & Elegant Outfit */}
      <path
        d="M84,265 C98,242 126,232 150,232 C174,232 202,242 216,265 L245,400 L55,400 Z"
        fill={costumeActive ? '#2A183B' : c.outfit}
      />
      {/* Neck & Collarbone */}
      <path d="M134,195 L134,242 Q150,256 166,242 L166,195 Z" fill={`url(#skin-${variant})`} />
      <path d="M108,262 Q150,294 192,262 L176,242 Q150,258 124,242 Z" fill={`url(#skin-${variant})`} />

      {/* Outfit Trim & Corset Details */}
      <path d="M108,262 Q150,294 192,262" fill="none" stroke={costumeActive ? '#F5C451' : c.trim} strokeWidth="3.5" />
      <path d="M122,282 L150,350 L178,282" fill="none" stroke={costumeActive ? '#F5C451' : c.trim} strokeWidth="2" opacity="0.85" />
      <polygon points="150,278 158,290 150,302 142,290" fill={c.trim} />

      {/* Anime Face */}
      <path
        d="M103,128 C103,94 124,78 150,78 C176,78 197,94 197,128 C197,164 176,198 150,204 C124,198 103,164 103,128 Z"
        fill={`url(#skin-${variant})`}
      />

      {/* Blush */}
      <ellipse cx="122" cy="158" rx="9" ry="4.5" fill="#FB7185" opacity="0.32" />
      <ellipse cx="178" cy="158" rx="9" ry="4.5" fill="#FB7185" opacity="0.32" />

      {/* Expressive Anime Eyes */}
      <g>
        {/* Left eye */}
        <ellipse cx="127" cy="142" rx="12" ry="13" fill="#FFFFFF" />
        <ellipse cx="128" cy="143" rx="8.5" ry="10.5" fill={c.eye} />
        <ellipse cx="128" cy="145" rx="4.5" ry="5.5" fill="#0F172A" />
        <circle cx="124" cy="138" r="3.2" fill="#FFFFFF" />
        <circle cx="132" cy="148" r="1.6" fill="#FFFFFF" />
        <path d="M113,136 Q127,126 140,136" fill="none" stroke="#1E1B24" strokeWidth="3" strokeLinecap="round" />

        {/* Right eye */}
        <ellipse cx="173" cy="142" rx="12" ry="13" fill="#FFFFFF" />
        <ellipse cx="172" cy="143" rx="8.5" ry="10.5" fill={c.eye} />
        <ellipse cx="172" cy="145" rx="4.5" ry="5.5" fill="#0F172A" />
        <circle cx="168" cy="138" r="3.2" fill="#FFFFFF" />
        <circle cx="176" cy="148" r="1.6" fill="#FFFFFF" />
        <path d="M160,136 Q173,126 187,136" fill="none" stroke="#1E1B24" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Delicate Nose & Charming Smile */}
      <path d="M149,156 L147,162" stroke="#D99B84" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M141,175 Q150,182 159,174" fill="none" stroke="#BE6A5E" strokeWidth="2.2" strokeLinecap="round" />

      {/* Front Hair Bangs & Side Locks */}
      <path
        d="M95,134 C94,85 118,54 150,54 C182,54 206,85 205,134 C202,108 192,98 182,126 C178,105 166,94 152,124 C146,100 132,96 122,126 C112,98 102,108 95,134 Z"
        fill={c.hair}
      />
      <path d="M95,126 C88,175 90,235 104,275 C112,240 112,185 106,135 Z" fill={c.hair} />
      <path d="M205,126 C212,175 210,235 196,275 C188,240 188,185 194,135 Z" fill={c.hair} />

      {/* Head Accessories */}
      {c.accessory === 'crown' && (
        <polygon points="128,62 138,44 150,56 162,44 172,62" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.5" />
      )}
      {c.accessory === 'rose' && (
        <circle cx="192" cy="96" r="11" fill="#E11D48" stroke="#FBBF24" strokeWidth="2" />
      )}
      {c.accessory === 'starclip' && (
        <polygon points="186,84 190,94 200,94 192,100 195,110 186,104 177,110 180,100 172,94 182,94" fill="#FBBF24" />
      )}

      {/* Weapon / Signature Motif Edge */}
      {variant === 'beatrice' && (
        <line x1="242" y1="75" x2="205" y2="365" stroke="#BAE6FD" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
      )}
      {variant === 'mina' && (
        <g opacity="0.9">
          <rect x="44" y="255" width="32" height="10" rx="2" fill="#F97316" transform="rotate(-24 44 255)" />
          <rect x="224" y="255" width="32" height="10" rx="2" fill="#F97316" transform="rotate(24 224 255)" />
        </g>
      )}
    </svg>
  );
}

export const CharacterArt: React.FC<CharacterArtProps> = ({
  character,
  showImage,
  equippedCostumeId,
  language,
  className = '',
  compact = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const costumeActive = equippedCostumeId === character.costume.id;
  const ElementIcon = ELEMENT_ICON_MAP[character.element];
  const RoleIcon = ROLE_ICON_MAP[character.role] || Shield;

  // Minimalist Emblem Mode when user turns off character images in Settings
  if (!showImage) {
    return (
      <div
        className={`pointer-events-none select-none relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#1D1B28] to-[#111018] ${className}`}
      >
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center border border-white/15 mb-1.5"
          style={{ backgroundColor: `${character.accentColor}22`, borderColor: `${character.accentColor}66` }}
        >
          <RoleIcon className="w-5 h-5" style={{ color: character.accentColor }} />
        </div>
        {!compact && (
          <div className="text-center px-2">
            <p className="text-xs font-semibold text-[#F4F1EA] tracking-wide truncate">
              {character.name[language]}
            </p>
            <p className="text-[11px] text-white/50 flex items-center justify-center gap-1 mt-0.5">
              <ElementIcon className="w-3 h-3" style={{ color: character.accentColor }} />
              <span>{character.rarity}</span>
            </p>
          </div>
        )}
      </div>
    );
  }

  const hasCustomCostumeArt = costumeActive && !!character.costume.imagePath;
  const activeImageSrc = hasCustomCostumeArt
    ? character.costume.imagePath
    : character.imagePath;

  useEffect(() => {
    setImgError(false);
  }, [activeImageSrc]);

  return (
    <div className={`pointer-events-none select-none relative overflow-hidden bg-[#14131B] ${className}`}>
      {activeImageSrc && !imgError ? (
        <img
          key={activeImageSrc}
          src={activeImageSrc}
          alt={hasCustomCostumeArt ? character.costume.name[language] : character.name[language]}
          referrerPolicy="no-referrer"
          draggable={false}
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover object-top transition-transform duration-300 ${
            costumeActive && !hasCustomCostumeArt ? 'saturate-125 brightness-105' : ''
          }`}
        />
      ) : (
        <BespokeAnimePortrait
          variant={character.svgVariant}
          accent={character.accentColor}
          costumeActive={costumeActive}
        />
      )}

      {/* Costume Visual Aura Overlay when alternate costume is equipped */}
      {costumeActive && (
        <div
          className={`pointer-events-none absolute inset-0 ${
            hasCustomCostumeArt
              ? 'ring-1 ring-inset ring-[#E5B85B]/55'
              : `bg-gradient-to-t ${character.costume.gradientClass} ring-1 ring-inset ring-[#E5B85B]/45`
          }`}
        />
      )}
    </div>
  );
};
