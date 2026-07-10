# Gaststätte Luciano — frontend demo

A static, pitch-quality Next.js demo for a German-Italian neighbourhood restaurant in Aschaffenburg-Nilkheim. There is no backend, database, email service, analytics, or cookie banner. Menu content, opening hours, gallery metadata, and capacity are typed demo data; reservation requests stay in `localStorage`.

## Run

```bash
npm install
npm run dev
```

Production/static export:

```bash
npm run build
npx serve out
```

## Content editing

- Restaurant address and contact: `data/config.ts`
- Menu dishes and prices: `data/menu.ts`
- Weekly hours and exceptions: `data/opening-hours.ts`, `data/special-days.ts`
- Gallery metadata: `data/gallery.ts`
- Story chapters: `data/story.ts`
- Capacity and booking window: `data/settings.ts`

Reservation availability is deterministic: the same date/time always produces the same simulated demand. A successful request is labeled `ANGEFRAGT`, never confirmed.

## Image guide

All current images are representative Unsplash placeholders downloaded locally for a reliable static demo. Replace them before production with an evening photo shoot at the real restaurant; the lamp-led direction depends on dark, warm, authentic photography.

| File | Recommended source dimensions | Use |
| --- | ---: | --- |
| `public/images/hero.jpg` | 2400×1600 | Homepage oven/restaurant hero |
| `pizza.jpg`, `pasta.jpg`, `biergarten.jpg`, `feier.jpg` | 1600×1200 | Homepage highlights and menu previews |
| `biergarten-wide.jpg` | 2400×1400 | Full-width homepage strip |
| `about-01.jpg` … `about-03.jpg` | 1400×1800 | Story chapters |
| `gallery-01.jpg` … `gallery-12.jpg` | 1400px wide, mixed 4:3 and 4:5 | Masonry gallery |

Keep photos compressed (roughly 150–350 KB each) because Next Image optimization is disabled for static export.

## Demo controls

The bottom-left `DEMO` button clears the stored reservation, resets the preloader, and can disable motion. The map contacts OpenStreetMap only after the user clicks its consent overlay.
