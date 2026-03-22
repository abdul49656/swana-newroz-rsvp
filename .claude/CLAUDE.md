# swana-newroz-rsvp

RSVP form for the SWANA Newroz 2026 event on Friday, April 27th.

## What it is
A beautiful, animated, mobile-first RSVP form with:
- 7-step one-question-at-a-time flow (Welcome → First Name → Last Name → Bringing Food → Food Type → Servings → Success)
- "Midnight Newroz" design: dark background, golden fire particles, Cormorant Garamond + Plus Jakarta Sans
- Framer Motion step transitions (horizontal slide with spring)
- CSS keyframe particle animation for background sparks
- Google Sheets storage via Google Apps Script webhook

## Stack
- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4 (`@theme inline` in globals.css)
- Framer Motion (step transitions)
- Lucide React (icons)
- Google Apps Script → Google Sheets (no service account needed)

## Key files
- `src/components/RSVPForm.tsx` — main orchestrator, step management, form state
- `src/components/steps/` — 7 individual step components
- `src/components/FloatingBackground.tsx` — CSS particle animation
- `src/app/api/rsvp/route.ts` — POST → Google Apps Script URL
- `scripts/google-apps-script.js` — paste into Google Apps Script editor

## Google Sheets setup
1. Create Google Sheet with headers: Timestamp | First Name | Last Name | Bringing Food | Food Type | Servings
2. Extensions → Apps Script → paste `scripts/google-apps-script.js`
3. Deploy as Web App (Execute as: Me, Access: Anyone)
4. Add URL to `GOOGLE_SCRIPT_URL` env var (`.env.local` + Vercel)

## Environment
- `GOOGLE_SCRIPT_URL` — Google Apps Script web app URL
