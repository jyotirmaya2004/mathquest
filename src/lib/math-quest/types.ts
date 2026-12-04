export type LearningStage =
  | "pattern-recognition"
  | "concept-explanation"
  | "solved-examples"
  | "guided-practice"
  | "independent-practice"
  | "speed-challenge"
  | "mastery-test";

export const LEARNING_STAGES: { id: LearningStage; label: string }[] = [
  { id: "pattern-recognition", label: "1. Pattern Recognition" },
  { id: "concept-explanation", label: "2. Concept Explanation" },
  { id: "solved-examples", label: "3. Solved Examples" },
  { id: "guided-practice", label: "4. Guided Practice" },
  { id: "independent-practice", label: "5. Independent Practice" },
  { id: "speed-challenge", label: "6. Speed Challenge" },
  { id: "mastery-test", label: "7. Mastery Test" },
];

export interface ConceptExample {
  question: string;
  answer: number;
  steps: string[];
}

export interface ConceptModule {
  id: string;
  title: string;
  category: string;
  difficulty: string;
  learning: {
    objective: string;
    pattern: string;
    formula: string;
    steps: string[];
    applicability: Record<string, string | number | boolean>;
  };
  examples: ConceptExample[];
}

export interface PracticeQuestion {
  id: string;
  question: string;
  answer: number;
  difficulty: number;
  hint: string;
}

export interface QuestionSet {
  techniqueId: string;
  practice: PracticeQuestion[];
}

export interface TechniqueProgress {
  techniqueId: string;
  completed: boolean;
  mastered: boolean;
  accuracy: number;
  totalAttempts: number;
  bestTimeSeconds: number | null;
  currentStage: LearningStage;
}
