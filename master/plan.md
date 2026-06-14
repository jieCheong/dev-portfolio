# Jie Cheong — CS Portfolio

A single-page, minimal architectural-portfolio-inspired site with a nature palette. Editable content lives in one config object so Jie can drop in real GitHub/LinkedIn/email/projects later.

## Design system (src/styles.css)

- Background `#f5f0e8` (parchment)
- Text `#2c1f14` (brown-black)
- Accent `#1a3a2a` (forest green) — vertical bars, blocks, borders
- Muted `#c8b89a` (sand) — captions, labels
- Decorative numbers `#e8e0d0` (very light gray-beige), huge (clamp ~10–18rem), absolutely positioned
- Font: Inter (loaded via `<link>` in `__root.tsx`), registered in `@theme`
- Flat, geometric: no rounded corners, no shadows, no gradients
- Thin 1px horizontal rules between sections, color `#2c1f14`/15% opacity

## Page (src/routes/index.tsx)

One scrolling page. Each section is `<section>` with `relative overflow-hidden`, generous padding, decorative number absolutely positioned.

1. **01 — About Me**: two-column. Left: "JIE CHEONG", subtitle "Computer Science Student", 3-line bio (UT Dallas junior, 3.5 GPA, full-stack/backend/AI-ML, seeking internships). Right: forest-green vertical block beside generated headshot illustration.
2. **02 — Software Skills**: left tall green bar; right two-column list of skills (name + one-line description). Pulled from his list (Python, JavaScript, TypeScript, React, Node/Express, PostgreSQL, JWT/bcrypt, OpenAI API, Capacitor, Android, Railway, HTML/CSS, SQL).
3. **03 — Featured Projects**: full-width rows. Project 1: **QuickChef** (Solo Developer · 2025–2026) with generated abstract image right, description left. Placeholder rows for 2 more projects, image alternating sides, marked clearly as `// EDIT: replace with your project`.
4. **04 — Detailed Work**: center-left green accent bar; 2×2 grid of generated abstract technical diagrams with bullet annotations beside each (auth flow, recipe gen pipeline, mobile deploy, db schema).
5. **05 — Freelancing / Side Projects**: two-column, airy. Placeholder entries marked for editing.
6. **06 — Technical Skills**: bold heading + "Languages · Frameworks · Tools" subtitle; categorized grid (Languages / Frontend / Backend / Database / AI & APIs / Mobile & Deploy). Green block anchors left.
7. **07 — GitHub Stats**: 4 metric cards (Repos, Stars, Contributions, Top Languages) — placeholder numbers, easy to swap.
8. **Footer**: large "↗ Get in touch" bottom-left; right side GitHub / LinkedIn / Email links (`#` placeholders with comment).

## Generated assets

Use `imagegen` (fast tier) saved into `src/assets/`:
- `headshot.jpg` — stylized minimal portrait illustration, parchment/forest-green palette
- `project-quickchef.jpg` — abstract nature-toned composition suggesting cooking/AI
- `work-1.jpg`…`work-4.jpg` — 4 abstract technical-diagram-style visuals in same palette
- `project-placeholder.jpg` — reused for placeholder project rows

## Routing / metadata

- Update `src/routes/index.tsx` `head()`: title "Jie Cheong — Computer Science Portfolio", matching description and og tags.
- Single H1 ("JIE CHEONG"), semantic `<section>`, alt text on every image.

## Editability

Top of `index.tsx` exports a `content` object (name, bio, skills[], projects[], detailedWork[], freelance[], stats[], links). All sections read from it so Jie only edits one block.

## Out of scope

No backend, no Cloud, no routing beyond `/`. Pure static page.
