import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { QuizQuestion } from "../../data/lessons";
import { Lang } from "../../data/i18n";
import { CheckCircleIcon } from "../icons/DomainIcons";

interface QuizBlockProps {
  lessonId: string;
  questions: QuizQuestion[];
  lang: Lang;
}

export const QuizBlock: React.FC<QuizBlockProps> = ({ lessonId, questions, lang }) => {
  const { state, recordQuizAnswer, resetLessonQuiz } = useApp();
  const isBn = lang === "bn";
  const savedAnswers = state.quizResults[lessonId] || {};
  const [selectedIndices, setSelectedIndices] = useState<Record<number, number>>({});

  const answeredCount = Object.keys(savedAnswers).length;
  const correctCount = Object.values(savedAnswers).filter(Boolean).length;

  const handleSelect = (qIdx: number, optIdx: number, correctIdx: number) => {
    setSelectedIndices((prev) => ({ ...prev, [qIdx]: optIdx }));
    recordQuizAnswer(lessonId, qIdx, optIdx === correctIdx);
  };

  const handleRetry = () => {
    setSelectedIndices({});
    resetLessonQuiz(lessonId);
  };

  return (
    <div>
      {questions.map((item, qIdx) => {
        const hasAnswered = savedAnswers[qIdx] !== undefined;
        const wasCorrect = savedAnswers[qIdx] === true;
        const chosenOpt = selectedIndices[qIdx];

        const qText = isBn && item.qBn ? item.qBn : item.q;
        const opts = isBn && item.optsBn ? item.optsBn : item.opts;
        const explain = isBn && item.explainBn ? item.explainBn : item.explain;

        return (
          <div key={item.q} className="quiz-question">
            <p style={{ fontWeight: 600, marginBottom: 8 }}>
              {qIdx + 1}. {qText}
            </p>
            <div className="quiz-options">
              {opts.map((opt, optIdx) => {
                let stateClass = "";
                if (hasAnswered) {
                  if (optIdx === item.correct) stateClass = "is-correct";
                  else if (chosenOpt === optIdx) stateClass = "is-wrong";
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={hasAnswered}
                    className={`quiz-option ${stateClass}`}
                    onClick={() => handleSelect(qIdx, optIdx, item.correct)}
                  >
                    <span style={{ fontWeight: 600, minWidth: 20 }}>
                      {String.fromCharCode(65 + optIdx)}.
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {hasAnswered && (
              <div className="quiz-feedback" role="status">
                <strong>
                  {wasCorrect
                    ? isBn
                      ? "সঠিক উত্তর: "
                      : "Correct: "
                    : isBn
                    ? "আরেকটু ভেবে দেখুন: "
                    : "Not quite: "}
                </strong>
                <span>{explain}</span>
              </div>
            )}
          </div>
        );
      })}

      {answeredCount > 0 && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            padding: "14px 18px",
            borderRadius: "var(--radius-md)",
            backgroundColor: "var(--lunar-gold-soft)",
            border: "1px solid var(--lunar-gold)",
          }}
        >
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
            <CheckCircleIcon size={17} />
            <span>
              {isBn
                ? `ফলাফল: ${questions.length}টি প্রশ্নের মধ্যে ${correctCount}টি সঠিক (${answeredCount}টি উত্তর দেওয়া হয়েছে)`
                : `Quiz score: ${correctCount} / ${questions.length} correct (${answeredCount} answered)`}
            </span>
          </span>
          <button type="button" className="btn btn--ghost btn--sm" onClick={handleRetry}>
            {isBn ? "আবার চেষ্টা করুন" : "Retry quiz"}
          </button>
        </div>
      )}
    </div>
  );
};
