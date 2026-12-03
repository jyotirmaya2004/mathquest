"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  GameSettings,
  LevelResult,
  NodeState,
  PlayerProgress,
  TechniqueId,
} from "@/types/game";
import { WORLDS } from "@/data/worlds";

const PROGRESS_KEY = "vedic_math_quest_progress_v1";
const SETTINGS_KEY = "vedic_math_quest_settings_v1";

const DEFAULT_PROGRESS: PlayerProgress = {
  xp: 0,
  coins: 0,
  levelProgress: {},
  learnedTechniques: [],
};

const DEFAULT_SETTINGS: GameSettings = {
  soundEnabled: true,
  reducedMotion: false,
};

export function useGameProgress() {
  const [progress, setProgress] = useState<PlayerProgress>(DEFAULT_PROGRESS);
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const rawProgress = window.localStorage.getItem(PROGRESS_KEY);
      if (rawProgress) {
        setProgress(JSON.parse(rawProgress) as PlayerProgress);
      }
      const rawSettings = window.localStorage.getItem(SETTINGS_KEY);
      if (rawSettings) {
        setSettings(JSON.parse(rawSettings) as GameSettings);
      }
    } catch {
      // Ignore storage errors in private browsing
    } finally {
      setHydrated(true);
    }
  }, []);

  const persistProgress = useCallback((next: PlayerProgress) => {
    setProgress(next);
    try {
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const updateSettings = useCallback((partial: Partial<GameSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      try {
        window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const markTechniqueLearned = useCallback(
    (techniqueId: TechniqueId) => {
      if (progress.learnedTechniques.includes(techniqueId)) return;
      persistProgress({
        ...progress,
        learnedTechniques: [...progress.learnedTechniques, techniqueId],
      });
    },
    [progress, persistProgress]
  );

  const recordLevelResult = useCallback(
    (result: LevelResult) => {
      if (!result.victory) return;
      const existing = progress.levelProgress[result.levelId];
      const nextLevelProgress = {
        completed: true,
        mastered: Boolean(existing?.mastered || result.mastered),
        bestScore: Math.max(existing?.bestScore ?? 0, result.score),
        bestAccuracy: Math.max(existing?.bestAccuracy ?? 0, result.accuracy),
        bestCombo: Math.max(existing?.bestCombo ?? 0, result.bestCombo),
      };

      persistProgress({
        ...progress,
        xp: progress.xp + result.xpEarned,
        coins: progress.coins + result.coinsEarned,
        levelProgress: {
          ...progress.levelProgress,
          [result.levelId]: nextLevelProgress,
        },
      });
    },
    [progress, persistProgress]
  );

  const getNodeState = useCallback(
    (levelId: string): NodeState => {
      const lp = progress.levelProgress[levelId];
      if (lp?.mastered) return "mastered";
      if (lp?.completed) return "completed";

      for (const world of WORLDS) {
        const idx = world.levels.findIndex((l) => l.id === levelId);
        if (idx === -1) continue;
        if (idx === 0) return "available";
        const prevLevel = world.levels[idx - 1];
        if (prevLevel && progress.levelProgress[prevLevel.id]?.completed) {
          return "available";
        }
        return "locked";
      }
      return "locked";
    },
    [progress.levelProgress]
  );

  const resetProgress = useCallback(() => {
    persistProgress(DEFAULT_PROGRESS);
  }, [persistProgress]);

  return {
    progress,
    settings,
    hydrated,
    updateSettings,
    markTechniqueLearned,
    recordLevelResult,
    getNodeState,
    resetProgress,
  };
}
