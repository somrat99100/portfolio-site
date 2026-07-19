# Md. Mizanur Rahman — Portfolio

A premium, dark-first portfolio built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
app/                 App Router entry (layout, page, global styles, sitemap)
components/          One component per section (Hero, Services, Portfolio, etc.)
lib/data.ts          All site copy and content — edit this file to update text
public/               Favicon, robots.txt, and where you should add real images
```

## Before you launch

1. **Replace placeholder content in `lib/data.ts`**
   - `profile` — email, resume URL
   - `socialLinks` — real LinkedIn / GitHub / Fiverr / Upwork / Facebook / Instagram URLs
   - `portfolioProjects` — swap in real project images (drop files in `public/portfolio/` and update the `image` paths)
   - `testimonials` — real client quotes and avatars

2. **Wire up the contact form** (`components/Contact.tsx`)
   The form currently simulates a submit. Connect it to a real endpoint — e.g. [Formspree](https://formspree.io), [Resend](https://resend.com), or a Next.js API route — inside the `handleSubmit` function.

3. **Add a real resume PDF** at `public/resume.pdf` (the Hero "Resume" button links to `/resume.pdf`).

4. **Update `metadataBase` in `app/layout.tsx`** and `public/robots.txt` / `app/sitemap.ts` once you have a real domain.

5. **Add an Open Graph image** at `public/og-image.jpg` (1200×630) for link previews.

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — no config needed. Click **Deploy**.
4. Add a custom domain from the Vercel project settings once deployed.

## Notes

- Dark mode is the default; the toggle in the navbar switches to light mode and remembers the choice.
- All colors, fonts, and animation timing live in `tailwind.config.ts` and `app/globals.css` if you want to adjust the theme.
- The hero's concentric-ring graphic (`components/Hero.tsx`) is the site's signature visual — an SVG only, no external assets needed.
