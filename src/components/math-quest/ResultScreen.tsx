"use client";

interface ResultScreenProps {
  stageLabel: string;
  correctCount: number;
  totalCount: number;
  elapsedSeconds: number;
  isFinalStage: boolean;
  onNextStage: () => void;
  onRetry: () => void;
}

export function ResultScreen({
  stageLabel,
  correctCount,
  totalCount,
  elapsedSeconds,
  isFinalStage,
  onNextStage,
  onRetry,
}: ResultScreenProps) {
  const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  return (
    <div className="rounded-3xl bg-white/90 p-6 text-center shadow-md sm:p-8">
      <p className="text-xs font-semibold tracking-[0.18em] text-[#0f766e] uppercase">
        {stageLabel} Complete
      </p>
      <h2 className="font-display mt-2 text-2xl font-semibold text-[#0f172a]">
        {accuracy >= 80 ? "Great Mastery!" : "Keep Practicing"}
      </h2>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <div className="rounded-2xl bg-[#f8f7f4] p-4">
          <p className="text-[11px] text-[#475569] uppercase">Score</p>
          <p className="font-display mt-1 text-xl font-semibold text-[#0f172a]">
            {correctCount}/{totalCount}
          </p>
        </div>
        <div className="rounded-2xl bg-[#f8f7f4] p-4">
          <p className="text-[11px] text-[#475569] uppercase">Accuracy</p>
          <p className="font-display mt-1 text-xl font-semibold text-[#0f766e]">
            {accuracy}%
          </p>
        </div>
        <div className="rounded-2xl bg-[#f8f7f4] p-4">
          <p className="text-[11px] text-[#475569] uppercase">Time</p>
          <p className="font-display mt-1 text-xl font-semibold text-[#a67c1e]">
            {elapsedSeconds}s
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onRetry}
          className="flex-1 rounded-full border border-[#0f172a]/15 py-3 text-xs font-semibold tracking-[0.16em] text-[#0f172a] uppercase"
        >
          Retry Stage
        </button>
        {!isFinalStage && (
          <button
            type="button"
            onClick={onNextStage}
            className="gold-glow flex-1 rounded-full bg-[#a67c1e] py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase"
          >
            Next Stage
          </button>
        )}
      </div>
    </div>
  );
}
