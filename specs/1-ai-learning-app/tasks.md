# Implementation Tasks: AI Learning App

**Feature ID**: 1-ai-learning-app
**Created**: 2025-12-03
**Total Tasks**: 24
**Estimated Parallel Opportunities**: 8

---

## User Stories Summary

| ID | Story | Priority | Tasks |
| -- | ----- | -------- | ----- |
| US1 | Generate Learning Content | P1 (MVP) | T008-T014 |
| US2 | Study with Quiz | P2 | T015-T016 |
| US3 | Practice with Flashcards | P2 | T017-T018 |
| US4 | Regenerate Content | P3 | T019 |
| US5 | Copy Content | P3 | T020-T021 |

---

## Phase 1: Setup

**Goal**: Initialize Next.js project with TypeScript and Tailwind CSS

- [x] T001 Initialize Next.js 14+ project with TypeScript in project root (`npx create-next-app@latest . --typescript --tailwind --app --src-dir=false`)
- [x] T002 Update .gitignore to include .env* patterns in `.gitignore`
- [x] T003 Create environment example file in `.env.example` with OPENROUTER_API_KEY and MODEL_ID placeholders
- [x] T004 [P] Create README.md with setup instructions, security notes, and usage guide

---

## Phase 2: Foundational (Core Library)

**Goal**: Implement shared types and OpenRouter integration (blocks all user stories)

- [x] T005 Create TypeScript type definitions (Difficulty, TopicRequest, QuizQuestion, Flashcard, GeneratedContent, ChatMessage, APIErrorResponse) in `lib/types.ts`
- [x] T006 Implement OpenRouter API helper function (callOpenRouter) with error handling in `lib/openrouter.ts`
- [x] T007 Implement API route POST handler with validation and AI prompt in `app/api/generate-topic/route.ts`

---

## Phase 3: User Story 1 - Generate Learning Content (MVP)

**Goal**: User can enter a topic, select difficulty, and see generated explanation, quiz, and flashcards

**Test Criteria**: User enters "SQL JOINs" with difficulty "beginner", clicks Generate, sees loading state, then sees explanation with formatted markdown, 10 quiz questions, and flashcards

### UI Components

- [x] T008 [P] [US1] Create LoadingSpinner component with Tailwind animation in `components/LoadingSpinner.tsx`
- [x] T009 [P] [US1] Create TopicForm component with topic input, difficulty select, and submit button in `components/TopicForm.tsx`
- [x] T010 [P] [US1] Create ExplanationSection component with react-markdown rendering in `components/ExplanationSection.tsx`
- [x] T011 [P] [US1] Create QuizQuestion component displaying question, options, and correct answer indicator in `components/QuizQuestion.tsx`
- [x] T012 [US1] Create QuizSection component that renders list of QuizQuestion in `components/QuizSection.tsx`

### Page Integration

- [x] T013 [US1] Update root layout with proper metadata and global styles in `app/layout.tsx`
- [x] T014 [US1] Implement main page with state management, form submission, API call, loading state, error display, and result sections in `app/page.tsx`

---

## Phase 4: User Story 2 - Study with Quiz

**Goal**: User can view quiz questions with numbered format and see correct answers clearly indicated

**Test Criteria**: Quiz displays 10 numbered questions (1-10), each with 4 options (A-D), correct answer highlighted in green

- [x] T015 [US2] Enhance QuizQuestion component with answer reveal toggle and visual feedback in `components/QuizQuestion.tsx`
- [x] T016 [US2] Add quiz section styling with question numbering and correct answer highlighting in `components/QuizSection.tsx`

---

## Phase 5: User Story 3 - Practice with Flashcards

**Goal**: User can view flashcards and flip them to reveal answers

**Test Criteria**: Flashcards display in grid, clicking/pressing Enter flips card with 3D animation, shows question on front and answer on back

- [x] T017 [US3] Create Flashcard component with CSS 3D flip animation and keyboard accessibility in `components/Flashcard.tsx`
- [x] T018 [US3] Create FlashcardSection component with grid layout in `components/FlashcardSection.tsx`

---

## Phase 6: User Story 4 - Regenerate Content

**Goal**: User can regenerate content for the same topic to get different questions

