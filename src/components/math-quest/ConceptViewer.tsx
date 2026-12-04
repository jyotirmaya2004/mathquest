"use client";

import type { ConceptModule } from "@/lib/math-quest/types";

interface ConceptViewerProps {
  concept: ConceptModule;
  mode: "pattern" | "explanation";
  onContinue: () => void;
}

export function ConceptViewer({ concept, mode, onContinue }: ConceptViewerProps) {
  return (
    <div className="rounded-3xl bg-white/90 p-6 shadow-md sm:p-8">
      <p className="text-xs font-semibold tracking-[0.18em] text-[#a67c1e] uppercase">
        {mode === "pattern" ? "Stage 1 • Pattern Recognition" : "Stage 2 • Concept Explanation"}
      </p>
      <h2 className="font-display mt-2 text-2xl font-semibold text-[#0f172a]">
        {concept.title}
      </h2>

      {mode === "pattern" ? (
        <div className="mt-5 space-y-4">
          <div className="rounded-2xl bg-[#f8f7f4] p-4">
            <p className="text-xs font-semibold tracking-wider text-[#475569] uppercase">
              Objective
            </p>
            <p className="mt-1 text-sm text-[#0f172a]">{concept.learning.objective}</p>
          </div>
          <div className="rounded-2xl bg-[#f8f7f4] p-4">
            <p className="text-xs font-semibold tracking-wider text-[#475569] uppercase">
              Pattern to Spot
            </p>
            <p className="mt-1 text-sm font-medium text-[#0f766e]">
              {concept.learning.pattern}
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          <div className="rounded-2xl bg-[#f8f7f4] p-4">
            <p className="text-xs font-semibold tracking-wider text-[#475569] uppercase">
              Formula
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-[#0f172a]">
              {concept.learning.formula}
            </p>
          </div>
          <ol className="space-y-2">
            {concept.learning.steps.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-3 rounded-xl bg-[#f8f7f4] px-4 py-3 text-sm text-[#0f172a]"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#a67c1e] text-xs font-semibold text-white">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      <button
        type="button"
        onClick={onContinue}
        className="gold-glow mt-6 w-full rounded-full bg-[#a67c1e] py-3 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-transform active:scale-95"
      >
        Continue
      </button>
    </div>
  );
}
