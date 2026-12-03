"use client";

import { useState } from "react";
import { Navbar } from "@/components/navigation/Navbar";
import { WorldMap } from "@/components/adventure/WorldMap";
import { TechniqueIntro } from "@/components/gameplay/TechniqueIntro";
import { GameplayArena } from "@/components/gameplay/GameplayArena";
import { useGameProgress } from "@/hooks/useGameProgress";
import type { LevelNode } from "@/types/game";

type GamePhase = "map" | "intro" | "play";

export default function GamePage() {
  const {
    progress,
    settings,
    getNodeState,
    markTechniqueLearned,
    recordLevelResult,
  } = useGameProgress();

  const [phase, setPhase] = useState<GamePhase>("map");
  const [selectedLevel, setSelectedLevel] = useState<LevelNode | null>(null);

  const handleSelectLevel = (level: LevelNode) => {
    setSelectedLevel(level);
    setPhase("intro");
  };

  const handleStartChallenge = () => {
    if (selectedLevel) {
      markTechniqueLearned(selectedLevel.techniqueId);
    }
    setPhase("play");
  };

  return (
    <div className="min-h-screen text-[#0f172a]">
      <Navbar />
      <main>
        {phase === "map" && (
          <WorldMap
            progress={progress}
            getNodeState={getNodeState}
            onSelectLevel={handleSelectLevel}
          />
        )}

        {phase === "intro" && selectedLevel && (
          <TechniqueIntro
            techniqueId={selectedLevel.techniqueId}
            alreadyLearned={progress.learnedTechniques.includes(
              selectedLevel.techniqueId
            )}
            onStart={handleStartChallenge}
            onBack={() => setPhase("map")}
          />
        )}

        {phase === "play" && selectedLevel && (
          <GameplayArena
            level={selectedLevel}
            soundEnabled={settings.soundEnabled}
            onComplete={recordLevelResult}
            onExit={() => {
              setSelectedLevel(null);
              setPhase("map");
            }}
          />
        )}
      </main>
    </div>
  );
}
