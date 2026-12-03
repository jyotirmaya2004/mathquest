"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { FloatingIsland3D } from "@/components/adventure/FloatingIsland3D";
import { WORLDS } from "@/data/worlds";
import { TECHNIQUES } from "@/mathematics/engine";
import type { LevelNode, NodeState, PlayerProgress } from "@/types/game";
import { cn } from "@/lib/utils";

interface WorldMapProps {
  progress: PlayerProgress;
  getNodeState: (levelId: string) => NodeState;
  onSelectLevel: (level: LevelNode) => void;
}

export function WorldMap({
  progress,
  getNodeState,
  onSelectLevel,
}: WorldMapProps) {
  const [activeWorldIndex, setActiveWorldIndex] = useState(0);
  const [selectedLevel, setSelectedLevel] = useState<LevelNode | null>(
    WORLDS[0]?.levels[0] ?? null
  );

  const activeWorld = WORLDS[activeWorldIndex] ?? WORLDS[0];
  const playerLevel = Math.floor(progress.xp / 250) + 1;
  const xpIntoLevel = progress.xp % 250;
  const xpPercent = Math.min(100, Math.round((xpIntoLevel / 250) * 100));
  const gems = Math.floor(progress.coins / 50);

  if (!activeWorld) return null;

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#f4f8fb]">
      {/* Full-Screen 3D Floating Island World */}
      <div className="absolute inset-0">
        <FloatingIsland3D
          levels={activeWorld.levels}
          getNodeState={getNodeState}
          onSelectLevel={(lvl) => setSelectedLevel(lvl)}
        />
      </div>

      {/* 1. Top-Left Player HUD */}
      <div className="pointer-events-none absolute top-20 left-4 z-20 flex items-center gap-3 rounded-2xl bg-white/80 px-4 py-2.5 backdrop-blur-md shadow-[0_8px_30px_rgba(15,23,42,0.08)] sm:left-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#0f766e] to-[#a67c1e] text-white font-display text-sm font-semibold">
          {playerLevel}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-display text-xs font-semibold tracking-wider text-[#111827] uppercase">
              Seeker Lv.{playerLevel}
            </span>
            <div className="flex items-center gap-0.5">
              {[0, 1, 2, 3].map((i) => (
                <Icon
                  key={i}
                  name="Heart"
                  className="h-3.5 w-3.5 fill-[#be123c] text-[#be123c]"
                />
              ))}
            </div>
          </div>
          <div className="mt-1.5 h-1.5 w-32 overflow-hidden rounded-full bg-[#e2e8f0]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0f766e] to-[#a67c1e] transition-all duration-300"
              style={{ width: `${xpPercent}%` }}
            />
          </div>
          <p className="mt-0.5 text-[10px] text-[#5b6270]">
            {progress.xp} XP
          </p>
        </div>
      </div>

      {/* 1b. Top-Right Currency & Settings */}
      <div className="absolute top-20 right-4 z-20 flex items-center gap-3 rounded-2xl bg-white/80 px-4 py-2.5 backdrop-blur-md shadow-[0_8px_30px_rgba(15,23,42,0.08)] sm:right-6">
        <div className="flex items-center gap-1.5">
          <Icon name="Coins" className="h-4 w-4 text-[#a67c1e]" />
          <span className="text-xs font-semibold text-[#111827]">
            {progress.coins}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Icon name="Gem" className="h-4 w-4 text-[#0f766e]" />
          <span className="text-xs font-semibold text-[#111827]">{gems}</span>
        </div>
        <Link
          href="/settings"
          aria-label="Settings"
          className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#f8f7f4] text-[#111827] hover:bg-[#efece4]"
        >
          <Icon name="Settings" className="h-4 w-4" />
        </Link>
      </div>

      {/* 3. Right-Side Floating Lesson Information Panel */}
      {selectedLevel && (
        <aside className="absolute top-36 right-4 z-20 w-80 rounded-3xl bg-white/88 p-6 backdrop-blur-md shadow-[0_12px_40px_rgba(15,23,42,0.1)] sm:right-6">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#a67c1e] uppercase">
                {activeWorld.name} • Level {activeWorld.order}-{selectedLevel.order}
              </p>
              <h2 className="font-display mt-1 text-lg font-semibold text-[#111827]">
                {selectedLevel.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setSelectedLevel(null)}
              aria-label="Close lesson panel"
              className="rounded-full p-1 text-[#5b6270] hover:text-[#111827]"
            >
              <Icon name="X" className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-2 text-xs font-medium text-[#0f766e]">
            Technique: {TECHNIQUES[selectedLevel.techniqueId].name}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#5b6270]">
            {TECHNIQUES[selectedLevel.techniqueId].shortExplanation}
          </p>

          <div className="mt-4 flex items-center gap-4 text-[11px] text-[#5b6270]">
            <span className="flex items-center gap-1">
              <Icon name="Clock" className="h-3.5 w-3.5 text-[#a67c1e]" />
              ~3 min
            </span>
            <span className="flex items-center gap-1">
              <Icon name="Zap" className="h-3.5 w-3.5 text-[#0f766e]" />
              {selectedLevel.isBoss ? "Boss" : "Standard"}
            </span>
          </div>

          <ul className="mt-4 space-y-1.5 text-xs text-[#111827]/85">
            <li className="flex items-center gap-2">
              <Icon name="Check" className="h-3.5 w-3.5 text-[#0f766e]" />
              Understand the Vedic sutra
            </li>
            <li className="flex items-center gap-2">
              <Icon name="Check" className="h-3.5 w-3.5 text-[#0f766e]" />
              Solve {selectedLevel.questionCount} challenges
            </li>
            <li className="flex items-center gap-2">
              <Icon name="Check" className="h-3.5 w-3.5 text-[#0f766e]" />
              Restore the numerical crystal
            </li>
          </ul>

          <button
            type="button"
            onClick={() => onSelectLevel(selectedLevel)}
            className="gold-glow mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#a67c1e] py-3 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-transform hover:scale-[1.02]"
          >
            <Icon name="Play" className="h-3.5 w-3.5" />
            Start Lesson
          </button>
        </aside>
      )}

      {/* 4. Bottom Horizontal World Selector (All 8 Worlds) */}
      <div className="absolute bottom-4 left-4 right-4 z-20 mx-auto max-w-6xl overflow-x-auto pb-1">
        <div className="flex items-center gap-2.5">
          {WORLDS.map((world, idx) => {
            const isSelected = activeWorldIndex === idx;
            const isLocked = !world.unlocked;
            return (
              <button
                key={world.id}
                type="button"
                disabled={isLocked}
                onClick={() => {
                  setActiveWorldIndex(idx);
                  setSelectedLevel(world.levels[0] ?? null);
                }}
                className={cn(
                  "flex shrink-0 items-center gap-2.5 rounded-2xl px-3.5 py-2 text-left backdrop-blur-md transition-all",
                  isSelected
                    ? "bg-white text-[#111827] ring-2 ring-[#a67c1e] shadow-[0_8px_24px_rgba(166,124,30,0.22)]"
                    : isLocked
                    ? "cursor-not-allowed bg-white/55 text-[#5b6270] opacity-70"
                    : "bg-white/80 text-[#111827] hover:bg-white"
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-display font-semibold",
                    isSelected
                      ? "bg-[#a67c1e] text-white"
                      : isLocked
                      ? "bg-[#e2e8f0] text-[#5b6270]"
                      : "bg-[#0f766e]/15 text-[#0f766e]"
                  )}
                >
                  {isLocked ? (
                    <Icon name="Lock" className="h-3.5 w-3.5" />
                  ) : (
                    world.order
                  )}
                </span>
                <span className="font-display text-xs font-medium whitespace-nowrap">
                  {world.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
