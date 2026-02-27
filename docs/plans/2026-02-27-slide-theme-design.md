## Slide Theme Design – Disciples Raising Disciples

**Goal:** Refresh the sermon slide visuals for a modern, artistic audience while keeping the background light and highly readable on a projector.

### Visual direction

- Light, warm off‑white background instead of pure white to soften glare on projectors.
- Content sits in a centered “card” on each slide with:
  - Rounded corners
  - Subtle border and soft shadow
  - Slightly translucent white fill to separate it from the background
- A thin accent strip runs across the top of the card and uses one of three accent colors:
  - Green
  - Orange
  - Purple
- Typography:
  - Large, bold titles in a modern sans-serif with tight tracking.
  - Body text with generous line-height for legibility at distance.
  - Lists use custom bullets that pick up the current slide’s accent color.

### Color palette (initial suggestion)

- Background: warm off-white (e.g. `#f7f4ee`).
- Accents:
  - Green: e.g. `#1c7c54`
  - Orange: e.g. `#f28b3c`
  - Purple: e.g. `#7b4bb7`
- Text:
  - Primary: near-black on light background for maximum contrast.
  - Muted text (secondary labels) use slightly softened grays rather than pure black.

### Layout behavior

- Root slideshow background:
  - Fills the screen with the warm off‑white color.
  - Can include a very subtle radial or linear gradient for an artistic feel, but kept very light to avoid distraction.
- Slide card:
  - Max width constrained for readability on wide displays.
  - Vertically and horizontally centered with responsive padding.
  - Uses flex column layout so content like `TitleSlide`, `Quote`, and `BibleVerse` components flow naturally.
- Navigation:
  - “Previous” and “Next” buttons styled as pill-shaped buttons using the current slide accent color.
  - Slide indicator sits in the top-right as a soft chip with accent-colored text or border.

### Component‑level tweaks

- `Slideshow`:
  - Responsible for the full-screen background and centering a slide “card” container.
  - Accepts slides that can carry an optional `accent` key to choose between green, orange, or purple.
  - Passes the accent color down to the `Slide` wrapper.
- `Slide`:
  - Updated to remove its own plain white full‑screen background.
  - Wraps content in a card with:
    - Accent strip at the top
    - Rounded corners, border, and shadow
    - Internal padding tuned for headings + body copy
- `Quote` and `BibleVerse`:
  - Keep existing emphasis styling but ensure their backgrounds don’t clash with the new card.
  - Where needed, shift greens/blues slightly so they harmonize with the overall palette and stay legible on projectors.

### Interaction with dark mode

- Default experience is the light, projector‑friendly theme.
- When dark mode is toggled:
  - The underlying background can switch to a darker neutral with reduced contrast between card and background.
  - The same accent colors are reused but slightly deepened if necessary.
- Slides remain fully usable in light mode even if dark mode support is not a priority for the sermon context.

