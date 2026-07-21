# Sainik Solar Energy — Website

Production-ready marketing website for **Sainik Solar Energy**, Kanpur Nagar — founded by **Captain Vijay Kumar** (Indian Army veteran).

> सौर ऊर्जा अपनाएँ, बेहतर भविष्य बनाएं

## Tech Stack

- [Next.js 14](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS with shadcn/ui-style components (`components/ui`)
- Framer Motion (subtle scroll-reveal animations)
- Lucide icons
- Fonts: Poppins (Latin) + Noto Sans Devanagari (Hindi), self-hosted via `next/font`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route         | Purpose                                                                 |
| ------------- | ----------------------------------------------------------------------- |
| `/`           | Hero (Captain Vijay), trust badges, services grid, savings teaser, why-us, testimonials, CTA |
| `/services`   | All 12 services with icons and WhatsApp enquiry per service             |
| `/calculator` | Interactive savings calculator (bill × 12 × 25) + govt. subsidy example |
| `/about`      | Captain Vijay's story, mission and values                               |
| `/gallery`    | Poster + placeholder grid for installation photos                       |
| `/contact`    | Enquiry form (opens WhatsApp), Google Maps embed, phone/address         |

Also included: `sitemap.xml`, `robots.txt`, OpenGraph/Twitter metadata, LocalBusiness JSON-LD, favicon (`app/icon.svg`), floating WhatsApp button.

## Editing Content

All business facts live in two files — edit these, everything updates:

- `lib/site.ts` — name, phone, address, socials, subsidy example figures
- `lib/services.ts` — the 12 service cards (title, Hindi title, description, icon)

Testimonials are placeholders in `components/home/testimonials.tsx` — replace with real reviews.

### Gallery photos

Drop real installation photos into `public/images/` and swap the `PlaceholderTile` entries in `app/gallery/page.tsx` for `<Image>` tags.

### Contact form

The form has **no backend** — on submit it opens WhatsApp (`wa.me/919045592545`) with a pre-filled message. To capture leads server-side instead, wire it to [Formspree](https://formspree.io), [Web3Forms](https://web3forms.com), or a Next.js route handler + email service.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo — Vercel auto-detects Next.js. No env vars needed.
3. Click **Deploy**.
4. Add the custom domain: Project → Settings → Domains → add `sainiksolarenergy.in` (and `www.sainiksolarenergy.in`), then update the domain's DNS records as Vercel instructs (A record `76.76.21.21` / CNAME `cname.vercel-dns.com`).

Every `git push` redeploys automatically.

## Production build

```bash
npm run build   # verify before deploying
npm start       # serve the production build locally
```
