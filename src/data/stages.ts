import { ElementType, EnemyUnitDef, GridOffset, StageDef } from '../types/game';

export const ENEMY_PORTRAITS = {
  vanguard: '/src/assets/images/jp_enemy_vanguard_1796944867531.jpg',
  tank: '/src/assets/images/jp_enemy_tank_1796944867456.jpg',
  mage: '/src/assets/images/jp_enemy_mage_1796944869643.jpg',
  assassin: '/src/assets/images/jp_enemy_assassin_1796944870700.jpg',
  treantBoss: '/src/assets/images/jp_enemy_treant_boss_1796944870818.jpg',
  empressBoss: '/src/assets/images/jp_enemy_empress_boss_1796944871966.jpg',
} as const;

export function getEnemyPortraitPath(enemy: {
  role: string;
  isBoss?: boolean;
  element?: ElementType;
  name?: { zh: string; en: string };
}): string {
  if (enemy.isBoss) {
    if (enemy.element === 'wind' || enemy.name?.en.includes('Treant')) {
      return ENEMY_PORTRAITS.treantBoss;
    }
    return ENEMY_PORTRAITS.empressBoss;
  }
  const roleKey = enemy.role.toLowerCase();
  if (roleKey === 'tank') return ENEMY_PORTRAITS.tank;
  if (roleKey === 'mage' || roleKey === 'caster') return ENEMY_PORTRAITS.mage;
  if (roleKey === 'assassin' || roleKey === 'ranger') return ENEMY_PORTRAITS.assassin;
  return ENEMY_PORTRAITS.vanguard;
}

