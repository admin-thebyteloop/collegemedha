# CollegeMedha website

Marketing site for CollegeMedha (formerly Ridge Educational Services), built with [Astro](https://astro.build).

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
- `formEndpoint` — the contact form falls back to `mailto:` until a form service (Formspree, Web3Forms, etc.) is set.

Services live in `src/config/services.ts`, FAQs in `src/config/faq.ts`.
Images in `src/assets/images/` were generated with Higgsfield.

## Deploy

Any static host works (Vercel, Netlify, Cloudflare Pages, GitHub Pages): build command `npm run build`, output directory `dist`.
