# Monk Mode for Recruiting

**A mental operating system for recruiters.**

Recruiters do intense human work: deep care, high ambiguity, constant switching.
Monk Mode helps you detach from noise, release outcomes you can't control, and return with clarity.

## What's included
- Landing page (`/`) with CTA
- App experience (`/app`) with 3 modes: Reflect / Release / Silence
- Adaptive audio (crossfades) per mode
- Calming audio pack included as `.wav` loops in `public/audio/`

## Run locally
```bash
npm install
npm run dev
```

## Deploy to Vercel (CLI)
```bash
npm i -g vercel
vercel login
vercel
vercel --prod
```

## Notes about audio
Browsers may require a click/keypress before audio can play. The app unlocks audio on the first interaction.

---
Built with Next.js + Tailwind.
