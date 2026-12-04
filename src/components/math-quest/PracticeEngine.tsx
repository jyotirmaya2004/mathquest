"use client";

import { useState, useMemo } from "react";
import { ConceptViewer } from "./ConceptViewer";
import { ExampleViewer } from "./ExampleViewer";
import { QuestionCard } from "./QuestionCard";
import { ResultScreen } from "./ResultScreen";
import { MasteryTracker } from "./MasteryTracker";
import {
  LEARNING_STAGES,
  type ConceptModule,
  type LearningStage,
  type QuestionSet,
} from "@/lib/math-quest/types";
import { selectQuestionsForStage } from "@/lib/math-quest/question-selector";
import { validateUserAnswer } from "@/lib/math-quest/answer-validator";
import {
  getTechniqueProgress,
  saveTechniqueProgress,
} from "@/lib/math-quest/progress-manager";

interface PracticeEngineProps {
  concept: ConceptModule;
  questionSet: QuestionSet;
}

export function PracticeEngine({ concept, questionSet }: PracticeEngineProps) {
  const [progress, setProgress] = useState(() => getTechniqueProgress(concept.id));
  const [stage, setStage] = useState<LearningStage>(progress.currentStage);
  const [qIndex, setQIndex] = useState(0);
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState<"idle" | "correct" | "wrong">("idle");
  const [showHint, setShowHint] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [stageStartMs, setStageStartMs] = useState<number>(0);
  const [finishedTime, setFinishedTime] = useState<number | null>(null);

  const stageQuestions = useMemo(
    () => selectQuestionsForStage(questionSet.practice, stage),
    [questionSet.practice, stage]
  );

  const stageIndex = LEARNING_STAGES.findIndex((s) => s.id === stage);
  const currentStageLabel = LEARNING_STAGES[stageIndex]?.label ?? stage;

  const goToStage = (nextStage: LearningStage) => {
    setStage(nextStage);
    setQIndex(0);
    setInput("");
    setFeedback("idle");
    setShowHint(false);
    setCorrectCount(0);
    setFinishedTime(null);
    setStageStartMs(Date.now());
    const updated = saveTechniqueProgress(concept.id, { currentStage: nextStage });
    setProgress(updated);
  };

  const handleNextStage = () => {
    const next = LEARNING_STAGES[stageIndex + 1];
    if (next) goToStage(next.id);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const currentQ = stageQuestions[qIndex];
    if (!currentQ || feedback === "correct") return;

    if (validateUserAnswer(currentQ, input)) {
      const nextCorrect = correctCount + 1;
      setCorrectCount(nextCorrect);
      setFeedback("correct");
      setInput("");
      setShowHint(false);

      window.setTimeout(() => {
        setFeedback("idle");
        if (qIndex + 1 >= stageQuestions.length) {
          const elapsed = Math.max(1, Math.round((Date.now() - stageStartMs) / 1000));
          setFinishedTime(elapsed);
          const accuracy = Math.round((nextCorrect / stageQuestions.length) * 100);
          const isMastery = stage === "mastery-test" && accuracy >= 80;
          const updated = saveTechniqueProgress(concept.id, {
            completed: progress.completed || isMastery,
            mastered: progress.mastered || isMastery,
            accuracy: Math.max(progress.accuracy, accuracy),
            totalAttempts: progress.totalAttempts + stageQuestions.length,
            bestTimeSeconds:
              progress.bestTimeSeconds === null
                ? elapsed
                : Math.min(progress.bestTimeSeconds, elapsed),
          });
          setProgress(updated);
        } else {
          setQIndex((i) => i + 1);
        }
      }, 160);
    } else {
      setFeedback("wrong");
      setShowHint(true);
      window.setTimeout(() => setFeedback("idle"), 200);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 pt-24 pb-16 sm:px-6">
      <MasteryTracker
        currentStage={stage}
        progress={progress}
        onSelectStage={goToStage}
      />

      {stage === "pattern-recognition" && (
        <ConceptViewer
          concept={concept}
          mode="pattern"
          onContinue={() => goToStage("concept-explanation")}
        />
      )}

      {stage === "concept-explanation" && (
        <ConceptViewer
          concept={concept}
          mode="explanation"
          onContinue={() => goToStage("solved-examples")}
        />
      )}

      {stage === "solved-examples" && (
        <ExampleViewer
          examples={concept.examples}
          onContinue={() => goToStage("guided-practice")}
        />
      )}

      {stageQuestions.length > 0 && finishedTime === null && stageQuestions[qIndex] && (
        <QuestionCard
          question={stageQuestions[qIndex]}
          index={qIndex}
          total={stageQuestions.length}
          input={input}
          feedback={feedback}
          showHint={showHint || stage === "guided-practice"}
          onInputChange={setInput}
          onSubmit={handleSubmit}
        />
      )}

      {finishedTime !== null && (
        <ResultScreen
          stageLabel={currentStageLabel}
          correctCount={correctCount}
          totalCount={stageQuestions.length}
          elapsedSeconds={finishedTime}
          isFinalStage={stageIndex === LEARNING_STAGES.length - 1}
          onNextStage={handleNextStage}
          onRetry={() => goToStage(stage)}
        />
      )}
    </div>
  );
}
