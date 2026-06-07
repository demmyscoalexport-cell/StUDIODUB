# Studiodub — Design Preview

Interactive, high-fidelity design preview for **Studiodub** — the enterprise AI video translation platform. Browse every screen, component, and design token before building the production app.

## Quick Start

```bash
cd design-preview
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

## Navigation

Use the **Design Preview** panel (bottom-left) to jump between all screens:

- **Design System** — tokens, typography, buttons, inputs, badges, cards
- **Marketing** — full landing page, sign up, sign in
- **Onboarding** — 3-step flow + completion
- **App** — dashboard, new job flow (4 steps), job detail, clip editor, analytics, team, billing, settings
- **Mobile** — 390px responsive views

Toggle **dark/light mode** from the preview panel.

## Design Spec

All colours, typography, spacing, and components follow the Studiodub design brief:

- Dark-first UI with violet → cyan gradient accents
- Inter + JetBrains Mono type scale
- 8px spacing grid
- Enterprise-grade component states

## Production Build

```bash
npm run build
npm run preview
```
