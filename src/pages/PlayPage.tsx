import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Coins,
  FastForward,
  Gem,
  RotateCcw,
  Shield,
  Skull,
  Sparkles,
  Swords,
  Trophy,
  Zap,
} from 'lucide-react';
import { CHARACTER_MAP, CHARACTERS } from '../data/characters';
import { UI_TEXT } from '../data/i18n';
import { generateEndlessWave, getEnemyPortraitPath, STORY_STAGES } from '../data/stages';
import {
  CharacterDef,
  ElementType,
  GridOffset,
  SaveState,
  SquadPlacement,
  StageDef,
  TargetMode,
} from '../types/game';
import { CharacterArt } from '../components/CharacterArt';
import { EnemyBestiary } from '../components/EnemyBestiary';
import { LoadingScreen } from '../components/LoadingScreen';
import { UltimateCutIn } from '../components/UltimateCutIn';
import { getCharacterStats } from '../utils/storage';
import { soundFX } from '../utils/sound';

interface PlayPageProps {
  save: SaveState;
  onUpdateSquad: (squad: SquadPlacement[]) => void;
  onGrantRewards: (gold: number, diamonds: number, clearedStageId?: number, endlessWave?: number) => void;
  onToggleSpeed: () => void;
}

interface CombatAlly {
  charId: string;
  row: 0 | 1 | 2;
  col: 0 | 1 | 2;
  order: number;
  hp: number;
  maxHp: number;
  atk: number;
  def: number;
  critRate: number;
  atkBuffPct: number;
  useUltimate: boolean;
}

interface CombatEnemy {
  uid: string;
  name: { zh: string; en: string };
  role: string;
  row: 0 | 1 | 2;
  col: 0 | 1 | 2;
  hp: number;
  maxHp: number;
  atk: number;
  def: number;
  isBoss?: boolean;
  element: ElementType;
  targetMode: TargetMode;
  pattern: GridOffset[];
}

interface FloatingText {
  id: string;
  side: 'ally' | 'enemy';
  row: number;
  col: number;
  text: string;
  kind: 'dmg' | 'crit' | 'heal' | 'push';
}

function findPrimaryTargetCell(
  attackerRow: number,
  targetMode: TargetMode,
  targets: Array<{ row: number; col: number; hp: number }>,
  isAllyAttacking: boolean
): { row: number; col: number } | null {
  const living = targets.filter((t) => t.hp > 0);
  if (living.length === 0) return null;

  if (targetMode === 'ally') {
    // Healers target themselves or lowest HP ally in same row first
    const sameRow = living.filter((t) => t.row === attackerRow);
    const pool = sameRow.length > 0 ? sameRow : living;
    const lowest = [...pool].sort((a, b) => a.hp - b.hp)[0];
    return { row: lowest.row, col: lowest.col };
  }

  // Row priority: attacker's row first, then closest row
  const sortedRows = [0, 1, 2].sort(
    (a, b) => Math.abs(a - attackerRow) - Math.abs(b - attackerRow)
  );

  for (const r of sortedRows) {
    const inRow = living.filter((t) => t.row === r);
    if (inRow.length === 0) continue;
    if (isAllyAttacking) {
      // Enemy grid: col 0 is front, col 2 is back
      inRow.sort((a, b) => (targetMode === 'front' ? a.col - b.col : b.col - a.col));
    } else {
      // Ally grid: col 2 is front, col 0 is back
      inRow.sort((a, b) => (targetMode === 'front' ? b.col - a.col : a.col - b.col));
    }
    return { row: inRow[0].row, col: inRow[0].col };
  }
  return null;
}

function resolveAffectedCells(
  primary: { row: number; col: number },
  pattern: GridOffset[],
  mirrorCols = false
): Array<{ row: number; col: number }> {
  const cells: Array<{ row: number; col: number }> = [];
  for (const off of pattern) {
    const nr = primary.row + off.dr;
    const nc = primary.col + (mirrorCols ? -off.dc : off.dc);
    if (nr >= 0 && nr <= 2 && nc >= 0 && nc <= 2) {
      cells.push({ row: nr, col: nc });
    }
  }
  return cells;
}

