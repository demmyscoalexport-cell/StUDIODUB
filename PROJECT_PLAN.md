# Studiodub — Design Project Plan

**Product:** Studiodub — Globalise Your Voice  
**Domain:** studiodub.com  
**Type:** Enterprise SaaS — AI video translation, localisation, and content repurposing  
**Design standard:** Tier-1 tech (Linear, Vercel, Notion, Loom)  
**Primary mode:** Dark-first with full light mode variant  
**Status:** Planning — pre-production design system & screen library

---

## 1. Project Goals

| Goal | Success criteria |
|------|------------------|
| Launch-ready visual identity | Logo, wordmark, favicon-ready icon feel credible at enterprise scale |
| Complete design system | All tokens as Figma variables; documented; dark + light modes |
| Full component library | Every component in spec with all states, variants, and annotations |
| 12 screen groups + mobile | All flows designed desktop (1280+) and key mobile (390px) breakpoints |
| Developer handoff ready | Auto-layout, constraints, component props, spacing tokens — no hardcoded one-offs |

**Non-goals for v1 design:** Motion prototypes beyond key processing states; full 50-language flag asset library (use representative set + system); live data integration.

---

## 2. Figma File Architecture

Create **one primary Figma file** with the following page structure (top to bottom):

```
📄 Cover
📄 🎨 Design Tokens
📄 📐 Foundations (grid, breakpoints, elevation samples)
📄 🔣 Icon Library
📄 🧩 Components
📄 📱 Patterns (empty states, loading, errors)
📄 🖥️ Marketing — Landing
📄 🔐 Auth
📄 🚀 Onboarding
📄 📊 App — Dashboard
📄 ➕ App — New Job Flow
📄 ⚙️ App — Job Detail / Processing
📄 ✂️ App — Clip Editor
📄 📈 App — Analytics
📄 👥 App — Team
📄 💳 App — Billing
📄 ⚙️ App — Settings
📄 📱 Mobile Views
📄 📖 Documentation
```

### Naming conventions

| Layer | Convention | Example |
|-------|------------|---------|
| Pages | Emoji prefix + Title Case | `📊 App — Dashboard` |
| Frames | `[Breakpoint] / [Screen] / [State]` | `Desktop / Dashboard / Default` |
| Components | `Category/Name/Variant=X, State=Y` | `Button/Primary/Size=MD, State=Hover` |
| Variables | `category/token-name` | `color/bg/primary` |
| Icons | `Icon/[Category]/[Name]` | `Icon/Action/Upload` |

### Breakpoint frames

| Token | Width | Use |
|-------|-------|-----|
| Mobile | 390px | Bottom nav, stacked layouts |
| Tablet | 768px | Collapsed sidebar, 2-col where needed |
| Desktop | 1280px | Primary app layouts |
| Wide | 1440px | Marketing hero, dashboard wide stats |

---

## 3. Phase Breakdown

### Phase 0 — Setup & Brand (Foundation)

**Deliverables**
- [ ] Figma file created; page structure in place
- [ ] Logo wordmark "Studiodub" + abstract icon (soundwave × globe / circular translation arrows)
- [ ] Favicon export (16, 32, 180, 512)
- [ ] Brand usage notes on Cover page

**Dependencies:** None  
**Blocks:** All subsequent phases

---

### Phase 1 — Design Tokens (Variables)

Build **all tokens as Figma variables** with **Dark** and **Light** modes.

#### 1.1 Colour variables

```
color/bg/primary          #0A0C10  →  #F7F8FA (light)
color/bg/secondary        #111318  →  #FFFFFF
color/bg/tertiary         #1A1D24  →  #EEF0F4
color/border/subtle       #2A2D35
color/border/default      #383B45
color/text/primary        #F0F2F7  →  #0A0C10
color/text/secondary      #9CA3B0
color/text/tertiary       #5C6270
color/text/inverse        #0A0C10  →  #F0F2F7
color/brand/gradient-start #6C47FF
color/brand/gradient-end   #00D4FF
color/semantic/success    #00C896
color/semantic/warning    #FFB020
color/semantic/error      #FF4D6A
color/semantic/info       #4D9EFF
color/semantic/processing #A855F7
color/lang/*              (9 language accent colours)
```

