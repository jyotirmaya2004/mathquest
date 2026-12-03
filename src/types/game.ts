export type TechniqueId =
  | "number-basics"
  | "mult-near-10"
  | "mult-near-100"
  | "mult-near-1000"
  | "squares-ending-5"
  | "squares-near-base"
  | "crosswise-mult"
  | "compound-mult"
  | "nikhilam-division"
  | "paravartya-division"
  | "argumental-division";

export interface MathQuestion {
  id: string;
  techniqueId: TechniqueId;
  prompt: string;
  answer: number;
  hint: string;
  explanationSteps: string[];
}

export interface TechniqueDefinition {
  id: TechniqueId;
  name: string;
  sanskritName: string;
  shortExplanation: string;
  example: {
    problem: string;
    steps: string[];
    answer: number;
  };
}

export type NodeState = "locked" | "available" | "completed" | "mastered";

export interface LevelNode {
  id: string;
  worldId: string;
  order: number;
  title: string;
  subtitle: string;
  techniqueId: TechniqueId;
  isBoss?: boolean;
  bossName?: string;
  bossTitle?: string;
  bossTechniques?: TechniqueId[];
  questionCount: number;
  timePerQuestion: number; // seconds
  xpReward: number;
  coinReward: number;
  position: { x: number; y: number }; // percentage 0-100 on the world map
}

export interface WorldDefinition {
  id: string;
  order: number;
  name: string;
  subtitle: string;
  theme: string;
  unlocked: boolean;
  levels: LevelNode[];
}

export interface LevelProgress {
  completed: boolean;
  mastered: boolean;
  bestScore: number;
  bestAccuracy: number;
  bestCombo: number;
}

export interface PlayerProgress {
  xp: number;
  coins: number;
  levelProgress: Record<string, LevelProgress>;
  learnedTechniques: TechniqueId[];
}

export interface LevelResult {
  levelId: string;
  xpEarned: number;
  coinsEarned: number;
  score: number;
  accuracy: number;
  timeTaken: number;
  bestCombo: number;
  mastered: boolean;
  victory: boolean;
}

export interface GameSettings {
  soundEnabled: boolean;
  reducedMotion: boolean;
}
