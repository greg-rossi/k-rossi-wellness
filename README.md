# K Rossi Wellness

Marketing website for K Rossi Wellness — birth & postpartum doula services in
Austin and Dallas–Fort Worth, TX.

This is a fully static site: plain HTML, CSS, and vanilla JavaScript. No
framework, no build step, no external services. It was migrated from a
Base44-generated React app; the design and content are a 1:1 replication.

## Structure

```
index.html      The whole site (single page)
css/styles.css  All styling, including shimmer/glow effects and animations
js/main.js      Nav behavior, scroll-reveal animations, contact form handling
images/         All images, self-hosted
favicon.svg
robots.txt
sitemap.xml
```

## Run locally

No install needed. Either open `index.html` directly, or serve the folder so
absolute paths (`/css/...`, `/images/...`) resolve:

```
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Contact form

The form has no backend yet. Behavior is controlled by `FORM_ENDPOINT` at the
top of `js/main.js`:

- **Empty (current default):** submitting opens the visitor's email app with a
  pre-filled message to `hello@krossiwellness.com`.
- **Set to a form endpoint URL** (e.g. [Formspree](https://formspree.io),
  [Basin](https://usebasin.com), or your own API): the inquiry is POSTed there
  as JSON with fields `name`, `email`, `service_interest`, `due_date`,
  `message`.

## SEO

Already in place:

- Semantic HTML with a single `h1` and proper heading hierarchy
- Title + meta description targeting "birth & postpartum doula Austin /
  Dallas–Fort Worth"
- Open Graph and Twitter card tags
- JSON-LD `ProfessionalService` structured data (services, areas served)
- `sitemap.xml` and `robots.txt`
- Self-hosted images with alt text, width/height (no layout shift), and lazy
  loading below the fold

Before launch:

1. **Domain** — the canonical URL, sitemap, robots.txt, and Open Graph tags all
   assume `https://krossiwellness.com`. Search & replace if the domain differs.
2. Submit the sitemap in [Google Search Console](https://search.google.com/search-console).
3. Consider a Google Business Profile for local-search ranking — for a local
   service business it matters as much as the website itself.

## Hosting

Any static host works: GitHub Pages, Cloudflare Pages, Netlify, Vercel, etc.
For GitHub Pages: repo Settings → Pages → deploy from the `main` branch root.
(For a custom domain, add a `CNAME` file and configure DNS.)

## Notes from the migration

- A testimonials section exists in the original app but was commented out
  there, so it isn't included here. The content is preserved in the old repo
  (`src/components/Testimonials.jsx`) if you want it back.
- The hero background image was previously hosted on Base44's storage; it and
  the Unsplash photos are now self-hosted in `images/`.
