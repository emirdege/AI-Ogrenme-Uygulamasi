# AI Learning App

Type any topic and get an explanation, a 10 question quiz and a set of flashcards.

<img src="docs/screenshot.png" alt="AI Learning App with an example result" width="760">

*A beginner lesson about APIs. The output shown is sample data.*

## What it does

- Writes the explanation at beginner, intermediate or advanced level, with formatted code blocks.
- Builds a 10 question multiple choice quiz with instant feedback.
- Creates 8 to 15 flashcards that flip to show the answer.
- Works in Turkish and English, and respects the reduced motion setting.

## How it works

1. The browser sends the topic, level and language to `POST /api/generate-topic`.
2. One model call returns the whole lesson as JSON.
3. The server checks the lesson before showing it: exactly 10 questions, four options each, a valid correct answer and 8 to 15 cards. Anything else is rejected.

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, OpenRouter.

## Run it locally

You need Node.js 20.9 or newer and an [OpenRouter API key](https://openrouter.ai/keys).

```bash
git clone https://github.com/emirdege/AI-Ogrenme-Uygulamasi.git
cd AI-Ogrenme-Uygulamasi
npm install
cp .env.example .env.local
npm run dev
```

Add your key to `.env.local` before the last command, then open http://localhost:3000.

`MODEL_ID` is set to `openrouter/free`, which picks one of OpenRouter's free models. For steadier results, use any model ID from the [model list](https://openrouter.ai/models).

## Limits

- The content comes from a language model, so check important facts.
- Lessons are not saved. Refreshing the page clears them.

<details>
<summary><b>Türkçe</b></summary>
<br>

Yazılan konu için seçilen seviyede açıklama, 10 soruluk test ve çevrilebilen bilgi kartları hazırlar. Türkçe ve İngilizce çalışır. İçeriği yapay zeka ürettiği için önemli bilgileri kontrol etmek gerekir.

</details>

## License

MIT
