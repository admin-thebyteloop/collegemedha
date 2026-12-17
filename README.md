# CollegeMedha website

Marketing site for CollegeMedha (formerly Ridge Educational Services, est. 2013), built with [Astro](https://astro.build).

- Static, zero-framework output: tiny JS (scroll reveal, mobile menu), self-hosted variable font.
- Responsive images via `astro:assets` (WebP, multiple widths, lazy loading).
- SEO: per-page titles/descriptions, canonical URLs, Open Graph/Twitter cards, JSON-LD (Organization, FAQ, HowTo, Services), sitemap and robots.txt.
- Subtle motion that respects `prefers-reduced-motion`.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview
```

## Before launch

Edit `src/config/site.ts`:

- `url` (also `site` in `astro.config.mjs` and the sitemap line in `public/robots.txt`)
- `email`, `phone`, `address`, social links
- `formEndpoint` — until a form service (Formspree, Web3Forms, etc.) is set, the contact form opens WhatsApp with the enquiry pre-filled.

Services live in `src/config/services.ts`, partner colleges in `src/config/partners.ts`, stats in `src/config/site.ts`, FAQs in `src/config/faq.ts`.
Images in `src/assets/images/` were generated with Higgsfield.

## Deploy

Any static host works (Vercel, Netlify, Cloudflare Pages, GitHub Pages): build command `npm run build`, output directory `dist`.

## Deployment (Vercel + GitHub Actions)

Every push to `main` runs `.github/workflows/deploy.yml`, which builds and deploys to Vercel production.
Vercel's own Git auto-deploys are turned off in `vercel.json` so each push deploys once.

One-time setup:

1. Create the project on Vercel (Add New, Project, import `admin-thebyteloop/collegemedha`). Framework: Astro.
2. Create a token at https://vercel.com/account/tokens.
3. In Vercel project Settings, General, copy the Project ID; in your team or account settings copy the Team/Org ID.
4. In GitHub, Settings, Secrets and variables, Actions, add `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`.
5. Re-run the workflow from the Actions tab (or push to `main`).
