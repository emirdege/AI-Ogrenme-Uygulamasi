"use client";

import { QuizQuestion as QuizQuestionType } from "@/lib/types";
import QuizQuestion from "./QuizQuestion";
import { useLanguage } from "@/lib/LanguageContext";

interface QuizSectionProps {
  questions: QuizQuestionType[];
}

export default function QuizSection({ questions }: QuizSectionProps) {
  const { t } = useLanguage();

  return (
    <section className="card-dark p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-[--text-primary]">{t("quizTitle")}</h2>
        <span className="text-sm text-[--text-secondary]">{questions.length} {t("questions")}</span>
      </div>

      <div className="space-y-4">
        {questions.map((question, index) => (
          <QuizQuestion
            key={index}
            question={question}
            questionNumber={index + 1}
          />
        ))}
      </div>
    </section>
  );
}
