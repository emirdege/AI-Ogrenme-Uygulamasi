// Difficulty levels for content generation
export type Difficulty = "beginner" | "intermediate" | "advanced";

// Supported languages
export type Language = "tr" | "en";

// Request payload for topic generation
export interface TopicRequest {
  topic: string;
  difficulty: Difficulty;
  language: Language;
}

// Single quiz question with 4 options
export interface QuizQuestion {
  question: string;
  options: [string, string, string, string];
  correct_index: 0 | 1 | 2 | 3;
}

// Single flashcard with question and answer
export interface Flashcard {
  question: string;
  answer: string;
}

// Complete generated content response
export interface GeneratedContent {
  explanation_markdown: string;
  quiz: QuizQuestion[];
  flashcards: Flashcard[];
}

// API error response
export interface APIErrorResponse {
  error: string;
  details?: string;
}

// OpenRouter chat message format
export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

// OpenRouter API response format
export interface OpenRouterResponse {
  id: string;
  choices: Array<{
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }>;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

// Validation helpers
export function isValidDifficulty(value: unknown): value is Difficulty {
  return value === "beginner" || value === "intermediate" || value === "advanced";
}

export function isValidLanguage(value: unknown): value is Language {
  return value === "tr" || value === "en";
}

export function validateTopicRequest(data: unknown): TopicRequest | { error: string } {
  if (!data || typeof data !== "object") {
    return { error: "Invalid request body" };
  }

  const { topic, difficulty, language } = data as Record<string, unknown>;

  if (typeof topic !== "string") {
    return { error: "Topic must be a string" };
  }

  const trimmedTopic = topic.trim();
  if (trimmedTopic.length < 2 || trimmedTopic.length > 200) {
    return { error: "Topic must be between 2 and 200 characters" };
  }

  if (!isValidDifficulty(difficulty)) {
    return { error: "Difficulty must be beginner, intermediate, or advanced" };
  }

  const validLanguage = isValidLanguage(language) ? language : "en";

  return { topic: trimmedTopic, difficulty, language: validLanguage };
}

export function validateGeneratedContent(data: unknown): GeneratedContent | null {
  if (!data || typeof data !== "object") {
    return null;
  }

  const content = data as Record<string, unknown>;

  // Validate explanation_markdown
  if (typeof content.explanation_markdown !== "string" || !content.explanation_markdown) {
    return null;
  }

  // Validate quiz
  if (!Array.isArray(content.quiz) || content.quiz.length !== 10) {
    return null;
  }

  for (const q of content.quiz) {
    if (
      typeof q.question !== "string" ||
      !Array.isArray(q.options) ||
      q.options.length !== 4 ||
      typeof q.correct_index !== "number" ||
      q.correct_index < 0 ||
      q.correct_index > 3
    ) {
      return null;
    }
  }

  // Validate flashcards
  if (
    !Array.isArray(content.flashcards) ||
    content.flashcards.length < 8 ||
    content.flashcards.length > 15
  ) {
    return null;
  }

  for (const f of content.flashcards) {
    if (typeof f.question !== "string" || typeof f.answer !== "string") {
      return null;
    }
  }

  return content as unknown as GeneratedContent;
}
