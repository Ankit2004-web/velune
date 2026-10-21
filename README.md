# Birthday Surprise

Mobile-first platform for creating a private, interactive birthday celebration and sharing one link.

Phase 3 is complete: collaboration with creator approval, local AI letter/theme assistants, skippable mini-games, video memories, EN/HI localization, PWA shell, and all 15 catalog themes.

```bash
npm install
npx prisma migrate dev
npx playwright install chromium
npm run dev
```

## Scripts

```bash
npm run test
npm run test:e2e
npm run typecheck
```

## Key routes

- `/` landing
- `/create` working 10-step studio
- `/create/preview` device preview and share link
- `/b/[slug]` recipient experience (noindex)
- `/b/demo-romantic-rose` safe demo
- `/dashboard` guest drafts
- `/design-system` tokens and primitives
- `/invite/[token]` collaborator contribution (creator approval)
- `/offline` PWA fallback
- `/admin/flags` feature flags

## Documentation

- [docs/architecture.md](docs/architecture.md)
- [docs/design-system.md](docs/design-system.md)
- [docs/asset-licensing.md](docs/asset-licensing.md)
