"use client";

import Link from "next/link";
import { Navbar } from "@/components/navigation/Navbar";
import { Icon } from "@/components/ui/Icon";
import { useGameProgress } from "@/hooks/useGameProgress";
import { WORLDS } from "@/data/worlds";

export default function ProgressPage() {
  const { progress } = useGameProgress();
  const totalLevels = WORLDS.slice(0, 3).reduce(
    (sum, w) => sum + w.levels.length,
    0
  );
  const completedCount = Object.values(progress.levelProgress).filter(
    (l) => l.completed
  ).length;
  const masteredCount = Object.values(progress.levelProgress).filter(
    (l) => l.mastered
  ).length;

  return (
    <div className="min-h-screen text-[#0f172a]">
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 pt-28 pb-20">
        <p className="text-xs font-medium tracking-[0.22em] text-[#a67c1e] uppercase">
          Chronicle
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold text-[#111827] sm:text-4xl">
          Your Journey
        </h1>

        <div className="mt-10 grid gap-8 sm:grid-cols-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-[#5b6270]">
              Total XP
            </p>
            <p className="font-display mt-2 text-3xl text-[#0f766e]">
              {progress.xp}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[#5b6270]">
              Coins
            </p>
            <p className="font-display mt-2 text-3xl text-[#a67c1e]">
              {progress.coins}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[#5b6270]">
              Completed
            </p>
            <p className="font-display mt-2 text-3xl text-[#111827]">
              {completedCount} / {totalLevels}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[#5b6270]">
              Mastered
            </p>
            <p className="font-display mt-2 text-3xl text-[#a67c1e]">
              {masteredCount}
            </p>
          </div>
        </div>

        <div className="mt-12">
          <Link
            href="/game"
            className="inline-flex items-center gap-2 rounded-full bg-[#a67c1e] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase"
          >
            <Icon name="Compass" className="h-4 w-4" />
            Continue Adventure
          </Link>
        </div>
      </main>
    </div>
  );
}
