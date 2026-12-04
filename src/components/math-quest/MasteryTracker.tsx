"use client";

import { LEARNING_STAGES, type LearningStage, type TechniqueProgress } from "@/lib/math-quest/types";

interface MasteryTrackerProps {
  currentStage: LearningStage;
  progress: TechniqueProgress;
  onSelectStage: (stage: LearningStage) => void;
}

export function MasteryTracker({
  currentStage,
  progress,
  onSelectStage,
}: MasteryTrackerProps) {
  return (
    <div className="mb-6 rounded-2xl bg-white/88 p-4 shadow-sm">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-[#0f172a]">
          7-Stage Learning Path
        </span>
        <span className="text-[#475569]">
          Best Accuracy: <strong className="text-[#0f766e]">{progress.accuracy}%</strong>
          {progress.bestTimeSeconds !== null && (
            <> • Best Time: <strong className="text-[#a67c1e]">{progress.bestTimeSeconds}s</strong></>
          )}
        </span>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {LEARNING_STAGES.map((stage) => {
          const active = stage.id === currentStage;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => onSelectStage(stage.id)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "bg-[#a67c1e] text-white"
                  : "bg-[#f8f7f4] text-[#334155] hover:bg-[#e2e8f0]"
              }`}
            >
              {stage.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
