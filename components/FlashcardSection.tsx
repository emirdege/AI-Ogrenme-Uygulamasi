"use client";

import { Flashcard as FlashcardType } from "@/lib/types";
import Flashcard from "./Flashcard";
import CopyButton from "./CopyButton";
import { useLanguage } from "@/lib/LanguageContext";

interface FlashcardSectionProps {
  flashcards: FlashcardType[];
}

export default function FlashcardSection({ flashcards }: FlashcardSectionProps) {
  const { t } = useLanguage();

  // Format flashcards for copying
  const flashcardsText = flashcards
    .map((f, i) => `Q${i + 1}: ${f.question}\nA${i + 1}: ${f.answer}`)
    .join("\n\n");

  return (
    <section className="card-dark p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-[--text-primary]">{t("flashcardsTitle")}</h2>
        <div className="flex items-center gap-3">
          <span className="text-sm text-[--text-secondary]">{flashcards.length} {t("cards")}</span>
          <CopyButton text={flashcardsText} label={t("copyAll")} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {flashcards.map((flashcard, index) => (
          <div
            key={index}
            className="animate-fade-in-up opacity-0"
            style={{
              animationDelay: `${index * 50}ms`,
              animationFillMode: "forwards"
            }}
          >
            <Flashcard flashcard={flashcard} index={index} />
          </div>
        ))}
      </div>
    </section>
  );
}