**Test Criteria**: After initial generation, "Regenerate" button appears, clicking it generates new content for same topic/difficulty

- [x] T019 [US4] Add regenerate button and logic to TopicForm, wire up in page.tsx in `components/TopicForm.tsx` and `app/page.tsx`

---

## Phase 7: User Story 5 - Copy Content

**Goal**: User can copy explanation and flashcards to clipboard for external use

**Test Criteria**: "Copy Explanation" copies markdown text, "Copy All Flashcards" copies Q/A format, success toast appears

- [x] T020 [P] [US5] Create reusable CopyButton component with clipboard API and success feedback in `components/CopyButton.tsx`
- [x] T021 [US5] Add CopyButton to ExplanationSection and FlashcardSection in `components/ExplanationSection.tsx` and `components/FlashcardSection.tsx`

---

## Phase 8: Polish & Cross-Cutting Concerns

**Goal**: Accessibility, responsive design, error handling improvements

- [x] T022 Add keyboard navigation and ARIA attributes to all interactive components
- [x] T023 Verify responsive design on mobile, tablet, and desktop viewports
- [x] T024 Add comprehensive error handling for network failures, API errors, and invalid JSON responses in `app/page.tsx`

---

## Dependencies

```
T001 → T002 → T003
         ↓
T004 (parallel with T002-T003)
         ↓
T005 → T006 → T007 (sequential, foundational)
         ↓
    ┌───────────────────────────────────────┐
    │  Phase 3: US1 (MVP)                   │
    │  T008, T009, T010, T011 (parallel)    │
    │         ↓                             │
    │  T012 → T013 → T014                   │
    └───────────────────────────────────────┘
                     ↓
         ┌──────────┴──────────┐
         ↓                     ↓
    Phase 4: US2          Phase 5: US3
    T015 → T016           T017 → T018
         ↓                     ↓
         └──────────┬──────────┘
                    ↓
              Phase 6: US4
                  T019
                    ↓
              Phase 7: US5
              T020 → T021
                    ↓
              Phase 8: Polish
              T022, T023, T024
```

---

## Parallel Execution Opportunities

### Phase 1 (Setup)
```bash
# Can run in parallel after T001:
T002, T003, T004
```

### Phase 3 (US1 - MVP)
```bash
# Can run in parallel:
T008, T009, T010, T011
```

### Phase 4-5 (US2, US3)
```bash
# Can run in parallel after Phase 3:
Phase 4 (T015-T016) || Phase 5 (T017-T018)
```

---

## MVP Scope

**Minimum Viable Product = Phase 1 + Phase 2 + Phase 3 (User Story 1)**

Tasks: T001-T014 (14 tasks)

After completing MVP:
- User can enter topic and difficulty
- System generates and displays explanation, quiz, flashcards
- Basic styling with Tailwind

Remaining phases add:
- Quiz answer reveal improvements (US2)
- Flashcard flip animation (US3)
- Regenerate functionality (US4)
- Copy to clipboard (US5)
- Polish and accessibility

---

## File Creation Summary

| File | Created In | Purpose |
| ---- | ---------- | ------- |
| `.gitignore` | T002 | Exclude env files |
| `.env.example` | T003 | Environment template |
| `README.md` | T004 | Documentation |
| `lib/types.ts` | T005 | TypeScript types |
| `lib/openrouter.ts` | T006 | AI API helper |
| `app/api/generate-topic/route.ts` | T007 | API endpoint |
| `components/LoadingSpinner.tsx` | T008 | Loading UI |
| `components/TopicForm.tsx` | T009, T019 | Input form |
| `components/ExplanationSection.tsx` | T010, T021 | Explanation display |
| `components/QuizQuestion.tsx` | T011, T015 | Single question |
| `components/QuizSection.tsx` | T012, T016 | Quiz container |
| `app/layout.tsx` | T013 | Root layout |
| `app/page.tsx` | T014, T019, T024 | Main page |
| `components/Flashcard.tsx` | T017 | Single flashcard |
| `components/FlashcardSection.tsx` | T018, T021 | Flashcard container |
| `components/CopyButton.tsx` | T020 | Copy utility |
