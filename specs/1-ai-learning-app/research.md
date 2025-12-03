# Research: AI Learning App

**Feature ID**: 1-ai-learning-app
**Created**: 2025-12-03

---

## 1. OpenRouter API Integration

### Decision
OpenRouter API ile `/api/v1/chat/completions` endpoint'i kullanılacak.

### Rationale
- OpenAI-uyumlu API formatı
- Birden fazla model desteği (Claude, GPT, Gemma, vb.)
- Tek API key ile farklı modellere erişim
- Kullanıcı kendi MODEL_ID'sini seçebilir

### Implementation Details
```typescript
// Request format
POST https://openrouter.ai/api/v1/chat/completions
Headers:
  Authorization: Bearer ${OPENROUTER_API_KEY}
  Content-Type: application/json
  HTTP-Referer: ${APP_URL} (optional)

Body:
{
  model: process.env.MODEL_ID,
  messages: ChatMessage[],
  temperature: 0.7
}
```

### Alternatives Considered
| Alternative | Rejected Because |
| ----------- | ---------------- |
| Direct Anthropic API | Less flexible, single provider |
| OpenAI API | No Claude support |
| LangChain | Overkill for simple use case |

---

## 2. Markdown Rendering

### Decision
`react-markdown` kütüphanesi kullanılacak.

### Rationale
- React-native, JSX çıktısı
- Syntax highlighting için `rehype-highlight` ile entegre
- Güvenli (XSS koruması varsayılan)
- Hafif, minimal bağımlılık

### Implementation
```typescript
import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';

<ReactMarkdown rehypePlugins={[rehypeHighlight]}>
  {explanation}
</ReactMarkdown>
```

### Alternatives Considered
| Alternative | Rejected Because |
| ----------- | ---------------- |
| marked + dangerouslySetInnerHTML | XSS riski, React anti-pattern |
| MDX | Overkill, runtime compilation gereksiz |
| remark-react | Daha az topluluk desteği |

---

## 3. Flashcard Flip Animation

### Decision
Pure CSS 3D transform ile flip animasyonu.

### Rationale
- JavaScript gerektirmez (performans)
- GPU-accelerated
- Tailwind ile kolay entegrasyon
- Erişilebilirlik için aria-pressed kullanılabilir

### Implementation Pattern
```css
.flashcard {
  perspective: 1000px;
}
.flashcard-inner {
  transition: transform 0.6s;
  transform-style: preserve-3d;
}
.flashcard.flipped .flashcard-inner {
  transform: rotateY(180deg);
}
.flashcard-front, .flashcard-back {
  backface-visibility: hidden;
}
.flashcard-back {
  transform: rotateY(180deg);
}
```

### Alternatives Considered
| Alternative | Rejected Because |
| ----------- | ---------------- |
| Framer Motion | Ek bağımlılık, basit animasyon için overkill |
| React Spring | Aynı sebep |
| CSS slide/fade | Kartlara özgü flip deneyimi kaybedilir |

---

## 4. Clipboard API

### Decision
Modern Clipboard API (`navigator.clipboard.writeText`) kullanılacak.

### Rationale
- Asenkron, Promise-based
- Modern tarayıcılarda tam destek
- Güvenli (HTTPS veya localhost gerektirir)

### Implementation
```typescript
async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
```

### Fallback
Eski tarayıcılar için `document.execCommand('copy')` fallback eklenebilir, ancak MVP için modern API yeterli.

---

## 5. State Management

### Decision
React useState hooks ile yerel state yönetimi.

### Rationale
- Tek sayfalık uygulama, global state gereksiz
- Oturum boyunca kalıcılık yok (out of scope)
- Basitlik ve hız

### State Structure
```typescript
// page.tsx
const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState<string | null>(null);
const [lastRequest, setLastRequest] = useState<TopicRequest | null>(null);
```

### Alternatives Considered
| Alternative | Rejected Because |
| ----------- | ---------------- |
| Redux | Overkill, boilerplate fazla |
| Zustand | Gereksiz bağımlılık |
| Context API | Global state gerekli değil |

---

## 6. AI Prompt Engineering

### Decision
Structured JSON output için detaylı sistem prompt'u.

### Rationale
- Tutarlı JSON çıktısı için kesin talimatlar
- Zorluk seviyesine göre içerik adaptasyonu
- Quiz ve flashcard kalitesi için rehberlik

### System Prompt Template
```
You are an expert educator. Generate learning content for the topic: "{topic}" at {difficulty} level.

DIFFICULTY GUIDELINES:
- beginner: Simple language, fundamental concepts, real-world analogies
- intermediate: Technical terms, practical applications, some depth
- advanced: Complex concepts, edge cases, expert-level details

OUTPUT FORMAT (strict JSON, no markdown code blocks):
{
  "explanation_markdown": "Markdown formatted explanation (200-800 words)",
  "quiz": [
    {
      "question": "Question text",
      "options": ["A", "B", "C", "D"],
      "correct_index": 0
    }
  ],
  "flashcards": [
    {
      "question": "Front of card",
      "answer": "Back of card"
    }
  ]
}

REQUIREMENTS:
- Exactly 10 quiz questions, each with 4 options
- 8-15 flashcards covering key concepts
- Questions should progress from easier to harder
- Output ONLY valid JSON, no additional text
```

---

## 7. Error Handling Strategy

### Decision
Katmanlı hata yönetimi: validation → API → parsing → UI.

### Implementation
1. **Input Validation**: Zod veya manuel validation
2. **API Errors**: try/catch ile OpenRouter hataları
3. **JSON Parsing**: AI çıktısı parse hatası handling
4. **UI Feedback**: Toast veya inline error messages

### Error Messages (Türkçe/İngilizce)
| Error Type | User Message |
| ---------- | ------------ |
| Empty topic | "Please enter a topic" |
| API timeout | "Request timed out. Please try again." |
| Invalid JSON | "Failed to generate content. Please try again." |
| Rate limit | "Too many requests. Please wait a moment." |

---

## Resolved Unknowns

Tüm teknik belirsizlikler çözüldü:

| Unknown | Resolution |
| ------- | ---------- |
| OpenRouter entegrasyonu | Standart chat completions API |
| Markdown rendering | react-markdown + rehype-highlight |
| Flashcard animasyonu | Pure CSS 3D transform |
| Clipboard | navigator.clipboard.writeText |
| State management | React useState |
| AI prompt | Structured JSON output prompt |
