"use client";

import { useState, FormEvent } from "react";
import { Difficulty, TopicRequest } from "@/lib/types";
import { useLanguage } from "@/lib/LanguageContext";

interface TopicFormProps {
  onSubmit: (request: TopicRequest) => void;
  isLoading: boolean;
  lastRequest?: TopicRequest | null;
  onRegenerate?: () => void;
}

export default function TopicForm({
  onSubmit,
  isLoading,
  lastRequest,
  onRegenerate,
}: TopicFormProps) {
  const { t, language } = useLanguage();
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("intermediate");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedTopic = topic.trim();
    if (trimmedTopic.length < 2) {
      setError("Topic must be at least 2 characters");
      return;
    }
    if (trimmedTopic.length > 200) {
      setError("Topic must be less than 200 characters");
      return;
    }

    onSubmit({ topic: trimmedTopic, difficulty, language });
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="card-dark p-6 space-y-6">
        <div>
          <label
            htmlFor="topic"
            className="block text-sm font-medium text-[--text-primary] mb-2"
          >
            {t("topicLabel")}
          </label>
          <input
            type="text"
            id="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder={t("topicPlaceholder")}
            className="w-full px-4 py-3 rounded-lg input-dark"
            disabled={isLoading}
            maxLength={200}
          />
          <div className="flex justify-between mt-2">
            <span className="text-xs text-[--text-muted]">
              {topic.length}/200 {t("characters")}
            </span>
            {error && <span className="text-xs text-[--error]">{error}</span>}
          </div>
        </div>

        <div>
          <label
            htmlFor="difficulty"
            className="block text-sm font-medium text-[--text-primary] mb-2"
          >
            {t("difficultyLabel")}
          </label>
          <select
            id="difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as Difficulty)}
            className="w-full px-4 py-3 rounded-lg input-dark cursor-pointer"
            disabled={isLoading}
          >
            <option value="beginner">{t("difficultyBeginner")}</option>
            <option value="intermediate">{t("difficultyIntermediate")}</option>
            <option value="advanced">{t("difficultyAdvanced")}</option>
          </select>
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={isLoading || topic.trim().length < 2}
            className="flex-1 btn-gradient py-3 px-6 rounded-lg"
          >
            {isLoading ? t("generatingButton") : t("generateButton")}
          </button>

          {lastRequest && onRegenerate && (
            <button
              type="button"
              onClick={onRegenerate}
              disabled={isLoading}
              className="bg-[--bg-tertiary] hover:bg-[--bg-tertiary]/80 disabled:opacity-50 disabled:cursor-not-allowed text-[--text-primary] font-medium py-3 px-6 rounded-lg transition-all border border-white/10 hover-scale"
            >
              {t("regenerateButton")}
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
