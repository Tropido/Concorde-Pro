# Prompt 3: Fix loading and layout issues, switch to English, tell the Tunisia → Qatar story

Paste everything below the line into Claude Code (or any coding agent) opened at the root of this repository
(`Tropido/Concorde-Pro`). It continues the work of `prompts/01-build-website-claude-code.md`; keep every design rule from
that prompt (Elite Hire style, Argesta/Syne look, square corners, GSAP/Splide/GLightbox motion).

---

## Context

The Concorde Events website (Astro, static, trilingual) is built and looks right overall, but the client reported:

1. **Images and the top of the landing page load only halfway.** The hero strip at the top of the home page (the
   scrolling row of tall photos that reads as a video) looks cut or half-filled, and some other images appear
   partially loaded.
2. **Some fonts don't load**, and **the button/link in the footer area doesn't render properly**.
3. **The sections just before the footer are not straight**: misaligned edges, uneven widths or a jump in the layout.
4. The site must become **English first**.
5. The site must tell the story of how **Concorde Events grew from national Tunisian events to international events**,
   and that it now operates in **Tunisia and Qatar**.

Work through the four parts below in order. Don't redesign what already works.

## Part 1: Find the real causes before fixing anything

Run the production build (`npm run build && npm run preview`) and open it in a real browser (Playwright/Chrome) at
1440px, 768px and 390px wide. For the home page, collection, a product page, about and contact:

- Take full-page screenshots, plus one screenshot of each section as it enters the viewport (scroll slowly, wait for
  animations to finish).
- Record the browser console errors and every failed or 404 network request (fonts, images, CSS, JS).
- Write a short diagnosis list (cause → file → fix) before changing code.

These are the suspected causes found in a code review. **Verify each one; don't assume.**

| Symptom | Suspected cause | Where |
| --- | --- | --- |
| Hero strip half-filled | The strip has `data-parallax`; a ±6% y-translate on a strip that is exactly 100% of the hero height exposes an empty band at the top or bottom. | `HeroStrip.astro`, `scripts/motion.ts` |
| Hero strip half-filled | Splide CSS is pulled in with `<style is:global>@import '@splidejs/splide/css/core';</style>` inside `<body>` in `BaseLayout.astro`. Check it actually reaches the built CSS. If not, the track and clones are unstyled and the auto-scroll loop shows gaps. | `BaseLayout.astro` |
| Hero strip half-filled | The `<Picture>` `sizes="(max-width: 768px) 75vw, 38vw"` and `widths={[520, 780, 1080]}` are too small for slides that are 100svh tall at 3:4 (≈ 810px wide on a 1080px-tall screen, 1600px+ on 2× screens), so the browser shows blurry or low-res crops. | `HeroStrip.astro` |
| Images half revealed | The GSAP clip-path reveal (`inset(100% 0 0 0)` → `inset(0)`) can stay stuck partway when ScrollTrigger is killed or re-created on Astro View Transition page swaps, or when the image loads after the trigger fires. | `scripts/motion.ts` |
| Fonts not loading | `tokens.css` declares `@font-face` for `/fonts/argesta-hairline.woff2` and `/fonts/argesta-hairline-italic.woff2`, but `public/fonts/` does not exist, so these 404 on every page. Also check that every weight/style used in CSS (e.g. display 400 or italic 400) actually has a matching font file loaded, so the browser does not fake bold or italic. | `styles/tokens.css`, `BaseLayout.astro` |
| Footer button broken | Check the footer and the section above it (newsletter button, sticky "selection" banner, language switcher, final CTA link) for a missing font, unstyled `<button>`, or a z-index/overlap issue. | `Footer.astro`, `NewsletterBand.astro`, `StickyBanner.astro`, `LanguageSwitcher.astro` |
| Layout before footer not straight | `StickyBanner` switches to `position: relative` (`.is-unstick`) when the footer arrives, so it drops into the page flow and pushes or shifts the sections above the footer. Also check the final CTA, newsletter and pro band all use the same `.container` width and side padding. | `StickyBanner.astro`, `HomeView.astro`, `NewsletterBand.astro` |

