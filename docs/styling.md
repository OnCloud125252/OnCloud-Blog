# Styling System

Tailwind CSS utility-first approach. All theme colors use CSS custom properties so dark mode works by swapping variable values.

## Tailwind Configuration

Tailwind CSS v4 reads its configuration from `app/globals.css`. There is no `tailwind.config.ts`.

| Setting | Where |
|---------|-------|
| Dark mode | `@custom-variant dark (&:is(.dark *))`, so `dark:` applies under `.dark` on `<html>` |
| Theme tokens | `@theme inline` block: fonts, colors, and the `fade-in-up` animation |
| Plugins | `@plugin "@tailwindcss/typography"` |

Tailwind finds class names in the project files on its own, so there is no content path list.

### Fonts

`app/layout.tsx` loads three fonts with `next/font/google` and sets one CSS variable for each.
The `@theme inline` block maps them to the font utilities.

| Utility | Font | `next/font` variable |
|---------|------|----------------------|
| `font-sans` | Mulish | `--font-mulish` |
| `font-display` | Schibsted Grotesk | `--font-schibsted-grotesk` |
| `font-mono` | JetBrains Mono | `--font-jetbrains-mono` |

The `next/font` variables must not use the names `--font-sans`, `--font-display`, or `--font-mono`.
Tailwind defines those names, and the same name on both sides makes a self-reference that drops the font.

### Stylesheets outside `globals.css`

A stylesheet that uses `@apply`, such as `styles/mdx.css`, starts with `@reference "../app/globals.css";`.
Without it, Tailwind does not know the theme tokens in that file.

## Color System

Colors are defined as CSS custom properties in `app/globals.css` and mapped to Tailwind colors in the `@theme inline` block via `hsl(var(--...))`:

| Token | Tailwind Class | Usage |
|-------|---------------|-------|
| `--background` | `bg-background` | Page background |
| `--foreground` | `text-foreground` | Default text |
| `--primary` | `bg-primary`, `text-primary` | Primary actions, links |
| `--primary-foreground` | `text-primary-foreground` | Text on primary bg |
| `--secondary` | `bg-secondary` | Secondary elements |
| `--muted` | `bg-muted`, `text-muted-foreground` | Subdued text, backgrounds |
| `--accent` | `bg-accent` | Hover states, highlights |
| `--destructive` | `bg-destructive` | Danger/error states |
| `--card` | `bg-card` | Card backgrounds |
| `--popover` | `bg-popover` | Dropdown/popover backgrounds |
| `--border` | `border-border` | Borders |
| `--input` | `border-input` | Form input borders |
| `--ring` | `ring-ring` | Focus rings |
| `--radius` | `rounded-lg/md/sm` | Border radius (lg, lg-2px, lg-4px) |

Dark mode defines alternate values for each token under the `.dark` class in `globals.css`.

## Dark Mode

Three layers make dark mode work:

1. **`next-themes`** — manages the theme state (`light`/`dark`/`system`), persists preference to localStorage
2. **`ThemeProvider`** (`providers.tsx`) — wraps the app with `attribute="class"` so it toggles `.dark` on `<html>`
3. **Tailwind `@custom-variant dark`** — enables `dark:` variant utilities that activate when `.dark` is present

The `ModeToggle` component (`mode-toggle.tsx`) renders a dropdown with light/dark/system options.

## The `cn()` Utility

Defined in `lib/utils.ts`:

```ts
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

- **`clsx`** — conditionally joins class names (handles booleans, arrays, objects)
- **`tailwind-merge`** — deduplicates conflicting Tailwind utilities (e.g., `p-2 p-4` resolves to `p-4`)

Used throughout all components for conditional class composition:

```tsx
<div className={cn("base-class", isActive && "active-class")} />
```

## Plugins

| Plugin | Purpose |
|--------|---------|
| `@tailwindcss/typography` | `prose` class for rendering MDX blog content with readable typography |

In Tailwind CSS v4, the `prose` styles sit in the same layer as the utilities.
A `prose` rule can win over a utility on the same element, so `app/blog/[...slug]/page.tsx` uses `my-8!` on its `<hr>`.

## Custom Animations

The `@theme inline` block in `app/globals.css` defines one animation:

| Utility | Duration | Easing |
|---------|----------|--------|
| `animate-fade-in-up` | 0.4s | ease-out |

It fades an element in and moves it up by 8px.
