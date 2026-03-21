# Digital Product Generator

Digital Product Generator is a production-ready MVP for creators who want to generate, refine, save, and export sellable digital products such as ebooks, planners, journals, workbooks, checklists, swipe files, and prompt packs.

## Features

- Next.js App Router application with TypeScript and Tailwind CSS.
- Prisma + SQLite persistence for local development.
- Dashboard workflow with seeded product examples and reusable product cards.
- Guided product wizard that captures niche, audience, product type, tone, desired length, and monetization goal.
- AI generation pipeline with OpenAI Responses API support and a mock fallback when `OPENAI_API_KEY` is not configured.
- Rich editor tabs for titles, promises, outline JSON, markdown content, sales copy, FAQ, cover prompt, and upsells.
- Export server route for markdown, JSON, print-friendly HTML, and CSV for checklist/prompt-pack style products.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Prisma ORM
- SQLite
- OpenAI API
- Zod validation

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example file and update values as needed.

```bash
cp .env.example .env
```

Required variables:

- `DATABASE_URL` – SQLite database path for local development.
- `OPENAI_API_KEY` – Optional. If omitted, the app uses a deterministic mock generator so the MVP still works locally.
- `OPENAI_MODEL` – Optional OpenAI model override.
- `NEXT_PUBLIC_APP_NAME` – Optional display name.

### 3. Generate Prisma client and database

```bash
npm run prisma:generate
npx prisma migrate dev --name init
```

### 4. Seed example products

```bash
npm run prisma:seed
```

### 5. Start the development server

```bash
npm run dev
```

Open `http://localhost:3000` to use the app.

## Core Routes

- `/` – Landing page
- `/dashboard` – Product list + creation wizard
- `/products/[id]` – Product editor with export actions
- `POST /api/generate` – Validates inputs, generates product assets, and saves the product
- `POST /api/export` – Streams product exports
- `PATCH /api/products/[id]` – Saves product edits from the editor

## Project Structure

```text
app/
  api/
  dashboard/
  products/[id]/
components/
lib/
prisma/
```

## Notes on Generation

- The generator uses structured JSON output internally.
- Outline and upsell data are stored as JSON in Prisma.
- Long-form content is stored as markdown.
- The mock generator ensures the dashboard and editor remain demoable even without OpenAI credentials.

## Suggested Production Follow-Ups

- Add authentication and per-user product ownership.
- Add richer markdown rendering and PDF export.
- Add background jobs for long generations and retry handling.
- Add analytics around creation, exports, and conversion paths.
