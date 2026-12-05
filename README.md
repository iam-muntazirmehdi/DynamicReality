# Dynamic Reality

A motion-driven, non-generic website built with **React + Tailwind CSS + Framer Motion**.

Goal: a dynamic, energetic site that does not look like a template. Three design directions are proposed in [`docs/DESIGN_BRIEF.md`](docs/DESIGN_BRIEF.md) and previewed in [`docs/design-concepts.svg`](docs/design-concepts.svg).

![Design concepts](docs/design-concepts.svg)

## Getting started

```bash
npm install
npm run dev
```

## Structure

```
src/
  components/   reusable UI (Hero, Nav, Card ...)
  App.jsx       page composition
  index.css     Tailwind layers and base styles
docs/           design brief and concept previews
```

## Status

- [x] Scaffold (Vite, React, Tailwind, Framer Motion)
- [x] Design brief with 3 directions
- [ ] Client picks a direction and shares palette, fonts and hero template
- [ ] Build hero, then remaining sections
