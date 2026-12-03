"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  GameSettings,
  LevelProgress,
  LevelResult,
  NodeState,
  TechniqueId,
} from "@/types/game";
import { WORLDS } from "@/data/worlds";

interface GameState {
  xp: number;
  coins: number;
  gems: number;
  currentWorldId: string;
  levelProgress: Record<string, LevelProgress>;
  learnedTechniques: TechniqueId[];
  settings: GameSettings;
  setCurrentWorld: (worldId: string) => void;
  updateSettings: (partial: Partial<GameSettings>) => void;
  markTechniqueLearned: (techniqueId: TechniqueId) => void;
  recordLevelResult: (result: LevelResult) => void;
  getNodeState: (levelId: string) => NodeState;
  resetProgress: () => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      xp: 0,
      coins: 0,
      gems: 0,
      currentWorldId: "world-1",
      levelProgress: {},
      learnedTechniques: [],
      settings: {
        soundEnabled: true,
        reducedMotion: false,
      },

      setCurrentWorld: (worldId) => set({ currentWorldId: worldId }),

      updateSettings: (partial) =>
        set((state) => ({
          settings: { ...state.settings, ...partial },
        })),

      markTechniqueLearned: (techniqueId) =>
        set((state) => {
          if (state.learnedTechniques.includes(techniqueId)) return state;
          return {
            learnedTechniques: [...state.learnedTechniques, techniqueId],
          };
        }),

      recordLevelResult: (result) => {
        if (!result.victory) return;
        set((state) => {
          const existing = state.levelProgress[result.levelId];
          const nextLevelProgress: LevelProgress = {
            completed: true,
            mastered: Boolean(existing?.mastered || result.mastered),
            bestScore: Math.max(existing?.bestScore ?? 0, result.score),
            bestAccuracy: Math.max(existing?.bestAccuracy ?? 0, result.accuracy),
            bestCombo: Math.max(existing?.bestCombo ?? 0, result.bestCombo),
          };
          return {
            xp: state.xp + result.xpEarned,
            coins: state.coins + result.coinsEarned,
            gems: state.gems + (result.mastered ? 1 : 0),
            levelProgress: {
              ...state.levelProgress,
              [result.levelId]: nextLevelProgress,
            },
          };
        });
      },

      getNodeState: (levelId) => {
        const { levelProgress } = get();
        const lp = levelProgress[levelId];
        if (lp?.mastered) return "mastered";
        if (lp?.completed) return "completed";

        for (const world of WORLDS) {
          const idx = world.levels.findIndex((l) => l.id === levelId);
          if (idx === -1) continue;
          if (idx === 0) return "available";
          const prevLevel = world.levels[idx - 1];
          if (prevLevel && levelProgress[prevLevel.id]?.completed) {
            return "available";
          }
          return "locked";
        }
        return "locked";
      },

      resetProgress: () =>
        set({
          xp: 0,
          coins: 0,
          gems: 0,
          currentWorldId: "world-1",
          levelProgress: {},
          learnedTechniques: [],
        }),
    }),
    {
      name: "mathoria_game_store_v1",
    }
  )
);
