import { ChatMessage, OpenRouterResponse } from "./types";

const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";

export class OpenRouterError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public details?: string
  ) {
    super(message);
    this.name = "OpenRouterError";
  }
}

export async function callOpenRouter(messages: ChatMessage[]): Promise<string> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  const modelId = process.env.MODEL_ID;

  if (!apiKey) {
    throw new OpenRouterError("OpenRouter API key not configured", 500, "OPENROUTER_API_KEY environment variable is missing");
  }

  if (!modelId) {
    throw new OpenRouterError("Model ID not configured", 500, "MODEL_ID environment variable is missing");
  }

  try {
    const response = await fetch(OPENROUTER_API_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
      },
      body: JSON.stringify({
        model: modelId,
        messages,
        temperature: 0.7,
        max_tokens: 4000,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = "OpenRouter API request failed";

      if (response.status === 401) {
        errorMessage = "Invalid API key";
      } else if (response.status === 429) {
        errorMessage = "Rate limit exceeded. Please try again later.";
      } else if (response.status === 503) {
        errorMessage = "Service temporarily unavailable";
      }

      throw new OpenRouterError(errorMessage, response.status, errorText);
    }

    const data: OpenRouterResponse = await response.json();

    if (!data.choices || data.choices.length === 0) {
      throw new OpenRouterError("No response from AI model", 500, "Empty choices array");
    }

    const content = data.choices[0].message.content;

    if (!content) {
      throw new OpenRouterError("Empty response from AI model", 500, "Content is empty");
    }

    return content;
  } catch (error) {
    if (error instanceof OpenRouterError) {
      throw error;
    }

    if (error instanceof Error) {
      if (error.name === "AbortError") {
        throw new OpenRouterError("Request timed out", 504, "The request took too long to complete");
      }
      throw new OpenRouterError("Failed to connect to OpenRouter", 500, error.message);
    }

    throw new OpenRouterError("Unknown error occurred", 500);
  }
}