## Part 2: Fix it, properly

- **Hero strip:** make it fully cover the hero at every width with no gaps or empty bands. Over-size the strip by the
  parallax distance (or remove parallax on the strip), give each slide the right image size (`widths` up to at least
  1600, `sizes` matching the real slide width), load the first 3 slides eagerly with `fetchpriority="high"` on the first,
  and show a `--night` background with a soft fade-in so nothing ever looks half-loaded. The auto-scroll must be seamless
  (no jump at the loop point), pause on hover, and stop under reduced motion.
- **Splide and GLightbox CSS:** import them the standard way (in the frontmatter or in a CSS file Vite bundles), never
  through an `@import` inside a body `<style>`.
- **Image reveals:** make every reveal finish at 100% even if the image loads late or the user navigates with View
  Transitions. Run `ScrollTrigger.refresh()` after images load, and kill/re-create triggers cleanly on `astro:before-swap`
  and `astro:page-load`. If JS fails, every image must simply be visible.
- **Fonts:**
  - Remove the Argesta `@font-face` rules unless the licensed `.woff2` files are actually added to `public/fonts/`.
    Leave a clear `TODO(font)` in `tokens.css` that says where to drop the files and how to re-enable them.
  - Use self-hosted **Cormorant Garamond** for the display face. Load exactly the weights and styles the CSS uses, and
    set `font-synthesis: none`.
  - Use self-hosted **Syne** for text.
  - Preload the two fonts used above the fold.
  - Load the Arabic fonts only on `/ar` pages.
  - Verify in the browser (`document.fonts`) that every face used on the page reports `loaded`.
- **Footer:** every link and button renders in the right font and colour, is aligned to the grid, and has hover and focus
  states. The footer must not use thin border lines (design rule: no hairline rules); separate areas with space instead.
- **Sections before the footer:** one container width and one side padding for the pro band, newsletter, final CTA and
  footer. Left edges line up, nothing jumps when the sticky banner un-sticks. Keep the banner `position: fixed` and fade
  or slide it out as the footer enters, and reserve its height with page padding so it never covers content.
- **Check every other image** on the site the same way (categories, styles, services, products, projects): correct
  `sizes`/`widths`, explicit width and height (no layout shift), lazy below the fold.

## Part 3: Make the site English first

- Set **English as the default locale with no prefix** (`/`). French moves to `/fr/...`, Arabic stays at `/ar/...` (RTL).
  Update `astro.config.mjs` i18n and sitemap, `hreflang` (`x-default` → English), `getHtmlLang`, the language switcher
  order (EN · FR · ع) and all `localizePath` helpers.
- **Switch the URLs to English slugs** for every locale, with a single route map in one file:
  `/about`, `/collection`, `/collection/[category]`, `/product/[slug]`, `/our-work` (was réalisations),
  `/our-work/[slug]`, `/services`, `/services/[slug]`, `/professionals`, `/faq`, `/contact`, `/my-selection`,
  `/legal-notice`, `/privacy`.
- **Add permanent 301 redirects** in `vercel.json` from every old French URL (`/a-propos`, `/produit/*`,
  `/realisations/*`, `/professionnels`, `/ma-selection`, `/mentions-legales`, `/confidentialite`) to the new English
  pages, so no old link breaks.
- **Rewrite the English copy** so it reads as native, premium English (not a translation): headlines, buttons, product
  names, alt text, meta titles and descriptions, JSON-LD.
  - Keep the italic-word headline style.
  - Product slugs become English too (e.g. `napoleon-chair-gold`), with the French slug redirected.
  - French and Arabic stay complete and are updated to match the new English content, including the new story below.

## Part 4: The story, from Tunisia to international, now Tunisia and Qatar

