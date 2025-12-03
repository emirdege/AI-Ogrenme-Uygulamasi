export type Language = "tr" | "en";

export const translations = {
  tr: {
    // Header
    appTitle: "AI Öğrenme Uygulaması",
    appSubtitle: "Herhangi bir konu için açıklama, quiz ve flashcard oluşturun",

    // Form
    topicLabel: "Ne öğrenmek istiyorsun?",
    topicPlaceholder: "örn. SQL JOINs, CSS Flexbox, ACID veritabanlarında",
    difficultyLabel: "Zorluk Seviyesi",
    difficultyBeginner: "Başlangıç - Basit kavramlar, jargon yok",
    difficultyIntermediate: "Orta - Teknik terimler, pratik kullanım",
    difficultyAdvanced: "İleri - Karmaşık detaylar, uç durumlar",
    generateButton: "İçerik Oluştur",
    generatingButton: "Oluşturuluyor...",
    regenerateButton: "Yeniden Oluştur",
    characters: "karakter",

    // Loading
    loadingMessage: "Öğrenme içeriği oluşturuluyor... Bu 30 saniye kadar sürebilir.",

    // Error
    errorTitle: "İçerik oluşturulamadı",
    tryAgain: "Tekrar Dene",

    // Sections
    explanationTitle: "Açıklama",
    quizTitle: "Quiz",
    flashcardsTitle: "Flashcard'lar",
    questions: "soru",
    cards: "kart",

    // Quiz
    correct: "Doğru",
    tryAgainQuiz: "Tekrar Dene",

    // Flashcard
    clickToFlip: "Çevirmek için tıkla",
    clickToFlipBack: "Geri çevirmek için tıkla",
    answer: "Cevap",

    // Copy
    copyExplanation: "Açıklamayı Kopyala",
    copyAll: "Tümünü Kopyala",
    copied: "Kopyalandı!",

    // Footer
    poweredBy: "OpenRouter üzerinden AI ile desteklenmektedir",
  },
  en: {
    // Header
    appTitle: "AI Learning App",
    appSubtitle: "Generate explanations, quizzes, and flashcards for any topic",

    // Form
    topicLabel: "What do you want to learn?",
    topicPlaceholder: "e.g., SQL JOINs, CSS Flexbox, ACID in databases",
    difficultyLabel: "Difficulty Level",
    difficultyBeginner: "Beginner - Simple concepts, no jargon",
    difficultyIntermediate: "Intermediate - Technical terms, practical use",
    difficultyAdvanced: "Advanced - Complex details, edge cases",
    generateButton: "Generate Content",
    generatingButton: "Generating...",
    regenerateButton: "Regenerate",
    characters: "characters",

    // Loading
    loadingMessage: "Generating learning content... This may take up to 30 seconds.",

    // Error
    errorTitle: "Failed to generate content",
    tryAgain: "Try Again",

    // Sections
    explanationTitle: "Explanation",
    quizTitle: "Quiz",
    flashcardsTitle: "Flashcards",
    questions: "questions",
    cards: "cards",

    // Quiz
    correct: "Correct",
    tryAgainQuiz: "Try Again",

    // Flashcard
    clickToFlip: "Click to flip",
    clickToFlipBack: "Click to flip back",
    answer: "Answer",

    // Copy
    copyExplanation: "Copy Explanation",
    copyAll: "Copy All",
    copied: "Copied!",

    // Footer
    poweredBy: "Powered by AI through OpenRouter",
  },
};

export type TranslationKey = keyof typeof translations.tr;
