"use client";

import { Icon } from "@/components/ui/Icon";
import { TECHNIQUES } from "@/mathematics/engine";
import type { TechniqueId } from "@/types/game";

interface TechniqueIntroProps {
  techniqueId: TechniqueId;
  alreadyLearned: boolean;
  onStart: () => void;
  onBack: () => void;
}

export function TechniqueIntro({
  techniqueId,
  alreadyLearned,
  onStart,
  onBack,
}: TechniqueIntroProps) {
  const tech = TECHNIQUES[techniqueId];

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-2xl flex-col justify-center px-6 pt-24 pb-16">
      <div className="p-2 sm:p-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium tracking-[0.22em] text-[#a67c1e] uppercase">
            Sacred Sutra
          </span>
          {alreadyLearned && (
            <button
              type="button"
              onClick={onStart}
              className="text-xs tracking-[0.16em] text-[#0f766e] uppercase hover:underline"
            >
              Skip Intro
            </button>
          )}
        </div>

        <h2 className="font-display mt-3 text-3xl font-semibold text-[#111827] sm:text-4xl">
          {tech.name}
        </h2>
        <p className="mt-1 text-xs italic tracking-wider text-[#a67c1e]">
          {tech.sanskritName}
        </p>

        <p className="mt-5 text-sm leading-relaxed text-[#5b6270]">
          {tech.shortExplanation}
        </p>

        <div className="mt-8 rounded-2xl bg-[#f8f7f4] p-6">
          <p className="text-xs tracking-[0.18em] text-[#5b6270] uppercase">
            Demonstration
          </p>
          <p className="font-display mt-2 text-2xl font-semibold text-[#a67c1e]">
            {tech.example.problem}
          </p>

          <ul className="mt-4 space-y-2 text-sm text-[#111827]/85">
            {tech.example.steps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#a67c1e]/15 text-[11px] font-semibold text-[#a67c1e]">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full bg-[#f8f7f4] px-5 py-3 text-xs font-medium tracking-[0.16em] text-[#5b6270] uppercase transition-colors hover:text-[#111827]"
          >
            <Icon name="ArrowLeft" className="h-4 w-4" />
            Map
          </button>

          <button
            type="button"
            onClick={onStart}
            className="gold-glow inline-flex items-center gap-2.5 rounded-full bg-[#a67c1e] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-transform hover:scale-[1.03]"
          >
            <Icon name="Play" className="h-4 w-4" />
            Begin Challenge
          </button>
        </div>
      </div>
    </div>
  );
}
