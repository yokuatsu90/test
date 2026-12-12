import { CHARACTER_MAP, CHARACTERS } from '../data/characters';
import { SaveState } from '../types/game';

const STORAGE_KEY = 'astra_velvet_rpg_save_v1';

export function createInitialSaveState(): SaveState {
  const owned: SaveState['owned'] = {};
  for (const char of CHARACTERS) {
    const starter = char.id === 'seraphina' || char.id === 'aurelia' || char.id === 'beatrice';
    owned[char.id] = {
      unlocked: starter,
      level: 1,
      awakening: 0,
      equippedCostumeId: null,
    };
  }

  return {
    gold: 2500,
    diamonds: 650,
    premiumPity: 0,
    leadCharacterId: 'seraphina',
    tavernAffection: 0,
    clearedStages: [],
    endlessBestWave: 0,
    owned,
    unlockedCostumes: [],
    interactionAffection: {},
    squad: [
      { characterId: 'seraphina', row: 1, col: 2, order: 0 },
      { characterId: 'beatrice', row: 0, col: 2, order: 1 },
      { characterId: 'aurelia', row: 1, col: 0, order: 2 },
    ],
    settings: {
      language: 'zh',
      showCharacterImages: true,
      showTavernHostessImage: true,
      soundEnabled: true,
      battleSpeed: 1,
      showCutInAnimation: true,
    },
  };
}

export function loadSaveState(): SaveState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialSaveState();
    const parsed = JSON.parse(raw) as Partial<SaveState>;
    const initial = createInitialSaveState();
    return {
      ...initial,
      ...parsed,
      owned: { ...initial.owned, ...(parsed.owned || {}) },
      interactionAffection: {},
      settings: { ...initial.settings, ...(parsed.settings || {}) },
      squad: Array.isArray(parsed.squad) && parsed.squad.length > 0 ? parsed.squad : initial.squad,
      clearedStages: Array.isArray(parsed.clearedStages) ? parsed.clearedStages : [],
      unlockedCostumes: Array.isArray(parsed.unlockedCostumes) ? parsed.unlockedCostumes : [],
    };
  } catch {
    return createInitialSaveState();
  }
}

export function persistSaveState(state: SaveState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function getCharacterStats(charId: string, state: SaveState) {
  const def = CHARACTER_MAP[charId];
  const owned = state.owned[charId];
  if (!def || !owned) {
    return { hp: 1000, atk: 200, def: 60, power: 500 };
  }
  const lvScale = 1 + (owned.level - 1) * 0.14;
  const awkScale = 1 + owned.awakening * 0.12;
  const hasCostume = owned.equippedCostumeId === def.costume.id;
  const costumeAtk = hasCostume ? 1 + def.costume.atkBonusPct / 100 : 1;
  const costumeHp = hasCostume ? 1 + def.costume.hpBonusPct / 100 : 1;

  const hp = Math.round(def.baseHp * lvScale * awkScale * costumeHp);
  const atk = Math.round(def.baseAtk * lvScale * awkScale * costumeAtk);
  const defense = Math.round(def.baseDef * lvScale * awkScale);
  const power = Math.round(hp * 0.32 + atk * 2.1 + defense * 1.4);

  return { hp, atk, def: defense, power };
}