export const STORY_STAGES: StageDef[] = [
  {
    id: 1,
    code: '1-1',
    name: { zh: '暮色酒館外圍', en: 'Dusk Tavern Outskirts' },
    subtitle: { zh: '清除潛伏在商路上的哥布林斥候', en: 'Clear the goblin scouts along the dusk road' },
    recommendedPower: 420,
    rewardGold: 450,
    rewardDiamonds: 45,
    firstClearDiamonds: 120,
    enemies: [
      { id: 'e1', name: { zh: '哥布林先鋒', en: 'Goblin Vanguard' }, role: 'Bruiser', row: 1, col: 0, hp: 620, atk: 95, def: 20, element: 'wind', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }] },
      { id: 'e2', name: { zh: '哥布林弩手', en: 'Goblin Crossbow' }, role: 'Ranger', row: 0, col: 2, hp: 460, atk: 105, def: 12, element: 'fire', targetMode: 'skip', pattern: [{ dr: 0, dc: 0 }] },
      { id: 'e3', name: { zh: '哥布林掠奪者', en: 'Goblin Raider' }, role: 'Bruiser', row: 2, col: 0, hp: 600, atk: 90, def: 18, element: 'wind', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }] },
    ],
  },
  {
    id: 2,
    code: '1-2',
    name: { zh: '迷霧白樺林', en: 'Misty Birchwood' },
    subtitle: { zh: '利用擊退將敵軍撞成一團', en: 'Use knockback skills to collide enemy ranks' },
    recommendedPower: 650,
    rewardGold: 550,
    rewardDiamonds: 55,
    firstClearDiamonds: 140,
    enemies: [
      { id: 'e1', name: { zh: '狂暴狼騎兵', en: 'Feral Wolf Rider' }, role: 'Vanguard', row: 0, col: 0, hp: 780, atk: 118, def: 25, element: 'wind', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }, { dr: 0, dc: 1 }] },
      { id: 'e2', name: { zh: '暗影薩滿', en: 'Shadow Shaman' }, role: 'Mage', row: 0, col: 1, hp: 580, atk: 132, def: 18, element: 'dark', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }, { dr: 1, dc: 0 }] },
      { id: 'e3', name: { zh: '狂暴狼騎兵', en: 'Feral Wolf Rider' }, role: 'Vanguard', row: 1, col: 0, hp: 780, atk: 115, def: 25, element: 'wind', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }] },
      { id: 'e4', name: { zh: '迷霧弓箭手', en: 'Mist Archer' }, role: 'Ranger', row: 2, col: 2, hp: 540, atk: 125, def: 15, element: 'water', targetMode: 'skip', pattern: [{ dr: 0, dc: 0 }] },
    ],
  },
  {
    id: 3,
    code: '1-3',
    name: { zh: '廢棄月光修道院', en: 'Ruined Moon Abbey' },
    subtitle: { zh: '小心敵方後排法師的十字法陣', en: 'Watch out for backline arcane cross spells' },
    recommendedPower: 900,
    rewardGold: 700,
    rewardDiamonds: 65,
    firstClearDiamonds: 160,
    enemies: [
      { id: 'e1', name: { zh: '石像鬼衛士', en: 'Gargoyle Warden' }, role: 'Tank', row: 1, col: 0, hp: 1150, atk: 130, def: 45, element: 'dark', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }] },
      { id: 'e2', name: { zh: '墮落修女', en: 'Fallen Acolyte' }, role: 'Mage', row: 1, col: 2, hp: 740, atk: 155, def: 22, element: 'dark', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }, { dr: -1, dc: 0 }, { dr: 1, dc: 0 }] },
      { id: 'e3', name: { zh: '幽魂刺客', en: 'Wraith Assassin' }, role: 'Assassin', row: 0, col: 1, hp: 760, atk: 165, def: 20, element: 'dark', targetMode: 'skip', pattern: [{ dr: 0, dc: 0 }] },
      { id: 'e4', name: { zh: '骷髏盾兵', en: 'Bone Shieldman' }, role: 'Tank', row: 2, col: 0, hp: 980, atk: 120, def: 40, element: 'dark', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }] },
    ],
  },
  {
    id: 4,
    code: '1-4',
    name: { zh: '赤紅熔岩峽谷', en: 'Scarlet Lava Gorge' },
    subtitle: { zh: '迎戰炎魔軍團的烈焰陣容', en: 'Confront the flame legion’s vanguard' },
    recommendedPower: 1200,
    rewardGold: 850,
    rewardDiamonds: 75,
    firstClearDiamonds: 180,
    enemies: [
      { id: 'e1', name: { zh: '熔岩巨人', en: 'Magma Colossus' }, role: 'Tank', row: 0, col: 0, hp: 1450, atk: 155, def: 52, element: 'fire', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }, { dr: 1, dc: 0 }] },
      { id: 'e2', name: { zh: '炎獄法師', en: 'Inferno Caster' }, role: 'Mage', row: 1, col: 2, hp: 920, atk: 185, def: 26, element: 'fire', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }, { dr: -1, dc: 0 }, { dr: 1, dc: 0 }, { dr: 0, dc: 1 }] },
      { id: 'e3', name: { zh: '火蜥蜴騎士', en: 'Salamander Knight' }, role: 'Bruiser', row: 2, col: 0, hp: 1200, atk: 165, def: 38, element: 'fire', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }] },
      { id: 'e4', name: { zh: '灰燼狙擊手', en: 'Cinder Marksman' }, role: 'Ranger', row: 2, col: 2, hp: 860, atk: 180, def: 22, element: 'fire', targetMode: 'skip', pattern: [{ dr: 0, dc: 0 }] },
    ],
  },
  {
    id: 5,
    code: '1-5',
    name: { zh: '翡翠精靈王座', en: 'Emerald Sylvan Throne' },
    subtitle: { zh: '【中章頭目】森羅守護者降臨', en: '[Mid-Boss] Sylvan Guardian awakens' },
    recommendedPower: 1550,
    rewardGold: 1100,
    rewardDiamonds: 95,
    firstClearDiamonds: 250,
    enemies: [
      { id: 'e1', name: { zh: '森羅古樹王', en: 'Ancient Treant Lord' }, role: 'Boss', isBoss: true, row: 1, col: 0, hp: 2450, atk: 205, def: 62, element: 'wind', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }, { dr: -1, dc: 0 }, { dr: 1, dc: 0 }] },
      { id: 'e2', name: { zh: '蒼翠獵手', en: 'Verdant Stalker' }, role: 'Ranger', row: 0, col: 2, hp: 1050, atk: 195, def: 28, element: 'wind', targetMode: 'skip', pattern: [{ dr: 0, dc: 0 }, { dr: 0, dc: -1 }] },
      { id: 'e3', name: { zh: '花靈祭司', en: 'Flora Priestess' }, role: 'Mage', row: 2, col: 2, hp: 1020, atk: 180, def: 30, element: 'wind', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }] },
      { id: 'e4', name: { zh: '藤蔓守衛', en: 'Briar Sentinel' }, role: 'Tank', row: 0, col: 0, hp: 1380, atk: 165, def: 48, element: 'wind', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }] },
    ],
  },
  {
    id: 6,
    code: '1-6',
    name: { zh: '極寒冰晶迴廊', en: 'Glacial Crystal Gallery' },
    subtitle: { zh: '突破冰霜近衛軍的雙重防線', en: 'Breach the twin frostguard lines' },
    recommendedPower: 1950,
    rewardGold: 1300,
    rewardDiamonds: 110,
    firstClearDiamonds: 260,
    enemies: [
      { id: 'e1', name: { zh: '寒冰重裝騎', en: 'Frost Heavy Knight' }, role: 'Tank', row: 0, col: 0, hp: 1750, atk: 200, def: 65, element: 'water', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }] },
      { id: 'e2', name: { zh: '寒冰重裝騎', en: 'Frost Heavy Knight' }, role: 'Tank', row: 2, col: 0, hp: 1750, atk: 200, def: 65, element: 'water', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }] },
      { id: 'e3', name: { zh: '雪女詠唱者', en: 'Snow Maiden Cantor' }, role: 'Mage', row: 1, col: 1, hp: 1320, atk: 235, def: 36, element: 'water', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }, { dr: -1, dc: 0 }, { dr: 1, dc: 0 }] },
      { id: 'e4', name: { zh: '冰錐刺客', en: 'Icicle Rogue' }, role: 'Assassin', row: 1, col: 2, hp: 1250, atk: 245, def: 32, element: 'water', targetMode: 'skip', pattern: [{ dr: 0, dc: 0 }, { dr: 0, dc: -1 }] },
    ],
  },
  {
    id: 7,
    code: '1-7',
    name: { zh: '黃金砂漠神殿', en: 'Gilded Desert Temple' },
    subtitle: { zh: '遠古守衛的十字陣型考驗', en: 'Test your range against desert guardians' },
    recommendedPower: 2350,
    rewardGold: 1550,
    rewardDiamonds: 125,
    firstClearDiamonds: 290,
    enemies: [
      { id: 'e1', name: { zh: '阿努比斯衛兵', en: 'Anubis Sentinel' }, role: 'Bruiser', row: 1, col: 0, hp: 2050, atk: 235, def: 68, element: 'light', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }, { dr: 0, dc: 1 }] },
      { id: 'e2', name: { zh: '太陽祭司', en: 'Solar Hierophant' }, role: 'Mage', row: 0, col: 1, hp: 1480, atk: 255, def: 42, element: 'light', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }, { dr: 1, dc: 0 }] },
      { id: 'e3', name: { zh: '聖甲蟲重盾', en: 'Scarab Bulwark' }, role: 'Tank', row: 2, col: 1, hp: 1900, atk: 215, def: 75, element: 'light', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }] },
      { id: 'e4', name: { zh: '流沙幻影', en: 'Mirage Assassin' }, role: 'Assassin', row: 1, col: 2, hp: 1380, atk: 270, def: 35, element: 'fire', targetMode: 'skip', pattern: [{ dr: 0, dc: 0 }] },
    ],
  },
  {
    id: 8,
    code: '1-8',
    name: { zh: '血月鐘樓頂層', en: 'Bloodmoon Belfry' },
    subtitle: { zh: '吸血鬼親衛隊的夜襲', en: 'Night ambush of the crimson coven' },
    recommendedPower: 2800,
    rewardGold: 1850,
    rewardDiamonds: 140,
    firstClearDiamonds: 320,
    enemies: [
      { id: 'e1', name: { zh: '猩紅血騎士', en: 'Crimson Blood Knight' }, role: 'Bruiser', row: 0, col: 0, hp: 2300, atk: 265, def: 70, element: 'dark', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }, { dr: 1, dc: 0 }] },
      { id: 'e2', name: { zh: '猩紅血騎士', en: 'Crimson Blood Knight' }, role: 'Bruiser', row: 2, col: 0, hp: 2300, atk: 265, def: 70, element: 'dark', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }, { dr: -1, dc: 0 }] },
      { id: 'e3', name: { zh: '夜魔魅影', en: 'Nightmare Phantasm' }, role: 'Mage', row: 1, col: 1, hp: 1720, atk: 290, def: 46, element: 'dark', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }, { dr: -1, dc: 1 }, { dr: 1, dc: 1 }] },
      { id: 'e4', name: { zh: '血族女伯爵', en: 'Vampire Countess' }, role: 'Assassin', row: 1, col: 2, hp: 1850, atk: 310, def: 48, element: 'dark', targetMode: 'skip', pattern: [{ dr: 0, dc: 0 }, { dr: 0, dc: -1 }] },
    ],
  },
  {
    id: 9,
    code: '1-9',
    name: { zh: '星界破碎王宮', en: 'Shattered Astral Palace' },
    subtitle: { zh: '通往最終決戰前的精英禁衛軍', en: 'Elite royal guard before the final throne' },
    recommendedPower: 3300,
    rewardGold: 2200,
    rewardDiamonds: 165,
    firstClearDiamonds: 360,
    enemies: [
      { id: 'e1', name: { zh: '星辰鐵衛', en: 'Astral Aegis' }, role: 'Tank', row: 1, col: 0, hp: 2850, atk: 280, def: 85, element: 'light', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }, { dr: -1, dc: 0 }, { dr: 1, dc: 0 }] },
      { id: 'e2', name: { zh: '虛空大魔導', en: 'Void Archmage' }, role: 'Mage', row: 0, col: 2, hp: 1950, atk: 330, def: 50, element: 'dark', targetMode: 'skip', pattern: [{ dr: 0, dc: 0 }, { dr: 1, dc: 0 }, { dr: 0, dc: -1 }] },
      { id: 'e3', name: { zh: '天界處刑者', en: 'Celestial Executioner' }, role: 'Assassin', row: 2, col: 1, hp: 2150, atk: 325, def: 58, element: 'light', targetMode: 'skip', pattern: [{ dr: 0, dc: 0 }] },
      { id: 'e4', name: { zh: '聖殿守護者', en: 'Sanctuary Templar' }, role: 'Bruiser', row: 0, col: 0, hp: 2400, atk: 275, def: 78, element: 'light', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }] },
    ],
  },
  {
    id: 10,
    code: '1-10',
    name: { zh: '終焉星淵玉座', en: 'Abyssal Eclipse Throne' },
    subtitle: { zh: '【最終決戰】超越星穹的深淵女皇', en: '[Final Boss] Empress of the Abyssal Eclipse' },
    recommendedPower: 4000,
    rewardGold: 3000,
    rewardDiamonds: 220,
    firstClearDiamonds: 550,
    enemies: [
      { id: 'e1', name: { zh: '深淵女皇・瓦爾基里', en: 'Abyss Empress Valkyrie' }, role: 'Boss', isBoss: true, row: 1, col: 1, hp: 4200, atk: 360, def: 90, element: 'dark', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }, { dr: -1, dc: 0 }, { dr: 1, dc: 0 }, { dr: 0, dc: 1 }, { dr: 0, dc: -1 }] },
      { id: 'e2', name: { zh: '深淵近衛・黑曜', en: 'Obsidian Royal Guard' }, role: 'Tank', row: 1, col: 0, hp: 2950, atk: 290, def: 92, element: 'dark', targetMode: 'front', pattern: [{ dr: 0, dc: 0 }] },
      { id: 'e3', name: { zh: '終焉詠唱者', en: 'Eclipse Cantor' }, role: 'Mage', row: 0, col: 2, hp: 2100, atk: 340, def: 54, element: 'dark', targetMode: 'skip', pattern: [{ dr: 0, dc: 0 }, { dr: 1, dc: -1 }] },
      { id: 'e4', name: { zh: '破滅獵殺者', en: 'Ruin Stalker' }, role: 'Assassin', row: 2, col: 2, hp: 2050, atk: 350, def: 50, element: 'fire', targetMode: 'skip', pattern: [{ dr: 0, dc: 0 }] },
    ],
  },
];

