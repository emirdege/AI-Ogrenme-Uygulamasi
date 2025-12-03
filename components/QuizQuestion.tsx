"use client";

import { useState } from "react";
import { QuizQuestion as QuizQuestionType } from "@/lib/types";
import { useLanguage } from "@/lib/LanguageContext";

interface QuizQuestionProps {
  question: QuizQuestionType;
  questionNumber: number;
}

export default function QuizQuestion({ question, questionNumber }: QuizQuestionProps) {
  const { t } = useLanguage();
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [animationClass, setAnimationClass] = useState("");

  const optionLabels = ["A", "B", "C", "D"];

  const handleOptionClick = (index: number) => {
    setSelectedOption(index);
    setShowAnswer(true);

    // Add animation based on correct/wrong
    if (index === question.correct_index) {
      setAnimationClass("animate-pulse-glow-success");
    } else {
      setAnimationClass("animate-shake");
    }

    // Remove animation class after animation completes
    setTimeout(() => setAnimationClass(""), 600);
  };

  const getOptionClass = (index: number) => {
    const baseClass = "w-full text-left p-3 rounded-lg border transition-all flex items-start gap-3";

    if (!showAnswer) {
      return `${baseClass} border-white/10 bg-[--bg-tertiary] hover:border-[--accent-purple]/50 hover:shadow-[0_0_15px_rgba(168,85,247,0.15)] text-[--text-primary]`;
    }

    if (index === question.correct_index) {
      return `${baseClass} border-[--success] bg-[--success]/10 text-[--success] ${selectedOption === index ? animationClass : ""}`;
    }

    if (selectedOption === index && index !== question.correct_index) {
      return `${baseClass} border-[--error] bg-[--error]/10 text-[--error] ${animationClass}`;
    }

    return `${baseClass} border-white/5 bg-[--bg-tertiary]/50 opacity-50 text-[--text-muted]`;
  };

  return (
    <div className="bg-[--bg-tertiary]/50 rounded-lg p-4">
      <div className="flex items-start gap-3 mb-4">
        <span className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold gradient-text-gold bg-[--accent-gold]/10 border border-[--accent-gold]/30">
          {questionNumber}
        </span>
        <p className="text-[--text-primary] font-medium pt-1">{question.question}</p>
      </div>

      <div className="space-y-2 ml-11">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleOptionClick(index)}
            disabled={showAnswer}
            className={getOptionClass(index)}
            aria-pressed={selectedOption === index}
          >
            <span className="flex-shrink-0 w-6 h-6 rounded-full border-2 border-current flex items-center justify-center text-xs font-medium">
              {optionLabels[index]}
            </span>
            <span className="flex-1">{option}</span>
            {showAnswer && index === question.correct_index && (
              <span className="text-[--success] text-sm font-medium">✓ {t("correct")}</span>
            )}
          </button>
        ))}
      </div>

      {showAnswer && (
        <button
          onClick={() => {
            setShowAnswer(false);
            setSelectedOption(null);
            setAnimationClass("");
          }}
          className="mt-3 ml-11 text-sm text-[--accent-purple] hover:text-[--accent-gold] transition-colors"
        >
          {t("tryAgainQuiz")}
        </button>
      )}
    </div>
  );
}
