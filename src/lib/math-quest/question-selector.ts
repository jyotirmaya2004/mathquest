import type { LearningStage, PracticeQuestion } from "./types";

export function selectQuestionsForStage(
  questions: PracticeQuestion[],
  stage: LearningStage
): PracticeQuestion[] {
  switch (stage) {
    case "guided-practice":
      return questions.filter((q) => q.difficulty <= 1).slice(0, 3);
    case "independent-practice":
      return questions.slice(0, 5);
    case "speed-challenge":
      return [...questions].sort((a, b) => a.difficulty - b.difficulty).slice(0, 6);
    case "mastery-test":
      return questions;
    default:
      return [];
  }
}
