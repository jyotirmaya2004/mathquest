"use client";

import { useState } from "react";
import { Navbar } from "@/components/navigation/Navbar";
import { Icon } from "@/components/ui/Icon";
import { useGameProgress } from "@/hooks/useGameProgress";

export default function SettingsPage() {
  const { settings, updateSettings, resetProgress } = useGameProgress();
  const [resetDone, setResetDone] = useState(false);

  return (
    <div className="min-h-screen text-[#0f172a]">
      <Navbar />
      <main className="mx-auto max-w-2xl px-6 pt-28 pb-20">
        <p className="text-xs font-medium tracking-[0.22em] text-[#a67c1e] uppercase">
          Preferences
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold text-[#111827]">
          Settings
        </h1>

        <div className="mt-10 space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-[#111827]">Sound Effects</p>
              <p className="text-xs text-[#5b6270]">
                Procedural audio feedback during challenges
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                updateSettings({ soundEnabled: !settings.soundEnabled })
              }
              className="rounded-full bg-[#f8f7f4] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#a67c1e]"
            >
              {settings.soundEnabled ? "On" : "Off"}
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-[#111827]">Reset Progress</p>
              <p className="text-xs text-[#5b6270]">
                Clear local XP, coins, and level mastery
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                resetProgress();
                setResetDone(true);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#be123c]/10 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#be123c]"
            >
              <Icon name="RotateCcw" className="h-3.5 w-3.5" />
              {resetDone ? "Cleared" : "Reset"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
