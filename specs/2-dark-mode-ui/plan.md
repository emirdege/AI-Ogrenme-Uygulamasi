# Implementation Plan: Dark Mode Premium UI

**Feature ID**: 2-dark-mode-ui
**Spec Version**: 1.0
**Created**: 2025-12-03
**Status**: Planning

---

## Technical Context

### Technology Stack

| Layer | Technology | Version | Rationale |
|-------|------------|---------|-----------|
| Styling | Tailwind CSS | v4 | Already configured, utility-first approach |
| CSS | Custom Properties | - | Theme colors as CSS variables |
| Animations | CSS Keyframes | - | No JS library needed, GPU-accelerated |
| Browser Target | Modern browsers | - | Chrome, Firefox, Safari, Edge |

### Architecture Pattern

- **CSS-only theming**: No JavaScript for theme switching (dark mode only)
- **Progressive Enhancement**: Animations enhance but don't block functionality
- **Accessibility-first**: Reduced motion support built-in
- **Component-based styling**: Each component gets specific dark mode updates

### Files to Modify

| File | Purpose | Priority |
|------|---------|----------|
| `app/globals.css` | CSS variables, keyframes, prose styles | Critical |
| `app/layout.tsx` | Body background | Critical |
| `app/page.tsx` | Header gradient, section animations | High |
| `components/TopicForm.tsx` | Dark form styling, button animations | High |
| `components/LoadingSpinner.tsx` | Gradient spinner, glow effect | Medium |
| `components/ExplanationSection.tsx` | Dark prose, gold accent | Medium |
| `components/QuizSection.tsx` | Dark container | Medium |
| `components/QuizQuestion.tsx` | Gold badge, answer animations | High |
| `components/FlashcardSection.tsx` | Staggered grid animation | Medium |
| `components/Flashcard.tsx` | Gradient cards, enhanced flip | High |
| `components/LanguageToggle.tsx` | Glass effect styling | Low |
| `components/CopyButton.tsx` | Dark styling, success glow | Low |

---

## Design System

### Color Palette

```
Background Layers:
├── Primary:   #0a0a0f (darkest - page background)
├── Secondary: #12121a (cards, containers)
└── Tertiary:  #1a1a2e (hover states, borders)

Accent Colors:
├── Gold:      #f4b942 (highlights, important elements)
├── Purple:    #a855f7 (interactive, buttons)
└── Gradient:  linear-gradient(135deg, #a855f7, #f4b942)

Text Colors:
├── Primary:   #ffffff (main content)
├── Secondary: #9ca3af (supporting text)
└── Muted:     #6b7280 (placeholders, hints)

State Colors:
├── Success:   #22c55e (correct answers, confirmations)
├── Error:     #ef4444 (wrong answers, errors)
└── Info:      #3b82f6 (informational)

Glow Effects:
├── Gold Glow:   0 0 20px rgba(244, 185, 66, 0.3)
├── Purple Glow: 0 0 20px rgba(168, 85, 247, 0.3)
└── Success Glow: 0 0 20px rgba(34, 197, 94, 0.3)
```

### Animation Keyframes

```
Entry Animations:
├── fadeInUp:     opacity 0→1, translateY 20px→0
├── fadeInDown:   opacity 0→1, translateY -20px→0
└── fadeIn:       opacity 0→1

Interactive Animations:
├── pulse-glow:   box-shadow expand/contract
├── shake:        translateX oscillation
└── shimmer:      background-position movement

Timing:
├── Hover effects:     200-300ms
├── State transitions: 300ms
├── Complex sequences: 500-600ms
├── Stagger delay:     100ms per item
```

---

## Component Design Updates

### 1. globals.css (Foundation)

**New CSS Variables:**
```css
:root {
  --bg-primary: #0a0a0f;
  --bg-secondary: #12121a;
  --bg-tertiary: #1a1a2e;
  --accent-gold: #f4b942;
  --accent-purple: #a855f7;
  --text-primary: #ffffff;
  --text-secondary: #9ca3af;
  --text-muted: #6b7280;
  --success: #22c55e;
  --error: #ef4444;
  --glow-gold: 0 0 20px rgba(244, 185, 66, 0.3);
  --glow-purple: 0 0 20px rgba(168, 85, 247, 0.3);
}
```

