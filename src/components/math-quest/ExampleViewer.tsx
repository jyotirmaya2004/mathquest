"use client";

import type { ConceptExample } from "@/lib/math-quest/types";

interface ExampleViewerProps {
  examples: ConceptExample[];
  onContinue: () => void;
}

export function ExampleViewer({ examples, onContinue }: ExampleViewerProps) {
  return (
    <div className="rounded-3xl bg-white/90 p-6 shadow-md sm:p-8">
      <p className="text-xs font-semibold tracking-[0.18em] text-[#a67c1e] uppercase">
        Stage 3 • Solved Examples
      </p>
      <h2 className="font-display mt-2 text-2xl font-semibold text-[#0f172a]">
        Watch the Pattern in Action
      </h2>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {examples.map((ex, idx) => (
          <div key={idx} className="rounded-2xl bg-[#f8f7f4] p-4">
            <p className="font-display text-2xl font-semibold text-[#0f172a]">
              {ex.question} = <span className="text-[#0f766e]">{ex.answer}</span>
            </p>
            <ul className="mt-3 space-y-1 text-xs text-[#334155]">
              {ex.steps.map((s, i) => (
                <li key={i}>• {s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="gold-glow mt-6 w-full rounded-full bg-[#a67c1e] py-3 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-transform active:scale-95"
      >
        Start Guided Practice
      </button>
    </div>
  );
}
