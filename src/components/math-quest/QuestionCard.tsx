"use client";

import { HintViewer } from "./HintViewer";
import type { PracticeQuestion } from "@/lib/math-quest/types";

interface QuestionCardProps {
  question: PracticeQuestion;
  index: number;
  total: number;
  input: string;
  feedback: "idle" | "correct" | "wrong";
  showHint: boolean;
  onInputChange: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function QuestionCard({
  question,
  index,
  total,
  input,
  feedback,
  showHint,
  onInputChange,
  onSubmit,
}: QuestionCardProps) {
  return (
    <form
      onSubmit={onSubmit}
      className={`rounded-3xl border-2 bg-white/90 p-6 text-center shadow-md transition-colors duration-150 sm:p-8 ${
        feedback === "correct"
          ? "border-[#0f766e]"
          : feedback === "wrong"
          ? "border-[#be123c]"
          : "border-transparent"
      }`}
    >
      <p className="text-xs font-semibold tracking-[0.18em] text-[#475569] uppercase">
        Question {index + 1} of {total}
      </p>
      <p className="font-display mt-3 text-4xl font-semibold text-[#0f172a] sm:text-5xl">
        {question.question}
      </p>

      <div className="mx-auto mt-6 flex max-w-xs items-center gap-3">
        <input
          type="number"
          inputMode="numeric"
          autoFocus
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder="Answer"
          className="w-full rounded-xl border border-[#0f172a]/15 bg-white px-4 py-3 text-center font-display text-2xl text-[#0f172a] focus:border-[#a67c1e] focus:outline-none"
        />
        <button
          type="submit"
          className="gold-glow shrink-0 rounded-xl bg-[#a67c1e] px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-transform active:scale-95"
        >
          Check
        </button>
      </div>

      <HintViewer hint={question.hint} visible={showHint} />
    </form>
  );
}
