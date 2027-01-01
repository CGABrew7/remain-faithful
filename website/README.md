# Remain Faithful — Website

Marketing website for [remainfaithful.com](https://www.remainfaithful.com), built with Next.js 15 and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS v3
- **Fonts:** Source Serif 4 (headings) + Source Sans 3 (text), served by `next/font`
- **Theme:** Color tokens in `src/app/globals.css`, with a `night` scope (home, invites, account pages) and a `day` scope (everything else)
- **Deployment:** Vercel
- **Backend:** Go API at `api.remainfaithful.com`

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your values (BACKEND_URL for local dev: http://localhost:8080)

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `STRIPE_SECRET_KEY` | Yes | Stripe secret key (server-side) for creating Checkout sessions |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Yes | Stripe publishable key (client-side) |
| `BACKEND_URL` | No | Base URL of the Go backend API (contact form fallback) |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical site URL (e.g. `https://www.remainfaithful.com`). Not used for Stripe Checkout return URLs. |
| `NEXT_PUBLIC_GA_ID` | No | Google Analytics 4 Measurement ID (`G-XXXXXXXXXX`) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | No | Cloudflare Turnstile site key. Public. Set on Vercel. When unset, forms skip the widget. |
| `TURNSTILE_SECRET_KEY` | Yes in production | Cloudflare Turnstile secret. Set on Vercel for the site API routes (invite, password reset, email confirmation, owner sign-in). Also set the same value on Fly so the Go API can check `POST /contact` and `POST /waitlist`. Production refuses those checks when the secret is missing. |
| `NEXT_PUBLIC_DONATIONS_ENABLED` | No | Shows `/give`, the homepage giving section, and the footer donate link when exactly `true`. |
| `NEXT_PUBLIC_PLAY_STORE_URL` | No | Invite pages show the Google Play button and Google Play wording only when this is set. |
| `NEXT_PUBLIC_ANDROID_OPEN_APP` | No | Invite pages show Open in the Remain Faithful app to Android visitors only when this is exactly `true`. Leave it unset until testers need that link. |
| `DONATIONS_ENABLED` | No | Server donate routes stay off unless this is exactly `true`. Leave it unset while payments are on hold. |

## Deploying to Vercel

1. Push this folder to a GitHub repository (or use the Vercel CLI from this directory)
2. Import the project in [vercel.com/new](https://vercel.com/new)
3. Set root directory to `website/` (if deploying from the monorepo)
4. Add environment variables via the Vercel CLI or dashboard:
   ```bash
   vercel env add STRIPE_SECRET_KEY
   vercel env add NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
   vercel env add NEXT_PUBLIC_SITE_URL
   vercel env add BACKEND_URL          # optional, for contact form forwarding
   vercel env add NEXT_PUBLIC_GA_ID    # optional, for analytics
   vercel env add NEXT_PUBLIC_TURNSTILE_SITE_KEY  # optional, public Turnstile site key
   vercel env add TURNSTILE_SECRET_KEY            # optional, Turnstile secret for site API routes
   ```
5. Deploy

Alternatively, from this directory:

```bash
npm i -g vercel
vercel --prod
```

## Pages

| Route | Description |
|---|---|
| `/` | Homepage: explainer film, features, group covenant, privacy, giving, FAQ, Android updates |
| `/give` | Woodfield Foundation giving page. Returns 404 unless `NEXT_PUBLIC_DONATIONS_ENABLED` is exactly `true` |
| `/app-guide` | Every screen and button in the iPhone app |
| `/how-it-works` | Detailed accountability model, monitoring pipeline, FAQ |
| `/privacy` | Full privacy policy |
| `/partners` | Ministry leader page with pilot program request form |
| `/about` | Mission, values, open source, contact form |
| `/blog` | Blog index |
| `/blog/[slug]` | Individual blog posts |

## Explainer film

The homepage film section looks for `public/video/remain-faithful-explainer.mp4` at build time. Until that file exists, the section shows the poster and links to the app guide. To publish the film:

1. Add the 16:9 1080p MP4 (H.264 with AAC audio) at `public/video/remain-faithful-explainer.mp4`.
2. Optionally add captions at `public/video/remain-faithful-explainer.vtt`.
3. Optionally replace the poster at `public/video/remain-faithful-explainer-poster.jpg`.

The next deploy shows the player. No code change is needed.

## API Routes

| Route | Method | Description |
|---|---|---|
| `/api/donate` | POST | Legacy Checkout session creator; accepts `{ amount, recurring }`, returns `{ url }`. The homepage donate section does not call this route. It opens the live Woodfield Foundation Payment Links in `src/lib/donate-links.ts`. Production success/cancel URLs for this route are always `https://www.remainfaithful.com/?donated=true` and `https://www.remainfaithful.com/#donate`. Localhost Origins are kept for local Stripe test checkouts. |
| `/api/contact` | POST | Forwards to backend `/contact` if `BACKEND_URL` is set; otherwise logs and returns success |

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (Nav, Footer, fonts, GA)
│   ├── page.tsx            # Homepage
│   ├── how-it-works/
│   ├── privacy/
│   ├── partners/
│   ├── about/
│   ├── blog/
│   │   ├── page.tsx
│   │   ├── posts.ts        # Blog post data
│   │   └── [slug]/
│   └── api/
│       ├── donate/
│       └── contact/
└── components/
    ├── Nav.tsx
    ├── Footer.tsx
    ├── PageHero.tsx        # Opening section shared by the inner pages
    ├── PageParts.tsx       # Section headings, steps, covenant card, closing call to action
    ├── home/               # Film player and app panels for the homepage
    └── DonateButton.tsx    # Woodfield Stripe Payment Link donate control
```
