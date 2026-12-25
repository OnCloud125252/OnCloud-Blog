# AGENTS.md

## Project Overview

**OnCloud Blog** — A personal blog and portfolio site built with Next.js 16 (App Router), TypeScript, and Tailwind CSS v4. Content is authored in MDX and processed by Velite at build time.

- **Live site:** https://on-cloud.tw
- **Repository:** https://github.com/OnCloud125252/OnCloud-Blog

## Build & Run Commands

| Command | Description |
|---------|-------------|
| `bun install` | Install dependencies |
| `bun dev` | Start development server |
| `bun run build` | Production build (includes Velite content processing) |
| `bun start` | Start production server |
| `bun run check` | Run Biome lint and format checks |
| `bun run check:fix` | Auto-fix safe lint and format issues |

**Package manager:** bun (specified in `package.json`). Do not use npm, yarn, or pnpm.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + shadcn/ui (Radix UI primitives). The Tailwind configuration lives in `app/globals.css`. There is no `tailwind.config.ts`.
- **Content:** MDX via [Velite](https://velite.js.org/) (content CMS at build time)
- **Linter/Formatter:** Biome (`biome.json` at root)
- **Dark mode:** next-themes

## Architecture

### Directory Structure

```
app/                  # Next.js App Router pages
├── about/            # About page
├── api/              # API routes
├── blog/             # Blog listing and post pages
├── project/          # Project showcase page
├── tags/             # Tag-based blog filtering (with category organization)
├── layout.tsx        # Root layout
├── page.tsx          # Home page
└── globals.css       # Global styles
components/           # React components
├── ui/               # shadcn/ui base components
├── site-header.tsx   # Site header with navigation
├── site-footer.tsx   # Site footer (dynamically imported)
├── main-nav.tsx      # Desktop navigation
├── mobile-nav.tsx    # Mobile navigation
├── post-item.tsx     # Blog post card
├── post-list.tsx     # Blog post list component
├── post-skeleton.tsx # Blog post loading skeleton
├── tag.tsx           # Tag component
├── tags-by-category.tsx # Tags organized by category
├── mdx-components.tsx # MDX rendering components
└── ...
config/
├── site.ts           # Site configuration (metadata, links, projects list)
└── tags.ts           # Tag categories configuration
content/
└── blog/             # MDX blog posts (processed by Velite)
lib/
└── utils.ts          # Utility functions
styles/               # Additional style files
public/               # Static assets
.velite/              # Generated content output (gitignored)
```

### Path Aliases (tsconfig.json)

- `@/*` → project root (e.g., `@/components/ui/button`)
- `#site/content` → `.velite/` (generated content data)

### Content System (Velite)

Blog posts live in `content/blog/**/*.mdx`. `next.config.mjs` runs Velite before Next.js loads the pages, because Turbopack does not run webpack plugins.

**Post schema fields:** `slug`, `title` (max 99 chars), `description` (optional), `date` (ISO), `update` (optional ISO), `published` (boolean), `tags` (string array), `body` (MDX).

MDX pipeline: rehype-slug → rehype-pretty-code (one-dark-pro theme) → rehype-autolink-headings.

### Site Configuration

All site metadata, social links, project listings, and page descriptions are centralized in `config/site.ts`. Modify this file to update site-wide content.

## Writing Guidelines

When generating or editing content, you **MUST** follow the instructions in [`docs/writing-style.md`](docs/writing-style.md).

- **English Technical Voice:** For technical tutorials (imperative, impersonal).
- **Chinese Personal Voice:** For dev logs/updates (casual, energetic, first-person).

## Code Style

- **Indentation:** 2 spaces
- **Quotes:** Double quotes (JS/JSX)
- **Semicolons:** Always
- **Trailing commas:** Always
- **Line endings:** LF
- **Line width:** 80 characters
- **No `var`** — use `const`/`let`
- **No unused imports or variables** (enforced by Biome)
- **No `console.log`** (warning level)
- **Naming:** camelCase for variables/functions, PascalCase for components/classes

Biome handles both linting and formatting. Run formatting checks via the Biome CLI, not Prettier.

## Git Conventions

- **Commit format:** Conventional Commits (`feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`, `chore:`)
- **Commit messages:** Imperative mood, under 72 characters
- **Never commit:** API keys, passwords, tokens, or `.env` files

## Key Patterns

- Components use default exports for page-level components and named exports for shared components
- `SiteFooter` is dynamically imported in the layout for performance
- The project list in `config/site.ts` uses a status system: `active`, `developing`, `done`, `paused`, `deprecated`, `outdated`
- Tags are organized into categories in `config/tags.ts` (e.g., "技術", "作業系統", "工具")
- shadcn/ui components live in `components/ui/` and follow the shadcn convention (copy-paste, not library import)

## Testing

No test framework is currently configured. Run `bun run build` to verify the project compiles correctly.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
