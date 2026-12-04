import type { ConceptModule, QuestionSet } from "./types";

export function validateConceptModule(data: unknown): data is ConceptModule {
  if (!data || typeof data !== "object") return false;
  const c = data as Partial<ConceptModule>;
  return (
    typeof c.id === "string" &&
    typeof c.title === "string" &&
    typeof c.learning?.objective === "string" &&
    typeof c.learning?.pattern === "string" &&
    typeof c.learning?.formula === "string" &&
    Array.isArray(c.learning?.steps) &&
    Array.isArray(c.examples)
  );
}

export function validateQuestionSet(data: unknown): data is QuestionSet {
  if (!data || typeof data !== "object") return false;
  const q = data as Partial<QuestionSet>;
  if (typeof q.techniqueId !== "string" || !Array.isArray(q.practice)) {
    return false;
  }
  return q.practice.every(
    (item) =>
      typeof item.id === "string" &&
      typeof item.question === "string" &&
      typeof item.answer === "number" &&
      Number.isFinite(item.answer) &&
      typeof item.hint === "string"
  );
}
