# Tejora Media website

Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP ScrollTrigger and Lenis.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000, with labelled placeholders
npm run build      # production build
npm start          # what visitors will see
```

`npm run typecheck` and `npm run lint` should both pass before you deploy.

## Add your content

Everything is in **`src/content/site.ts`**. You don't need to edit any components.

Anything still marked `TODO`, set to `null`, or pointing to a missing file is hidden on the live site. Links to hidden sections disappear from the menu too. `npm run dev` and Vercel preview links show labelled placeholders instead. To choose for yourself, set `SHOW_PLACEHOLDERS=1` (show) or `SHOW_PLACEHOLDERS=0` (hide).

| What to add | Where the files go | Field in `site.ts` |
| --- | --- | --- |
| Logo (square, transparent PNG) | `public/brand/logo.png` | Already set. It replaces the stand-in T everywhere, including the favicon and share image |
| WhatsApp, email, booking link | None | `brand` |
| Reels (9:16 MP4, under about 2 MB, plus a JPG poster) | `public/reels/` | `reels` |
| "What we make" strip under the hero | None | `capabilities` |
| Apps: icon (square PNG) and screenshots (portrait) | `public/apps/` | `apps`. Use `screenshotStyle: "store"` for Play Store graphics that already show a phone, or `"device"` for raw app screens |
| Client logos (SVG or PNG) | `public/clients/` | `clients` |
| Testimonials | None | `testimonials` |

Good to know:

- **Hero:** the `studio-*` clips are abstract artwork, not client work. Once you add 4 real reels, they're no longer used.
- **"Contact us":** the menu button, the contact section and every pricing button open the contact form (pricing buttons pick that package for them). Add a `bookingUrl` and the menu button becomes "Book a call" instead, and a "Book a call" button appears in the contact section.
- **Clients:** the section appears once you add a client. Plain brand tiles fill any empty spaces.
- **Pricing:** if a price or feature changes, update both `packages` and `comparison`.

To shrink a reel and make its poster with [ffmpeg](https://ffmpeg.org):

```bash
ffmpeg -i input.mp4 -vf "scale=540:-2" -c:v libx264 -crf 27 -preset slow -an -movflags +faststart public/reels/name.mp4
ffmpeg -i public/reels/name.mp4 -frames:v 1 -q:v 4 public/reels/name.jpg
```

## Contact form and Google Sheets

Form entries go to `/api/contact`, which adds a row to a Google Sheet through a small Apps Script. The script URL and secret stay on the server.

1. Make up a long random secret, for example by running `node -e "console.log(crypto.randomUUID())"`.
2. Open the Google Sheet, then **Extensions > Apps Script**. Paste in `google-apps-script/contact-form.gs` and set `SECRET` to your secret.
3. **Deploy > New deployment**, type **Web app**, execute as **Me**, access **Anyone**. Allow access when Google asks, then copy the web app URL (it ends in `/exec`).
4. On Vercel, add `GOOGLE_SHEETS_WEBHOOK_URL` (that URL) and `GOOGLE_SHEETS_SECRET` (your secret), then redeploy. To test locally, put them in `.env.local` (see `.env.example`).

Entries go into a sheet tab called **Leads**, which the script creates with a header row. Until both variables are set, the form says it isn't connected yet and points people to WhatsApp or an Instagram DM. After editing the script, use **Manage deployments > Edit > New version** so the URL doesn't change.

## Deploy on Vercel

1. Push the project to a Git repository and import it in Vercel. The default settings work.
2. Add the environment variables: `NEXT_PUBLIC_SITE_URL` with your domain, for example `https://yourdomain.com` (search engines and share previews use it), and the two contact form variables above.
3. Redeploy after every content change, because the page is built in advance.

## Design rules

- **Colours** are in `src/lib/tokens.ts`. Tailwind only knows these colours.
- **Spacing, corners and type sizes** are in `tailwind.config.ts`. Spacing is fixed at 4, 8, 12, 16, 24, 32, 48, 64, 96 and 128px, plus 72px for mobile sections. Other values, such as `p-5`, do nothing.
- **Animation timing** is in `src/lib/animations.ts` and `tailwind.config.ts`.
- **Reduced motion:** visitors who turn on this setting get still layouts, with no pinning, parallax or video autoplay.
