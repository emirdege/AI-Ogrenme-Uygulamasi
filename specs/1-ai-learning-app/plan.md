# Implementation Plan: AI Learning App

**Feature ID**: 1-ai-learning-app
**Spec Version**: 1.0
**Created**: 2025-12-03
**Status**: Planning

---

## Technical Context

### Technology Stack

| Layer | Technology | Version | Rationale |
| ----- | ---------- | ------- | --------- |
| Framework | Next.js | 14+ | App Router, Server Actions, modern React patterns |
| Language | TypeScript | 5.x | Type safety, better DX, IDE support |
| Styling | Tailwind CSS | 3.x | Utility-first, rapid UI development |
| AI Service | OpenRouter API | - | Multi-model support, Claude compatibility |
| Markdown | react-markdown | latest | Render explanation content |
| State | React hooks | - | Simple state, no external library needed |

### Architecture Pattern

- **Frontend**: Next.js App Router with React Server Components
- **Backend**: Next.js API Routes (Route Handlers)
- **AI Integration**: Server-side only via OpenRouter
- **State Management**: React useState/useReducer (client-side only)

### Security Architecture

| Concern | Solution |
| ------- | -------- |
| API Key Protection | Server-side only, environment variables |
| Client Exposure | No secrets in client bundle |
| Version Control | .env* in .gitignore |
| Input Validation | Server-side validation before AI calls |

---

## Project Structure

```
ai-learning-app/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Main page (topic input, results)
│   ├── globals.css             # Global styles + Tailwind
│   └── api/
│       └── generate-topic/
│           └── route.ts        # POST endpoint for content generation
├── components/
│   ├── TopicForm.tsx           # Topic input + difficulty selector
│   ├── LoadingSpinner.tsx      # Loading indicator
│   ├── ExplanationSection.tsx  # Markdown explanation display
│   ├── QuizSection.tsx         # Quiz questions display
│   ├── QuizQuestion.tsx        # Single quiz question component
│   ├── FlashcardSection.tsx    # Flashcards container
│   ├── Flashcard.tsx           # Single flashcard (flip animation)
│   └── CopyButton.tsx          # Reusable copy-to-clipboard button
├── lib/
│   ├── openrouter.ts           # OpenRouter API helper
│   └── types.ts                # TypeScript type definitions
├── .env.local                  # Environment variables (gitignored)
├── .env.example                # Example env file for setup
├── .gitignore                  # Includes .env*
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
├── next.config.js              # Next.js configuration
├── package.json                # Dependencies
└── README.md                   # Setup and usage instructions
```

---

## Component Design

### 1. TopicForm

**Purpose**: Collect user input (topic + difficulty)

**Props**:
- `onSubmit: (topic: string, difficulty: Difficulty) => void`
- `isLoading: boolean`
- `lastTopic?: { topic: string, difficulty: Difficulty }`

**State**:
- `topic: string`
- `difficulty: Difficulty`

**Behavior**:
- Validates topic (2-200 chars, trimmed, not empty)
- Disables submit during loading
- Shows "Regenerate" button if lastTopic exists

### 2. ExplanationSection

**Purpose**: Display markdown explanation with copy button

**Props**:
- `explanation: string`

**Features**:
- Renders markdown with react-markdown
- Copy button with success feedback

### 3. QuizSection

**Purpose**: Display all quiz questions

**Props**:
- `questions: QuizQuestion[]`

**Features**:
- Numbers questions 1-10
- Reveals correct answer per question

### 4. FlashcardSection

**Purpose**: Display flashcards with flip interaction

**Props**:
- `flashcards: Flashcard[]`

**Features**:
- Grid layout for cards
- Copy all button
- Each card flips on click

### 5. Flashcard

**Purpose**: Single flashcard with flip animation

**Props**:
- `question: string`
- `answer: string`

**State**:
- `isFlipped: boolean`

**Features**:
- CSS 3D flip animation
- Keyboard accessible (Enter/Space to flip)

---

## API Design

### POST /api/generate-topic

**Request Body**:
```typescript
{
  topic: string;      // 2-200 characters
  difficulty: "beginner" | "intermediate" | "advanced";
}
```

**Response (200)**:
```typescript
{
  explanation_markdown: string;
  quiz: Array<{
    question: string;
    options: [string, string, string, string];
    correct_index: 0 | 1 | 2 | 3;
  }>;
  flashcards: Array<{
    question: string;
    answer: string;
  }>;
}
```

**Error Response (4xx/5xx)**:
```typescript
{
  error: string;
  details?: string;
}
```

**Validation**:
- topic: required, string, 2-200 chars after trim
- difficulty: required, one of enum values

---

## OpenRouter Integration

### Configuration

```typescript
// lib/openrouter.ts
const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";

interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

async function callOpenRouter(messages: ChatMessage[]): Promise<string>
```

### Environment Variables

| Variable | Description | Example |
| -------- | ----------- | ------- |
| OPENROUTER_API_KEY | API key from OpenRouter | `sk-or-v1-xxx...` |
| MODEL_ID | Model identifier | `anthropic/claude-sonnet-4` |

### Prompt Strategy

System prompt will instruct the model to:
1. Explain the topic at the given difficulty level
2. Generate exactly 10 quiz questions with 4 options each
3. Generate 8-15 flashcards covering key concepts
4. Output strict JSON format only

---

## Implementation Phases

### Phase 1: Project Setup
- Initialize Next.js 14+ with TypeScript
- Configure Tailwind CSS
- Set up project structure
- Create .gitignore with .env*
- Create .env.example

### Phase 2: Core Library
- Implement `lib/types.ts` with all TypeScript types
- Implement `lib/openrouter.ts` helper function

### Phase 3: API Route
- Implement `app/api/generate-topic/route.ts`
- Input validation
- AI prompt construction
- JSON parsing and validation

### Phase 4: UI Components
- TopicForm component
- LoadingSpinner component
- ExplanationSection with markdown rendering
- QuizSection and QuizQuestion
- FlashcardSection and Flashcard with flip animation
- CopyButton with clipboard API

### Phase 5: Main Page Integration
- Wire up all components in page.tsx
- State management for generated content
- Error handling and display
- Regenerate functionality

### Phase 6: Polish & Testing
- Accessibility improvements
- Responsive design verification
- Error edge cases
- Manual testing

---

## Risk Mitigation

| Risk | Mitigation |
| ---- | ---------- |
| AI returns invalid JSON | Robust parsing with fallback error message |
| API timeout | 30s timeout with user feedback |
| Rate limiting | Clear error message, retry guidance |
| Model unavailability | Suggest alternative MODEL_ID |

---

## Success Validation

| Criterion | How to Verify |
| --------- | ------------- |
| Content generation works | Manual test with various topics |
| Security (no client exposure) | Check network tab, bundle |
| Quiz format correct | Verify 10 questions, 4 options each |
| Flashcard flip works | Manual interaction test |
| Copy functions work | Test clipboard paste |
| Error handling | Test with invalid input, network off |