#### 1.2 Typography styles

| Style | Font | Size | Weight | Tracking |
|-------|------|------|--------|----------|
| Display XL | Inter | 56 | 600 | -2px |
| Display LG | Inter | 40 | 600 | -1.5px |
| Heading 1–4 | Inter | 32/24/20/16 | 600/600/500/600 | per spec |
| Body LG/MD/SM | Inter | 16/14/13 | 400 | per spec |
| Caption | Inter | 12 | 400 | 0.2px |
| Mono MD/SM | JetBrains Mono | 13/11 | 400 | 0.3px |

#### 1.3 Spacing, radius, shadow

- **Spacing:** 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128 (8px grid)
- **Radius:** xs(4), sm(6), md(8), lg(12), xl(16), 2xl(24), full(9999)
- **Shadow:** sm, md, lg, brand, glow — as specified

#### 1.4 Motion tokens (documentation)

- Micro: 200ms ease-out
- Page: 300ms
- Processing loop: 2000ms

**Deliverables**
- [ ] Variables page with swatches + mode toggle demo
- [ ] Text styles library linked to variables where applicable
- [ ] Effect styles for shadows

**Dependencies:** Phase 0  
**Blocks:** Icons, components, all screens

---

### Phase 2 — Icon Library

**Spec:** 20×20 grid, 1.5px stroke, rounded caps/joins, single colour (currentColor / token-bound).

| Category | Count | Icons |
|----------|-------|-------|
| Navigation | 10 | Dashboard, Projects, Languages, Voiceover, Clips, Analytics, Settings, Billing, Team, API |
| Action | 16 | Upload, Download, Play, Pause, Add, Delete, Edit, Duplicate, Share, Copy, Search, Filter, Sort, Refresh, Close, Check, More, Expand |
| Status | 5 | Processing, Complete, Failed, Queued, Paused |
| Feature | 8 | Translation, Subtitles, Voice clone, Short clips, Auto chapters, Batch upload, White label, AI |

**Total:** ~39 icons (More + Expand may be grouped)

**Deliverables**
- [ ] Master icon component with colour token binding
- [ ] Organised frames by category on Icon Library page
- [ ] 16×16 and 24×24 export variants for dense/comfortable UI

**Dependencies:** Phase 1 (colour tokens)  
**Blocks:** Components, screens

---

### Phase 3 — Component Library

Build in **dependency order** — primitives first, composites last.

#### 3.1 Primitives (Week-equivalent batch 1)

| Component | Variants / states |
|-----------|-------------------|
| **Button — Primary** | default, hover, pressed, loading, disabled × SM/MD/LG/XL |
| **Button — Secondary** | gradient border + text; same states |
| **Button — Ghost** | hover tertiary fill |
| **Button — Danger** | #FF4D6A fill |
| **Icon Button** | SM(32) / MD(40) / LG(48) |
| **Text Input** | default, focus, error, disabled, icon-left, action-right |
| **URL Input** | + YouTube thumbnail preview state |
| **Textarea** | min 80px, resizable |
| **Select / Dropdown** | closed + open panel, selected checkmark |
| **Search Input** | icon left, clear right when filled |

#### 3.2 Domain components (batch 2)

| Component | Notes |
|-----------|-------|
| **Language Selector** | Pill trigger → popover/modal with search, region groups, multi-select, accent pills |
| **Language Pill** | Dot + name, per-language accent |
| **Status Badge** | Processing (pulse), Complete, Failed, Queued, Draft |
| **Plan Badge** | Crown + plan name |
| **AI Badge** | Sparkle + gradient |
| **Job Card** | List (~80px) + Grid (~200px) variants |
| **Short Clip Card** | 9:16 thumb, actions |
| **Job Progress Bar** | 6 pipeline segments + percentage |
| **Processing Banner** | Gradient border, ETA, cancel |

