# Digital Product Generator Agent Guide

## Project rules
- Keep the app production-oriented: no placeholder UI text when working implementations are feasible.
- Prefer small reusable components under `components/` and pure helpers under `lib/`.
- Keep generated product payloads strongly typed and validated with `zod` before persisting.
- When changing database models, update `prisma/schema.prisma`, seed data in `prisma/seed.ts`, and any related TypeScript types together.
- Preserve the creator-focused design language: clean spacing, rounded cards, muted neutrals, and high-contrast CTAs.
- Favor graceful fallbacks when the OpenAI API key is missing so the app remains demoable locally.

## Validation checklist
- Run at least one static check if dependencies are available.
- For app-flow changes, verify dashboard loading, creation flow, editor rendering, and export handlers logically line up.
- Document setup and environment variables in `README.md` whenever tooling or scripts change.
