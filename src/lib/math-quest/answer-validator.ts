import type { PracticeQuestion } from "./types";

export function validateUserAnswer(
  question: PracticeQuestion,
  userInput: string
): boolean {
  const trimmed = userInput.trim();
  if (!trimmed) return false;
  const parsed = Number(trimmed);
  if (Number.isNaN(parsed)) return false;
  return parsed === question.answer;
}

/**
 * Independently verifies square-ending-in-5 answers: (10n + 5)^2 = n*(n+1)*100 + 25
 */
export function verifySquareEndingIn5(questionText: string, expected: number): boolean {
  const match = questionText.match(/^(\d+)5²$/);
  if (!match) return true;
  const prefix = Number(match[1]);
  const computed = prefix * (prefix + 1) * 100 + 25;
  return computed === expected;
}
