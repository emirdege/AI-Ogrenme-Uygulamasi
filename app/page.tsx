"use client";

import { useState } from "react";
import TopicForm from "@/components/TopicForm";
import LoadingSpinner from "@/components/LoadingSpinner";
import ExplanationSection from "@/components/ExplanationSection";
import QuizSection from "@/components/QuizSection";
import FlashcardSection from "@/components/FlashcardSection";
import LanguageToggle from "@/components/LanguageToggle";
import { TopicRequest, GeneratedContent, APIErrorResponse } from "@/lib/types";
import { useLanguage } from "@/lib/LanguageContext";

export default function Home() {
  const { t } = useLanguage();
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastRequest, setLastRequest] = useState<TopicRequest | null>(null);

  const handleSubmit = async (request: TopicRequest) => {
    setIsLoading(true);
    setError(null);
    setLastRequest(request);

    try {
      const response = await fetch("/api/generate-topic", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(request),
      });

      const data = await response.json();

      if (!response.ok) {
        const errorData = data as APIErrorResponse;
        throw new Error(errorData.details || errorData.error || "Failed to generate content");
      }

      setGeneratedContent(data as GeneratedContent);
    } catch (err) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred";
      setError(message);
      console.error("Generation error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerate = () => {
    if (lastRequest) {
      handleSubmit(lastRequest);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Language Toggle */}
        <div className="flex justify-end mb-4 animate-fade-in">
          <LanguageToggle />
        </div>

        {/* Header */}
        <header className="text-center mb-8 animate-fade-in-down">
          <h1 className="text-3xl font-bold mb-2 gradient-text">
            {t("appTitle")}
          </h1>
          <p className="text-[--text-secondary]">
            {t("appSubtitle")}
          </p>
        </header>

        {/* Form */}
        <div className="animate-fade-in-up" style={{ animationDelay: "100ms" }}>
          <TopicForm
            onSubmit={handleSubmit}
            isLoading={isLoading}
            lastRequest={lastRequest}
            onRegenerate={handleRegenerate}
          />
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="mt-12 flex justify-center animate-fade-in">
            <LoadingSpinner
              size="lg"
              message={t("loadingMessage")}
            />
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="mt-8 card-dark border-[--error] p-6 text-center animate-fade-in-up">
            <p className="text-[--error] font-medium mb-2">{t("errorTitle")}</p>
            <p className="text-[--text-secondary] text-sm">{error}</p>
            <button
              onClick={handleRegenerate}
              className="mt-4 px-4 py-2 bg-[--error] text-white rounded-lg hover:opacity-90 transition-opacity"
            >
              {t("tryAgain")}
            </button>
          </div>
        )}

        {/* Results */}
        {generatedContent && !isLoading && (
          <div className="mt-8 space-y-8">
            {/* Topic Info */}
            {lastRequest && (
              <div className="text-center animate-fade-in" style={{ animationDelay: "0ms" }}>
                <span className="inline-block bg-[--accent-purple]/20 text-[--accent-purple] px-3 py-1 rounded-full text-sm mr-2 border border-[--accent-purple]/30">
                  {lastRequest.topic}
                </span>
                <span className="inline-block bg-[--accent-gold]/20 text-[--accent-gold] px-3 py-1 rounded-full text-sm capitalize border border-[--accent-gold]/30">
                  {lastRequest.difficulty}
                </span>
              </div>
            )}

            {/* Explanation */}
            <div className="animate-fade-in-up opacity-0" style={{ animationDelay: "100ms", animationFillMode: "forwards" }}>
              <ExplanationSection explanation={generatedContent.explanation_markdown} />
            </div>

            {/* Quiz */}
            <div className="animate-fade-in-up opacity-0" style={{ animationDelay: "200ms", animationFillMode: "forwards" }}>
              <QuizSection questions={generatedContent.quiz} />
            </div>

            {/* Flashcards */}
            <div className="animate-fade-in-up opacity-0" style={{ animationDelay: "300ms", animationFillMode: "forwards" }}>
              <FlashcardSection flashcards={generatedContent.flashcards} />
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 text-center text-[--text-muted] text-sm">
          <p>{t("poweredBy")}</p>
        </footer>
      </div>
    </div>
  );
}
