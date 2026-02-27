# Slide Theme Modernization Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Implement a modern, projector-friendly slide theme with a centered card layout, warm light background, and green/orange/purple accent system applied consistently across the slideshow.

**Architecture:** Use Tailwind utility classes and small component refactors to move background and layout concerns to the `Slideshow` container, turning `Slide` into a card-style wrapper that accepts an accent color. Keep content components (`Quote`, `BibleVerse`, MDX slides) largely unchanged but harmonize their styling with the new palette. No changes to data loading or MDX parsing.

**Tech Stack:** Next.js app router, React, Tailwind CSS, MDX content, existing `ThemeContext` for dark mode.

---

### Task 1: Introduce accent support in slide data

**Files:**
- Modify: `lib/slides.ts`
- Modify: `app/page.tsx`

**Step 1: Extend `SlideContent` to support an optional accent key**
- Update the `SlideContent` interface in `lib/slides.ts` to include an optional `accent?: 'green' | 'orange' | 'purple'`.

**Step 2: Default accent assignment**
- In `app/page.tsx`, after building the `slides` array, map each slide to add a simple rotating accent if none is provided:
  - Slide 0 → `green`
  - Slide 1 → `orange`
  - Slide 2 → `purple`
  - Then repeat.

**Step 3: Verify type compatibility**
- Ensure `SlideshowClient` (and ultimately `Slideshow`) receive the extended `SlideContent` without type errors.

---

### Task 2: Update `Slideshow` layout to use warm background and centered card

**Files:**
- Modify: `components/Slideshow.tsx`

**Step 1: Change root background**
- Replace the hard-coded `bg-white` on the root container with:
  - A warm background class (e.g. `bg-[#f7f4ee]`) and
  - Optionally a very subtle gradient using Tailwind’s `bg-gradient-to-br` utilities combined with soft neutral colors.

**Step 2: Center slide card**
- Wrap the `<Slide>` in a flex container that:
  - Centers content both vertically and horizontally,
  - Constrains width using `max-w-5xl w-full mx-auto`,
  - Adds responsive padding (`px-4 sm:px-8 py-6`).

**Step 3: Pass accent into `Slide`**
- From the current slide data, read the `accent` property and pass it as a prop to `Slide` (e.g. `accent={currentSlideData.accent}`).

**Step 4: Restyle navigation and indicator**
- Update button classes to:
  - Use accent color for background,
  - Rounded-full border radius,
  - Slightly larger padding.
- Update the slide indicator chip to a translucent white background with accent-colored text or border.

---

### Task 3: Refactor `Slide` to be a card-style component with accent strip

**Files:**
- Modify: `components/Slide.tsx`

**Step 1: Add `accent` prop**
- Extend `SlideProps` with an optional `accent?: 'green' | 'orange' | 'purple'`.

**Step 2: Compute accent classes**
- Inside `Slide`, compute a small set of Tailwind class strings for:
  - Card accent background (used for strip and buttons),
  - Accent border or text when needed.
- Map:
  - `green` → green classes,
  - `orange` → orange classes,
  - `purple` → purple classes,
  - Fallback to green when undefined.

**Step 3: Change layout from full-screen white to card**
- Remove the `h-screen bg-white` responsibilities from `Slide`.
- Instead, render:
  - An outer `div` with `w-full` (no background color),
  - An inner card `div` with:
    - `bg-white/90 rounded-3xl shadow-xl border border-black/5 px-8 sm:px-10 py-6 sm:py-8`,
    - A top accent strip `div` (2–4px tall) that uses the accent background class,
    - Children rendered inside a flex column below the strip.

**Step 4: Ensure content still scrolls**
- Retain `overflow-auto` inside the card if content can exceed viewport height, using `max-h-[calc(100vh-3rem)]` or similar to prevent overflow off-screen.

---

### Task 4: Harmonize `Quote` and `BibleVerse` styles with the new palette

**Files:**
- Modify: `components/Quote.tsx`
- Modify: `components/BibleVerse.tsx`

**Step 1: Adjust `Quote` greens**
- Soften the background green to a lighter tone that doesn’t clash with the card background (e.g. `bg-emerald-50`).
- Keep the left border slightly stronger but aligned with the green accent family.

**Step 2: Ensure strong text contrast**
- Confirm quote text and author text use near-black colors on light background for projectors.
- Keep the “Reference” button style consistent but ensure it doesn’t overpower the slide accent strip.

**Step 3: Tweak `BibleVerse` backgrounds if necessary**
- Review the blue/indigo gradient backgrounds to make sure they still look intentional within the new card.
- Optionally soften them slightly (`from-blue-50 to-indigo-50`) and avoid overly dark tints in light mode.

---

### Task 5: Manual visual verification

**Files:**
- App entry: `app/page.tsx`

**Step 1: Run dev server**
- Command: `npm run dev` or `pnpm dev` in the project root.

**Step 2: Check projector-like scenarios**
- Resize the browser window to approximate projector resolution and distance.
- Verify:
  - Titles are readable from a distance,
  - Body text is not too dense,
  - Accent colors are visible but not distracting,
  - Light background doesn’t feel harsh.

**Step 3: Iterate if needed**
- If any accent feels too bright or low-contrast, slightly adjust Tailwind color choices (e.g. use `500` vs `600` shades).

