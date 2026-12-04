import { PracticeEngine } from "@/components/math-quest/PracticeEngine";
import {
  validateConceptModule,
  validateQuestionSet,
} from "@/lib/math-quest/question-validator";
import squaresConcept from "@/data/math-quest/concepts/squares.json";
import squaresQuestions from "@/data/math-quest/questions/squares.json";

export default function LearnPage() {
  if (
    !validateConceptModule(squaresConcept) ||
    !validateQuestionSet(squaresQuestions)
  ) {
    return (
      <main className="mx-auto max-w-3xl px-4 pt-28 text-center">
        <p className="text-sm text-[#be123c]">
          Invalid learning module JSON configuration.
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <PracticeEngine concept={squaresConcept} questionSet={squaresQuestions} />
    </main>
  );
}
