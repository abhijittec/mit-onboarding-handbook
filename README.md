# MIT Bengaluru Orientation Flipbook 2026–27

Interactive flipbook-style onboarding portal for MIT Bengaluru students and parents, built from the official UG Academic Handbook 2026–27.

## Features

- **54-page flipbook** — cover, table of contents, 6 section dividers, 45 infographic posters, back cover
- **Page-turn animations** — Framer Motion 3D rotateY transitions
- **Navigation** — swipe, arrow keys, tap edges, bottom toolbar
- **Search** — keyword search across all poster content
- **Bookmarks** — save pages to local storage (persists across visits)
- **Student / Parent mode** — parent mode adds FAQ panel; search filters by audience
- **Download** — export current page as PNG via html2canvas
- **Dark mode** — optional toggle in header
- **PWA** — manifest + service worker for offline shell
- **Responsive** — mobile-first 9:16 poster aspect ratio

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| State | Zustand (persisted) |
| Icons | Lucide React |
| Export | html2canvas |

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata
│   ├── page.tsx            # Flipbook entry point
│   └── globals.css         # Tailwind + brand tokens
├── components/flipbook/
│   ├── FlipbookShell.tsx   # Main container, gestures, keyboard
│   ├── CoverPage.tsx
│   ├── TableOfContentsPage.tsx
│   ├── SectionDividerPage.tsx
│   ├── PosterPage.tsx      # Dynamic infographic renderer
│   ├── BackCoverPage.tsx
│   ├── PageTurnAnimation.tsx
│   ├── TopHeader.tsx
│   ├── BottomToolbar.tsx
│   ├── TableOfContentsDrawer.tsx
│   ├── SearchDrawer.tsx
│   ├── BookmarkPanel.tsx
│   ├── ModeToggle.tsx
│   └── ParentFAQButton.tsx
├── data/
│   ├── posterData.ts       # 45 poster content objects
│   └── flipbookPages.ts    # 54-page structure mapping
├── lib/
│   ├── store.ts            # Zustand flipbook state
│   └── utils.ts
├── src/data/               # Handbook JSON extracted from PDF
├── scripts/
│   └── extract_handbook.py
├── public/
│   ├── manifest.json
│   ├── sw.js
│   └── handbook-pages/     # PDF page images (optional reference)
└── hand book images/       # 155 source JPG exports from handbook PDF
```

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Other Commands

```bash
npm run build      # Production build
npm run start      # Serve production build
npm run extract    # Re-extract handbook JSON from PDF
```

## Design System

| Token | Hex | Usage |
|-------|-----|-------|
| MIT Maroon | `#750014` | Brand headers, primary brand |
| Manipal Orange | `#F58220` | CTAs, active states, accents |
| Gold | `#C9A227` | Highlights, badges |
| Silver Gray | `#8B959E` | Secondary text, borders |
| Charcoal | `#1F2937` | Body text |
| Off White | `#F8FAFC` | Page backgrounds |

**Typography:** Playfair Display (headings), Inter (body), Montserrat (labels/badges)

## Content Assumptions

1. **45 infographic posters** were authored from handbook data — not raw PDF page dumps. Content is rewritten in student-friendly language.
2. **Handbook images** (`hand book images/`) are 155 PDF page JPGs available for reference; the flipbook renders dynamic React posters instead.
3. **Parent FAQ** is an additional UI layer (not a flipbook page) shown in Parent mode.
4. **Academic calendar** dates are structural (16-week semesters) — specific dates should be updated when the official calendar is published.
5. **Logo** uses a text-based MIT placeholder; replace with official assets when available.

## Deployment

Configured for Vercel via `vercel.json`:

```bash
npm run build
# Deploy to Vercel
```

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `→` or `Space` | Next page |
| `←` | Previous page |

## License

Internal MIT Bengaluru orientation use. Handbook content © Manipal Academy of Higher Education.
