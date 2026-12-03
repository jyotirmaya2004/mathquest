"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import {
  PhaserCanvas,
  type PhaserCanvasHandle,
} from "@/components/gameplay/PhaserCanvas";
import {
  TECHNIQUES,
  generateQuestionSet,
  validateAnswer,
} from "@/mathematics/engine";
import { useSound } from "@/hooks/useSound";
import type { LevelNode, LevelResult } from "@/types/game";
import { cn } from "@/lib/utils";

interface GameplayArenaProps {
  level: LevelNode;
  soundEnabled: boolean;
  onComplete: (result: LevelResult) => void;
  onExit: () => void;
}

const MAX_ENERGY = 4;

export function GameplayArena({
  level,
  soundEnabled,
  onComplete,
  onExit,
}: GameplayArenaProps) {
  const phaserRef = useRef<PhaserCanvasHandle>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { playCorrect, playWrong, playVictory } = useSound(soundEnabled);

  const questions = useMemo(
    () =>
      generateQuestionSet(
        level.techniqueId,
        level.questionCount,
        level.bossTechniques
      ),
    [level]
  );

  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [energy, setEnergy] = useState(MAX_ENERGY);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [mistakesOnCurrent, setMistakesOnCurrent] = useState(0);
  const [feedback, setFeedback] = useState<"idle" | "correct" | "wrong">(
    "idle"
  );
  const [timeLeft, setTimeLeft] = useState(level.timePerQuestion);
  const [paused, setPaused] = useState(false);
  const [finished, setFinished] = useState<LevelResult | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  const currentQuestion = questions[index];
  const bossHpPercent = Math.max(
    0,
    Math.round(((questions.length - index) / questions.length) * 100)
  );

  const finishGame = useCallback(
    (victory: boolean, finalCorrect: number, finalScore: number, finalBestCombo: number) => {
      const elapsed = Math.max(
        1,
        Math.round((Date.now() - startTimeRef.current) / 1000)
      );
      const accuracy = Math.round((finalCorrect / questions.length) * 100);
      const mastered = victory && accuracy >= 85;
      const result: LevelResult = {
        levelId: level.id,
        xpEarned: victory ? level.xpReward : Math.round(level.xpReward * 0.25),
        coinsEarned: victory ? level.coinReward : 0,
        score: finalScore,
        accuracy,
        timeTaken: elapsed,
        bestCombo: finalBestCombo,
        mastered,
        victory,
      };
      if (victory) playVictory();
      setFinished(result);
      onComplete(result);
    },
    [level, onComplete, playVictory, questions.length]
  );

  // Timer countdown
  useEffect(() => {
    if (paused || finished) return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Time ran out on this question
          playWrong();
          phaserRef.current?.triggerWrong();
          setCombo(0);
          setEnergy((e) => {
            const nextE = e - 1;
            if (nextE <= 0) {
              finishGame(false, correctCount, score, bestCombo);
            }
            return nextE;
          });
          return level.timePerQuestion;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [
    paused,
    finished,
    level.timePerQuestion,
    playWrong,
    finishGame,
    correctCount,
    score,
    bestCombo,
  ]);

  // Escape key to pause
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !finished) {
        setPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [finished]);

  const submitAnswer = useCallback(
    (rawValue: string) => {
      if (!currentQuestion || paused || finished || feedback === "correct") return;
      const parsed = Number(rawValue.trim());
      if (!rawValue.trim() || Number.isNaN(parsed)) return;

      if (validateAnswer(currentQuestion, parsed)) {
        playCorrect();
        phaserRef.current?.triggerCorrect();
        const nextCombo = combo + 1;
        const nextBest = Math.max(bestCombo, nextCombo);
        const gained = 100 * nextCombo;
        const nextScore = score + gained;
        const nextCorrect = correctCount + 1;

        setCombo(nextCombo);
        setBestCombo(nextBest);
        setScore(nextScore);
        setCorrectCount(nextCorrect);
        setFeedback("correct");
        setInput("");
        setMistakesOnCurrent(0);

        window.setTimeout(() => {
          setFeedback("idle");
          if (index + 1 >= questions.length) {
            finishGame(true, nextCorrect, nextScore, nextBest);
          } else {
            setIndex((i) => i + 1);
            setTimeLeft(level.timePerQuestion);
            inputRef.current?.focus();
          }
        }, 420);
      } else {
        playWrong();
        phaserRef.current?.triggerWrong();
        setCombo(0);
        setMistakesOnCurrent((m) => m + 1);
        setFeedback("wrong");
        const nextEnergy = energy - 1;
        setEnergy(nextEnergy);

        if (nextEnergy <= 0) {
          finishGame(false, correctCount, score, bestCombo);
        } else {
          window.setTimeout(() => setFeedback("idle"), 400);
        }
      }
    },
    [
      currentQuestion,
      paused,
      finished,
      feedback,
      playCorrect,
      playWrong,
      combo,
      bestCombo,
      score,
      correctCount,
      index,
      questions.length,
      level.timePerQuestion,
      energy,
      finishGame,
    ]
  );

  const handleSubmit = useCallback(
    (e?: React.FormEvent) => {
      e?.preventDefault();
      submitAnswer(input);
    },
    [input, submitAnswer]
  );

  if (finished) {
    return (
      <div className="mx-auto flex min-h-[80vh] max-w-xl flex-col justify-center px-6 pt-24 pb-16">
        <div className="p-4 text-center sm:p-6">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#a67c1e]/15">
            <Icon
              name={finished.victory ? "Crown" : "Shield"}
              className="h-8 w-8 text-[#a67c1e]"
            />
          </div>

          <h2 className="font-display text-3xl font-semibold text-[#111827]">
            {finished.victory ? "Victory" : "Energy Depleted"}
          </h2>
          <p className="mt-2 text-sm text-[#5b6270]">
            {finished.victory
              ? level.isBoss
                ? `${level.bossName} has been defeated.`
                : `${level.title} completed.`
              : "Rest and return to master the sutra."}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6 text-left">
            <div className="rounded-2xl bg-[#f8f7f4] p-4">
              <p className="text-[11px] uppercase tracking-wider text-[#5b6270]">
                XP Earned
              </p>
              <p className="font-display mt-1 text-xl text-[#0f766e]">
                +{finished.xpEarned}
              </p>
            </div>
            <div className="rounded-2xl bg-[#f8f7f4] p-4">
              <p className="text-[11px] uppercase tracking-wider text-[#5b6270]">
                Coins Earned
              </p>
              <p className="font-display mt-1 text-xl text-[#a67c1e]">
                +{finished.coinsEarned}
              </p>
            </div>
            <div className="rounded-2xl bg-[#f8f7f4] p-4">
              <p className="text-[11px] uppercase tracking-wider text-[#5b6270]">
                Accuracy
              </p>
              <p className="font-display mt-1 text-xl text-[#111827]">
                {finished.accuracy}%
              </p>
            </div>
            <div className="rounded-2xl bg-[#f8f7f4] p-4">
              <p className="text-[11px] uppercase tracking-wider text-[#5b6270]">
                Best Combo
              </p>
              <p className="font-display mt-1 text-xl text-[#111827]">
                {finished.bestCombo}x
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="gold-glow mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#a67c1e] py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase"
          >
            Return to World Map
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 pt-24 pb-12 sm:px-6">
      {/* Minimal Gameplay HUD */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] tracking-[0.2em] text-[#d4af37] uppercase">
            {currentQuestion
              ? TECHNIQUES[currentQuestion.techniqueId].name
              : level.subtitle}
          </p>
          <h2 className="font-display text-lg font-semibold text-[#f3efe6]">
            {level.title}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {/* Energy */}
          <div className="flex items-center gap-1" aria-label="Energy">
            {Array.from({ length: MAX_ENERGY }).map((_, i) => (
              <Icon
                key={i}
                name="Heart"
                className={cn(
                  "h-4 w-4 transition-colors",
                  i < energy
                    ? "fill-[#e11d48] text-[#e11d48]"
                    : "text-white/15"
                )}
              />
            ))}
          </div>

          {/* Score & Combo */}
          <div className="glass-panel rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#f3efe6]">
            {score} pts {combo > 1 && <span className="text-[#d4af37]">({combo}x)</span>}
          </div>

          {/* Timer */}
          <div
            className={cn(
              "glass-panel rounded-full px-3.5 py-1.5 text-xs font-semibold",
              timeLeft <= 6 ? "text-[#e11d48]" : "text-[#2dd4bf]"
            )}
          >
            {timeLeft}s
          </div>

          <button
            type="button"
            onClick={() => setPaused(true)}
            aria-label="Pause game"
            className="glass-panel flex h-9 w-9 items-center justify-center rounded-full text-[#f3efe6] hover:border-[#d4af37]/50"
          >
            <Icon name="Pause" className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Boss Health Bar */}
      {level.isBoss && (
        <div className="mb-4 rounded-xl border border-[#e11d48]/30 bg-[#140b10] p-3">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-display text-[#f3efe6]">
              {level.bossName}
            </span>
            <span className="text-[#e11d48]">{bossHpPercent}% HP</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-[#e11d48] transition-all duration-300"
              style={{ width: `${bossHpPercent}%` }}
            />
          </div>
        </div>
      )}

      {/* Phaser 2D Arena */}
      <PhaserCanvas ref={phaserRef} isBoss={level.isBoss} />

      {/* Question & Input Panel */}
      {currentQuestion && (
        <form
          onSubmit={handleSubmit}
          className={cn(
            "glass-panel mt-5 rounded-3xl p-6 text-center transition-colors sm:p-8",
            feedback === "correct" && "border-[#2dd4bf]",
            feedback === "wrong" && "border-[#e11d48]"
          )}
        >
          <p className="text-xs tracking-[0.2em] text-[#9aa3b2] uppercase">
            Challenge {index + 1} of {questions.length}
          </p>

          <p className="font-display mt-3 text-4xl font-semibold tracking-wide text-[#f3efe6] sm:text-5xl">
            {currentQuestion.prompt}
          </p>

          <div className="mx-auto mt-6 flex max-w-xs items-center gap-3">
            <input
              ref={inputRef}
              type="number"
              inputMode="numeric"
              autoFocus
              value={input}
              onChange={(e) => {
                const val = e.target.value;
                setInput(val);
                if (
                  currentQuestion &&
                  !paused &&
                  !finished &&
                  feedback !== "correct" &&
                  val.trim() !== ""
                ) {
                  const parsed = Number(val.trim());
                  if (!Number.isNaN(parsed) && validateAnswer(currentQuestion, parsed)) {
                    submitAnswer(val);
                  }
                }
              }}
              placeholder="Answer"
              className="w-full rounded-xl border border-[#d4af37]/30 bg-[#0a0d12] px-4 py-3 text-center font-display text-2xl text-[#f3efe6] placeholder:text-[#9aa3b2]/40 focus:border-[#d4af37] focus:outline-none"
            />
            <button
              type="submit"
              className="gold-glow shrink-0 rounded-xl bg-[#d4af37] px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#0a0d12] uppercase"
            >
              Cast
            </button>
          </div>

          {/* Progressive Hint & Explanation */}
          {mistakesOnCurrent === 1 && (
            <p className="mt-4 text-sm text-[#d4af37]">
              Hint: {currentQuestion.hint}
            </p>
          )}
          {mistakesOnCurrent >= 2 && (
            <div className="mx-auto mt-4 max-w-md rounded-xl bg-[#0a0d12]/80 p-4 text-left text-xs text-[#f3efe6]/85 border border-[#d4af37]/20">
              <p className="font-semibold text-[#d4af37] uppercase tracking-wider mb-1.5">
                Sutra Breakdown
              </p>
              <ul className="space-y-1">
                {currentQuestion.explanationSteps.map((s, i) => (
                  <li key={i}>• {s}</li>
                ))}
              </ul>
            </div>
          )}
        </form>
      )}

      {/* Pause Modal */}
      {paused && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-6 backdrop-blur-sm">
          <div className="glass-panel w-full max-w-sm rounded-3xl p-8 text-center">
            <h3 className="font-display text-2xl text-[#f3efe6]">Paused</h3>
            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setPaused(false)}
                className="rounded-full bg-[#d4af37] py-3 text-xs font-semibold tracking-[0.18em] text-[#0a0d12] uppercase"
              >
                Resume
              </button>
              <button
                type="button"
                onClick={onExit}
                className="rounded-full border border-white/15 py-3 text-xs font-semibold tracking-[0.18em] text-[#f3efe6] uppercase"
              >
                Exit to Map
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
