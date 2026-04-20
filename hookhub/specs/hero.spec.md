# Hero Component Spec

## Purpose

The Hero is the first thing a visitor sees on the HookHub home page. It must immediately communicate:
1. **What HookHub is** — a community-powered hub for Claude Code hooks
2. **Why it matters** — transforms AI-powered development workflows
3. **What to do next** — Browse Hooks or Submit a Hook

All visual complexity (animations, background effects) exists to signal energy and momentum, not to distract. The message must remain the dominant element.

---

## Layout Contract

- **Two-column grid on `lg` screens**: left = content, right = visual illustration
- **Single-column on `md` and below**: illustration hidden, content stacked
- **Contained within** `<main className="max-w-6xl mx-auto px-6 lg:px-8">` — the hero does NOT own its own horizontal padding or max-width
- Vertical padding: `py-24 md:py-32`
- The section must use `position: relative` and `overflow: hidden` to contain background effects

---

## Required Content Blocks

Every hero variant MUST include all five blocks, in this order:

| Block | Purpose | Notes |
|---|---|---|
| **Badge** | Social proof / category label | Pulsing dot + short label |
| **Headline** | Primary value proposition | `<h1>`, 3 lines max, gradient accent on key phrase |
| **Description** | Supporting copy | 1–2 sentences, muted color |
| **CTA Buttons** | Primary + secondary action | Primary = "Browse Hooks", Secondary = "Submit a Hook" |
| **Stats bar** | Trust signals | 3 metrics separated by a top border |

---

## Design Tokens

Use only these brand colors — do not introduce new ones in a variant:

| Token | Hex | Usage |
|---|---|---|
| `--foreground` | CSS var | Body text, headings |
| `--slate-light` | CSS var | Muted / secondary text |
| `--border` | CSS var | Borders, grid lines |
| `--background` | CSS var | Card fills, component backgrounds |
| Coral | `#d97757` | Primary brand accent — CTAs, badges, highlights |
| Blue | `#6a9bcc` | Secondary accent — orbiting icons, gradients |
| Sage | `#788c5d` | Tertiary accent — subtle decorative elements |

---

## Animation Guidelines

Background animations must:
- Use `pointer-events-none` so they never block interaction
- Run indefinitely and loop seamlessly
- Be purely decorative — removing them must not break any functionality

Approved animation classes (defined in `globals.css`):
- `animate-pulse-slow`, `animate-float`, `animate-float-delayed`
- `animate-spin-slow`, `animate-reverse-spin`
- `animate-ping-slow`
- `animate-bounce-slow`
- `animate-fade-in`, `animate-slide-up`, `animate-slide-in-left`
- `animate-gradient`, `animate-dash`, `animate-dash-delayed`
- `animation-delay-{200|400|500|600|1000|1500|2000}`

Do NOT introduce JavaScript-driven animations or third-party animation libraries.

---

## Hero Visual (Right Column)

The right column is a purely decorative illustration. Variants may replace it entirely with a different visual metaphor, but must follow these constraints:
- Hidden on mobile (`hidden lg:flex`)
- Must not contain interactive elements
- Must not reference real data or make network requests
- Should reinforce the theme of automation/connectivity

The reference implementation uses concentric spinning rings with orbiting icon cards. Alternatives could include: a terminal window mockup, an animated graph, a code snippet with syntax highlighting, etc.

---

## Stats Bar

The three metrics are currently hardcoded:

| Metric | Value |
|---|---|
| Hooks Available | 50+ |
| Downloads | 1.2k |
| Contributors | 200+ |

All variants must display these same three stats in the same relative positions. Values may be updated as the platform grows, but the structure is fixed.

---

## Accessibility Requirements

- `<h1>` must appear exactly once in the hero
- CTA buttons must be focusable and have visible focus rings
- Decorative SVGs must carry `aria-hidden` (add if missing in your variant)
- Gradient text must not be the sole carrier of information — the words themselves must be readable even if CSS gradients are disabled

---

## What Variants May Change

| Element | Can change? |
|---|---|
| Headline wording | Yes — keep to 3 lines, preserve the gradient accent |
| Badge label | Yes |
| Description copy | Yes |
| Background visual effects | Yes — must stay `pointer-events-none` |
| Right-column illustration | Yes — must stay `hidden lg:flex` |
| Color palette | No — only use tokens above |
| Content block order | No |
| Stats values/count | No |
| CTA button labels | No |

---

## File Naming Convention

Each variant lives in `src/components/heros/` as `Hero<VariantName>.tsx`:

```
src/components/heros/
  Hero.tsx              ← reference implementation
  HeroMinimal.tsx       ← example variant
  HeroTerminal.tsx      ← example variant
```

`page.tsx` imports whichever variant is active:
```tsx
import Hero from '@/components/heros/Hero';
```

Swapping variants is a one-line import change — no other files should need editing.
