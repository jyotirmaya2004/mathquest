import type { LearningStage, TechniqueProgress } from "./types";

const STORAGE_KEY = "mathquest_json_engine_progress_v1";

export type ProgressMap = Record<string, TechniqueProgress>;

export function loadAllProgress(): ProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ProgressMap) : {};
  } catch {
    return {};
  }
}

export function getTechniqueProgress(techniqueId: string): TechniqueProgress {
  const all = loadAllProgress();
  return (
    all[techniqueId] ?? {
      techniqueId,
      completed: false,
      mastered: false,
      accuracy: 0,
      totalAttempts: 0,
      bestTimeSeconds: null,
      currentStage: "pattern-recognition",
    }
  );
}

export function saveTechniqueProgress(
  techniqueId: string,
  update: Partial<TechniqueProgress> & { currentStage?: LearningStage }
): TechniqueProgress {
  const all = loadAllProgress();
  const prev = getTechniqueProgress(techniqueId);
  const next: TechniqueProgress = {
    ...prev,
    ...update,
    techniqueId,
  };
  all[techniqueId] = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    } catch {
      // ignore storage quota errors
    }
  }
  return next;
}
