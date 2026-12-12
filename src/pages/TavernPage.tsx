import React, { useEffect, useState } from 'react';
import { Coins, Gem, Heart, MessageSquare, Sparkles, Wine } from 'lucide-react';
import { CHARACTER_MAP, CHARACTERS, TAVERN_HOSTESS_STAGES } from '../data/characters';
import { UI_TEXT } from '../data/i18n';
import { BannerType, GachaPullItem, Rarity, SaveState } from '../types/game';
import { CharacterArt } from '../components/CharacterArt';
import { soundFX } from '../utils/sound';

interface TavernPageProps {
  save: SaveState;
  onSpendAndApplyPulls: (
    banner: BannerType,
    goldCost: number,
    diamondCost: number,
    results: GachaPullItem[],
    nextPity: number
  ) => void;
  onTavernDrink: () => void;
  onTavernChat: () => void;
  onResetAffection: () => void;
}

const HOSTESS_LINES = {
  zh: {
    welcome: [
      '歡迎來到星輝酒館！今天想招募哪位女武神一起冒險呢？',
      '指揮官看起來風塵僕僕的，要不要先點一杯蜂蜜麥酒再抽卡？',
      '偷偷告訴你，高級卡池第 25 抽必定會有 SSR 閃耀登場喔！',
    ],
    chat: [
      '最近有好多冒險者都在討論賽拉菲娜的紅蓮聖劍呢，聽說威力驚人！',
      '其實我年輕時也想成為魔導師，不過聽大家在酒館聊冒險故事更開心～',
      '指揮官每次來酒館，店裡的氣氛都變得特別熱鬧呢。',
    ],
    drink: [
      '哇，謝謝指揮官請我喝「星光氣泡特調」！祝你下一抽金光閃閃！',
      '乾杯～喝完這杯感覺幸運女神都站在我們這邊了呢！',
    ],
    rumor: [
      '情報時間：想拿專屬戰袍加成，記得去「限定造型卡池」試試手氣喔！',
      '情報時間：金幣多到花不完嗎？普通卡池也能用金幣抽到 SSR 夥伴喔！',
    ],
  },
  en: {
    welcome: [
      'Welcome to the Astra Velvet Tavern! Who shall we recruit tonight, Commander?',
      'You look tired from the campaign—care for a warm honey ale before drawing cards?',
      'Between us, the Premium Banner guarantees an SSR heroine on your 25th pull!',
    ],
    chat: [
      'Adventurers can’t stop talking about Seraphina’s Crimson Dawn greatsword lately.',
      'I once studied arcane arts myself, though pouring drinks for heroes suits me better.',
      'The whole tavern lights up whenever your squad stops by, Commander!',
    ],
    drink: [
      'Oh, a Starlight Sparkler for me? Cheers! May golden luck bless your next draw!',
      'To victory! I can feel fortune smiling on our table tonight.',
    ],
    rumor: [
      'Tavern tip: The Costume Banner unlocks exclusive outfits with real ATK & HP bonuses!',
      'Tavern tip: Have extra Gold? You can summon R, SR, and even SSR heroines in the Standard Banner!',
    ],
  },
};

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export const TavernPage: React.FC<TavernPageProps> = ({
  save,
  onSpendAndApplyPulls,
  onTavernDrink,
  onTavernChat,
  onResetAffection,
}) => {
  const lang = save.settings.language;
  const t = UI_TEXT[lang];

  const [hostessLine, setHostessLine] = useState<string>(HOSTESS_LINES[lang].welcome[0]);
  const [hostessError, setHostessError] = useState(false);
  const [activeBanner, setActiveBanner] = useState<BannerType>('premium');
  const [warningMsg, setWarningMsg] = useState<string | null>(null);

  // Reset affection every time user enters the Tavern page
  useEffect(() => {
    onResetAffection();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Card Flip Reveal Modal State
  const [revealItems, setRevealItems] = useState<GachaPullItem[] | null>(null);
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});

  const pityLeft = Math.max(1, 25 - save.premiumPity);
  const activeStageDef =
    [...TAVERN_HOSTESS_STAGES]
      .reverse()
      .find((s) => save.tavernAffection >= s.minAffection) || TAVERN_HOSTESS_STAGES[0];

  const handleHostessAction = (kind: 'chat' | 'drink' | 'rumor') => {
    soundFX.playClick();
    if (kind === 'drink') {
      if (save.gold < 100) {
        setWarningMsg(t.tavern.insufficientGold);
        return;
      }
      setWarningMsg(null);
      onTavernDrink();
    } else if (kind === 'chat') {
      onTavernChat();
    }
    setHostessLine(pickRandom(HOSTESS_LINES[lang][kind]));
  };

  const executePull = (banner: BannerType, count: 1 | 10) => {
    setWarningMsg(null);
    const goldCost = banner === 'standard' ? (count === 1 ? 500 : 4500) : 0;
    const diamondCost =
      banner === 'premium'
        ? count === 1
          ? 150
          : 1500
        : banner === 'costume'
        ? count === 1
          ? 120
          : 1200
        : 0;

    if (goldCost > save.gold) {
      setWarningMsg(t.tavern.insufficientGold);
      return;
    }
    if (diamondCost > save.diamonds) {
      setWarningMsg(t.tavern.insufficientDiamonds);
      return;
    }

    soundFX.playClick();

    const results: GachaPullItem[] = [];
    let currentPity = save.premiumPity;

    // Simulate local tracking so duplicates inside a 10-pull are detected accurately
    const tempUnlockedChars = new Set(
      Object.entries(save.owned)
        .filter(([, o]) => o.unlocked)
        .map(([id]) => id)
    );
    const tempUnlockedCostumes = new Set(save.unlockedCostumes);

    const ssrPool = CHARACTERS.filter((c) => c.rarity === 'SSR');
    const srPool = CHARACTERS.filter((c) => c.rarity === 'SR');
    const rPool = CHARACTERS.filter((c) => c.rarity === 'R');

    for (let i = 0; i < count; i++) {
      const uid = `${Date.now()}_${i}_${Math.random().toString(36).slice(2, 6)}`;

      if (banner === 'costume') {
        const chosen = pickRandom(CHARACTERS);
        const costumeId = chosen.costume.id;
        const alreadyOwned = tempUnlockedCostumes.has(costumeId);
        tempUnlockedCostumes.add(costumeId);
        results.push({
          uid,
          kind: 'costume',
          characterId: chosen.id,
          costumeId,
          rarity: chosen.rarity,
          isNew: !alreadyOwned,
          isDuplicate: alreadyOwned,
          refundGold: alreadyOwned ? 250 : 0,
          refundDiamonds: alreadyOwned ? 35 : 0,
        });
      } else {
        let rolledRarity: Rarity = 'R';
        if (banner === 'premium') {
          currentPity += 1;
          if (currentPity >= 25) {
            rolledRarity = 'SSR';
            currentPity = 0;
          } else {
            const roll = Math.random();
            if (roll < 0.08) {
              rolledRarity = 'SSR';
              currentPity = 0;
            } else if (roll < 0.32) {
              rolledRarity = 'SR';
            } else {
              rolledRarity = 'R';
            }
          }
        } else {
          // Standard Gold Banner
          const roll = Math.random();
          if (roll < 0.04) rolledRarity = 'SSR';
          else if (roll < 0.22) rolledRarity = 'SR';
          else rolledRarity = 'R';
        }

        const pool = rolledRarity === 'SSR' ? ssrPool : rolledRarity === 'SR' ? srPool : rPool;
        const chosen = pickRandom(pool);
        const alreadyOwned = tempUnlockedChars.has(chosen.id);
        tempUnlockedChars.add(chosen.id);

        results.push({
          uid,
          kind: 'character',
          characterId: chosen.id,
          rarity: chosen.rarity,
          isNew: !alreadyOwned,
          isDuplicate: alreadyOwned,
          refundGold: alreadyOwned ? (chosen.rarity === 'SSR' ? 600 : chosen.rarity === 'SR' ? 250 : 120) : 0,
        });
      }
    }

    onSpendAndApplyPulls(banner, goldCost, diamondCost, results, currentPity);
    setFlippedMap({});
    setRevealItems(results);
  };

  const handleFlipCard = (item: GachaPullItem) => {
    if (flippedMap[item.uid]) return;
    if (item.rarity === 'SSR' || item.kind === 'costume') {
      soundFX.playSSR();
    } else {
      soundFX.playFlip();
    }
    setFlippedMap((prev) => ({ ...prev, [item.uid]: true }));
  };

  const handleFlipAll = () => {
    if (!revealItems) return;
    const hasHigh = revealItems.some((it) => it.rarity === 'SSR' || it.kind === 'costume');
    if (hasHigh) soundFX.playSSR();
    else soundFX.playFlip();
    const all: Record<string, boolean> = {};
    for (const it of revealItems) {
      all[it.uid] = true;
    }
    setFlippedMap(all);
  };

  const bannerConfig = {
    standard: {
      title: t.tavern.standardBanner,
      desc: t.tavern.standardDesc,
      currency: 'gold' as const,
      cost1: 500,
      cost10: 4500,
      accent: 'border-amber-500/40',
    },
    premium: {
      title: t.tavern.premiumBanner,
      desc: t.tavern.premiumDesc,
      currency: 'diamonds' as const,
      cost1: 150,
      cost10: 1500,
      accent: 'border-[#E5B85B]/60',
    },
    costume: {
      title: t.tavern.costumeBanner,
      desc: t.tavern.costumeDesc,
      currency: 'diamonds' as const,
      cost1: 120,
      cost10: 1200,
      accent: 'border-rose-500/50',
    },
  }[activeBanner];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-6 pb-24 md:pb-12 space-y-8">
      {/* 3D Card-Flip Reveal Overlay */}
      {revealItems && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 backdrop-blur-md p-4 overflow-y-auto">
          <div className="w-full max-w-5xl space-y-6 my-auto">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#E5B85B]">
                  {bannerConfig.title}
                </h2>
                <p className="text-xs text-white/65 mt-0.5">{t.tavern.tapToFlip}</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleFlipAll}
                  className="rounded-lg border border-[#E5B85B]/50 bg-[#E5B85B]/15 px-4 py-2 text-xs font-semibold text-[#E5B85B] hover:bg-[#E5B85B]/25 cursor-pointer"
                >
                  {t.tavern.flipAll}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setRevealItems(null);
                  }}
                  className="rounded-lg bg-[#E11D48] px-5 py-2 text-xs font-semibold text-white hover:bg-[#BE123C] cursor-pointer"
                >
                  {t.tavern.closeReveal}
                </button>
              </div>
            </div>

            <div
              className={`grid gap-3 mx-auto ${
                revealItems.length === 1
                  ? 'grid-cols-1 max-w-[180px]'
                  : 'grid-cols-2 sm:grid-cols-5 max-w-4xl'
              }`}
            >
              {revealItems.map((item) => {
                const char = CHARACTER_MAP[item.characterId];
                const flipped = !!flippedMap[item.uid];
                const rarityBorder =
                  item.rarity === 'SSR'
                    ? 'border-[#F5C451] shadow-[0_0_24px_rgba(245,196,81,0.35)]'
                    : item.rarity === 'SR'
                    ? 'border-violet-400 shadow-[0_0_16px_rgba(167,139,250,0.25)]'
                    : 'border-sky-400/50';

                return (
                  <div
                    key={item.uid}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleFlipCard(item)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleFlipCard(item);
                      }
                    }}
                    className="perspective-1000 aspect-[3/4] w-full cursor-pointer text-left select-none rounded-xl focus-visible:outline-2 focus-visible:outline-[#E5B85B]"
                  >
                    <div
                      className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
                        flipped ? 'rotate-y-180' : ''
                      }`}
                    >
                      {/* Card Back (Face Down) */}
                      <div
                        className={`backface-hidden absolute inset-0 rounded-xl border-2 ${rarityBorder} bg-gradient-to-b from-[#1F1A2C] to-[#100E16] flex flex-col items-center justify-center p-4 ${
                          flipped ? 'pointer-events-none' : 'hover:brightness-110'
                        }`}
                      >
                        <div className="w-12 h-12 rounded-full border border-[#E5B85B]/50 flex items-center justify-center mb-2">
                          <Sparkles
                            className={`w-6 h-6 ${
                              item.rarity === 'SSR'
                                ? 'text-[#F5C451]'
                                : item.rarity === 'SR'
                                ? 'text-violet-300'
                                : 'text-sky-300'
                            }`}
                          />
                        </div>
                        <span className="font-display text-xs tracking-widest text-white/70">
                          ASTRA VELVET
                        </span>
                      </div>

                      {/* Card Front (Revealed) */}
                      <div
                        className={`backface-hidden rotate-y-180 absolute inset-0 rounded-xl border-2 ${rarityBorder} bg-[#14131B] overflow-hidden flex flex-col ${
                          !flipped ? 'pointer-events-none' : ''
                        }`}
                      >
                        <div className="relative flex-1 overflow-hidden">
                          <CharacterArt
                            character={char}
                            showImage={save.settings.showCharacterImages}
                            equippedCostumeId={item.kind === 'costume' ? char.costume.id : null}
                            language={lang}
                            className="w-full h-full"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/25" />

                          <span
                            className={`absolute top-2 left-2 font-display text-xs font-bold ${
                              item.rarity === 'SSR'
                                ? 'text-[#F5C451]'
                                : item.rarity === 'SR'
                                ? 'text-violet-300'
                                : 'text-sky-300'
                            }`}
                          >
                            {item.rarity}
                          </span>

                          <span
                            className={`absolute top-2 right-2 px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              item.kind === 'costume'
                                ? 'bg-rose-500 text-white'
                                : item.isNew
                                ? 'bg-emerald-500 text-white'
                                : 'bg-black/70 text-[#E5B85B]'
                            }`}
                          >
                            {item.kind === 'costume'
                              ? t.tavern.costumeBadge
                              : item.isNew
                              ? t.tavern.newBadge
                              : t.tavern.dupeBadge}
                          </span>
                        </div>

                        <div className="p-2.5 bg-[#121018]">
                          <p className="text-xs font-semibold text-white truncate">
                            {item.kind === 'costume'
                              ? char.costume.name[lang]
                              : char.name[lang]}
                          </p>
                          <p className="text-[10px] text-white/60 truncate mt-0.5">
                            {item.isDuplicate
                              ? `+${item.refundGold || 0}G ${item.refundDiamonds ? `+${item.refundDiamonds}D` : ''}`
                              : char.title[lang]}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Compact Tavern Hostess Bar: Image Left, Dialogue & Options Right */}
      <section className="rounded-xl border border-white/10 bg-[#14131B] p-4 flex flex-row items-start sm:items-center gap-4">
        {/* Left: Compact Upper-Body Portrait */}
        <div className="relative w-24 sm:w-32 aspect-[3/4] shrink-0 rounded-lg border border-white/10 bg-[#100E16] overflow-hidden">
          {save.settings.showTavernHostessImage && !hostessError ? (
            <button
              type="button"
              onClick={() => handleHostessAction('chat')}
              className="w-full h-full block cursor-pointer select-none"
            >
              <img
                src={activeStageDef.imagePath}
                alt={`${t.tavern.hostessName} ${activeStageDef.label[lang]}`}
                referrerPolicy="no-referrer"
                draggable={false}
                onError={() => setHostessError(true)}
                className="pointer-events-none w-full h-full object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
              />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleHostessAction('chat')}
              className="w-full h-full flex flex-col items-center justify-center p-4 text-center cursor-pointer"
            >
              <div className="w-11 h-11 rounded-full border border-[#E5B85B]/45 bg-[#E5B85B]/10 flex items-center justify-center mb-2">
                <Wine className="w-5 h-5 text-[#E5B85B]" />
              </div>
              <p className="font-display text-sm font-bold text-[#F4F1EA]">
                {t.tavern.hostessName}
              </p>
              <p className="text-[11px] text-white/50 mt-0.5">{t.settings.imageHiddenTag}</p>
            </button>
          )}
        </div>

        {/* Right: Affection Header, Dialogue, and Interaction Options */}
        <div className="flex-1 flex flex-col justify-between gap-4 w-full">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#E5B85B]">
                {t.tavern.hostessName} · {activeStageDef.label[lang]}
              </span>
              <span className="inline-flex items-center gap-1.5 text-rose-300 font-mono-num">
                <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
                {t.tavern.affection} {save.tavernAffection}
              </span>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#1C1A26] px-4 py-3 text-sm text-[#F4F1EA]/90 leading-relaxed">
              「{hostessLine}」
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => handleHostessAction('chat')}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-xs font-medium text-white hover:bg-white/10 cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#E5B85B]" />
              <span>{t.tavern.chatBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => handleHostessAction('drink')}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2.5 text-xs font-medium text-amber-200 hover:bg-amber-500/20 cursor-pointer"
            >
              <Wine className="w-3.5 h-3.5 text-[#E5B85B]" />
              <span>{t.tavern.drinkBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => handleHostessAction('rumor')}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-xs font-medium text-white hover:bg-white/10 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span>{t.tavern.rumorBtn}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3 Gacha Banners */}
      <section className="rounded-xl border border-white/10 bg-[#14131B] p-6 sm:p-8 space-y-6">
          <div className="space-y-4">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
              {t.tavern.title}
            </h1>

            {/* 3 Banner Tabs */}
            <div className="grid grid-cols-3 gap-2 rounded-lg border border-white/10 bg-[#0E0D14] p-1">
              {(
                [
                  { id: 'standard', label: t.tavern.standardBanner },
                  { id: 'premium', label: t.tavern.premiumBanner },
                  { id: 'costume', label: t.tavern.costumeBanner },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setWarningMsg(null);
                    setActiveBanner(tab.id);
                  }}
                  className={`py-2.5 px-2 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer truncate ${
                    activeBanner === tab.id
                      ? 'bg-[#E5B85B] text-[#0C0B10]'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Active Banner Showcase */}
          <div className={`rounded-xl border ${bannerConfig.accent} bg-[#1A1824] p-6 space-y-5`}>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-[#F4F1EA]">
                  {bannerConfig.title}
                </h2>
                {activeBanner === 'premium' && (
                  <span className="text-xs font-mono-num text-[#E5B85B] font-semibold">
                    {t.tavern.pityCounter}: {pityLeft} / 25
                  </span>
                )}
              </div>
              <p className="text-sm text-white/75 leading-relaxed">{bannerConfig.desc}</p>
            </div>

            {activeBanner === 'premium' && (
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded-full bg-black/50 overflow-hidden">
                  <div
                    className="h-full bg-[#E5B85B] transition-all duration-300"
                    style={{ width: `${(save.premiumPity / 25) * 100}%` }}
                  />
                </div>
                <p className="text-[11px] text-white/55 font-mono-num">
                  {t.tavern.ratesInfo}
                </p>
              </div>
            )}

            {/* Featured Rate-Up Heroines Preview Row */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {(activeBanner === 'costume' ? CHARACTERS : CHARACTERS.slice(0, 5)).map((c) => (
                <div
                  key={c.id}
                  className="w-14 sm:w-16 aspect-[3/4] rounded-lg border border-white/10 overflow-hidden relative shrink-0"
                >
                  <CharacterArt
                    character={c}
                    showImage={save.settings.showCharacterImages}
                    equippedCostumeId={activeBanner === 'costume' ? c.costume.id : null}
                    language={lang}
                    compact
                    className="w-full h-full"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-1">
                    <p className="text-[10px] font-medium text-white truncate text-center">
                      {c.name[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {warningMsg && (
            <p className="text-xs text-rose-400 font-medium">{warningMsg}</p>
          )}

          {/* Pull Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <button
              type="button"
              onClick={() => executePull(activeBanner, 1)}
              className="flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-sm font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span>{t.tavern.pull1}</span>
              <span className="inline-flex items-center gap-1.5 font-mono-num text-[#E5B85B]">
                {bannerConfig.currency === 'gold' ? (
                  <Coins className="w-4 h-4 text-[#E5B85B]" />
                ) : (
                  <Gem className="w-4 h-4 text-sky-400" />
                )}
                <span>{bannerConfig.cost1.toLocaleString()}</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => executePull(activeBanner, 10)}
              className="flex items-center justify-between rounded-xl bg-[#E11D48] px-5 py-4 text-sm font-semibold text-white hover:bg-[#BE123C] transition-colors cursor-pointer"
            >
              <span>{t.tavern.pull10}</span>
              <span className="inline-flex items-center gap-1.5 font-mono-num">
                {bannerConfig.currency === 'gold' ? (
                  <Coins className="w-4 h-4 text-[#F5C451]" />
                ) : (
                  <Gem className="w-4 h-4 text-sky-200" />
                )}
                <span>{bannerConfig.cost10.toLocaleString()}</span>
              </span>
            </button>
          </div>
      </section>
    </div>
  );
};