Concorde Events started by dressing national events across Tunisia (weddings, private receptions, corporate events) and
has grown into an international event furniture and design house. **It now operates in Tunisia and Qatar.** Bring that
story into the site:

- **Hero:**
  - Kicker becomes "EVENT FURNITURE & DESIGN · TUNISIA & QATAR".
  - Headline example: "Luxury event furniture *& design*, from *Tunisia* to the world".
  - Keep the headline to 2–3 lines.
- **New home section "From Tunisia to the world"** (after the first split-screen):
  - A short editorial timeline with 3 or 4 milestones: the beginnings in Tunisia, national events across the country,
    the first international projects, opening in Qatar. Show it as a horizontal scroll-linked timeline or a sticky split
    (one side image, the other side milestones appearing on scroll), in the existing style.
  - **Do not invent years, numbers or client names.** Use clear placeholders like `[YEAR]` and `[NUMBER] events` in a
    single data file (`src/content/story.json`), all marked `TODO: confirm with client`.
- **New home section "Where we work"**: two side-by-side panels, **Tunisia** and **Qatar**. Each has a landscape image,
  the city (Tunis / Doha, placeholders), the services available there, a phone/WhatsApp link and "Request a quote in
  Tunisia / in Qatar".
- **About page:** a full "Our story" section built from the same `story.json`, plus a short "Why international clients
  trust us" paragraph about consistent quality, our own stock and installation team, and bilingual service. Don't add
  invented proof or testimonials.
- **Contact and quote forms:**
  - Add a required "Country of the event" field (Tunisia / Qatar / Other) that routes the request to the right email and
    WhatsApp number.
  - `src/config/site.ts` gets one contact block per country (phone, WhatsApp, email, address, hours), all placeholders
    marked `TODO: confirm with client`.
- **Footer:** show both offices (Tunisia · Qatar) side by side.
- **SEO:** `LocalBusiness` JSON-LD with `areaServed: ["TN", "QA"]` and one `PostalAddress` per office. Update meta
  descriptions to mention Tunisia and Qatar. Add `en-QA` / `ar-QA` alternates only if you create separate Qatar pages
  (not required).
- **Images:** reuse the existing landscapes for Tunisia. For Qatar, add two atmosphere images (Doha skyline at blue hour
  behind a luxury terrace reception; a desert majlis-style lounge at sunset near Doha) using the shared style block in
  `prompts/02-image-generation.md`. Save them as `src/assets/images/land-qatar-01.jpg` and `land-qatar-02.jpg`. If no
  image tool is available, use the closest existing landscape and leave a `TODO(image)` comment.
  - Never caption a generated image as a real Concorde event.

## Checks before you finish

1. `npm run build` passes with no errors or warnings you introduced.
2. In the browser at 1440, 768 and 390px, in EN, FR and AR (RTL), with normal and reduced motion:
   - the hero strip is fully covered and loops seamlessly;
   - every image is fully visible after scrolling past it;
   - there are no 404s and no console errors;
   - `document.fonts` shows every used face loaded;
   - the footer buttons and links render correctly;
   - the sections before the footer line up on the same edges;
   - nothing jumps when the sticky banner leaves.
3. Old French URLs redirect to the new English pages (test a few with the preview server and `vercel.json`).
4. Lighthouse mobile ≥ 90 for Performance, Accessibility, Best Practices and SEO on the home page.
5. Save before/after screenshots of the hero, the section before the footer and the footer in `docs/qa/`
   (not in `public/`).

## Git

- Commit in small, clear commits (fixes, i18n switch, story content, Qatar) and push to `origin main`
  (`https://github.com/Tropido/Concorde-Pro.git`).
- Don't commit `dist/`, `.astro/`, `node_modules/` or any `.env` file.
- End with a short report: each issue, its cause and its fix; the new URL map; every placeholder the client must confirm
  (story years and numbers, Qatar and Tunisia contacts, fonts licence, images to replace with real photos).
