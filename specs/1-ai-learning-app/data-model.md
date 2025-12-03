# Data Model: AI Learning App

**Feature ID**: 1-ai-learning-app
**Created**: 2025-12-03

---

## TypeScript Type Definitions

Tüm tipler `lib/types.ts` dosyasında tanımlanacak.

---

## Core Types

### Difficulty

```typescript
type Difficulty = "beginner" | "intermediate" | "advanced";
```

**Usage**: Kullanıcı tarafından seçilen zorluk seviyesi.

---

### TopicRequest

```typescript
interface TopicRequest {
  topic: string;
  difficulty: Difficulty;
}
```

**Validation Rules**:
| Field | Rule |
| ----- | ---- |
| topic | Required, 2-200 chars after trim, non-empty |
| difficulty | Required, one of Difficulty enum |

---

### QuizQuestion

```typescript
interface QuizQuestion {
  question: string;
  options: [string, string, string, string];
  correct_index: 0 | 1 | 2 | 3;
}
```

**Constraints**:
- `question`: Non-empty string
- `options`: Exactly 4 strings, tuple type
- `correct_index`: 0, 1, 2, or 3

---

### Flashcard

```typescript
interface Flashcard {
  question: string;
  answer: string;
}
```

**Constraints**:
- Both fields required and non-empty

---

### GeneratedContent

```typescript
interface GeneratedContent {
  explanation_markdown: string;
  quiz: QuizQuestion[];
  flashcards: Flashcard[];
}
```

**Validation**:
- `explanation_markdown`: Non-empty string
- `quiz`: Array of exactly 10 QuizQuestion objects
- `flashcards`: Array of 8-15 Flashcard objects

---

### APIErrorResponse

```typescript
interface APIErrorResponse {
  error: string;
  details?: string;
}
```

---

### ChatMessage (OpenRouter)

```typescript
interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}
```

---

### OpenRouterResponse

```typescript
interface OpenRouterResponse {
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
```

---

## State Types (Client-side)

### AppState

```typescript
interface AppState {
  generatedContent: GeneratedContent | null;
  isLoading: boolean;
  error: string | null;
  lastRequest: TopicRequest | null;
}
```

**State Transitions**:

```
Initial → Loading → Success/Error

1. Initial:
   { generatedContent: null, isLoading: false, error: null, lastRequest: null }

2. On Submit:
   { isLoading: true, error: null, lastRequest: { topic, difficulty } }

3. On Success:
   { generatedContent: data, isLoading: false }

4. On Error:
   { isLoading: false, error: message }
```

---

## Validation Functions

### validateTopicRequest

```typescript
function validateTopicRequest(data: unknown): TopicRequest | { error: string } {
  // 1. Check if object
  // 2. Check topic exists and is string
  // 3. Trim and check length (2-200)
  // 4. Check difficulty is valid enum
  // Return validated TopicRequest or error
}
```

### validateGeneratedContent

```typescript
function validateGeneratedContent(data: unknown): GeneratedContent | null {
  // 1. Check if object with required fields
  // 2. Validate explanation_markdown is non-empty string
  // 3. Validate quiz is array of 10 QuizQuestion
  // 4. Validate each QuizQuestion structure
  // 5. Validate flashcards is array of 8-15 Flashcard
  // Return validated GeneratedContent or null
}
```

---

## Entity Relationships

```
TopicRequest (input)
       │
       ▼
 [OpenRouter API]
       │
       ▼
GeneratedContent (output)
       │
       ├── explanation_markdown (string)
       │
       ├── quiz[] ────────┬── QuizQuestion
       │                  ├── QuizQuestion
       │                  └── ... (10 total)
       │
       └── flashcards[] ──┬── Flashcard
                          ├── Flashcard
                          └── ... (8-15 total)
```

---

## JSON Schema (API Contract)

### Request Schema

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "required": ["topic", "difficulty"],
  "properties": {
    "topic": {
      "type": "string",
      "minLength": 2,
      "maxLength": 200
    },
    "difficulty": {
      "type": "string",
      "enum": ["beginner", "intermediate", "advanced"]
    }
  }
}
```

### Response Schema

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "required": ["explanation_markdown", "quiz", "flashcards"],
  "properties": {
    "explanation_markdown": {
      "type": "string",
      "minLength": 1
    },
    "quiz": {
      "type": "array",
      "minItems": 10,
      "maxItems": 10,
      "items": {
        "type": "object",
        "required": ["question", "options", "correct_index"],
        "properties": {
          "question": { "type": "string", "minLength": 1 },
          "options": {
            "type": "array",
            "minItems": 4,
            "maxItems": 4,
            "items": { "type": "string" }
          },
          "correct_index": {
            "type": "integer",
            "minimum": 0,
            "maximum": 3
          }
        }
      }
    },
    "flashcards": {
      "type": "array",
      "minItems": 8,
      "maxItems": 15,
      "items": {
        "type": "object",
        "required": ["question", "answer"],
        "properties": {
          "question": { "type": "string", "minLength": 1 },
          "answer": { "type": "string", "minLength": 1 }
        }
      }
    }
  }
}
```
