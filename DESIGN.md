# Gaststätte Luciano Design System

## Intent

“Abends im Biergarten” is a dark, image-led brand surface. The physical scene is a guest arriving on a phone at dusk, checking whether the oven is on while amber bulbs glow beneath a deep chestnut canopy. Warmth comes from light and food photography—not from a beige page background.

## Color

- `--ink: #0D1310` — page background
- `--canopy: #18251C` — raised and alternating surfaces
- `--lamp: #F3C06B` — focus, illumination, and primary action
- `--flour: #EFE9DC` — paper and primary text
- `--amaro: #7C2230` — restrained food/price accent
- `--sage: #8E9B8C` — secondary text and disabled states

The strategy is drenched dark green-black with a single spatial amber source. Flour-white is reserved for readable text and literal paper surfaces. Amaro never carries dark-background body copy.

## Typography

Display uses a characterful old-style serif with slightly wonky forms; body uses a friendly humanist grotesque; data uses a restrained mono. Every price, date, time, phone number, quantity, and reservation field uses tabular mono numerals. Display letter spacing never exceeds `-0.02em`, and body copy stays below 70ch.

## Shape and surface

Corners are modest: 10–16px for substantial surfaces, pills only for compact filters and status. Menu paper and reservation ticket are the only bright large surfaces. Borders and shadows are never stacked decoratively; light direction determines rim and cast shadow.

## Motion

The lamp, hero, menu polaroid, gallery development, and printed ticket are signature moments. All other interactions are 120–220ms and use precise transform/opacity/color transitions. Buttons compress to 0.97 on press. Hover-only effects are gated to fine pointers. Reduced motion retains short opacity changes and removes translation, parallax, cursor-following, pinning, and looping motion.

## Layout

Mobile-first at 375px. Page content uses a wide 1240px shell, while reading surfaces stay 65–70ch. Asymmetry and full-bleed photography create rhythm; repeated equal cards are avoided. Sticky controls never hide destinations and horizontal overflow is treated as a defect.

## Signature elements

- A fixed, damped amber lamp follows pointer and scroll without React rerenders.
- The menu reads as a single kitchen sheet with mono prices and category rail.
- The reservation confirmation prints as a kitchen receipt and says `ANGEFRAGT`.
- Gallery images reveal as if developing beneath the light.
