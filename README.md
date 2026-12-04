# Semantic & Responsive Multi-Page Portfolio Website

A responsive, accessible multi-page personal portfolio website built with strict HTML5 semantics, mobile-first CSS3 architecture (CSS Grid + Flexbox + custom properties), WAI-ARIA 1.2 assistive technology support, and technical SEO best practices.

## Project Structure

- `index.html` — Home page (architectural hero, verified metrics grid, engineering pillars, 2D bento featured work, availability callout)
- `about.html` — Profile page (biography, sticky quick-profile sidebar, 2D career timeline grid, technical skills, credentials)
- `projects.html` — Filterable case studies with ARIA live status updates and native `<details>` disclosures
- `contact.html` — Responsive 2-column grid contact form with full Tab navigability, accessible validation summary, and live confirmation
- `assets/css/styles.css` — Mobile-first responsive stylesheet (`40rem`, `48rem`, `64rem`, `80rem` breakpoints), CSS Grid 2D layouts, Flexbox localized alignment, dynamic light/dark theme variables, and WCAG contrast tokens
- `assets/js/main.js` — Progressive enhancement for responsive navigation, system/manual theme switching, project filtering, and accessible form validation
- `assets/images/` — Local SVG graphics with explicit dimensions and descriptive `alt` text
- `robots.txt` & `sitemap.xml` — Search engine crawlability and sitemap directives

## Responsive CSS3 & Layout Highlights

- **CSS Grid 2D Layouts**: `.hero-grid`, `.metrics-grid` (2×2 mobile to 4-column desktop), `.featured-grid` bento layout (full-width horizontal flagship card above paired cards), `.timeline-article` date/detail tracks, `.field-row-2col` form pairings, `.two-col-layout` / `.contact-layout` with sticky `<aside>` sidebars, and 3-column desktop `.footer-grid`.
- **Flexbox Alignment**: `.header-inner`, `.header-controls`, `.nav-list`, `.btn-group`, `.filter-bar`, `.tag-list`, `.callout-aside`, and `.choice-label`.
- **Mobile-First Breakpoints**: Base mobile styles progressively enhanced via `@media (min-width: 40rem)`, `48rem`, `64rem`, and `80rem`.
- **Dynamic Light / Dark Themes**: Semantic CSS custom properties in `:root`, `@media (prefers-color-scheme: dark)`, and `[data-theme="dark"]` / `[data-theme="light"]`, dynamically synced with `#theme-toggle` and `<meta name="theme-color">`.

## Semantic HTML5, Accessibility & SEO Highlights

- Strict `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, and `<footer>` landmarks with skip-to-content navigation (`#main-content`) and `scroll-padding-top` for sticky header clearance.
- Sequential `<h1>` → `<h2>` → `<h3>` heading hierarchy, WCAG 2.1 AA/AAA color contrast, `3px` `:focus-visible` outlines, and `>= 44px` interactive targets.
- Unique per-page `<title>`, `<meta name="description">`, Open Graph, Twitter Card, and Schema.org `application/ld+json` metadata.

## Preview Locally

Serve the project directory with any static HTTP server:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080/index.html` in Chrome, Edge, or Firefox.
