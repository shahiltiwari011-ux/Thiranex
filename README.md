# Semantic & Accessible Multi-Page Portfolio Website

A multi-page personal portfolio website built with strict modern semantic HTML5 standards, WAI-ARIA 1.2 assistive technology support, WCAG 2.1 Level AA color contrast and keyboard accessibility, and technical SEO best practices.

## Project Structure

- `index.html` — Home page (hero, engineering standards, featured case studies, availability callout)
- `about.html` — Profile page (biography, philosophy quote, career timeline, skills matrix, credentials)
- `projects.html` — Filterable case studies with ARIA live status updates and native `<details>` disclosures
- `contact.html` — Fully keyboard- and tab-navigable contact form with accessible validation summary and live confirmation
- `assets/css/styles.css` — Responsive, WCAG AA/AAA contrast-checked design tokens, dark mode, forced-colors, and reduced-motion rules
- `assets/js/main.js` — Progressive enhancement for responsive navigation, theme switching, project filtering, and form validation
- `assets/images/` — Local SVG graphics with explicit dimensions and descriptive `alt` text
- `robots.txt` & `sitemap.xml` — Search engine crawlability and sitemap directives

## Semantic HTML5 & Accessibility Highlights

- **Landmark Architecture**: Consistent `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, and `<footer>` elements on every page, paired with skip-to-content navigation (`#main-content`).
- **Heading Hierarchy**: Strictly sequential `<h1>` → `<h2>` → `<h3>` outlines with exactly one `<h1>` per page.
- **ARIA Support**:
  - `aria-label` and `aria-labelledby` on navigation and section landmarks
  - `aria-current="page"` on active navigation links and breadcrumbs
  - `aria-expanded` & `aria-controls` on the responsive menu button (supports `Escape` key closing)
  - `aria-pressed` on the theme switcher and project filter controls
  - `role="status"` + `aria-live="polite"` for filter counts and form confirmation
  - `role="alert"` error summary with focus management and jump links to invalid fields (`aria-invalid="true"`, `aria-describedby`)
- **Keyboard & Tap Targets**: Unmistakable `:focus-visible` outlines (`3px`), logical DOM tab order, and minimum `44px` interactive target sizing.

## SEO Highlights

- Unique `<title>` and `<meta name="description">` per page
- Open Graph (`og:*`), Twitter Card, and Schema.org `application/ld+json` structured data
- Descriptive link text across all internal navigation and project cards
- Explicit `width` and `height` on all images to prevent layout shift (CLS)
- Valid `robots.txt` and `sitemap.xml`

## Preview Locally

Serve the project directory with any static HTTP server:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080/index.html` in Chrome, Edge, or Firefox and run DevTools Lighthouse (**Accessibility** and **SEO** audits).
