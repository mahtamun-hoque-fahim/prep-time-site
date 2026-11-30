# Prep Time site

![License](https://img.shields.io/github/license/mahtamun-hoque-fahim/prep-time-site?style=flat-square&color=0052FF)
![Stars](https://img.shields.io/github/stars/mahtamun-hoque-fahim/prep-time-site?style=flat-square)

The landing page for Prep Time: the [Android app](https://github.com/mahtamun-hoque-fahim/prep-time) and the [Discord bot](https://github.com/mahtamun-hoque-fahim/prep-time-bot).

Next.js 16 (App Router, `output: "export"`), React 19, hand-written CSS, Google Sans, `lucide-react`. No server: `npm run build` writes static files to `out/`, which any static host can serve.

```powershell
npm install
```

```powershell
npm run dev
```

```powershell
npm run build
```

## Keeping it current

- New APK: update `VERSION` and `APK_SIZE` in `lib/site.ts`. The download link points at `release/PrepTime-<VERSION>.apk` in the app repo.
- New screenshots: copy them from the app repo's `docs/screenshots/` into `public/`.
- When the site gets a domain, set `NEXT_PUBLIC_SITE_URL` at build time so social previews use absolute URLs.

## Design

Borrowed from the Serion landing page: white ground, a gray band, a blue band in the app's `#0052FF`, a dark band, a pill header, and blur-fade reveals on scroll (`components/ScrollFx.tsx`). The laptop, orbs and glows in `public/` are the same art Serion uses. Phone frames are drawn in CSS around the app's 720 x 1600 screenshots; the laptop shows the bot's timer message drawn in `components/BotMock.tsx`, matching `prep-time-bot/src/round.js`.