export function generateEndlessWave(wave: number): StageDef {
  const scale = 1 + (wave - 1) * 0.24;
  const isBossWave = wave % 3 === 0;
  const slots: Array<{ row: 0 | 1 | 2; col: 0 | 1 | 2 }> = [
    { row: 1, col: 0 },
    { row: 0, col: 1 },
    { row: 2, col: 1 },
    { row: 1, col: 2 },
    { row: 0, col: 2 },
  ];

  const count = Math.min(5, 3 + Math.floor(wave / 2));
  const enemies: EnemyUnitDef[] = slots.slice(0, count).map((pos, idx) => {
    const boss = isBossWave && idx === 0;
    const elements: Array<'fire' | 'water' | 'wind' | 'light' | 'dark'> = ['dark', 'fire', 'water', 'wind', 'light'];
    const elem = elements[(wave + idx) % elements.length];
    return {
      id: `endless_${wave}_${idx}`,
      name: boss
        ? { zh: `深淵霸主 Lv.${wave}`, en: `Abyss Overlord Lv.${wave}` }
        : { zh: `無盡魔裝兵 #${idx + 1}`, en: `Endless Sentinel #${idx + 1}` },
      role: boss ? 'Boss' : idx % 2 === 0 ? 'Vanguard' : 'Caster',
      isBoss: boss,
      row: pos.row,
      col: pos.col,
      hp: Math.round((boss ? 1900 : 1050) * scale),
      atk: Math.round((boss ? 215 : 165) * (1 + (wave - 1) * 0.17)),
      def: Math.round((boss ? 55 : 35) * (1 + (wave - 1) * 0.12)),
      element: elem,
      targetMode: idx % 2 === 1 ? 'skip' : 'front',
      pattern: boss
        ? [{ dr: 0, dc: 0 }, { dr: -1, dc: 0 }, { dr: 1, dc: 0 }]
        : idx % 2 === 1
        ? [{ dr: 0, dc: 0 }, { dr: 0, dc: -1 }]
        : [{ dr: 0, dc: 0 }],
    };
  });

  return {
    id: 100 + wave,
    code: `EX-${wave}`,
    name: { zh: `無盡深淵 第 ${wave} 波`, en: `Endless Abyss Wave ${wave}` },
    subtitle: {
      zh: '高難度無盡挑戰，每波勝利均可獲得巨額金幣與鑽石',
      en: 'High-difficulty endless survival with massive Gold & Diamond payouts',
    },
    recommendedPower: Math.round(1100 * scale),
    rewardGold: Math.round(950 + wave * 360),
    rewardDiamonds: Math.round(85 + wave * 32),
    firstClearDiamonds: 0,
    enemies,
  };
}

