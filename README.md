# Buildemics Student Directory

A consent-first public directory for young researchers and builders. Students upload a resume (or paste their story), review an AI-generated draft, choose exactly what is public, confirm consent, and publish a clean, server-rendered profile.

**Live app:** [https://buildemics-directory.vercel.app](https://buildemics-directory.vercel.app)

**Demo student login**

```text
Email:    demo@buildemics.local
Password: BuildemicsDemo!2026
```

Admin credentials are shared separately in the submission email so the public demo cannot be modified by anonymous visitors.

---

## What it does

- **Resume → structured profile.** PDF or pasted text is converted into a typed draft: headline, bio, research summary, projects, research, links, activities, and skills.
- **AI, with a human in the loop.** The model never publishes. Every field is editable, and the draft remains private until the student confirms consent.
- **Consent is a product primitive, not a checkbox.** Publishing requires both a publication consent and a guardian attestation. Location, school/grade, and links can be hidden independently, and the profile can be unpublished at any time.
- **Public, crawlable profiles.** Every profile lives at `/students/[slug]`, is server-rendered, has a canonical URL, schema.org `Person` JSON-LD, Open Graph metadata, and a generated OG image.
- **Featured researchers.** An admin can toggle one boolean. Featured profiles sort first and display the **Buildemics Researcher** badge.
- **LLM discoverability.** The site exports `llms.txt`, `llms-full.txt`, Markdown mirrors, a JSON API, a sitemap, robots rules for AI crawlers, and structured citation data.

The 10 profiles in the demo are fictional seed data. Five are featured researchers.

---

## Product flow

1. Create an account or use the demo student.
2. Upload a PDF or paste resume text.
3. The AI extracts a structured draft; the source file stays private.
4. Review and edit every field. Set field-level privacy.
5. Confirm consent and guardian attestation.
6. Publish to a clean profile URL.
7. Share the profile, cite it, or unpublish it later.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 App Router, React 19, TypeScript |
| Styling | Tailwind CSS 4, Inter, Buildemics purple accent |
| Auth | HttpOnly JWT cookie (`jose`) + `bcryptjs` password hashing |
| Runtime data | Private Vercel Blob JSON store in production; local JSON file in development |
| Relational path | Prisma 6 schema included for a Postgres migration |
| AI | OVHcloud AI Endpoints → Pollinations → local deterministic extractor |
| Hosting | Vercel, Vercel Blob |
| PDF parsing | `unpdf` |

### Why Vercel Blob for the runtime store?

The hosted demo needed to ship without requiring a managed Postgres instance and a database acceptance flow. The data access layer is isolated in `lib/store.ts`, so the storage engine can be replaced without touching pages or actions. `prisma/schema.prisma` documents the intended relational model for production.

### AI provider chain

1. **OVHcloud AI Endpoints** (`gpt-oss-20b`, then `Qwen3.5-9B`). Anonymous access is free, EU-hosted, and OVH states prompts are not stored. Quotas are per model, so the app rotates models.
2. **Pollinations** as a second real-LLM fallback.
3. **Local heuristic extractor** as the last resort, so the demo never hard-fails.

The UI shows which model produced the draft. Gateway billing can be enabled later with `AI_GATEWAY_ENABLED=true` and an API key.

---

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Public directory, search, filters, featured section |
| `/students/[slug]` | Server-rendered public profile |
| `/students/[slug]/markdown` | Markdown mirror for LLMs and citations |
| `/dashboard` | Student workspace |
| `/dashboard/uploads` | PDF upload / paste resume, AI draft |
| `/dashboard/profile` | Review, edit, privacy, consent, publish |
| `/dashboard/settings` | Visibility and unpublish controls |
| `/admin` | Featured-researcher toggle |
| `/api/students` | Public JSON directory |
| `/api/students/[slug]` | Public JSON profile |
| `/api/og` | Per-profile OG image |
| `/llms.txt`, `/llms-full.txt` | LLM index and full corpus |
| `/sitemap.xml`, `/robots.txt` | Search and AI crawler discovery |

---

## Local development

Requirements: Node.js 24+, npm.

```bash
npm install
cp .env.example .env.local
# set AUTH_SECRET and the demo account passwords
npm run dev
```

Open `http://localhost:3000`.

The local runtime database is written to `.data/db.json` and is seeded automatically on first read. If `BLOB_STORE_ID` is present, the same repository uses Vercel Blob instead.

### Useful commands

```bash
npm run dev        # local development
npm run build      # prisma generate + Next.js production build
npm run start      # run the production build locally
npm run db:generate
```

### Environment

See `.env.example`. The production deployment uses:

- `AUTH_SECRET`
- `NEXT_PUBLIC_APP_URL`
- `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`
- `DEMO_STUDENT_EMAIL`, `DEMO_STUDENT_PASSWORD`
- `BLOB_STORE_ID`, `BLOB_WEBHOOK_PUBLIC_KEY` (from the Vercel Blob integration)
- `OVH_AI_MODELS` (optional; defaults to the provider chain in code)

No AI key is required for the default OVHcloud path.

---

## Design and privacy decisions

- **No fake social proof.** Counts come from live published profiles, not marketing numbers.
- **No automatic publish.** AI output is always a draft.
- **No private contact details in AI output.** Email addresses and phone numbers are excluded by the extraction prompt and by the review step.
- **Clear consent copy.** Students see exactly what becomes public and can withdraw it.
- **No client-only content.** Public profiles are readable by search engines and LLM crawlers without JavaScript.
- **Honest failure states.** If all LLM providers are unavailable, the local extractor still produces an editable draft and labels it as such.

---

## Verification checklist

- [x] Production build passes (`npm run build`)
- [x] Public directory and all 10 seed profiles return 200
- [x] Demo student login works on the deployed URL
- [x] Admin login and featured toggle work
- [x] Consent and guardian attestation are required before publish
- [x] Featured profiles sort first with the Buildemics Researcher badge
- [x] `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, JSON API, Markdown mirrors, and OG images return 200
- [x] Production URLs are absolute and use the deployed domain

---

## What’s next

See [WHATS_NEXT.md](./WHATS_NEXT.md) for the five-line note included with the submission.

## Submission assets

- [VIDEO_SCRIPT.md](./VIDEO_SCRIPT.md) — 60-second walkthrough script
- [WHATS_NEXT.md](./WHATS_NEXT.md) — the five-line next-step note
