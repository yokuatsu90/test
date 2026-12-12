export type Language = 'zh' | 'en';

export type PageId = 'home' | 'play' | 'roster' | 'tavern' | 'settings';

export type Rarity = 'SSR' | 'SR' | 'R';

export type ElementType = 'fire' | 'water' | 'wind' | 'light' | 'dark';

export type RoleType = 'warrior' | 'mage' | 'assassin' | 'healer' | 'archer';

export type TargetMode = 'front' | 'skip' | 'ally';

export interface GridOffset {
  dr: number; // relative row offset from primary target
  dc: number; // relative col offset from primary target
}

export interface CostumeDef {
  id: string;
  characterId: string;
  name: { zh: string; en: string };
  themeDesc: { zh: string; en: string };
  imagePath?: string;
  accentColor: string;
  gradientClass: string;
  atkBonusPct: number;
  hpBonusPct: number;
}

export interface CharacterDef {
  id: string;
  name: { zh: string; en: string };
  title: { zh: string; en: string };
  rarity: Rarity;
  element: ElementType;
  role: RoleType;
  imagePath?: string; // Generated raster anime art if available
  svgVariant: 'beatrice' | 'lilith' | 'yuki' | 'valeria' | 'mina';
  accentColor: string;
  baseHp: number;
  baseAtk: number;
  baseDef: number;
  critRate: number;
  targetMode: TargetMode;
  skillPattern: GridOffset[]; // Relative to primary target tile
  knockbackCols: number; // Brown Dust 2 signature knockback (0, 1, or -1)
  skillName: { zh: string; en: string };
  skillDesc: { zh: string; en: string };
  ultimateName: { zh: string; en: string };
  ultimateQuote: { zh: string; en: string };
  ultimateMultiplier: number;
  spCost: number;
  isHealer?: boolean;
  buffAtkPct?: number;
  lobbyQuotes: { zh: string[]; en: string[] };
  costume: CostumeDef;
}

export interface OwnedCharacterState {
  unlocked: boolean;
  level: number;
  awakening: number; // +0 to +5 from duplicate pulls
  equippedCostumeId: string | null;
}

export interface EnemyUnitDef {
  id: string;
  name: { zh: string; en: string };
  role: string;
  row: 0 | 1 | 2;
  col: 0 | 1 | 2;
  hp: number;
  atk: number;
  def: number;
  isBoss?: boolean;
  element: ElementType;
  targetMode: TargetMode;
  pattern: GridOffset[];
}

export interface StageDef {
  id: number;
  code: string;
  name: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  recommendedPower: number;
  rewardGold: number;
  rewardDiamonds: number;
  firstClearDiamonds: number;
  enemies: EnemyUnitDef[];
}

export type BannerType = 'standard' | 'premium' | 'costume';

export interface GachaPullItem {
  uid: string;
  kind: 'character' | 'costume';
  characterId: string;
  costumeId?: string;
  rarity: Rarity;
  isNew: boolean;
  isDuplicate: boolean;
  refundGold?: number;
  refundDiamonds?: number;
}

export interface GameSettings {
  language: Language;
  showCharacterImages: boolean;
  showTavernHostessImage: boolean;
  soundEnabled: boolean;
  battleSpeed: 1 | 2;
  showCutInAnimation: boolean;
}

export interface SquadPlacement {
  characterId: string;
  row: 0 | 1 | 2;
  col: 0 | 1 | 2;
  order: number; // 0..3
}

export interface SaveState {
  gold: number;
  diamonds: number;
  premiumPity: number; // 0..24, guaranteed SSR at 25th pull
  leadCharacterId: string;
  tavernAffection: number;
  clearedStages: number[]; // stage ids 1..10
  endlessBestWave: number;
  owned: Record<string, OwnedCharacterState>;
  unlockedCostumes: string[];
  interactionAffection: Record<string, number>;
  squad: SquadPlacement[];
  settings: GameSettings;
}