export interface EnemyBestiaryEntry {
  key: string;
  name: { zh: string; en: string };
  role: string;
  isBoss: boolean;
  element: ElementType;
  hp: number;
  atk: number;
  def: number;
  targetMode: 'front' | 'skip';
  pattern: GridOffset[];
  stageId: number;
  stageCode: string;
  stageName: { zh: string; en: string };
  portraitPath: string;
  lore: { zh: string; en: string };
  counterTip: { zh: string; en: string };
}

function buildEnemyLoreAndTip(enemy: EnemyUnitDef, stageCode: string): {
  lore: { zh: string; en: string };
  counterTip: { zh: string; en: string };
} {
  const isSkip = enemy.targetMode === 'skip';
  const patternCount = enemy.pattern.length;

  if (enemy.isBoss) {
    if (enemy.element === 'wind') {
      return {
        lore: {
          zh: `盤踞於「${stageCode} 翡翠精靈王座」的遠古樹靈霸主，以堅韌樹甲與森羅靈核守護禁地。`,
          en: `Ancient guardian ruling ${stageCode}, armored in runed bark and an emerald spirit core.`,
        },
        counterTip: {
          zh: '擅長縱列 3 格重擊，請避免將脆皮輸出與坦克排在同一條縱列，並利用火屬性輸出強攻。',
          en: 'Cleaves a 3-tile vertical column. Spread fragile DPS across rows and burst with Fire skills.',
        },
      };
    }
    return {
      lore: {
        zh: `統御終焉星淵的最高存在，揮動蝕日大劍與暗界魔炎鎮壓所有挑戰者。`,
        en: `Sovereign of the Abyssal Eclipse, wielding a star-forged blade and void flames.`,
      },
      counterTip: {
        zh: '具備大範圍十字奧義傷害，建議分散隊員站位並攜帶聖輝巫女或雪狐神官維持隊伍血線。',
        en: 'Unleashes cross-shaped AoE attacks. Spread your squad across corners and bring a healer.',
      },
    };
  }

  if (isSkip) {
    return {
      lore: {
        zh: `出沒於 ${stageCode} 的後排威脅單位，擅長繞過前排防線直接狙擊脆弱目標。`,
        en: `Backline threat encountered in ${stageCode} that bypasses frontliners to snipe rear units.`,
      },
      counterTip: {
        zh: '會跳過前排鎖定我方最後排！可將高防禦劍士置於後排誘敵，或使用萊拉、櫻等跳躍型角色優先清除。',
        en: 'Skips frontlines to target your back row. Bait with a durable warrior in back or snipe with Skip units.',
      },
    };
  }

  if (enemy.role === 'Tank') {
    return {
      lore: {
        zh: `駐守 ${stageCode} 最前線的重裝守衛，擁有厚實護甲與極高生命值。`,
        en: `Heavy frontline sentinel stationed in ${stageCode}, boasting thick armor and high HP.`,
      },
      counterTip: {
        zh: '防禦偏高，建議搭配擊退技能撞擊後方敵軍造成額外碰撞傷害，或直接用跳躍型法師／刺客越過防線。',
        en: 'High DEF frontliner. Knock them into allies behind them or bypass with Skip-targeting mages.',
      },
    };
  }

  if (enemy.role === 'Mage' || enemy.role === 'Caster') {
    return {
      lore: {
        zh: `在 ${stageCode} 詠唱範圍咒術的施法者，能同時威脅多名我方角色。`,
        en: `Arcane caster in ${stageCode} capable of hitting multiple tiles simultaneously.`,
      },
      counterTip: {
        zh: `具備 ${patternCount} 格範圍法術，注意我方陣型間隔並把握低防禦弱點速戰速決。`,
        en: `Strikes ${patternCount} tiles at once. Stagger your formation and exploit their low DEF.`,
      },
    };
  }

  return {
    lore: {
      zh: `活躍於 ${stageCode} 戰場的精銳前鋒部隊，以穩健的正面突擊壓迫我方陣地。`,
      en: `Frontline assault unit in ${stageCode} applying steady pressure against your vanguard.`,
    },
    counterTip: {
      zh: '鎖定我方同橫排最前排單位，將高生命值劍士放於最前格即可有效吸收傷害。',
      en: 'Targets the frontmost unit in its lane. Anchor the front tile with a durable warrior.',
    },
  };
}

