# Quickstart Guide: AI Learning App

## Hızlı Başlangıç

Bu rehber, AI Learning App'i yerel ortamda çalıştırmanız için gereken adımları içerir.

---

## Ön Gereksinimler

- **Node.js**: v18.17 veya üzeri
- **npm**: v9 veya üzeri (Node.js ile gelir)
- **OpenRouter API Key**: [openrouter.ai](https://openrouter.ai) adresinden alınır

---

## 1. Projeyi Klonlayın

```bash
git clone <repo-url>
cd ai-learning-app
```

---

## 2. Bağımlılıkları Yükleyin

```bash
npm install
```

---

## 3. Ortam Değişkenlerini Ayarlayın

Proje kök dizininde `.env.local` dosyası oluşturun:

```bash
# .env.local
OPENROUTER_API_KEY=sk-or-v1-your-api-key-here
MODEL_ID=google/gemma-3-27b-it:free
```

### Model Seçenekleri

| Model ID | Açıklama | Maliyet |
| -------- | -------- | ------- |
| `google/gemma-3-27b-it:free` | Ücretsiz test modeli | Ücretsiz |
| `anthropic/claude-sonnet-4` | Claude Sonnet (önerilen) | Ücretli |
| `anthropic/claude-sonnet-4-5` | Claude Sonnet 4.5 | Ücretli |
| `openai/gpt-4o` | GPT-4o | Ücretli |

> **Not**: Geliştirme için ücretsiz modelle başlayabilirsiniz. Daha iyi sonuçlar için Claude veya GPT-4 önerilir.

---

## 4. Geliştirme Sunucusunu Başlatın

```bash
npm run dev
```

Tarayıcınızda açın: [http://localhost:3000](http://localhost:3000)

---

## 5. Uygulamayı Test Edin

1. **Konu girin**: Örn. "SQL JOINs", "ACID in databases", "CSS Flexbox"
2. **Zorluk seçin**: Beginner / Intermediate / Advanced
3. **"Generate Content" tıklayın**
4. Sonuçları görün: Açıklama, Quiz, Flashcards

---

## Proje Yapısı

```
ai-learning-app/
├── app/
│   ├── api/generate-topic/route.ts  # API endpoint
│   ├── layout.tsx                    # Root layout
│   ├── page.tsx                      # Ana sayfa
│   └── globals.css                   # Stiller
├── components/                       # React bileşenleri
├── lib/
│   ├── openrouter.ts                 # OpenRouter helper
│   └── types.ts                      # TypeScript tipleri
├── .env.local                        # Ortam değişkenleri (gitignore'da)
└── .env.example                      # Örnek env dosyası
```

---

## Yaygın Sorunlar

### API Key Hatası
```
Error: OpenRouter API key not configured
```
**Çözüm**: `.env.local` dosyasında `OPENROUTER_API_KEY` ayarlı olduğundan emin olun.

### Model Bulunamadı
```
Error: Model not found
```
**Çözüm**: `MODEL_ID` değerini geçerli bir model ile değiştirin. Ücretsiz model: `google/gemma-3-27b-it:free`

### Timeout Hatası
```
Error: Request timed out
```
**Çözüm**: Daha hızlı bir model seçin veya daha kısa konu girin.

---

## Production Build

```bash
npm run build
npm start
```

---

## Güvenlik Notları

- `.env.local` dosyası **asla** git'e commit edilmemelidir
- API anahtarları yalnızca sunucu tarafında kullanılır
- İstemci tarafında hiçbir gizli bilgi görünmez

---

## Yararlı Komutlar

| Komut | Açıklama |
| ----- | -------- |
| `npm run dev` | Geliştirme sunucusu |
| `npm run build` | Production build |
| `npm start` | Production sunucusu |
| `npm run lint` | ESLint kontrolü |