export const PlayPage: React.FC<PlayPageProps> = ({
  save,
  onUpdateSquad,
  onGrantRewards,
  onToggleSpeed,
}) => {
  const lang = save.settings.language;
  const t = UI_TEXT[lang];

  const [modeTab, setModeTab] = useState<'story' | 'endless' | 'bestiary'>('story');
  const [activeStage, setActiveStage] = useState<StageDef | null>(null);
  const [isEndlessBattle, setIsEndlessBattle] = useState(false);
  const [endlessWave, setEndlessWave] = useState<number>(Math.max(1, save.endlessBestWave + 1));

  // Combat State
  const [phase, setPhase] = useState<'PREP' | 'RUNNING' | 'VICTORY' | 'DEFEAT'>('PREP');
  const [turn, setTurn] = useState(1);
  const [sp, setSp] = useState(3);
  const [allies, setAllies] = useState<CombatAlly[]>([]);
  const [enemies, setEnemies] = useState<CombatEnemy[]>([]);
  const [selectedTrayCharId, setSelectedTrayCharId] = useState<string | null>(null);
  const [hoveredUnit, setHoveredUnit] = useState<{ side: 'ally' | 'enemy'; id: string } | null>(null);
  const [actingUnitId, setActingUnitId] = useState<string | null>(null);
  const [shakeCells, setShakeCells] = useState<Record<string, boolean>>({});
  const [floatTexts, setFloatTexts] = useState<FloatingText[]>([]);
  const [combatLog, setCombatLog] = useState<string[]>([]);
  const [cutInPayload, setCutInPayload] = useState<{
    uid: string;
    char: CharacterDef;
    costumeId: string | null;
    resolve: () => void;
  } | null>(null);
  const [earnedReward, setEarnedReward] = useState<{
    gold: number;
    diamonds: number;
    firstClearBonus: number;
  } | null>(null);
  const [battleLoading, setBattleLoading] = useState<{
    stageCode: string;
    stageTitle: string;
    enemyPreviewPath?: string;
  } | null>(null);

  const handleBattleLoadingComplete = useCallback(() => {
    setBattleLoading(null);
  }, []);

  const abortRef = useRef(false);

  const squadPower = useMemo(() => {
    return save.squad.reduce((acc, s) => acc + getCharacterStats(s.characterId, save).power, 0);
  }, [save]);

  const unlockedChars = useMemo(
    () => CHARACTERS.filter((c) => save.owned[c.id]?.unlocked),
    [save.owned]
  );

  const initBattle = useCallback(
    (stage: StageDef, endless: boolean, showLoader = false) => {
      abortRef.current = true;
      setTimeout(() => {
        abortRef.current = false;
      }, 20);

      if (showLoader) {
        const previewEnemy = stage.enemies.find((e) => e.isBoss) || stage.enemies[0];
        setBattleLoading({
          stageCode: stage.code,
          stageTitle: stage.name[lang],
          enemyPreviewPath: previewEnemy ? getEnemyPortraitPath(previewEnemy) : undefined,
        });
      }

      const initialAllies: CombatAlly[] = save.squad
        .filter((s) => save.owned[s.characterId]?.unlocked)
        .sort((a, b) => a.order - b.order)
        .slice(0, 4)
        .map((s, idx) => {
          const def = CHARACTER_MAP[s.characterId];
          const stats = getCharacterStats(s.characterId, save);
          return {
            charId: s.characterId,
            row: s.row,
            col: s.col,
            order: idx,
            hp: stats.hp,
            maxHp: stats.hp,
            atk: stats.atk,
            def: stats.def,
            critRate: def.critRate,
            atkBuffPct: 0,
            useUltimate: true,
          };
        });

      const initialEnemies: CombatEnemy[] = stage.enemies.map((e) => ({
        uid: e.id,
        name: e.name,
        role: e.role,
        row: e.row,
        col: e.col,
        hp: e.hp,
        maxHp: e.hp,
        atk: e.atk,
        def: e.def,
        isBoss: e.isBoss,
        element: e.element,
        targetMode: e.targetMode,
        pattern: e.pattern,
      }));

      setActiveStage(stage);
      setIsEndlessBattle(endless);
      setAllies(initialAllies);
      setEnemies(initialEnemies);
      setTurn(1);
      setSp(3);
      setPhase('PREP');
      setSelectedTrayCharId(null);
      setHoveredUnit(null);
      setActingUnitId(null);
      setFloatTexts([]);
      setEarnedReward(null);
      setCombatLog([
        lang === 'zh'
          ? `進入「${stage.name.zh}」，請部署陣型後點擊開始回合！`
          : `Entered ${stage.name.en}. Position your squad and start Turn 1.`,
      ]);
    },
    [save, lang]
  );

  const triggerFloatText = useCallback(
    (side: 'ally' | 'enemy', row: number, col: number, text: string, kind: FloatingText['kind']) => {
      const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      setFloatTexts((prev) => [...prev, { id, side, row, col, text, kind }]);
      const key = `${side}-${row}-${col}`;
      if (kind !== 'heal') {
        setShakeCells((prev) => ({ ...prev, [key]: true }));
        setTimeout(() => {
          setShakeCells((prev) => ({ ...prev, [key]: false }));
        }, 340);
      }
      setTimeout(() => {
        setFloatTexts((prev) => prev.filter((f) => f.id !== id));
      }, 950);
    },
    []
  );

  const wait = (ms: number) =>
    new Promise<void>((res) => {
      setTimeout(res, Math.round(ms / save.settings.battleSpeed));
    });

  const showCutIn = (char: CharacterDef, costumeId: string | null) =>
    new Promise<void>((resolve) => {
      if (!save.settings.showCutInAnimation) {
        soundFX.playUltimate();
        setTimeout(resolve, Math.round(280 / save.settings.battleSpeed));
        return;
      }
      const uid = `${char.id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      setCutInPayload({
        uid,
        char,
        costumeId,
        resolve: () => {
          setCutInPayload(null);
          setTimeout(resolve, 45);
        },
      });
    });

  // Grid preview highlights when hovering or selecting a unit
  const previewTargets = useMemo(() => {
    const enemyHighlights = new Set<string>();
    const allyHighlights = new Set<string>();

    if (!hoveredUnit) return { enemyHighlights, allyHighlights };

    if (hoveredUnit.side === 'ally') {
      const ally = allies.find((a) => a.charId === hoveredUnit.id && a.hp > 0);
      if (!ally) return { enemyHighlights, allyHighlights };
      const def = CHARACTER_MAP[ally.charId];
      if (def.targetMode === 'ally') {
        const primary = findPrimaryTargetCell(ally.row, 'ally', allies, true);
        if (primary) {
          for (const c of resolveAffectedCells(primary, def.skillPattern)) {
            allyHighlights.add(`${c.row}-${c.col}`);
          }
        }
      } else {
        const primary = findPrimaryTargetCell(ally.row, def.targetMode, enemies, true);
        if (primary) {
          for (const c of resolveAffectedCells(primary, def.skillPattern)) {
            enemyHighlights.add(`${c.row}-${c.col}`);
          }
        }
      }
    } else {
      const enemy = enemies.find((e) => e.uid === hoveredUnit.id && e.hp > 0);
      if (!enemy) return { enemyHighlights, allyHighlights };
      const primary = findPrimaryTargetCell(enemy.row, enemy.targetMode, allies, false);
      if (primary) {
        for (const c of resolveAffectedCells(primary, enemy.pattern, true)) {
          allyHighlights.add(`${c.row}-${c.col}`);
        }
      }
    }

    return { enemyHighlights, allyHighlights };
  }, [hoveredUnit, allies, enemies]);

  const handleAllyGridClick = (row: 0 | 1 | 2, col: 0 | 1 | 2) => {
    if (phase !== 'PREP') return;
    soundFX.playClick();

    const occupant = allies.find((a) => a.row === row && a.col === col && a.hp > 0);

    if (selectedTrayCharId) {
      const existing = allies.find((a) => a.charId === selectedTrayCharId);
      let nextAllies = [...allies];

      if (existing) {
        if (occupant && occupant.charId !== selectedTrayCharId) {
          // Swap positions
          nextAllies = nextAllies.map((a) => {
            if (a.charId === selectedTrayCharId) return { ...a, row, col };
            if (a.charId === occupant.charId) return { ...a, row: existing.row, col: existing.col };
            return a;
          });
        } else {
          nextAllies = nextAllies.map((a) =>
            a.charId === selectedTrayCharId ? { ...a, row, col } : a
          );
        }
      } else {
        // Adding from tray
        if (occupant) {
          // Replace occupant
          nextAllies = nextAllies.filter((a) => a.charId !== occupant.charId);
        } else if (nextAllies.length >= 4) {
          setCombatLog((prev) => [t.roster.squadFull, ...prev].slice(0, 14));
          return;
        }
        const def = CHARACTER_MAP[selectedTrayCharId];
        const stats = getCharacterStats(selectedTrayCharId, save);
        nextAllies.push({
          charId: selectedTrayCharId,
          row,
          col,
          order: nextAllies.length,
          hp: stats.hp,
          maxHp: stats.hp,
          atk: stats.atk,
          def: stats.def,
          critRate: def.critRate,
          atkBuffPct: 0,
          useUltimate: true,
        });
      }

      const normalized = nextAllies
        .sort((a, b) => a.order - b.order)
        .map((a, idx) => ({ ...a, order: idx }));
      setAllies(normalized);
      if (turn === 1) {
        onUpdateSquad(
          normalized.map((a) => ({
            characterId: a.charId,
            row: a.row,
            col: a.col,
            order: a.order,
          }))
        );
      }
      setSelectedTrayCharId(null);
      return;
    }

    if (occupant) {
      setSelectedTrayCharId(occupant.charId);
    }
  };

  const handleCycleOrder = (charId: string) => {
    if (phase !== 'PREP') return;
    soundFX.playClick();
    const sorted = [...allies].sort((a, b) => a.order - b.order);
    const idx = sorted.findIndex((a) => a.charId === charId);
    if (idx < 0 || sorted.length < 2) return;
    const nextIdx = (idx + 1) % sorted.length;
    const swapped = [...sorted];
    [swapped[idx], swapped[nextIdx]] = [swapped[nextIdx], swapped[idx]];
    const updated = swapped.map((a, i) => ({ ...a, order: i }));
    setAllies(updated);
    if (turn === 1) {
      onUpdateSquad(
        updated.map((a) => ({
          characterId: a.charId,
          row: a.row,
          col: a.col,
          order: a.order,
        }))
      );
    }
  };

  const handleToggleUnitUlt = (charId: string) => {
    if (phase !== 'PREP') return;
    soundFX.playClick();
    setAllies((prev) =>
      prev.map((a) => (a.charId === charId ? { ...a, useUltimate: !a.useUltimate } : a))
    );
  };

  const runTurn = async () => {
    if (!activeStage || allies.filter((a) => a.hp > 0).length === 0) return;
    setPhase('RUNNING');
    setSelectedTrayCharId(null);
    abortRef.current = false;

    let simAllies = allies.map((a) => ({ ...a }));
    let simEnemies = enemies.map((e) => ({ ...e }));
    let simSp = sp;

    const pushLog = (msg: string) => {
      setCombatLog((prev) => [msg, ...prev].slice(0, 14));
    };

    // 1. ALLIES TURN
    const orderedAllies = [...simAllies].filter((a) => a.hp > 0).sort((a, b) => a.order - b.order);

    for (const actor of orderedAllies) {
      if (abortRef.current) return;
      if (simEnemies.every((e) => e.hp <= 0)) break;

      const currentActor = simAllies.find((a) => a.charId === actor.charId);
      if (!currentActor || currentActor.hp <= 0) continue;

      const def = CHARACTER_MAP[currentActor.charId];
      const costumeId = save.owned[currentActor.charId]?.equippedCostumeId || null;
      setActingUnitId(currentActor.charId);

      const canUlt = currentActor.useUltimate && simSp >= def.spCost;
      if (canUlt) {
        simSp -= def.spCost;
        setSp(simSp);
        pushLog(
          lang === 'zh'
            ? `✦ ${def.name.zh} 消耗 ${def.spCost} SP 發動奧義「${def.ultimateName.zh}」！`
            : `✦ ${def.name.en} spends ${def.spCost} SP for Ultimate: ${def.ultimateName.en}!`
        );
        await showCutIn(def, costumeId);
      } else {
        simSp = Math.min(6, simSp + 1);
        setSp(simSp);
      }

      if (abortRef.current) return;

      const mult = canUlt ? def.ultimateMultiplier : 1.0;
      const effectiveAtk = Math.round(currentActor.atk * (1 + currentActor.atkBuffPct / 100));

      if (def.isHealer) {
        soundFX.playHeal();
        const primary = findPrimaryTargetCell(currentActor.row, 'ally', simAllies, true);
        if (primary) {
          const cells = resolveAffectedCells(primary, def.skillPattern);
          for (const cell of cells) {
            const targetAlly = simAllies.find((a) => a.hp > 0 && a.row === cell.row && a.col === cell.col);
            if (targetAlly) {
              const healAmt = Math.round(effectiveAtk * 1.45 * mult);
              targetAlly.hp = Math.min(targetAlly.maxHp, targetAlly.hp + healAmt);
              if (def.buffAtkPct) {
                targetAlly.atkBuffPct = Math.max(targetAlly.atkBuffPct, def.buffAtkPct);
              }
              triggerFloatText('ally', targetAlly.row, targetAlly.col, `+${healAmt}`, 'heal');
            }
          }
          pushLog(
            lang === 'zh'
              ? `${def.name.zh} 施展 ${def.skillName.zh}，為夥伴恢復生命並賦予攻擊祝福`
              : `${def.name.en} casts ${def.skillName.en}, healing & blessing allies`
          );
        }
      } else {
        const primary = findPrimaryTargetCell(currentActor.row, def.targetMode, simEnemies, true);
        if (primary) {
          soundFX.playSlash();
          const cells = resolveAffectedCells(primary, def.skillPattern);
          let totalDmg = 0;

          for (const cell of cells) {
            const target = simEnemies.find((e) => e.hp > 0 && e.row === cell.row && e.col === cell.col);
            if (!target) continue;

            const isCrit = Math.random() < currentActor.critRate;
            const raw = Math.max(25, effectiveAtk * mult - target.def * 0.45);
            const dmg = Math.round(raw * (isCrit ? 1.55 : 1.0));
            target.hp = Math.max(0, target.hp - dmg);
            totalDmg += dmg;

            triggerFloatText(
              'enemy',
              target.row,
              target.col,
              isCrit ? `CRIT ${dmg}` : `${dmg}`,
              isCrit ? 'crit' : 'dmg'
            );

            // Knockback / Pull mechanic
            if (target.hp > 0 && def.knockbackCols !== 0) {
              const destCol = target.col + def.knockbackCols;
              if (destCol >= 0 && destCol <= 2) {
                const blocker = simEnemies.find(
                  (e) => e.hp > 0 && e.uid !== target.uid && e.row === target.row && e.col === destCol
                );
                if (blocker) {
                  const colDmg = Math.round(effectiveAtk * 0.35);
                  blocker.hp = Math.max(0, blocker.hp - colDmg);
                  target.hp = Math.max(0, target.hp - colDmg);
                  triggerFloatText('enemy', blocker.row, blocker.col, `${t.play.knockbackTag} ${colDmg}`, 'push');
                } else {
                  target.col = destCol as 0 | 1 | 2;
                }
              } else {
                // Wall collision bonus damage
                const wallDmg = Math.round(effectiveAtk * 0.25);
                target.hp = Math.max(0, target.hp - wallDmg);
                triggerFloatText('enemy', target.row, target.col, `${t.play.knockbackTag} ${wallDmg}`, 'push');
              }
            }
          }

          // Lilith life-drain flavor
          if (def.id === 'lilith' && totalDmg > 0) {
            const drain = Math.round(totalDmg * 0.2);
            currentActor.hp = Math.min(currentActor.maxHp, currentActor.hp + drain);
            triggerFloatText('ally', currentActor.row, currentActor.col, `+${drain}`, 'heal');
          }

          pushLog(
            lang === 'zh'
              ? `${def.name.zh} 造成 ${totalDmg.toLocaleString()} 點總傷害`
              : `${def.name.en} dealt ${totalDmg.toLocaleString()} total damage`
          );
        }
      }

      setAllies([...simAllies]);
      setEnemies([...simEnemies]);
      await wait(520);
    }

    // Check Victory immediately after Allies act
    if (simEnemies.every((e) => e.hp <= 0)) {
      setActingUnitId(null);
      handleVictory(activeStage);
      return;
    }

    // 2. ENEMIES TURN
    const orderedEnemies = [...simEnemies]
      .filter((e) => e.hp > 0)
      .sort((a, b) => a.col - b.col || a.row - b.row);

    for (const foe of orderedEnemies) {
      if (abortRef.current) return;
      if (simAllies.every((a) => a.hp <= 0)) break;

      const currentFoe = simEnemies.find((e) => e.uid === foe.uid);
      if (!currentFoe || currentFoe.hp <= 0) continue;

      setActingUnitId(currentFoe.uid);
      const primary = findPrimaryTargetCell(currentFoe.row, currentFoe.targetMode, simAllies, false);
      if (primary) {
        soundFX.playSlash();
        const cells = resolveAffectedCells(primary, currentFoe.pattern, true);
        let foeDmgTotal = 0;

        for (const cell of cells) {
          const targetAlly = simAllies.find((a) => a.hp > 0 && a.row === cell.row && a.col === cell.col);
          if (!targetAlly) continue;
          const dmg = Math.max(18, Math.round(currentFoe.atk - targetAlly.def * 0.5));
          targetAlly.hp = Math.max(0, targetAlly.hp - dmg);
          foeDmgTotal += dmg;
          triggerFloatText('ally', targetAlly.row, targetAlly.col, `-${dmg}`, 'dmg');
        }

        if (foeDmgTotal > 0) {
          pushLog(
            lang === 'zh'
              ? `${currentFoe.name.zh} 攻擊我方造成 ${foeDmgTotal.toLocaleString()} 點傷害`
              : `${currentFoe.name.en} hit allies for ${foeDmgTotal.toLocaleString()} damage`
          );
        }
      }

      setAllies([...simAllies]);
      await wait(450);
    }

    setActingUnitId(null);

    if (simAllies.every((a) => a.hp <= 0)) {
      setPhase('DEFEAT');
      return;
    }

    // Decay buffs and move to next Prep phase
    simAllies = simAllies.map((a) => ({ ...a, atkBuffPct: 0 }));
    setAllies(simAllies);
    setTurn((prev) => prev + 1);
    setPhase('PREP');
  };

  const handleVictory = (stage: StageDef) => {
    soundFX.playVictory();
    const isFirstClear = !isEndlessBattle && !save.clearedStages.includes(stage.id);
    const firstClearBonus = isFirstClear ? stage.firstClearDiamonds : 0;
    const totalDiamonds = stage.rewardDiamonds + firstClearBonus;

    setEarnedReward({
      gold: stage.rewardGold,
      diamonds: stage.rewardDiamonds,
      firstClearBonus,
    });
    setPhase('VICTORY');

    onGrantRewards(
      stage.rewardGold,
      totalDiamonds,
      isEndlessBattle ? undefined : stage.id,
      isEndlessBattle ? endlessWave : undefined
    );
  };

  // ==================== BATTLE VIEW ====================
  if (activeStage) {
    const livingAllies = allies.filter((a) => a.hp > 0);
    const orderedAllies = [...allies].sort((a, b) => a.order - b.order);

    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-5 pb-24 md:pb-12 space-y-5">
        {battleLoading && (
          <LoadingScreen
            variant="battle"
            language={lang}
            showImages={save.settings.showCharacterImages}
            stageCode={battleLoading.stageCode}
            stageTitle={battleLoading.stageTitle}
            enemyPreviewPath={battleLoading.enemyPreviewPath}
            onComplete={handleBattleLoadingComplete}
          />
        )}

        {cutInPayload && (
          <UltimateCutIn
            key={cutInPayload.uid}
            character={cutInPayload.char}
            equippedCostumeId={cutInPayload.costumeId}
            showImage={save.settings.showCharacterImages}
            language={lang}
            durationMs={Math.round(1800 / save.settings.battleSpeed)}
            onComplete={cutInPayload.resolve}
          />
        )}

        {/* Battle Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#14131B] px-5 py-3.5">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                abortRef.current = true;
                setActiveStage(null);
              }}
              className="text-xs font-medium text-white/70 hover:text-white border border-white/15 rounded-md px-3 py-1.5 cursor-pointer"
            >
              {t.play.backToStages}
            </button>
            <div>
              <p className="text-xs text-[#E5B85B] font-mono-num">
                {activeStage.code}
              </p>
              <h2 className="font-display text-lg font-bold text-[#F4F1EA]">
                {activeStage.name[lang]}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-5 text-xs sm:text-sm font-mono-num">
            <div>
              <span className="text-white/55 mr-2">{t.play.turnLabel}</span>
              <span className="font-semibold text-white">{turn}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-white/55">{t.play.spLabel}</span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5, 6].map((pip) => (
                  <span
                    key={pip}
                    className={`w-2.5 h-3.5 rounded-sm transition-colors ${
                      pip <= sp ? 'bg-[#E5B85B]' : 'bg-white/15'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[#E5B85B] font-semibold">{sp}/6</span>
            </div>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onToggleSpeed();
              }}
              className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-white/10 cursor-pointer"
            >
              <FastForward className="w-3.5 h-3.5 text-[#E5B85B]" />
              <span>{save.settings.battleSpeed}x</span>
            </button>
          </div>
        </div>

        {/* Tactical Prompt */}
        <p className="text-xs text-white/65">
          {t.play.deployHint}
        </p>

        {/* Main 3x3 vs 3x3 Tactical Grid Arena */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* ALLY 3x3 GRID */}
          <div className="rounded-xl border border-white/10 bg-[#14131B] p-4 sm:p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold tracking-wider text-sky-400">
                {t.play.allySide}
              </span>
              <span className="text-xs text-white/50 font-mono-num">
                {livingAllies.length} / 4
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => {
                  const unit = allies.find((a) => a.row === r && a.col === c && a.hp > 0);
                  const def = unit ? CHARACTER_MAP[unit.charId] : null;
                  const cellKey = `${r}-${c}`;
                  const isHighlighted = previewTargets.allyHighlights.has(cellKey);
                  const isShaking = shakeCells[`ally-${cellKey}`];
                  const isSelected = unit && selectedTrayCharId === unit.charId;
                  const isActing = unit && actingUnitId === unit.charId;
                  const floatItem = floatTexts.find(
                    (f) => f.side === 'ally' && f.row === r && f.col === c
                  );

                  return (
                    <button
                      key={`ally-${cellKey}`}
                      type="button"
                      onClick={() => handleAllyGridClick(r as 0 | 1 | 2, c as 0 | 1 | 2)}
                      onMouseEnter={() => unit && setHoveredUnit({ side: 'ally', id: unit.charId })}
                      onMouseLeave={() => setHoveredUnit(null)}
                      className={`relative h-24 sm:h-28 rounded-lg border transition-all overflow-hidden text-left cursor-pointer ${
                        isActing
                          ? 'border-[#E5B85B] ring-2 ring-[#E5B85B]/60'
                          : isSelected
                          ? 'border-sky-400 ring-2 ring-sky-400/50'
                          : isHighlighted
                          ? 'border-emerald-400 bg-emerald-500/15'
                          : unit
                          ? 'border-white/20 bg-[#1C1A26] hover:border-white/40'
                          : selectedTrayCharId
                          ? 'border-dashed border-sky-400/50 bg-sky-400/5 hover:bg-sky-400/15'
                          : 'border-white/10 bg-[#0F0E15] hover:border-white/25'
                      } ${isShaking ? 'animate-hit-shake' : ''}`}
                    >
                      {unit && def ? (
                        <>
                          <CharacterArt
                            character={def}
                            showImage={save.settings.showCharacterImages}
                            equippedCostumeId={save.owned[unit.charId]?.equippedCostumeId}
                            language={lang}
                            compact
                            className="absolute inset-0 opacity-85"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

                          {/* Order Badge */}
                          <span className="absolute top-1.5 left-1.5 w-5 h-5 rounded bg-black/75 border border-white/20 text-[11px] font-mono-num font-bold text-[#E5B85B] flex items-center justify-center">
                            {unit.order + 1}
                          </span>

                          {/* Ult indicator */}
                          {unit.useUltimate && sp >= def.spCost && (
                            <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-[#E11D48] text-[10px] font-bold text-white">
                              ULT
                            </span>
                          )}

                          <div className="absolute bottom-1.5 inset-x-2 space-y-1">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-semibold text-white truncate">
                                {def.name[lang]}
                              </span>
                              {unit.atkBuffPct > 0 && (
                                <span className="text-emerald-300 font-mono-num text-[10px]">
                                  +{unit.atkBuffPct}%
                                </span>
                              )}
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-black/60 overflow-hidden">
                              <div
                                className="h-full bg-emerald-400 transition-all duration-200"
                                style={{ width: `${Math.max(0, (unit.hp / unit.maxHp) * 100)}%` }}
                              />
                            </div>
                            <p className="text-[10px] font-mono-num text-white/75">
                              {unit.hp}/{unit.maxHp}
                            </p>
                          </div>
                        </>
                      ) : (
                        <div className="h-full flex items-center justify-center text-[11px] text-white/25">
                          {c === 2 ? (lang === 'zh' ? '前排' : 'Front') : c === 0 ? (lang === 'zh' ? '後排' : 'Back') : ''}
                        </div>
                      )}

                      {floatItem && (
                        <span
                          className={`animate-float-damage pointer-events-none absolute inset-x-0 top-1/3 text-center font-mono-num text-sm font-bold drop-shadow ${
                            floatItem.kind === 'heal' ? 'text-emerald-300' : 'text-rose-400'
                          }`}
                        >
                          {floatItem.text}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* ENEMY 3x3 GRID */}
          <div className="rounded-xl border border-white/10 bg-[#14131B] p-4 sm:p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold tracking-wider text-rose-400">
                {t.play.enemySide}
              </span>
              <span className="text-xs text-white/50 font-mono-num">
                {enemies.filter((e) => e.hp > 0).length} / {enemies.length}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => {
                  const foe = enemies.find((e) => e.row === r && e.col === c && e.hp > 0);
                  const cellKey = `${r}-${c}`;
                  const isTargeted = previewTargets.enemyHighlights.has(cellKey);
                  const isShaking = shakeCells[`enemy-${cellKey}`];
                  const isActing = foe && actingUnitId === foe.uid;
                  const floatItem = floatTexts.find(
                    (f) => f.side === 'enemy' && f.row === r && f.col === c
                  );

                  return (
                    <div
                      key={`enemy-${cellKey}`}
                      onMouseEnter={() => foe && setHoveredUnit({ side: 'enemy', id: foe.uid })}
                      onMouseLeave={() => setHoveredUnit(null)}
                      className={`relative h-24 sm:h-28 rounded-lg border transition-all overflow-hidden ${
                        isActing
                          ? 'border-rose-400 ring-2 ring-rose-500/60'
                          : isTargeted
                          ? 'border-[#E5B85B] ring-2 ring-[#E5B85B]/60 bg-[#E5B85B]/15'
                          : foe
                          ? foe.isBoss
                            ? 'border-rose-500/50 bg-gradient-to-b from-rose-950/60 to-[#18131E]'
                            : 'border-white/15 bg-[#1D1824]'
                          : 'border-white/10 bg-[#0F0E15]'
                      } ${isShaking ? 'animate-hit-shake' : ''}`}
                    >
                      {foe ? (
                        <>
                          {save.settings.showCharacterImages ? (
                            <img
                              src={getEnemyPortraitPath(foe)}
                              alt={foe.name[lang]}
                              referrerPolicy="no-referrer"
                              draggable={false}
                              className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-top opacity-85"
                            />
                          ) : (
                            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                              {foe.isBoss ? (
                                <Skull className="w-8 h-8 text-rose-400/75" />
                              ) : (
                                <Shield className="w-6 h-6 text-white/35" />
                              )}
                            </div>
                          )}
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/20" />

                          <span
                            className={`absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              foe.isBoss
                                ? 'bg-rose-600 text-white'
                                : 'bg-black/70 text-rose-300 border border-white/15'
                            }`}
                          >
                            {foe.isBoss ? 'BOSS' : foe.role}
                          </span>
                          <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/70 text-[10px] text-white/75 font-mono-num">
                            {foe.targetMode === 'skip' ? 'SKIP' : 'FRONT'}
                          </span>

                          <div className="absolute bottom-1.5 inset-x-2 space-y-1">
                            <p className="text-[11px] font-semibold text-[#F4F1EA] truncate">
                              {foe.name[lang]}
                            </p>
                            <div className="h-1.5 w-full rounded-full bg-black/60 overflow-hidden">
                              <div
                                className="h-full bg-rose-500 transition-all duration-200"
                                style={{ width: `${Math.max(0, (foe.hp / foe.maxHp) * 100)}%` }}
                              />
                            </div>
                            <p className="text-[10px] font-mono-num text-white/75">
                              {foe.hp}/{foe.maxHp}
                            </p>
                          </div>
                        </>
                      ) : (
                        <div className="h-full flex items-center justify-center text-[11px] text-white/20">
                          {c === 0 ? (lang === 'zh' ? '前排' : 'Front') : ''}
                        </div>
                      )}

                      {floatItem && (
                        <span
                          className={`animate-float-damage pointer-events-none absolute inset-x-0 top-1/3 text-center font-mono-num text-sm font-bold drop-shadow ${
                            floatItem.kind === 'crit'
                              ? 'text-[#F5C451] scale-110'
                              : floatItem.kind === 'push'
                              ? 'text-sky-300'
                              : 'text-white'
                          }`}
                        >
                          {floatItem.text}
                        </span>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Squad Action Order + Controls + Deployment Tray */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Action Order & Start Turn */}
          <div className="lg:col-span-7 rounded-xl border border-white/10 bg-[#14131B] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold text-white/75">{t.play.turnOrder}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={phase === 'RUNNING'}
                  onClick={() => initBattle(activeStage, isEndlessBattle)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-white/80 hover:bg-white/10 disabled:opacity-40 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.play.resetBattle}</span>
                </button>
                <button
                  type="button"
                  disabled={phase !== 'PREP' || livingAllies.length === 0}
                  onClick={runTurn}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#E11D48] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#BE123C] disabled:opacity-45 transition-colors cursor-pointer"
                >
                  <Swords className="w-4 h-4" />
                  <span>{turn === 1 ? t.play.startTurn : t.play.nextTurn}</span>
                </button>
              </div>
            </div>

            {livingAllies.length === 0 && (
              <p className="text-xs text-rose-400">{t.play.noSquadWarning}</p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {orderedAllies.map((ally) => {
                const def = CHARACTER_MAP[ally.charId];
                if (!def) return null;
                const alive = ally.hp > 0;
                return (
                  <div
                    key={ally.charId}
                    className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 ${
                      alive
                        ? 'border-white/15 bg-[#1C1A26]'
                        : 'border-white/5 bg-[#111017] opacity-45'
                    }`}
                  >
                    <button
                      type="button"
                      disabled={phase !== 'PREP' || !alive}
                      onClick={() => handleCycleOrder(ally.charId)}
                      className="flex items-center gap-2.5 text-left cursor-pointer min-w-0"
                    >
                      <span className="w-6 h-6 rounded bg-[#E5B85B]/15 border border-[#E5B85B]/40 text-xs font-mono-num font-bold text-[#E5B85B] flex items-center justify-center shrink-0">
                        {ally.order + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white truncate">
                          {def.name[lang]}
                        </p>
                        <p className="text-[11px] text-white/55 truncate">
                          {def.skillName[lang]}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      disabled={phase !== 'PREP' || !alive}
                      onClick={() => handleToggleUnitUlt(ally.charId)}
                      className={`px-2 py-1 rounded text-[11px] font-mono-num font-semibold border cursor-pointer shrink-0 ${
                        ally.useUltimate
                          ? 'border-[#E11D48] bg-[#E11D48]/20 text-rose-300'
                          : 'border-white/15 bg-white/5 text-white/45'
                      }`}
                    >
                      ULT ({def.spCost}SP)
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Deployment Tray */}
            {phase === 'PREP' && (
              <div className="pt-2 border-t border-white/10 space-y-2">
                <p className="text-xs text-white/60">{t.play.selectAllyToPlace}</p>
                <div className="flex flex-wrap gap-2">
                  {unlockedChars.map((c) => {
                    const deployed = allies.some((a) => a.charId === c.id && a.hp > 0);
                    const selected = selectedTrayCharId === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          soundFX.playClick();
                          setSelectedTrayCharId(selected ? null : c.id);
                        }}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                          selected
                            ? 'border-sky-400 bg-sky-400/20 text-white'
                            : deployed
                            ? 'border-[#E5B85B]/40 bg-[#E5B85B]/10 text-[#E5B85B]'
                            : 'border-white/15 bg-white/5 text-white/80 hover:bg-white/10'
                        }`}
                      >
                        {c.name[lang]} ({c.rarity})
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Combat Log */}
          <div className="lg:col-span-5 rounded-xl border border-white/10 bg-[#14131B] p-5 flex flex-col">
            <p className="text-xs font-semibold text-white/75 mb-3">
              {t.play.combatLogTitle}
            </p>
            <div className="flex-1 space-y-1.5 max-h-48 overflow-y-auto pr-1 text-xs text-white/70">
              {combatLog.map((entry, idx) => (
                <p key={idx} className={idx === 0 ? 'text-[#F4F1EA] font-medium' : 'text-white/55'}>
                  {entry}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Victory / Defeat Modal */}
        {(phase === 'VICTORY' || phase === 'DEFEAT') && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="w-full max-w-md rounded-xl border border-white/15 bg-[#14131B] p-7 text-center space-y-5 shadow-2xl">
              {phase === 'VICTORY' ? (
                <>
                  <Trophy className="w-12 h-12 text-[#E5B85B] mx-auto" />
                  <h3 className="font-display text-2xl font-bold text-[#F4F1EA]">
                    {t.play.victoryTitle}
                  </h3>
                  {earnedReward && (
                    <div className="rounded-lg border border-white/10 bg-[#1C1A26] p-4 space-y-2 text-sm font-mono-num">
                      <div className="flex items-center justify-between">
                        <span className="text-white/65">{t.currencies.gold}</span>
                        <span className="text-[#E5B85B] font-semibold">
                          +{earnedReward.gold.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-white/65">{t.currencies.diamonds}</span>
                        <span className="text-sky-400 font-semibold">
                          +{earnedReward.diamonds.toLocaleString()}
                        </span>
                      </div>
                      {earnedReward.firstClearBonus > 0 && (
                        <div className="flex items-center justify-between pt-1 border-t border-white/10">
                          <span className="text-emerald-400">{t.play.firstClear}</span>
                          <span className="text-emerald-400 font-semibold">
                            +{earnedReward.firstClearBonus}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                  <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
                    {isEndlessBattle && (
                      <button
                        type="button"
                        onClick={() => {
                          const next = endlessWave + 1;
                          setEndlessWave(next);
                          initBattle(generateEndlessWave(next), true);
                        }}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E11D48] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#BE123C] cursor-pointer"
                      >
                        <span>{t.play.nextWaveBtn}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveStage(null)}
                      className="rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 cursor-pointer"
                    >
                      {t.play.claimRewards}
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <Skull className="w-12 h-12 text-rose-500 mx-auto" />
                  <h3 className="font-display text-2xl font-bold text-[#F4F1EA]">
                    {t.play.defeatTitle}
                  </h3>
                  <div className="flex gap-3 justify-center">
                    <button
                      type="button"
                      onClick={() => initBattle(activeStage, isEndlessBattle)}
                      className="rounded-lg bg-[#E11D48] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#BE123C] cursor-pointer"
                    >
                      {t.play.retryBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveStage(null)}
                      className="rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 cursor-pointer"
                    >
                      {t.play.backToStages}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==================== STAGE SELECT VIEW ====================
  const previewEndlessStage = generateEndlessWave(endlessWave);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-6 pb-24 md:pb-12 space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
            {modeTab === 'story'
              ? t.play.stageSelectTitle
              : modeTab === 'endless'
              ? t.play.endlessTitle
              : t.bestiary.title}
          </h1>
          <p className="text-xs text-white/60 mt-1 font-mono-num">
            {lang === 'zh' ? '目前出戰隊伍戰力：' : 'Current Squad Power: '}
            <span className="text-[#E5B85B] font-semibold">{squadPower.toLocaleString()}</span>
          </p>
        </div>

        {/* Mode Segmented Filter */}
        <div className="inline-flex flex-wrap rounded-lg border border-white/10 bg-[#14131B] p-1 self-start">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setModeTab('story');
            }}
            className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              modeTab === 'story'
                ? 'bg-[#E5B85B] text-[#0C0B10]'
                : 'text-white/65 hover:text-white'
            }`}
          >
            {t.play.storyTab}
          </button>
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setModeTab('endless');
            }}
            className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              modeTab === 'endless'
                ? 'bg-[#E11D48] text-white'
                : 'text-white/65 hover:text-white'
            }`}
          >
            {t.play.endlessTab}
          </button>
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setModeTab('bestiary');
            }}
            className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              modeTab === 'bestiary'
                ? 'bg-white/15 text-[#F4F1EA]'
                : 'text-white/65 hover:text-white'
            }`}
          >
            {t.play.bestiaryTab}
          </button>
        </div>
      </div>

      {modeTab === 'bestiary' ? (
        <EnemyBestiary save={save} hideHeader />
      ) : modeTab === 'story' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {STORY_STAGES.map((stage) => {
            const isCleared = save.clearedStages.includes(stage.id);
            return (
              <div
                key={stage.id}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#14131B] p-5 hover:border-[#E5B85B]/45 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-white/55 font-mono-num">
                      <span className="text-[#E5B85B] font-semibold">{stage.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {t.play.recommendedPower} {stage.recommendedPower}
                      </span>
                      {isCleared && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-400 inline-flex items-center gap-1">
                            <Check className="w-3 h-3" />
                            {t.play.cleared}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#F4F1EA] mt-1 truncate">
                      {stage.name[lang]}
                    </h3>
                    <p className="text-xs text-white/65 mt-1">{stage.subtitle[lang]}</p>
                  </div>
                  {save.settings.showCharacterImages && stage.enemies[0] && (
                    <div className="w-12 h-16 rounded-md border border-white/15 overflow-hidden shrink-0 bg-[#100E16]">
                      <img
                        src={getEnemyPortraitPath(stage.enemies[0])}
                        alt={stage.enemies[0].name[lang]}
                        referrerPolicy="no-referrer"
                        draggable={false}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-4 text-xs font-mono-num text-white/80">
                    <span className="flex items-center gap-1">
                      <Coins className="w-3.5 h-3.5 text-[#E5B85B]" />
                      +{stage.rewardGold}
                    </span>
                    <span className="flex items-center gap-1">
                      <Gem className="w-3.5 h-3.5 text-sky-400" />
                      +{stage.rewardDiamonds}
                    </span>
                    {!isCleared && (
                      <span className="text-emerald-400">
                        ({t.play.firstClear} +{stage.firstClearDiamonds})
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      initBattle(stage, false, true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#E11D48] px-4 py-2 text-xs font-semibold text-white hover:bg-[#BE123C] transition-colors cursor-pointer"
                  >
                    <Swords className="w-3.5 h-3.5" />
                    <span>{t.play.enterStage}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Endless Abyss View */
        <div className="rounded-xl border border-rose-500/30 bg-gradient-to-br from-[#1B121D] to-[#14131B] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs text-rose-400 font-semibold">
                <Zap className="w-4 h-4" />
                <span>EX-MODE</span>
                <span aria-hidden="true">·</span>
                <span>{t.play.bestWave}: {save.endlessBestWave}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {t.play.endlessTitle}
              </h2>
              <p className="text-sm text-white/70 leading-relaxed">
                {t.play.endlessDesc}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#0C0B10]/70 p-5 min-w-[260px] space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/60">{t.play.startWave}</span>
                <div className="flex items-center gap-2 font-mono-num">
                  <button
                    type="button"
                    onClick={() => setEndlessWave((w) => Math.max(1, w - 1))}
                    className="w-7 h-7 rounded border border-white/15 bg-white/5 hover:bg-white/10 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-bold text-[#E5B85B]">
                    W.{endlessWave}
                  </span>
                  <button
                    type="button"
                    onClick={() => setEndlessWave((w) => Math.min(save.endlessBestWave + 1, w + 1))}
                    className="w-7 h-7 rounded border border-white/15 bg-white/5 hover:bg-white/10 cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="space-y-1.5 text-xs font-mono-num border-t border-white/10 pt-3">
                <div className="flex justify-between">
                  <span className="text-white/60">{t.play.recommendedPower}</span>
                  <span className="text-white">{previewEndlessStage.recommendedPower.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">{t.currencies.gold}</span>
                  <span className="text-[#E5B85B]">+{previewEndlessStage.rewardGold.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">{t.currencies.diamonds}</span>
                  <span className="text-sky-400">+{previewEndlessStage.rewardDiamonds.toLocaleString()}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  initBattle(previewEndlessStage, true, true);
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#E11D48] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#BE123C] cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>{t.play.enterStage} (Wave {endlessWave})</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
