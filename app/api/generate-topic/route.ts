import { NextRequest, NextResponse } from "next/server";
import { callOpenRouter, OpenRouterError } from "@/lib/openrouter";
import {
  validateTopicRequest,
  validateGeneratedContent,
  ChatMessage,
  GeneratedContent,
  APIErrorResponse,
  Language,
} from "@/lib/types";

function buildSystemPrompt(topic: string, difficulty: string, language: Language): string {
  const languageInstruction = language === "tr"
    ? "IMPORTANT: Generate ALL content in Turkish (Türkçe). The explanation, quiz questions, options, and flashcards must ALL be in Turkish."
    : "Generate all content in English.";

  const difficultyGuidelinesTr = `
- beginner (başlangıç): Basit dil, temel kavramlar, gerçek hayat örnekleri, jargon yok
- intermediate (orta): Teknik terimler kullanılabilir, pratik uygulamalar, orta derinlik
- advanced (ileri): Karmaşık kavramlar, uç durumlar, uzman seviyesi detaylar`;

  const difficultyGuidelinesEn = `
- beginner: Simple language, fundamental concepts, real-world analogies, no jargon
- intermediate: Technical terms allowed, practical applications, moderate depth
- advanced: Complex concepts, edge cases, expert-level details, assume prior knowledge`;

  const difficultyGuidelines = language === "tr" ? difficultyGuidelinesTr : difficultyGuidelinesEn;

  return `You are an expert educator. Generate learning content for the topic: "${topic}" at ${difficulty} level.

${languageInstruction}

DIFFICULTY GUIDELINES:
${difficultyGuidelines}

OUTPUT FORMAT (strict JSON, no markdown code blocks, no additional text):
{
  "explanation_markdown": "Markdown formatted explanation (200-800 words). Use headings, bullet points, and code blocks where appropriate.",
  "quiz": [
    {
      "question": "Question text",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correct_index": 0
    }
  ],
  "flashcards": [
    {
      "question": "Front of card (question/prompt)",
      "answer": "Back of card (answer/explanation)"
    }
  ]
}

REQUIREMENTS:
- Generate EXACTLY 10 quiz questions, each with EXACTLY 4 options
- Generate between 8-15 flashcards covering key concepts
- Quiz questions should progress from easier to harder
- Each quiz question must have exactly one correct answer
- correct_index must be 0, 1, 2, or 3
- All content must be accurate and educational
- Output ONLY valid JSON, no additional text before or after
- ${language === "tr" ? "ALL TEXT MUST BE IN TURKISH!" : "All text must be in English."}`;
}

export async function POST(request: NextRequest): Promise<NextResponse<GeneratedContent | APIErrorResponse>> {
  try {
    const body = await request.json();

    // Validate request
    const validationResult = validateTopicRequest(body);
    if ("error" in validationResult) {
      return NextResponse.json(
        { error: "Validation error", details: validationResult.error },
        { status: 400 }
      );
    }

    const { topic, difficulty, language } = validationResult;

    // Build messages for OpenRouter
    const userMessage = language === "tr"
      ? `"${topic}" konusu hakkında ${difficulty} seviyesindeki öğrenciler için kapsamlı öğrenme içeriği oluştur. TÜM İÇERİK TÜRKÇE OLMALI.`
      : `Generate comprehensive learning content about "${topic}" suitable for ${difficulty} level learners.`;

    const messages: ChatMessage[] = [
      {
        role: "system",
        content: buildSystemPrompt(topic, difficulty, language),
      },
      {
        role: "user",
        content: userMessage,
      },
    ];

    // Call OpenRouter API
    const rawResponse = await callOpenRouter(messages);

    // Parse JSON response - try to extract JSON if wrapped in markdown
    let jsonString = rawResponse.trim();

    // Remove markdown code blocks if present
    if (jsonString.startsWith("```json")) {
      jsonString = jsonString.slice(7);
    } else if (jsonString.startsWith("```")) {
      jsonString = jsonString.slice(3);
    }
    if (jsonString.endsWith("```")) {
      jsonString = jsonString.slice(0, -3);
    }
    jsonString = jsonString.trim();

    let parsedContent: unknown;
    try {
      parsedContent = JSON.parse(jsonString);
    } catch {
      console.error("Failed to parse AI response as JSON:", rawResponse.substring(0, 500));
      return NextResponse.json(
        { error: "Failed to generate content", details: "Invalid response format from AI" },
        { status: 500 }
      );
    }

    // Validate the structure
    const validatedContent = validateGeneratedContent(parsedContent);
    if (!validatedContent) {
      console.error("Content validation failed:", JSON.stringify(parsedContent).substring(0, 500));
      return NextResponse.json(
        { error: "Failed to generate content", details: "AI response did not match expected format" },
        { status: 500 }
      );
    }

    return NextResponse.json(validatedContent);
  } catch (error) {
    console.error("Generate topic error:", error);

    if (error instanceof OpenRouterError) {
      return NextResponse.json(
        { error: error.message, details: error.details },
        { status: error.statusCode || 500 }
      );
    }

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: "Invalid request body", details: "Request must be valid JSON" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Internal server error", details: "An unexpected error occurred" },
      { status: 500 }
    );
  }
}