#### 3.3 Shell components (batch 3)

| Component | Spec |
|-----------|------|
| **Sidebar Nav** | 240px, logo, nav items, active gradient border + tertiary bg |
| **Top Bar** | Breadcrumb, search, bell, credits pill, avatar |
| **Breadcrumb** | Secondary → / → Primary |
| **Modal** | 560px max, blur overlay |
| **Drawer** | 480px right panel |
| **Confirmation Dialog** | Default + danger variant |
| **Toast** | 5 variants + progress bar |
| **Empty State** | 4 variants (projects, clips, team, complete) |
| **Table** | Header, sortable cols, 52px rows, pagination |
| **Pricing Card** | 3 plans, "Most Popular" gradient border |
| **Skeleton** | Shimmer on bg-tertiary |
| **Stat Card** | Dashboard metrics |
| **Usage Meter** | Circular progress |

**Deliverables**
- [ ] Components page with all states in a matrix layout
- [ ] Component descriptions (right panel annotations)
- [ ] Dark + light mode variants for each component

**Dependencies:** Phases 1–2  
**Blocks:** All app screens

---

### Phase 4 — Pattern Library (Loading, Error, Empty)

Before screens, ship reusable **screen-level patterns**:

| Pattern | Screens using it |
|---------|------------------|
| Skeleton — table rows | Dashboard, Team, Billing |
| Skeleton — card grid | Projects, Clips |
| Skeleton — chart area | Analytics |
| Error — network | All data-heavy views |
| Error — API failed | Job detail, new job |
| Error — processing failed | Job detail |
| Empty — no projects | Dashboard |
| Empty — no clips | Clips, Clip editor |
| Empty — no team | Team |
| Empty — processing complete | Job detail |

**Dependencies:** Phase 3  
**Blocks:** Screen QA

---

### Phase 5 — Marketing & Auth (Public surfaces)

#### 5.1 Landing page (full scroll, desktop 1440 + mobile 390)

| Section | Key elements |
|---------|--------------|
| Hero | Gradient orb, eyebrow, Display XL headline, dual CTA, social proof, dashboard mockup |
| Stats bar | 4 stats full-width band |
| How it works | 3-step horizontal flow |
| Features | 4 alternating L/R blocks |
| Language globe | Map/globe + connection lines |
| Pricing | 3-column cards |
| Testimonials | 3 dark cards |
| Final CTA | Gradient band |
| Footer | Links, social, language selector, legal |

#### 5.2 Auth

- Sign Up (Google OAuth, email, terms checkbox)
- Sign In (simplified)

**Dependencies:** Phases 1–3 (buttons, inputs, logo)  
**Blocks:** None for app screens (parallel OK)

---

### Phase 6 — Onboarding Flow

| Step | Content |
|------|---------|
| 1 | Persona cards — multi-select (Creator, Church, Agency, Enterprise, Educator) |
| 2 | Primary source language selector |
| 3 | Target languages — region-grouped multi-select |
| Complete | Animated checkmark, "Your studio is ready", CTA |

**Frame set:** Desktop 1280; mobile 390 for steps 1–3.

**Dependencies:** Language Selector component  
**Blocks:** Dashboard (contextual welcome copy)

---

### Phase 7 — Core App Shell & Dashboard (Screen 4)

**Layout:** Sidebar + main + top bar

| Zone | Content |
|------|---------|
| Welcome | Headline + 4 stat cards |
| Quick actions | Translate New Video (primary), Batch Upload, Browse History |
| Recent projects | Last 5 jobs table |
| Active jobs | Progress bars (conditional) |
| Language performance | Mini bar chart |
| Usage meter | Circular + upgrade CTA at >80% |

**States:** Default, loading (skeleton), error, empty (no projects)

**Dependencies:** Full component library  
**Blocks:** All other app screens (shell reuse)

---

### Phase 8 — New Job Creation Flow (Screen 5)

