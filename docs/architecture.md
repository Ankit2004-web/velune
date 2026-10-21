# Architecture

Birthday Surprise is a configurable celebration engine.

- Creator Studio writes a structured `Birthday` configuration.
- `/b/[slug]` only renders that configuration through `ExperienceController`.
- Themes, cakes, and party assets are data packs validated by Zod.
- New visual packs should not require rewriting application logic.

## Phase 3

- Collaborator invites expire; contributions stay pending until the creator approves a merge into JSON config.
- AI letter and theme helpers return suggestions only. Studio writes after explicit approval.
- Mini-games are skippable extras in the player. Video memories store a local poster; they never autoplay.
- PWA caches the public shell only, never `/b/` or `/api/` private pages.
- Feature flags live in `config/feature-flags.ts` and can be overridden with `FEATURE_FLAGS`.

## Phase 2

- Guest session cookie identifies the creator.
- Prisma + SQLite stores drafts, published birthdays, media, views, and reactions.
- Studio writes `Birthday.configuration` JSON; `/b/[slug]` only renders it.
- Photos upload locally to `public/uploads` when Cloudinary is not configured.
- Passcodes are scrypt-hashed. Personal pages are noindex.
- Playwright covers desktop and mobile viewports (`npm run test:e2e` after `npx playwright install`).

## Phase 0 baseline

- Next.js App Router, TypeScript, Tailwind CSS
- Design tokens from the Blueprint
- Theme / cake / party / license schemas
- Fifteen ready data-driven theme packs
- Prototype routes for the information architecture