**New Keyframes:**
- `fadeInUp`, `fadeInDown` - Entry animations
- `pulse-glow-success`, `pulse-glow-error` - State feedback
- `shake` - Error indication
- `shimmer` - Loading text effect
- `gradient-rotate` - Spinner animation

**Prose Dark Mode Updates:**
- Headings: white
- Paragraphs: text-secondary
- Code blocks: darker background (#0a0a0f)
- Links: purple with hover underline
- Blockquotes: gold left border

**Reduced Motion:**
```css
@media (prefers-reduced-motion: reduce) { ... }
```

### 2. TopicForm.tsx

**Visual Changes:**
- Container: `bg-[#12121a]` with subtle border
- Input: Dark background, purple glow on focus
- Button: Gradient background, scale on hover/active
- Select: Dark themed dropdown

**Animations:**
- Input focus: `box-shadow` transition (purple glow)
- Button hover: `transform: scale(1.02)` + glow
- Button active: `transform: scale(0.98)`

### 3. LoadingSpinner.tsx

**Visual Changes:**
- Spinner ring: Gradient (purple → gold)
- Pulsating glow effect around spinner

**Animations:**
- Ring: Standard spin + gradient rotation
- Container: Subtle pulse-glow
- Text: Shimmer effect

### 4. ExplanationSection.tsx

**Visual Changes:**
- Card: Dark background with gold top border
- Content: Dark prose styling

**Animations:**
- Container: `fadeInUp` on mount

### 5. QuizQuestion.tsx

**Visual Changes:**
- Question number: Gold gradient badge
- Options: Dark background, hover glow
- Correct: Green background + glow
- Wrong: Red background + shake

**Animations:**
- Hover: Purple glow on options
- Correct selection: `pulse-glow-success`
- Wrong selection: `shake` + red glow

### 6. Flashcard.tsx

**Visual Changes:**
- Front: Purple → blue gradient
- Back: Green gradient (darker than before)
- Enhanced shadows during flip

**Animations:**
- Hover: `translateY(-4px)` + shadow increase
- Flip: 0.6s with dynamic shadow
- Grid entry: Staggered `fadeInUp`

### 7. LanguageToggle.tsx

**Visual Changes:**
- Container: Glass effect (blur + transparency)
- Toggle: Smooth sliding with glow

### 8. CopyButton.tsx

**Visual Changes:**
- Button: Dark background + border
- Success: Green glow animation

---

## Implementation Phases

### Phase 1: Foundation (globals.css + layout.tsx)
1. Add CSS custom properties to `:root`
2. Add animation keyframes
3. Update prose styles for dark mode
4. Add reduced motion support
5. Update body background in layout.tsx

### Phase 2: Core Components
1. TopicForm.tsx - Dark form + button animations
2. LoadingSpinner.tsx - Gradient spinner
3. page.tsx - Header gradient text + section animations

### Phase 3: Content Components
1. ExplanationSection.tsx - Dark prose card
2. QuizSection.tsx - Dark container
3. QuizQuestion.tsx - Gold badge + answer animations

### Phase 4: Interactive Components
1. FlashcardSection.tsx - Staggered grid
2. Flashcard.tsx - Gradient cards + enhanced flip

### Phase 5: Auxiliary Components
1. LanguageToggle.tsx - Glass effect
2. CopyButton.tsx - Dark styling + success glow

### Phase 6: Polish
1. Test all animations
2. Verify reduced motion
3. Cross-browser testing
4. Performance verification

---

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Animation performance | Use only transform/opacity, test on low-end device |
| Browser compatibility | Use prefixes, provide fallbacks |
| Contrast issues | All colors verified against WCAG AA |
| Over-animation | Respect reduced motion preference |
| Tailwind conflicts | Use CSS variables, avoid conflicting utilities |

---

## Success Validation

| Criterion | Verification Method |
|-----------|---------------------|
| Dark theme applied | Visual inspection of all components |
| Animations at 60fps | Chrome DevTools Performance panel |
| WCAG AA contrast | Browser contrast checker |
| Reduced motion works | System preference toggle test |
| Cross-browser | Test on Chrome, Firefox, Safari, Edge |
| No regressions | All existing functionality works |

---

## Notes

- No API contracts needed (UI-only feature)
- No data model changes (styling only)
- Existing TypeScript types unchanged
- No new dependencies required