| Step | Screen |
|------|--------|
| 1 | URL input + YouTube metadata preview card |
| 2 | Source/target langs, quality radios, output checkboxes, voice clone lock |
| 3 | Voice settings (conditional) — style, pace slider, preview per lang |
| 4 | Review summary — ETA, minutes cost, Submit |

**Mobile:** Full-screen stepper at 390px.

**Dependencies:** URL Input, Language Selector, Progress/cost display  
**Blocks:** Job Detail (output structure defined here)

---

### Phase 9 — Job Detail / Processing (Screen 6)

| Section | Behaviour |
|---------|-----------|
| Hero | Large thumb + metadata |
| Pipeline | Live 6-stage progress (animated) |
| Status log | Terminal-style, timestamped, scroll |
| Outputs | Per-language file cards (appear as ready) |
| Short clips | 9:16 grid |

**States:** Processing, complete, failed, partial outputs

**Dependencies:** Job Progress Bar, Processing Banner, Short Clip Card

---

### Phase 10 — Clip Editor (Screen 7)

| Panel | Content |
|-------|---------|
| Left | 16:9 player, seeks on clip select |
| Right | Vertical clip list |
| Editor | Title, description, hashtags |
| Export | Download, copy link, social push |
| Format | Reels / Shorts / TikTok / Landscape toggle |

**Dependencies:** Short Clip Card, video player placeholder component

---

### Phase 11 — Analytics (Screen 8)

| Widget | Chart type |
|--------|------------|
| Language performance | Horizontal bar |
| Geographic reach | World map + sized dots |
| Monthly volume | Line chart |
| Credit usage | Stacked bar by feature |
| Top languages | Ranked list + trend arrows |

**States:** Default, loading skeleton, error

**Dependencies:** Chart placeholder components (styled to brand, not live data)

---

### Phase 12 — Team, Billing, Settings (Screens 9–11)

#### Team
- Member table (avatar, role badges, actions)
- Invite form + pending invites

#### Billing
- Current plan card (gradient border)
- Usage summary, plan comparison table, billing history, payment method, CTAs

#### Settings
- Sections: Profile, Notifications, API Keys, Integrations, White Label, Danger Zone
- API key list with copy/revoke
- White label preview (Studio/Enterprise gate)

**Dependencies:** Table, Modal, form components

---

### Phase 13 — Mobile Responsive Pack (Screen 12)

| Screen | Mobile treatment |
|--------|------------------|
| Dashboard | Single column, bottom nav (5 items) |
| New job | Full-screen steps |
| Job monitoring | Stacked progress + log |
| Notifications | List + toast placement review |

**Deliverable:** Dedicated Mobile Views page with 390px frames

**Dependencies:** All desktop screens finalised

---

### Phase 14 — Documentation & Handoff

| Section | Content |
|---------|---------|
| Design system overview | Principles, dark-first, accessibility |
| Token reference | Link to variables |
| Component usage | When to use Primary vs Secondary, etc. |
| Layout grid | 8px system, sidebar width, content max-width |
| Accessibility | 44×44 touch targets, focus rings, contrast notes |
| Content guidelines | Voice & tone for UI copy |
| Export specs | Logo, icons, og:image dimensions |

**Handoff checklist**
- [ ] All components use auto-layout
- [ ] No detached instances in production frames
- [ ] Variables used — audit for hardcoded hex
- [ ] Light mode pass on all components + key screens
- [ ] Redlines for critical flows (optional dev page)

---

## 4. Dependency Graph

```mermaid
flowchart TD
    P0[Phase 0: Brand & Setup] --> P1[Phase 1: Tokens]
    P1 --> P2[Phase 2: Icons]
    P1 --> P3[Phase 3: Components]
    P2 --> P3
    P3 --> P4[Phase 4: Patterns]
    P3 --> P5[Phase 5: Marketing & Auth]
    P3 --> P6[Phase 6: Onboarding]
    P3 --> P7[Phase 7: Dashboard Shell]
    P7 --> P8[Phase 8: New Job]
    P8 --> P9[Phase 9: Job Detail]
    P3 --> P10[Phase 10: Clip Editor]
    P7 --> P11[Phase 11: Analytics]
    P7 --> P12[Phase 12: Team Billing Settings]
    P7 --> P13[Phase 13: Mobile]
    P9 --> P13
    P8 --> P13
    P4 --> P14[Phase 14: Documentation]
    P13 --> P14
```

