# Olive Garden & Resort (Next.js)

Website for Olive Garden & Resort, a villa resort with a pool on the Indore–Ujjain Road, near
Gram Panod, Madhya Pradesh.

Built with Next.js 16 (App Router) and React 19. It is one statically prerendered page, with no
database, API routes or required environment variables.

## Run locally

Needs Node.js 20.9 or newer.

```
npm install
npm run dev      # http://localhost:3000
```

Production build:

```
npm run build
npm start
```

## Checks

Run both before pushing:

```
npm run typecheck
npm run build
```

The source is JavaScript; `typecheck` checks it with TypeScript (`checkJs`, not strict mode).

## Deploy on Vercel

1. Import this repository in Vercel.
2. Keep the root directory, the detected Next.js preset and the default build settings.
3. Deploy.

Or from this folder with the Vercel CLI: `npx vercel`.

Once a custom domain is attached, you can set `NEXT_PUBLIC_SITE_URL` (for example
`https://www.example.com`) and redeploy, so social preview images use that address.
Without it, Vercel's production URL is used.

## Where things are

| Path | What it holds |
| --- | --- |
| `components/` | One component per section, in the order listed in `app/page.jsx` |
| `components/Posts.jsx` | The Instagram post list (edit titles and links here; images are `public/assets/post-N.jpg`) |
| `lib/behaviour.js` | Navigation, parallax, card decks, dialog, rail, compass |
| `lib/art.js` | Generated SVG background art, rendered on the server |
| `lib/structured-data.js` | JSON-LD |
| `app/layout.jsx` | Title, description, social metadata, fonts |
| `public/style.css` | All styling, served as written (the build does not process it) |

If you change `style.css`, bump the `?v=` number on its link in `app/layout.jsx`.

The New Year 2027 pill and block (`data-nye`) remove themselves from 1 January 2027, India time.

## Credits

The card deck and momentum rail are plain-JavaScript ports of KokonutUI's "Throw Deck" and
"Momentum Rail" by [@dorianbaffier](https://github.com/dorianbaffier) (MIT). The call-to-action
button is adapted from Uiverse.io (gharsh11032000).
