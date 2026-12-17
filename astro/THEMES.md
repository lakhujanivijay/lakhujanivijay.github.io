# Color themes (Astro landing)

Three palettes share the same layout; tokens live in `src/styles/global.css`.

| Theme | Vibe | Best for |
|-------|------|----------|
| **Warm dark** (default) | Champagne on ink | Mentor / editorial, current Hugo-adjacent feel |
| **Slate lab** | Cool grey + mint + periwinkle | Genomics product, clinical software, “lab dashboard” |
| **Paper light** | Cream paper + forest green accents | Long reading, daytime, lower glare |

## Controls

- **Sun / moon button** (header, Alt+T): quick **light ↔ last dark** (Warm or Slate).
- **Palette dropdown**: pick any theme directly. Choice is stored in `localStorage` as `pref-theme`.

## Try another direction?

If none of these fit, strong next options:

1. **Terracotta light** — white bg, burnt-orange CTA, navy text (friendly, non-techy).
2. **Mono pro** — zinc only + one electric accent (very crisp, Stripe-like).

Say which direction you prefer and we can add a fourth token set without changing components.