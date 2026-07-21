# Knockout Media

Production-ready one-page website built with Next.js, TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

## Replace before launch

Search the codebase for `REPLACE` and update:

- WhatsApp number in `components/Site.tsx`
- Instagram and email links in `components/Site.tsx`
- Hero and final CTA video files in `public/media/`
- Portfolio projects in `data/site.ts`
- Portfolio posters and preview videos in `public/images/` and `public/media/`
- Client names and future logo assets in `data/site.ts`
- Placeholder testimonials in `data/site.ts`
- Nicolò portrait in `public/images/`
- Pricing and onboarding timeline
- `metadataBase` and Open Graph image in `app/layout.tsx`
- Privacy and cookie policy URLs
- Analytics IDs, if analytics is added

## Media guidance

Use compressed MP4/H.264 and WebM versions where possible. Keep previews short and muted. Provide poster images for every video. Do not preload the full portfolio library.

## Accessibility and performance

- Reduced-motion preference is respected.
- Portfolio modal closes with Escape and backdrop click.
- Navigation and FAQ are keyboard accessible.
- Videos use poster images and non-critical previews use `preload="none"`.
- Fonts are self-hosted by Next.js font optimization.
