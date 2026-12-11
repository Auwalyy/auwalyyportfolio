# Auwalu.dev — Portfolio

Personal portfolio of **Auwalu Muhammad Izziddin**, Full-Stack Software Engineer in Kano, Nigeria.

Built with Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS 4, Framer Motion and Lucide.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (type-checks) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript only |
| `npm run resume:pdf` | Regenerate the resume PDF from `/resume` (site must be running) |

## Editing content

All content lives in `data/` and is separate from the UI:

- `data/site.ts` — name, links, headline, navigation
- `data/experience.ts` — experience timeline
- `data/projects.ts` — projects and full case studies
- `data/skills.ts` — skill groups and engineering principles
- `data/education.ts` — education and certifications

### Updating the resume

The resume at `/resume` is generated from the same data. After changing content:

```bash
npm run build && npm run start
npm run resume:pdf   # writes public/resume/Auwalu-Muhammad-Izziddin-Resume.pdf
```

Or replace that PDF with your own file under the same name.

## Environment variables

Copy `.env.example` to `.env.local`. All are optional.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap and Open Graph. Falls back to the Vercel production URL. |
| `RESEND_API_KEY` | Enables contact-form email delivery via [Resend](https://resend.com). |
| `CONTACT_FROM_EMAIL` | Verified sender, e.g. `Portfolio <contact@your-domain.com>`. |
| `CONTACT_TO_EMAIL` | Recipient (defaults to the email in `data/site.ts`). |

Without the Resend variables, the form still validates and offers to open the visitor's email app with their message.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new); the Next.js preset needs no changes.
3. Add the environment variables above (at least `NEXT_PUBLIC_SITE_URL` once you have a domain).
4. Deploy.
