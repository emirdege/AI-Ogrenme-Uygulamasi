"use client";

import { useState, KeyboardEvent } from "react";
import { Flashcard as FlashcardType } from "@/lib/types";
import { useLanguage } from "@/lib/LanguageContext";

interface FlashcardProps {
  flashcard: FlashcardType;
  index: number;
}

export default function Flashcard({ flashcard, index }: FlashcardProps) {
  const { t } = useLanguage();
  const [isFlipped, setIsFlipped] = useState(false);

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setIsFlipped(!isFlipped);
    }
  };

  return (
    <div
      className="flashcard h-48 cursor-pointer perspective-1000 hover-lift"
      onClick={() => setIsFlipped(!isFlipped)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-pressed={isFlipped}
      aria-label={`Flashcard ${index + 1}: ${isFlipped ? "showing answer" : "showing question"}`}
    >
      <div
        className={`flashcard-inner relative w-full h-full transform-style-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
        style={{
          boxShadow: isFlipped
            ? "0 8px 30px rgba(168, 85, 247, 0.3)"
            : "0 4px 20px rgba(0, 0, 0, 0.3)",
        }}
      >
        {/* Front - Question */}
        <div className="flashcard-front absolute w-full h-full backface-hidden bg-gradient-to-br from-[--accent-purple] to-blue-600 rounded-xl p-4 flex flex-col justify-center items-center text-white">
          <span className="absolute top-2 left-3 text-xs opacity-70 font-medium">#{index + 1}</span>
          <p className="text-center font-medium px-2">{flashcard.question}</p>
          <span className="absolute bottom-2 text-xs opacity-70">{t("clickToFlip")}</span>
        </div>

        {/* Back - Answer */}
        <div className="flashcard-back absolute w-full h-full backface-hidden bg-gradient-to-br from-emerald-600 to-teal-700 rounded-xl p-4 flex flex-col justify-center items-center text-white rotate-y-180">
          <span className="absolute top-2 left-3 text-xs opacity-70 font-medium">{t("answer")}</span>
          <p className="text-center text-sm px-2">{flashcard.answer}</p>
          <span className="absolute bottom-2 text-xs opacity-70">{t("clickToFlipBack")}</span>
        </div>
      </div>
    </div>
  );
}
