# Dynamic Reality

A motion-driven, non-generic website built with **React + Tailwind CSS + Motion**.

The first page is live in code: aurora hero, looping marquee, spotlight service cards, process list and a closing call to action. Three alternative directions are in [`docs/DESIGN_BRIEF.md`](docs/DESIGN_BRIEF.md) and previewed below.

![Design concepts](docs/design-concepts.svg)

## Run it

```bash
npm install   # also downloads the pinned React Bits + Motion Primitives source
npm run dev
```

If the download step is skipped (offline), run `npm run setup` once.

## Components used

| Library | Component | Used for |
| --- | --- | --- |
| [React Bits](https://reactbits.dev) | [Aurora](https://reactbits.dev/backgrounds/aurora) | Hero background |
| React Bits | [BlurText](https://reactbits.dev/text-animations/blur-text) | Headlines |
| React Bits | [ShinyText](https://reactbits.dev/text-animations/shiny-text) | Hero eyebrow |
| React Bits | [SpotlightCard](https://reactbits.dev/components/spotlight-card) | Service cards |
| [Motion Primitives](https://motion-primitives.com) | [TextEffect](https://motion-primitives.com/docs/text-effect) | Paragraph and heading reveals |
| Motion Primitives | [Magnetic](https://motion-primitives.com/docs/magnetic) | Buttons |
| Motion Primitives | [InView](https://motion-primitives.com/docs/in-view) | Scroll reveals |
| Motion Primitives | [Tilt](https://motion-primitives.com/docs/tilt) | Card hover |
| Motion Primitives | [InfiniteSlider](https://motion-primitives.com/docs/infinite-slider) | Marquee |

Source is pinned by commit in `scripts/fetch-components.mjs`. Check each project's license before commercial use.

## Design system

The palette is **provisional** and lives in one file, `src/lib/palette.js`. Tailwind and the WebGL aurora both read from it. Replace the five values with your Realtime Colors palette and the whole site updates. The wave dividers are hand-written inline SVG in the layered-waves style (not exported from Haikei).

## Structure

```
scripts/fetch-components.mjs   pinned upstream component download
src/
  lib/palette.js               palette tokens
  components/                  Nav, Hero, Waves, Marquee, Services, Process, Contact
  components/react-bits/       downloaded by the script
  components/motion-primitives downloaded by the script
docs/                          design brief and concept preview
```

## Status

- [x] Scaffold (Vite, React, Tailwind, Motion)
- [x] Design brief with 3 directions
- [x] First page: hero, marquee, services, process, contact
- [ ] Client picks a direction and shares palette, fonts, copy and hero template
- [ ] Replace placeholder copy and email
