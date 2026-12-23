# Harbourline Events (concept site)

An invented event-planning brand, built by OrbitFlow (orbitflow.agency) to show
what a coded build does for a brochure site. It is not client work.

Next.js 15, React 19, Tailwind CSS 4. No UI kit, animation library or third-party scripts.

## Run it

    pnpm install
    pnpm dev        # http://localhost:3000
    pnpm build && pnpm start

## Go live on Vercel

1. vercel.com/new, then import `Chethan814/Harbourline-concept-site`.
2. Keep every default and press Deploy. There are no environment variables.
3. Later pushes to `main` deploy on their own.

## Rules for this site

- No reviews, client names or results. The brand is invented, so they would be too.
- The concept note stays in the footer and in the "What's real here" section.
- The contact form is a working demo. It does not store, log or send anything.
- Phones never download the hero video.
- Fonts are in `app/fonts` (Fraunces and Inter, both SIL Open Font License). `scripts/inline-fonts.sh` rebuilds the inlined subsets.
