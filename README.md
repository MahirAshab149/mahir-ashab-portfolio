# Syed Mahir Ashab — Personal Portfolio

Minimal, responsive personal portfolio built with **React**, **TypeScript**, **Tailwind CSS**, **Vite**, **Lucide Icons**, and an **Express** API backend.

## Features

- Warm off-white editorial layout with **Plus Jakarta Sans** and **Manrope** typography
- Responsive navigation bar with mobile drawer and smooth section navigation
- Dedicated project detail routes (`/projects/iridss` and `/projects/tuitionmate`)
- Real server-side contact validation and Resend email delivery endpoint (`/api/contact`) with honest error reporting and direct `mailto:` fallback
- Ready-to-activate portrait (`siteConfig.portraitSrc`), CV download (`siteConfig.cvPath`), and LinkedIn (`siteConfig.linkedinUrl`) hooks without fabricated placeholders
- SEO metadata, Open Graph tags, Schema.org JSON-LD, SVG favicon, `robots.txt`, and `sitemap.xml`

## Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

- `RESEND_API_KEY` — API key from [Resend](https://resend.com) for contact form email delivery
- `CONTACT_TO_EMAIL` — Destination inbox (`mahirashab40@gmail.com`)
- `CONTACT_FROM_EMAIL` — Verified sender address (or Resend onboarding sender for testing)
- `APP_URL` — Public site URL used for `sitemap.xml` and `robots.txt`

## Verification & Production Build

```bash
npx tsx --test src/utils/*.test.ts
npm run lint
npm run build
npm run start
```