export const ENEMY_BESTIARY_ENTRIES: EnemyBestiaryEntry[] = (() => {
  const seenNames = new Set<string>();
  const entries: EnemyBestiaryEntry[] = [];

  for (const stage of STORY_STAGES) {
    for (const enemy of stage.enemies) {
      if (seenNames.has(enemy.name.zh)) continue;
      seenNames.add(enemy.name.zh);
      const { lore, counterTip } = buildEnemyLoreAndTip(enemy, stage.code);
      entries.push({
        key: `${stage.code}_${enemy.id}`,
        name: enemy.name,
        role: enemy.role,
        isBoss: !!enemy.isBoss,
        element: enemy.element,
        hp: enemy.hp,
        atk: enemy.atk,
        def: enemy.def,
        targetMode: enemy.targetMode === 'skip' ? 'skip' : 'front',
        pattern: enemy.pattern,
        stageId: stage.id,
        stageCode: stage.code,
        stageName: stage.name,
        portraitPath: getEnemyPortraitPath(enemy),
        lore,
        counterTip,
      });
    }
  }

  const endlessWave3 = generateEndlessWave(3);
  const endlessBoss = endlessWave3.enemies[0];
  if (endlessBoss) {
    entries.push({
      key: 'endless_overlord',
      name: { zh: '無盡深淵霸主', en: 'Endless Abyss Overlord' },
      role: 'Boss',
      isBoss: true,
      element: endlessBoss.element,
      hp: endlessBoss.hp,
      atk: endlessBoss.atk,
      def: endlessBoss.def,
      targetMode: 'front',
      pattern: endlessBoss.pattern,
      stageId: 103,
      stageCode: 'EX-3+',
      stageName: { zh: '無盡深淵 (每3波登場)', en: 'Endless Abyss (Every 3 Waves)' },
      portraitPath: ENEMY_PORTRAITS.empressBoss,
      lore: {
        zh: '每隔 3 波便會現身無盡深淵的高階統治者，隨波次無限強化生命與破壞力。',
        en: 'Elite Abyssal sovereign appearing every 3 waves in Endless Mode with scaling might.',
      },
      counterTip: {
        zh: '擁有強力縱列 3 格斬擊與高血量，務必善用「奧蕾莉亞 / 雪兒」攻擊祝福搭配高倍率奧義擊破。',
        en: 'Brings heavy 3-tile vertical strikes and high HP. Stack ATK buffs and burst with Ultimates.',
      },
    });
  }

  return entries;
})();
