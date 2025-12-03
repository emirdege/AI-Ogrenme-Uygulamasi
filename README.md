# AI Ogrenme Uygulamasi / AI Learning App

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=for-the-badge&logo=tailwind-css)
![OpenRouter](https://img.shields.io/badge/OpenRouter-AI-purple?style=for-the-badge)

**[Turkce](#turkce)** | **[English](#english)**

</div>

---

<a name="turkce"></a>
## Turkce

Herhangi bir konu icin aninda aciklama, quiz ve flashcard olusturan AI destekli ogrenme uygulamasi.

### Ozellikler

- **Konu Aciklamasi**: Secilen zorluk seviyesine gore markdown formatinda detayli aciklama
- **10 Soruluk Quiz**: Her sorunun 4 secenegi olan coktan secmeli sorular (dogru/yanlis animasyonlari ile)
- **Flashcard'lar**: 3D flip efektli soru-cevap kartlari
- **Coklu Dil Destegi**: Turkce ve Ingilizce arayuz
- **Zorluk Seviyeleri**: Baslangic, Orta ve Ileri duzey secenekleri
- **Dark Mode Premium UI**: Modern koyu tema, animasyonlar ve hover efektleri
- **Mobil Uyumlu**: Responsive tasarim
- **Erisilebilirlik**: Reduced motion destegi

### Ekran Goruntuleri

| Ana Sayfa | Quiz | Flashcard |
|-----------|------|-----------|
| Dark tema form | Animasyonlu cevaplar | 3D flip efekti |

### Teknoloji Stack

- **Framework**: Next.js 16 (App Router)
- **Dil**: TypeScript
- **Stil**: Tailwind CSS 4
- **AI**: OpenRouter API (Claude, GPT, Gemma vb. destekli)

---

### Kurulum

#### 1. Repoyu Klonla

```bash
git clone https://github.com/emirdege/AI-Ogrenme-Uygulamasi.git
cd AI-Ogrenme-Uygulamasi
```

#### 2. Bagimliliklari Yukle

```bash
npm install
```

#### 3. Ortam Degiskenlerini Ayarla

`.env.example` dosyasini `.env.local` olarak kopyala:

```bash
cp .env.example .env.local
```

`.env.local` dosyasini duzenle ve API anahtarini ekle:

```env
OPENROUTER_API_KEY=sk-or-v1-your-actual-api-key
MODEL_ID=google/gemma-3-27b-it:free
```

#### 4. Gelistirme Sunucusunu Baslat

```bash
npm run dev
```

Tarayicida ac: [http://localhost:3000](http://localhost:3000)

---

### OpenRouter API Anahtari Alma (Detayli)

OpenRouter, tek bir API ile bircok AI modeline (Claude, GPT, Gemini, Llama vb.) erisim saglayan bir platformdur.

#### Adim 1: Hesap Olusturma

1. [https://openrouter.ai](https://openrouter.ai) adresine git
2. Sag ustteki **"Sign In"** butonuna tikla
3. Google, GitHub veya email ile kayit ol

#### Adim 2: API Anahtari Olusturma

1. Giris yaptiktan sonra [https://openrouter.ai/keys](https://openrouter.ai/keys) adresine git
2. **"Create Key"** butonuna tikla
3. Anahtara bir isim ver (ornegin: "Learning App")
4. **"Create"** butonuna tikla
5. Olusturulan anahtari kopyala (sk-or-v1-... ile baslar)

> **ONEMLI**: Anahtar sadece bir kez gosterilir! Hemen kopyala ve guvenli bir yere kaydet.

#### Adim 3: Anahtari Projeye Ekleme

`.env.local` dosyasini ac ve anahtarini yapistir:

```env
OPENROUTER_API_KEY=sk-or-v1-buraya-anahtarini-yapistir
MODEL_ID=google/gemma-3-27b-it:free
```

#### Ucretsiz Kullanim

OpenRouter bazi modelleri ucretsiz sunar:
- `google/gemma-3-27b-it:free` - Varsayilan, ucretsiz
- `meta-llama/llama-3.2-3b-instruct:free` - Hizli, ucretsiz

Ucretli modeller icin OpenRouter hesabina kredi yuklemeniz gerekir.

---

### Model Secenekleri

| Model ID | Aciklama | Maliyet |
|----------|----------|---------|
| `google/gemma-3-27b-it:free` | Ucretsiz test modeli | Ucretsiz |
| `meta-llama/llama-3.2-3b-instruct:free` | Hizli ucretsiz model | Ucretsiz |
| `anthropic/claude-sonnet-4` | Claude Sonnet 4 | Ucretli |
| `openai/gpt-4o` | GPT-4o | Ucretli |

---

### Guvenlik Notlari

> **ONEMLI**:
> - `.env.local` dosyasi **asla** git'e commit edilmemelidir
> - API anahtarlari yalnizca sunucu tarafinda kullanilir
> - Istemci tarafinda hicbir gizli bilgi gorunmez

---

### Kullanim

1. **Konu Gir**: Ogrenmek istedigin konuyu yaz (orn. "SQL JOINs", "React Hooks")
2. **Zorluk Sec**: Baslangic, Orta veya Ileri
3. **Dil Sec**: TR/EN toggle ile dil degistir
4. **Icerik Olustur**: "Olustur" butonuna tikla
5. **Ogren**: Aciklamayi oku, quiz'i coz, flashcard'larla pratik yap

---

### Komutlar

| Komut | Aciklama |
|-------|----------|
| `npm run dev` | Gelistirme sunucusu |
| `npm run build` | Production build |
| `npm start` | Production sunucusu |
| `npm run lint` | ESLint kontrolu |

---

<a name="english"></a>
## English

AI-powered learning application that instantly generates explanations, quizzes, and flashcards for any topic.

### Features

- **Topic Explanation**: Detailed markdown explanation based on selected difficulty level
- **10-Question Quiz**: Multiple choice questions with 4 options each (with correct/wrong animations)
- **Flashcards**: Question-answer cards with 3D flip effect
- **Multi-language Support**: Turkish and English interface
- **Difficulty Levels**: Beginner, Intermediate, and Advanced options
- **Dark Mode Premium UI**: Modern dark theme with animations and hover effects
- **Mobile Friendly**: Responsive design
- **Accessibility**: Reduced motion support

### Screenshots

| Home Page | Quiz | Flashcard |
|-----------|------|-----------|
| Dark theme form | Animated answers | 3D flip effect |

### Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **AI**: OpenRouter API (supports Claude, GPT, Gemma, etc.)

---

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/emirdege/AI-Ogrenme-Uygulamasi.git
cd AI-Ogrenme-Uygulamasi
```

#### 2. Install Dependencies

```bash
npm install
```

#### 3. Set Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your API key:

```env
OPENROUTER_API_KEY=sk-or-v1-your-actual-api-key
MODEL_ID=google/gemma-3-27b-it:free
```

#### 4. Start Development Server

```bash
npm run dev
```

Open in browser: [http://localhost:3000](http://localhost:3000)

---

### Getting OpenRouter API Key (Detailed)

OpenRouter is a platform that provides access to multiple AI models (Claude, GPT, Gemini, Llama, etc.) through a single API.

#### Step 1: Create an Account

1. Go to [https://openrouter.ai](https://openrouter.ai)
2. Click the **"Sign In"** button in the top right
3. Sign up with Google, GitHub, or email

#### Step 2: Create an API Key

1. After logging in, go to [https://openrouter.ai/keys](https://openrouter.ai/keys)
2. Click the **"Create Key"** button
3. Give your key a name (e.g., "Learning App")
4. Click **"Create"**
5. Copy the generated key (starts with sk-or-v1-...)

> **IMPORTANT**: The key is only shown once! Copy it immediately and save it somewhere safe.

#### Step 3: Add Key to Project

Open `.env.local` and paste your key:

```env
OPENROUTER_API_KEY=sk-or-v1-paste-your-key-here
MODEL_ID=google/gemma-3-27b-it:free
```

#### Free Usage

OpenRouter offers some models for free:
- `google/gemma-3-27b-it:free` - Default, free
- `meta-llama/llama-3.2-3b-instruct:free` - Fast, free

For paid models, you need to add credits to your OpenRouter account.

---

### Model Options

| Model ID | Description | Cost |
|----------|-------------|------|
| `google/gemma-3-27b-it:free` | Free test model | Free |
| `meta-llama/llama-3.2-3b-instruct:free` | Fast free model | Free |
| `anthropic/claude-sonnet-4` | Claude Sonnet 4 | Paid |
| `openai/gpt-4o` | GPT-4o | Paid |

---

### Security Notes

> **IMPORTANT**:
> - `.env.local` file should **never** be committed to git
> - API keys are only used on the server side
> - No sensitive information is exposed to the client

---

### Usage

1. **Enter Topic**: Type the topic you want to learn (e.g., "SQL JOINs", "React Hooks")
2. **Select Difficulty**: Beginner, Intermediate, or Advanced
3. **Select Language**: Change language with TR/EN toggle
4. **Generate Content**: Click the "Generate" button
5. **Learn**: Read the explanation, solve the quiz, practice with flashcards

---

### Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Production server |
| `npm run lint` | ESLint check |

---

### Deploy

#### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Add environment variable: `OPENROUTER_API_KEY`
4. Deploy!

#### Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com) and import your repository
3. Add environment variable: `OPENROUTER_API_KEY`
4. Deploy!

---

### License

MIT

---

<div align="center">

Made with :heart: using Next.js and OpenRouter AI

</div>
