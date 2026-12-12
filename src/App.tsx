import { useCallback, useEffect, useState } from 'react';
import { InteractionModal } from './components/InteractionModal';
import { LoadingScreen } from './components/LoadingScreen';
import { TopNav } from './components/TopNav';
import { CHARACTER_MAP, CHARACTERS } from './data/characters';
import { INTERACTION_PROFILES } from './data/interactions';
import { HomePage } from './pages/HomePage';
import { PlayPage } from './pages/PlayPage';
import { RosterPage } from './pages/RosterPage';
import { TavernPage } from './pages/TavernPage';
import { SettingsPage } from './pages/SettingsPage';
import {
  BannerType,
  GachaPullItem,
  GameSettings,
  PageId,
  SaveState,
  SquadPlacement,
} from './types/game';
import { createInitialSaveState, loadSaveState, persistSaveState } from './utils/storage';
import { soundFX } from './utils/sound';

export default function App() {
  const [save, setSave] = useState<SaveState>(() => loadSaveState());
  const [page, setPage] = useState<PageId>('home');
  const [showBootLoading, setShowBootLoading] = useState(true);
  const [activeInteractionCharId, setActiveInteractionCharId] = useState<string | null>(null);

  const handleBootLoadingComplete = useCallback(() => {
    setShowBootLoading(false);
  }, []);

  useEffect(() => {
    persistSaveState(save);
    soundFX.enabled = save.settings.soundEnabled;
    document.documentElement.lang = save.settings.language === 'zh' ? 'zh-Hant' : 'en';
  }, [save]);

  const handleNavigate = (nextPage: PageId) => {
    if (nextPage === 'tavern') {
      setSave((prev) => ({ ...prev, tavernAffection: 0 }));
    }
    setPage(nextPage);
  };

  const handleUpdateSquad = (squad: SquadPlacement[]) => {
    setSave((prev) => ({ ...prev, squad }));
  };

  const handleGrantRewards = (
    gold: number,
    diamonds: number,
    clearedStageId?: number,
    endlessWave?: number
  ) => {
    setSave((prev) => {
      const clearedStages =
        clearedStageId && !prev.clearedStages.includes(clearedStageId)
          ? [...prev.clearedStages, clearedStageId]
          : prev.clearedStages;
      const endlessBestWave =
        endlessWave && endlessWave > prev.endlessBestWave
          ? endlessWave
          : prev.endlessBestWave;

      return {
        ...prev,
        gold: prev.gold + gold,
        diamonds: prev.diamonds + diamonds,
        clearedStages,
        endlessBestWave,
      };
    });
  };

  const handleToggleSquadMember = (charId: string) => {
    setSave((prev) => {
      const exists = prev.squad.some((s) => s.characterId === charId);
      if (exists) {
        const filtered = prev.squad
          .filter((s) => s.characterId !== charId)
          .map((s, idx) => ({ ...s, order: idx }));
        return { ...prev, squad: filtered };
      }
      if (prev.squad.length >= 4) return prev;

      // Find an unoccupied grid cell
      const occupied = new Set(prev.squad.map((s) => `${s.row}-${s.col}`));
      const candidates: Array<{ row: 0 | 1 | 2; col: 0 | 1 | 2 }> = [
        { row: 1, col: 2 },
        { row: 0, col: 2 },
        { row: 2, col: 2 },
        { row: 1, col: 1 },
        { row: 0, col: 1 },
        { row: 2, col: 1 },
        { row: 1, col: 0 },
        { row: 0, col: 0 },
        { row: 2, col: 0 },
      ];
      const free = candidates.find((c) => !occupied.has(`${c.row}-${c.col}`)) || {
        row: 0,
        col: 0,
      };
      return {
        ...prev,
        squad: [
          ...prev.squad,
          {
            characterId: charId,
            row: free.row,
            col: free.col,
            order: prev.squad.length,
          },
        ],
      };
    });
  };

  const handleSetLead = (charId: string) => {
    setSave((prev) => ({ ...prev, leadCharacterId: charId }));
  };

  const handleLevelUp = (charId: string, costGold: number) => {
    setSave((prev) => {
      if (prev.gold < costGold) return prev;
      const current = prev.owned[charId];
      if (!current || !current.unlocked) return prev;
      return {
        ...prev,
        gold: prev.gold - costGold,
        owned: {
          ...prev.owned,
          [charId]: { ...current, level: current.level + 1 },
        },
      };
    });
  };

  const handleEquipCostume = (charId: string, costumeId: string | null) => {
    setSave((prev) => {
      const current = prev.owned[charId];
      if (!current) return prev;
      return {
        ...prev,
        owned: {
          ...prev.owned,
          [charId]: { ...current, equippedCostumeId: costumeId },
        },
      };
    });
  };

  const handleSpendAndApplyPulls = (
    banner: BannerType,
    goldCost: number,
    diamondCost: number,
    results: GachaPullItem[],
    nextPity: number
  ) => {
    setSave((prev) => {
      let gold = prev.gold - goldCost;
      let diamonds = prev.diamonds - diamondCost;
      const owned = { ...prev.owned };
      const unlockedCostumes = new Set(prev.unlockedCostumes);

      for (const item of results) {
        if (item.kind === 'costume' && item.costumeId) {
          if (unlockedCostumes.has(item.costumeId)) {
            gold += item.refundGold || 0;
            diamonds += item.refundDiamonds || 0;
          } else {
            unlockedCostumes.add(item.costumeId);
          }
        } else {
          const cur = owned[item.characterId];
          if (cur && cur.unlocked) {
            owned[item.characterId] = {
              ...cur,
              awakening: Math.min(5, cur.awakening + 1),
            };
            gold += item.refundGold || 0;
          } else if (cur) {
            owned[item.characterId] = {
              ...cur,
              unlocked: true,
            };
          }
        }
      }

      return {
        ...prev,
        gold,
        diamonds,
        premiumPity: banner === 'premium' ? nextPity : prev.premiumPity,
        tavernAffection: prev.tavernAffection + results.length * 2,
        owned,
        unlockedCostumes: Array.from(unlockedCostumes),
      };
    });
  };

  const handleTavernDrink = () => {
    setSave((prev) => {
      if (prev.gold < 100) return prev;
      return {
        ...prev,
        gold: prev.gold - 100,
        tavernAffection: prev.tavernAffection + 10,
      };
    });
  };

  const handleTavernChat = () => {
    setSave((prev) => ({
      ...prev,
      tavernAffection: prev.tavernAffection + 2,
    }));
  };

  const handleUpdateSettings = (patch: Partial<GameSettings>) => {
    setSave((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const handleResetSave = () => {
    const fresh = createInitialSaveState();
    setSave(fresh);
  };

  const handleResetTavernAffection = () => {
    setSave((prev) => (prev.tavernAffection === 0 ? prev : { ...prev, tavernAffection: 0 }));
  };

  const handleInteractionGain = (charId: string, delta: number, goldCost = 0) => {
    setSave((prev) => {
      if (goldCost > 0 && prev.gold < goldCost) return prev;
      const current = prev.interactionAffection[charId] || 0;
      const next = Math.max(0, Math.min(100, current + delta));
      return {
        ...prev,
        gold: prev.gold - goldCost,
        interactionAffection: {
          ...prev.interactionAffection,
          [charId]: next,
        },
      };
    });
  };

  const handleOpenInteraction = (charId: string) => {
    setSave((prev) => ({
      ...prev,
      interactionAffection: {
        ...prev.interactionAffection,
        [charId]: 0,
      },
    }));
    setActiveInteractionCharId(charId);
  };

  const handleCloseInteraction = useCallback(() => {
    if (activeInteractionCharId) {
      const targetId = activeInteractionCharId;
      setSave((prev) => ({
        ...prev,
        interactionAffection: {
          ...prev.interactionAffection,
          [targetId]: 0,
        },
      }));
    }
    setActiveInteractionCharId(null);
  }, [activeInteractionCharId]);

  const leadChar = CHARACTER_MAP[save.leadCharacterId] || CHARACTERS[0];
  const interactionChar = activeInteractionCharId ? CHARACTER_MAP[activeInteractionCharId] : null;
  const interactionProfile = activeInteractionCharId
    ? INTERACTION_PROFILES[activeInteractionCharId]
    : null;

  return (
    <div className="min-h-screen bg-[#0C0B10] text-[#F4F1EA]">
      {showBootLoading && (
        <LoadingScreen
          variant="boot"
          language={save.settings.language}
          showImages={save.settings.showCharacterImages}
          leadCharacter={leadChar}
          equippedCostumeId={save.owned[leadChar.id]?.equippedCostumeId}
          onComplete={handleBootLoadingComplete}
        />
      )}

      {interactionChar && interactionProfile && (
        <InteractionModal
          character={interactionChar}
          profile={interactionProfile}
          affection={save.interactionAffection[interactionChar.id] || 0}
          gold={save.gold}
          language={save.settings.language}
          showImages={save.settings.showCharacterImages}
          onTouchGain={(delta) => handleInteractionGain(interactionChar.id, delta)}
          onGiftGain={(delta, cost) => handleInteractionGain(interactionChar.id, delta, cost)}
          onClose={handleCloseInteraction}
        />
      )}

      <TopNav
        currentPage={page}
        onNavigate={handleNavigate}
        gold={save.gold}
        diamonds={save.diamonds}
        language={save.settings.language}
      />

      <main>
        {page === 'home' && (
          <HomePage
            save={save}
            onNavigate={handleNavigate}
            onOpenInteraction={handleOpenInteraction}
          />
        )}
        {page === 'play' && (
          <PlayPage
            save={save}
            onUpdateSquad={handleUpdateSquad}
            onGrantRewards={handleGrantRewards}
            onToggleSpeed={() =>
              handleUpdateSettings({
                battleSpeed: save.settings.battleSpeed === 1 ? 2 : 1,
              })
            }
          />
        )}
        {page === 'roster' && (
          <RosterPage
            save={save}
            onToggleSquadMember={handleToggleSquadMember}
            onSetLead={handleSetLead}
            onLevelUp={handleLevelUp}
            onEquipCostume={handleEquipCostume}
            onOpenInteraction={handleOpenInteraction}
            isInteractionOpen={!!activeInteractionCharId}
            onNavigate={handleNavigate}
          />
        )}
        {page === 'tavern' && (
          <TavernPage
            save={save}
            onSpendAndApplyPulls={handleSpendAndApplyPulls}
            onTavernDrink={handleTavernDrink}
            onTavernChat={handleTavernChat}
            onResetAffection={handleResetTavernAffection}
          />
        )}
        {page === 'settings' && (
          <SettingsPage
            settings={save.settings}
            onUpdateSettings={handleUpdateSettings}
            onResetSave={handleResetSave}
          />
        )}
      </main>
    </div>
  );
}
