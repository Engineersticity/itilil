---
description: "Use when creating or editing React components, pages, or styles in this project. Covers component structure, Tailwind/CSS conventions, animation patterns, and page layout for the ITILIL Cleaners site."
applyTo: "src/**/*.{ts,tsx}"
---

# ITILIL Cleaners – Project Conventions

## Tech Stack
- React 18 + TypeScript, Vite, React Router DOM
- Tailwind CSS + custom CSS utilities in `src/index.css`
- Framer Motion for animations
- All types in `src/types/index.ts`; data in `src/data/*.ts`

## Component Structure
- One component per file; default-export the component
- Define props as a local `interface Props` (not `FC<Props>`)
- Prefer named exports for data constants; default export for components

```tsx
interface Props {
  title: string;
  delay?: number;
}

export default function MyCard({ title, delay = 0 }: Props) { ... }
```

## Styling

### Color palette (brand)
- Primary: `violet-400/500/600`
- Accent 1: `cyan-400/500`
- Accent 2: `fuchsia-400/500`
- Rotate accents across sibling cards/items using array index

### Dark mode
- Always add `dark:` variants alongside light variants
- Use `.bg-base` / `.bg-alt` (CSS custom-property utilities) for section backgrounds — never hardcode `bg-white` or `bg-gray-950`

### Reusable utilities (defined in `index.css`)
- `.btn-primary` — gradient violet→cyan CTA button
- `.btn-outline` — outlined violet button
- `.section-container` — `max-w-6xl px-4 py-20` centred container
- `.card` — rounded-2xl glassmorphic card with violet border/glow
- `.bg-base` / `.bg-alt` — semantic section backgrounds
- `.grid-bg` — subtle violet grid overlay
- `.neon-border` — violet glow border

### Card pattern
```tsx
<div className="group relative overflow-hidden rounded-2xl border border-violet-500/15 bg-violet-50/40 dark:bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/35"
  style={{ boxShadow: "0 0 20px rgba(139,92,246,0.04), inset 0 1px 0 rgba(255,255,255,0.04)" }}>
  ...
</div>
```

### Tag / badge pattern
```tsx
<span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-600 dark:text-violet-300">
  {tag}
</span>
```

## Page Layout
- Each page is a `<div>` wrapping `<section>` elements
- Alternate section backgrounds: `bg-base` → `bg-alt` → `bg-base` …
- Each section's content goes inside `<div className="section-container">`
- Wrap all section content in `<AnimatedSection>` for scroll reveal

## Section Header Pattern
```tsx
<span className="text-xs font-bold uppercase tracking-widest text-violet-400">
  ✦ Label Text
</span>
<h2 className="mt-1 text-3xl font-extrabold text-gray-900 dark:text-white">
  Section Title
</h2>
```
- Always prefix the eyebrow label with `✦`
- Use `text-violet-400`, `text-cyan-400`, or `text-fuchsia-400` for the eyebrow — vary per section

## Animation
- **Scroll-reveal**: wrap content in `<AnimatedSection delay={i * 0.1}>` from `src/components/ui/AnimatedSection`
- **Hero / mount animations**: use `<motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: "easeOut" }}>`
- **Hover micro-interactions**: `transition group-hover:translate-x-1` on arrow icons; `hover:-translate-y-1` on cards

## Glow / Shadow Style
Use inline `style` for glow shadows so Tailwind purge doesn't strip dynamic rgba values:
```tsx
style={{ boxShadow: `0 0 22px rgba(139,92,246,0.35)` }}
```

## Data & Types
- Add new entity types to `src/types/index.ts`
- Provide static data arrays in `src/data/<entity>.ts` with `import type { T } from "../types"`
- Consume data in pages via named imports; do not fetch from APIs unless explicitly added
