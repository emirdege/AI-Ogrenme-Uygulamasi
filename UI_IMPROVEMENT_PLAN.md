# UI Geliştirme Planı: Dark Mode Premium + Animasyonlar

## Genel Bakış
Mevcut açık temalı, basit UI'ı **Dark Mode Premium** tasarıma dönüştürme ve **zengin animasyonlar** ekleme planı.

---

## 1. Renk Paleti

### Ana Renkler
```css
/* Arka Plan Katmanları */
--bg-primary: #0a0a0f;       /* En koyu - ana arka plan */
--bg-secondary: #12121a;     /* Kart arka planları */
--bg-tertiary: #1a1a2e;      /* Hover durumları */

/* Vurgu Renkleri */
--accent-gold: #f4b942;       /* Altın - başlıklar, önemli elementler */
--accent-purple: #a855f7;     /* Mor - butonlar, linkler */
--accent-gradient: linear-gradient(135deg, #a855f7 0%, #f4b942 100%);

/* Metin Renkleri */
--text-primary: #ffffff;      /* Ana metin */
--text-secondary: #9ca3af;    /* İkincil metin */
--text-muted: #6b7280;        /* Soluk metin */

/* Durum Renkleri */
--success: #22c55e;           /* Doğru cevap */
--error: #ef4444;             /* Yanlış cevap */
--info: #3b82f6;              /* Bilgi */
```

### Glow Efektleri
```css
--glow-gold: 0 0 20px rgba(244, 185, 66, 0.3);
--glow-purple: 0 0 20px rgba(168, 85, 247, 0.3);
```

---

## 2. Değiştirilecek Dosyalar ve Detaylar

### 2.1 `globals.css` - Temel Stil Güncellemeleri

**Yapılacaklar:**
- CSS değişkenlerini dark theme için güncelle
- Yeni animasyon keyframe'leri ekle
- Prose stilleri dark mode için güncelle
- Glow ve gradient utility class'ları ekle
- Scrollbar stilleri (dark themed)

**Yeni Animasyonlar:**
```css
@keyframes fadeInUp { ... }
@keyframes slideInLeft { ... }
@keyframes pulse-glow { ... }
@keyframes shimmer { ... }
@keyframes float { ... }
```

### 2.2 `layout.tsx` - Body ve HTML Güncelleme

**Yapılacaklar:**
- Body background'u koyu gradient yap
- Dark theme için meta renkleri güncelle

### 2.3 `page.tsx` - Ana Sayfa

**Yapılacaklar:**
- Header'a gradient text efekti
- Section'lar arası geçiş animasyonları
- Staggered animation (içerikler sırayla belirsin)
- Floating decorative elementler (opsiyonel)

### 2.4 `TopicForm.tsx` - Form Bileşeni

**Yapılacaklar:**
- Koyu kart arka planı + subtle border
- Input'lara focus glow efekti
- Buton gradient + hover scale animasyonu
- Form submit'te pulse animasyonu

### 2.5 `LoadingSpinner.tsx` - Yükleme Animasyonu

**Yapılacaklar:**
- Gradient ring spinner
- Pulsating glow efekti
- Loading text shimmer animasyonu

### 2.6 `ExplanationSection.tsx` - Açıklama Kartı

**Yapılacaklar:**
- Koyu kart + gold accent border (üst)
- Fade-in animasyonu
- Prose renkleri dark theme için
- Code blokları için özel dark styling

### 2.7 `QuizSection.tsx` ve `QuizQuestion.tsx` - Quiz

**Yapılacaklar:**
- Koyu arka plan kartlar
- Soru numarası gold gradient badge
- Option seçiminde scale + glow animasyonu
- Doğru/Yanlış durumlarında parlama efekti
- Cevap gösterildiğinde reveal animasyonu

### 2.8 `FlashcardSection.tsx` ve `Flashcard.tsx` - Flashcard'lar

**Yapılacaklar:**
- Gradient kartlar (mor → mavi)
- 3D flip animasyonunu geliştir (gölge değişimi)
- Hover'da kart hafif yükselme
- Staggered grid animasyonu (kartlar sırayla belirsin)

### 2.9 `LanguageToggle.tsx` - Dil Değiştirici

**Yapılacaklar:**
- Glass effect container
- Toggle animasyonunu smoothlaştır
- Aktif dil için glow efekti

### 2.10 `CopyButton.tsx` - Kopyala Butonu

**Yapılacaklar:**
- Koyu arka plan + subtle border
- Kopyalandığında success glow
- Icon animasyonu (clipboard → check)

---

## 3. Animasyon Detayları

### 3.1 Sayfa Yüklenme Animasyonları
- Header: fadeInDown (0ms delay)
- Form: fadeInUp (100ms delay)
- Content sections: staggered fadeInUp (her biri 150ms arayla)

### 3.2 Mikro Etkileşimler
- **Butonlar:** hover → scale(1.02) + glow, active → scale(0.98)
- **Kartlar:** hover → translateY(-4px) + glow artışı
- **Input'lar:** focus → border-glow + subtle expand
- **Badge'ler:** hover → subtle pulse

### 3.3 Durum Geçişleri
- **Quiz cevap:** doğru → yeşil glow pulse, yanlış → kırmızı shake
- **Flashcard flip:** 0.6s cubic-bezier + gölge değişimi
- **Loading → Content:** fade-out spinner, staggered fade-in content

### 3.4 Scroll Animasyonları (Opsiyonel)
- Section'lar viewport'a girince fade-in
- Parallax efektleri (hafif)

---

## 4. Uygulama Sırası

### Aşama 1: Temel Dark Theme
1. `globals.css` - CSS değişkenleri ve temel stiller
2. `layout.tsx` - Body güncelleme
3. `page.tsx` - Ana sayfa karanlık tema

### Aşama 2: Form ve Loading
4. `TopicForm.tsx` - Form dark styling + animasyonlar
5. `LoadingSpinner.tsx` - Gelişmiş spinner

### Aşama 3: İçerik Kartları
6. `ExplanationSection.tsx` - Dark prose styling
7. `QuizSection.tsx` + `QuizQuestion.tsx` - Quiz kartları
8. `FlashcardSection.tsx` + `Flashcard.tsx` - Flashcard'lar

### Aşama 4: Yardımcı Bileşenler
9. `LanguageToggle.tsx` - Glass effect toggle
10. `CopyButton.tsx` - Dark styled copy button

### Aşama 5: Polish
11. Son kontroller ve ince ayarlar
12. Animasyon timing'leri optimize etme

---

## 5. Teknik Notlar

- **Tailwind CSS v4** kullanılıyor - @theme inline syntax
- **Framer Motion** eklenebilir (opsiyonel, daha smooth animasyonlar için)
- **CSS-only** yaklaşım tercih edilecek (paket eklemeden)
- Performans için `will-change` ve `transform` kullanılacak
- `prefers-reduced-motion` media query ile erişilebilirlik

---

## Onay Bekleniyor
Bu plan onaylanırsa, Aşama 1'den başlayarak uygulama yapılacaktır.
