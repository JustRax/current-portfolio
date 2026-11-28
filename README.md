# Marjo Catibod — Portfolio

Database-free Next.js (App Router) portfolio built with TypeScript, Tailwind CSS v4, and daisyUI v5.
Content lives in source files; pushing to `main` deploys to Vercel.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```

| Script                 | Purpose                    |
| ---------------------- | -------------------------- |
| `npm run build`        | Production build           |
| `npm run lint`         | ESLint                     |
| `npm run typecheck`    | TypeScript check           |
| `npm run format`       | Prettier (write)           |
| `npm run format:check` | Prettier (check)           |

## Where things live

```text
app/          Routes, layout, global styles, sitemap/robots/OG image, API route
components/   Reusable UI (layout/, ui/, projects/, github/, contact/)
sections/     The eight homepage sections + registry (sections/index.ts)
data/         Content: profile, timeline, skills, certifications, projects
content/      Long-form Markdown for projects (content/projects/<slug>.md)
config/       Site settings, section order/visibility, contact form fields
lib/          Integrations: Resend email, GitHub contributions, validation, rate limit
hooks/        Reusable client hooks
utils/        Small helpers
types/        Shared TypeScript types
public/       Images, resume PDF, static assets
```

## Editing content

| To change…                   | Edit                                                               |
| ---------------------------- | ------------------------------------------------------------------ |
| Bio, tagline, highlights     | `data/profile.ts`                                                  |
| Education / experience       | `data/timeline.ts` (add an entry; the layout adapts)               |
| Skills and proficiency       | `data/skills.ts`                                                   |
| Certifications               | `data/certifications.ts`                                           |
| Featured projects            | `data/projects.json`                                               |
| A project's long description | `content/projects/<slug>.md` (paragraphs and `- ` bullets)         |
| Beginner project archives    | `data/projects.ts`                                                 |
| Contact details, socials     | `config/site.ts`                                                   |
| Section order / visibility   | `config/sections.ts`                                               |
| Contact form fields          | `config/contact.ts`                                                |
| Accent color and themes      | `app/globals.css` (`--color-primary` in both themes)               |

Then `git add`, `git commit`, `git push` to `main`. Vercel deploys automatically.

### Adding a new section

1. Add the id to `SectionId` in `types/index.ts`.
2. Build the component in `sections/` (wrap it in `components/ui/section.tsx`).
3. Register it in `sections/index.ts`.
4. Add an entry to `config/sections.ts` where it should appear.

## Before publishing: content checklist

- [ ] Put the resume at `public/documents/catibod_resume.pdf` (the Download Resume button points there).
- [ ] Replace `public/images/profile-placeholder.svg` and set `isPlaceholder: false` in `data/profile.ts`.
- [ ] Verify each project's technologies from its repository, then move them from
      `unverifiedTags` to `tags` in `data/projects.json`. Only `tags` are shown on the site.
- [ ] Add project screenshots under `public/images/projects/` and set each project's `image` path.
- [ ] Assign proficiency `level` values in `data/skills.ts` once confirmed. Skills with no level show no badge.
- [ ] Decide whether LinkedIn stays visible (`enabled` in `config/site.ts`).
- [ ] Confirm the Levictas repository/demo links, if any, and add them to `links`.

## Environment variables

See `.env.example` for names and descriptions. Real values go in `.env.local` (git-ignored) and in
Vercel → Project Settings → Environment Variables. Never commit secrets.

## Contact form (Resend)

`POST /api/contact` validates and sanitizes input on the server, applies a best-effort rate limit and a
honeypot, then sends mail through Resend's REST API using `RESEND_API_KEY` (server-side only).

Before going live:

1. Verify a sending domain in Resend and set `CONTACT_FROM_EMAIL` to an address on it.
2. Check Resend's current pricing and limits; no quota is hard-coded.
3. Set `RESEND_API_KEY` and (optionally) `CONTACT_TO_EMAIL` in Vercel.

Until configured, the form returns a friendly error that points visitors to the direct email link.

## GitHub activity

The calendar fetches contribution data on the server and refreshes hourly.

- With `GITHUB_TOKEN` set, it uses GitHub's official GraphQL API.
- Without a token, it uses a public third-party contributions endpoint.
- If neither responds, the section shows a message and a link to the GitHub profile.

## Analytics

Off by default. To enable, set `analytics.enabled: true` (and `provider`) in `config/site.ts` and set
`NEXT_PUBLIC_ANALYTICS_ID`. No script loads otherwise.

## Deployment

1. Push this repository to GitHub.
2. Import it in Vercel. Production branch: `main`.
3. Add environment variables.
4. Later, add `marjocatibod.com` under Domains and set `NEXT_PUBLIC_SITE_URL=https://marjocatibod.com`
   so the canonical URL, sitemap, and `robots.txt` use it.