---

## 5. Parallel Workstreams

To accelerate delivery, these can run in parallel after Phase 3:

| Stream A | Stream B | Stream C |
|----------|----------|----------|
| Landing + Auth | Onboarding | Dashboard shell |
| — | — | New Job → Job Detail |
| — | Clip Editor | Analytics |
| — | — | Team / Billing / Settings |
| — | — | Mobile pack |

**Merge point:** Phase 13 (mobile) requires desktop sign-off per screen.

---

## 6. Sample Content & Realism

Use consistent **fake data** across all screens for credibility:

| Entity | Example |
|--------|---------|
| User | Alex Chen — Pro plan — 142 min left |
| Channel | Northlight Media — 248K subscribers |
| Video | "How to Build a Global Brand in 2025" — 18:42 |
| Languages | EN → ES, FR, AR, PT (show native scripts) |
| Testimonials | 3 creators with channel names + sub counts |

---

## 7. Accessibility & Quality Gates

| Gate | Requirement |
|------|-------------|
| Contrast | WCAG AA on all text/background pairs (audit both modes) |
| Touch targets | Min 44×44px on mobile frames |
| Focus | Visible focus ring on all interactive components |
| States | Every interactive component: default, hover, focus, disabled, error where applicable |
| Loading | Skeleton on every data-heavy section |
| Error | Recovery CTA on every screen group |

---

## 8. Design Output Checklist (Final Sign-off)

- [ ] Design tokens page (colours, type, spacing, radius, shadows as variables)
- [ ] Icon library page (all icons, categorised)
- [ ] Component library page (all components, all states, documented)
- [ ] Landing page — desktop + mobile
- [ ] Auth screens
- [ ] Onboarding flow
- [ ] Dashboard
- [ ] New job creation flow
- [ ] Job detail / processing view
- [ ] Clip editor
- [ ] Analytics
- [ ] Team management
- [ ] Billing
- [ ] Settings
- [ ] Mobile responsive versions
- [ ] Design system documentation page
- [ ] Light mode variant complete

---

## 9. Recommended Build Order (Single Designer)

1. Phase 0 → 1 → 2 → 3 (foundation — do not skip)
2. Phase 4 (patterns)
3. Phase 7 (dashboard shell — unlocks app layout)
4. Phase 5 (landing — can sell the product early)
5. Phase 6 (onboarding)
6. Phase 8 → 9 (core product loop)
7. Phase 10, 11, 12 (feature screens)
8. Phase 13 (mobile)
9. Phase 14 (documentation + QA)

---

## 10. Risks & Mitigations

| Risk | Mitigation |
|------|------------|
| Language selector complexity | Build as standalone component first; reuse everywhere |
| Gradient consistency | Single gradient style + effect; bind to variables |
| Scope creep (50+ languages in UI) | Show 12–15 representative languages; " +38 more" pattern |
| Light mode rushed | Run light mode audit as dedicated pass in Phase 14 |
| Icon inconsistency | One master 20×20 frame; scale exports only |
| Screen drift from tokens | Weekly variable audit; detach-and-fix policy |

---

## 11. Next Actions

1. **Create Figma file** — apply page structure from Section 2
2. **Execute Phase 0–1** — logo + full variable collection (dark + light)
3. **Build Language Selector** early — highest reuse, highest complexity
4. **Stand up Dashboard shell** — validates nav, top bar, and layout tokens
5. **Prototype core loop** — New Job → Processing → Outputs (Screens 5–6)

---

*Document version: 1.0 — Generated for Studiodub design initiative*
