# Quickstart: Dark Mode Premium UI

**Feature ID**: 2-dark-mode-ui
**Time Estimate**: Implementation ready, follow phases below

---

## Prerequisites

- AI Learning App already functional
- `npm run dev` running on localhost:3003
- Modern browser for testing

---

## Implementation Order

### Step 1: Update globals.css

Add CSS variables and keyframes at the top of `app/globals.css`:

```css
/* Dark Theme Variables */
:root {
  --bg-primary: #0a0a0f;
  --bg-secondary: #12121a;
  --bg-tertiary: #1a1a2e;
  --accent-gold: #f4b942;
  --accent-purple: #a855f7;
  --text-primary: #ffffff;
  --text-secondary: #9ca3af;
  --success: #22c55e;
  --error: #ef4444;
}

/* Animation Keyframes */
@keyframes fadeInUp { ... }
@keyframes pulse-glow { ... }
@keyframes shake { ... }
@keyframes shimmer { ... }
```

### Step 2: Update layout.tsx

Change body background to dark gradient.

### Step 3: Update Components (in order)

1. `TopicForm.tsx` - Dark styling + animations
2. `LoadingSpinner.tsx` - Gradient spinner
3. `page.tsx` - Header gradient text
4. `ExplanationSection.tsx` - Dark prose
5. `QuizQuestion.tsx` - Gold badges + answer effects
6. `Flashcard.tsx` - Gradient cards + enhanced flip
7. `LanguageToggle.tsx` - Glass effect
8. `CopyButton.tsx` - Dark styling

---

## Quick Reference: Color Classes

| Element | Tailwind Classes |
|---------|------------------|
| Page background | `bg-[#0a0a0f]` |
| Card background | `bg-[#12121a]` |
| Primary text | `text-white` |
| Secondary text | `text-gray-400` |
| Gold accent | `text-[#f4b942]` |
| Purple accent | `text-[#a855f7]` |
| Gradient button | `bg-gradient-to-r from-purple-500 to-yellow-500` |

---

## Quick Reference: Animation Classes

```css
/* Add these utilities */
.animate-fade-in-up { animation: fadeInUp 0.4s ease forwards; }
.animate-pulse-glow { animation: pulse-glow 2s ease infinite; }
.animate-shake { animation: shake 0.3s ease; }
.hover-glow:hover { box-shadow: var(--glow-purple); }
.hover-lift:hover { transform: translateY(-4px); }
```

---

## Testing Checklist

- [ ] All text readable on dark background
- [ ] Buttons have visible hover/active states
- [ ] Loading spinner shows gradient
- [ ] Quiz correct/wrong animations work
- [ ] Flashcard flip is smooth
- [ ] Language toggle visible
- [ ] Works with `prefers-reduced-motion`

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Colors not applying | Check CSS variable syntax `var(--name)` |
| Animations janky | Ensure only transform/opacity animated |
| Text unreadable | Verify contrast ratio (4.5:1 minimum) |
| Tailwind conflicts | Use arbitrary values `bg-[#color]` |
