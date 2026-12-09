# Prompt 1: Build the Concorde Events website (for Claude Code or any coding agent)

Copy everything below the line into Claude Code, opened in the root of this repository (`Tropido/Concorde-Pro`).
Before you run it: generate the images with `prompts/02-image-generation.md` and put them in `public/images/` using the
file names listed there. If you have the Argesta font files, put them in `public/fonts/` (see "Typography").

---

## Role and goal

You are a senior front-end engineer and art director. Build the production website of **Concorde Events**, a
Tunisian event furniture rental and event design company, in this repository. The site must feel **super luxury,
editorial and calm**, like a high-end interiors magazine, and must closely follow the design language, typography,
motion and transitions of the reference site **https://www.elitefurniturehire.com/** (Elite Hire, London).

Take the *style* from the reference. Do not copy its text, its images, its logo or its font files. Never download
assets from elitefurniturehire.com. All copy is original and written for Concorde Events.

The site has three jobs, in this order:
1. Present Concorde Events as a premium partner for weddings, private receptions and corporate events in Tunisia.
2. Showcase the furniture collection and the company's past work (réalisations).
3. Turn visitors into quote requests (particuliers and professionnels). There are **no public prices and no
   checkout**: visitors build a selection ("Ma sélection") and send a quote request, like Elite Hire's "Enquire Now".

## Reference analysis (measured on the live site; reproduce this feel)

- **Platform feel:** a custom WordPress theme. Square corners everywhere (border-radius 0), no shadows, no gradients
  except a dark scrim on hero photos, lots of large photography, very small uppercase navigation.
- **Typography:** two faces only.
  - Display: **Argesta Hairline** (regular + italic), a hairline high-contrast serif. Used for all large headings at
    weight 400, letter-spacing **-0.025em**, line-height **1.0**. Headlines mix roman and *italic* words in the same
    line (e.g. "Furniture hire *& prop rental* for *events, weddings,* film & photography").
  - Text: **Syne** (variable). Body at ~15.5–16px, weight 500, letter-spacing about -0.025em. Navigation at 11px,
    weight 500, **uppercase**, letter-spacing 0.075em. Small kicker line above the hero headline in Syne 18px
    uppercase, letter-spacing 0.075em. Buttons are text links in Syne uppercase with a thin arrow ("SHOP NOW →").
- **Colours:**
  - `--ink: #252318` (deep olive-black: text, dark sections, footer)
  - `--paper: #F3F0EA` (warm ivory: page sections, product backdrops)
  - `--stone: #EAE9E8` (newsletter / secondary sections)
  - `--white: #FFFFFF`
  - `--muted: #92908A` (secondary text only)
  - `--night: #1A1818` (overlays, lightbox)
  - Photos supply the rest of the colour: olive, terracotta and plum velvets, brass, candlelight.
- **Layout patterns used on the home page:**
  1. **Hero:** full viewport height. A horizontal strip of tall 3:4 photographs side by side (Splide, `type: 'loop'`,
     `autoWidth`, `gap: 25px`, `fixedHeight: 100%`), with a dark scrim. Centred over it: the small uppercase kicker,
     then a 2–3 line hairline-serif headline in white mixing italic words, then a text link with an arrow.
     Transparent header on top of the hero, logo left, small uppercase links right.
  2. **Split-screen product highlight:** half photograph, half text block on ivory.
  3. **Split-screen collection highlight:** left half is one big photograph with the category title in large serif
     and "VIEW COLLECTION →" at the bottom-left, in white. Right half on white: heading "Our Collection" and a 4×2 grid
     of small square thumbnails captioned "01 — Seating", "02 — Cushions" … **Hovering a thumbnail swaps the big
     image**: a GSAP timeline flashes a dark overlay to opacity 0.8 in 0.2s and back to 0 in 0.2s, while the big
     title fades out and moves down 25px, then fades back in with the new title, image and link.
  4. **Dark text module** on `--ink`: one large serif statement and a short paragraph ("Working with us is…").
  5. A second collection highlight for **Styles & Inspiration** (same component, different content).
  6. **Newsletter band** on `--stone`.
  7. **Footer** on `--ink` with white text; a sticky enquiry banner that un-sticks when the footer enters
     (ScrollTrigger `toggleClass`).
- **Product page:** Splide `type: 'fade'` main carousel synced with a thumbnail carousel (fixed width 160px, 100px
  under 980px) used as navigation, and GLightbox (fade open/close, loop) for full-screen viewing. Lightbox slide
  changes keep the carousels in sync.
- **Micro-interactions:** links fade to opacity 0.8 in 0.2s on hover; images in grids scale to 1.03 over 0.4s on hover;
  accordion FAQ with a plus/minus icon (0.35s); category filter chips scroll sideways by mouse drag.
- **Libraries:** GSAP 3 + ScrollTrigger, Splide 4, GLightbox.

## Tech stack

- **Astro** (latest stable), TypeScript, static output (`output: 'static'`), deployable to Vercel or Netlify.
- Plain CSS with custom properties (no Tailwind), one global `src/styles/tokens.css` + component-scoped styles.
- **GSAP + ScrollTrigger**, **Splide 4** + `@splidejs/splide-extension-auto-scroll`, **GLightbox**, **Lenis** for smooth
  scrolling (synced to ScrollTrigger). Load them only on pages that need them.
- Astro **View Transitions** (`<ClientRouter />`) for page-to-page fades; re-initialise GSAP/Splide on `astro:page-load`
  and clean them up on `astro:before-swap` so nothing leaks between pages.
- Images through `astro:assets` (`<Picture>` with AVIF + WebP, explicit width/height, `loading="lazy"` except the hero).
- Content in **Astro content collections** with Zod schemas: `products`, `categories`, `styles`, `services`, `projects`
  (réalisations), `faq`.
- No backend. The quote form posts to a configurable endpoint (`PUBLIC_FORM_ENDPOINT`, e.g. Formspree or a Supabase
  edge function) and always offers a WhatsApp fallback (`https://wa.me/<number>?text=<encoded message>`).

## Typography (exact)

- Put font files in `public/fonts/` and declare them with `@font-face` + `font-display: swap`; preload the two files
  used above the fold.
- Display: `"Argesta"` (regular + italic) from Atipo Foundry. **Check the licence for commercial web use before
  launch.** If `public/fonts/argesta-hairline.woff2` is missing, fall back to **Cormorant Garamond 300 / 300 italic**
  (self-hosted via `@fontsource/cormorant-garamond`), and leave a `TODO(font)` comment in `tokens.css`.
- Text: **Syne** variable (`@fontsource-variable/syne`, OFL licence).
- Arabic (`/ar`): display **Amiri**, text **IBM Plex Sans Arabic** (both via @fontsource), never faux-bold or letter-spaced.
- Fluid scale (clamp), five steps only:
  - `--fs-nav: 11px` (uppercase, 0.075em, weight 500)
  - `--fs-body: clamp(15px, 0.9rem + 0.2vw, 17px)` (weight 500, line-height 1.45)
  - `--fs-kicker: clamp(14px, 0.8rem + 0.4vw, 18px)` (uppercase, 0.075em)
  - `--fs-h2: clamp(36px, 2rem + 2.4vw, 60px)` (display, -0.025em, line-height 1.0)
  - `--fs-hero: clamp(44px, 2.2rem + 3.6vw, 84px)` (display, -0.025em, line-height 1.0)
- Headlines use a `<em>` for the italic words; style `em` in headings as the display italic, never as bold.

## Brand

- Name: **Concorde Events**. Wordmark: "CONCORDE EVENTS" in the display face, uppercase, letter-spacing 0.12em, as an
  inline SVG/text component (replaceable by the real logo later: `src/components/Logo.astro`).
- Tone: confident, warm, precise. French first. Short sentences. No superlatives we can't prove.
- All contact details live in `src/config/site.ts` as clear placeholders: phone, WhatsApp number, email, address,
  Instagram, Facebook, opening hours, Google Maps link. Mark each with `// TODO: confirm with client`.

## Languages and routing

- Astro i18n: `fr` (default, no prefix), `en` (`/en/...`), `ar` (`/ar/...`, `dir="rtl"`, `lang="ar"`).
- All UI strings in `src/i18n/{fr,en,ar}.json`; content collections carry `fr`, `en`, `ar` fields.
- Use CSS logical properties (`margin-inline-start`, `inset-inline-end`, …) so RTL works without separate stylesheets;
  mirror arrows in RTL; keep the hero strip and carousels direction-aware (Splide `direction: 'rtl'`).
- Language switcher in the header (FR · EN · ع), keeping the current page.

## Pages and sections

### `/` Home
1. **Hero:** auto-scrolling strip of 6 tall photos (`hero-01…06`), very slow (Splide AutoScroll speed ~0.3, pause on
   hover, stop under reduced motion), dark scrim `rgba(26,24,24,0.35)`. Kicker: "MOBILIER & SCÉNOGRAPHIE D'ÉVÉNEMENTS EN
   TUNISIE". Headline (2–3 lines, centred, white): "Location de mobilier *& scénographie* pour *mariages, réceptions* et
   événements d'entreprise". Link: "DÉCOUVRIR LA COLLECTION →".
2. **"Nous faisons les choses autrement"** split-screen: landscape photo `land-01` + text about being a partner from the
   first idea to the last chair collected, with "EN SAVOIR PLUS →" to `/a-propos`.
3. **Product highlight** split-screen (one signature piece, e.g. "Le fauteuil Médaillon"), photo `cat-seating-big`.
4. **"Notre collection"** collection-highlight component (8 categories, thumbnails `cat-*-thumb`, big images
   `cat-*-big`), exact hover-swap animation described above. Categories: Assises, Canapés & salons, Tables, Linge de
   table, Art de la table, Luminaires, Décor & accessoires, Poufs & tapis.
5. **Dark statement module:** "Louer plutôt qu'acheter, *c'est choisir* l'exceptionnel à chaque événement." + short
   paragraph + "COMMENCER MA SÉLECTION →".
6. **Services** ("Nos services"): an editorial list, not cards. Each row: large serif service name, one sentence, a
   landscape photo revealed on hover (desktop) or shown inline (mobile). Services: Location de mobilier · Design &
   scénographie d'événement · Livraison, installation & reprise · Sur-mesure & personnalisation · Accompagnement des
   professionnels (wedding planners, hôtels, agences, entreprises).
7. **"Styles & inspiration"** second collection-highlight: Royal doré, Bohème chic, Blanc minimal, Oriental moderne,
   Jardin méditerranéen, Gala d'entreprise, Nuit de henné, Bord de mer (images `style-*`).
8. **Réalisations** teaser: horizontal drag carousel (Splide, `autoWidth`, mixed 3:4 and 3:2 images) of 6 projects
   with title + place + date, "VOIR TOUTES LES RÉALISATIONS →".
9. **"Comment ça marche"**: 4 steps in a Splide slider that becomes a 4-column grid above 980px (same breakpoints as the
   reference `process-slider`): Choisissez vos pièces → Recevez votre devis → Nous livrons et installons → Nous
   reprenons tout après l'événement.
10. **Espace professionnels** band on `--ink`: why pros work with Concorde (volume, reliability, installation team,
    dedicated contact) + "DEVENIR PARTENAIRE →" to `/professionnels`.
11. **Newsletter** band on `--stone` (email field + button; posts to the same endpoint, tagged `newsletter`).
12. **Final CTA:** large serif "Parlons de *votre événement*" + "DEMANDER UN DEVIS →".
13. **Footer** on `--ink`: links, contact, Instagram, legal, language switcher, and the wordmark set very large across
    the full width at the bottom. Sticky "Ma sélection (n) · Demander un devis" banner above it that un-sticks at the
    footer.

### `/collection` and `/collection/[categorie]`
- Header band with big serif title and short intro.
- Filter chips (categories, styles, colour/finish) as a horizontal row that scrolls by mouse drag and touch; filtering is
  client-side with URL query params (`?categorie=assises&style=boheme`).
- Grid: 4 columns desktop, 2 tablet, 2 phone; square 1:1 images on `--paper`, name in Syne, finish/variant count, and a
  quiet "+ AJOUTER" link. Image hover: scale 1.03, 0.4s. No prices.

### `/produit/[slug]`
- Left: Splide fade gallery + thumbnails + GLightbox (exactly as in the reference). Right: name (display serif),
  category, description, dimensions, finishes (swatches), quantity available, "Ajouter à ma sélection" (choose quantity
  and finish), "Demander un devis pour cette pièce". Below: "Se marie avec" (related pieces) and "Vu dans" (projects that
  used it).

### `/realisations` and `/realisations/[slug]`
- Grid of projects with mixed ratios; case study page: hero landscape photo, facts (type, lieu, invités, date), story in
  3 short parts, full gallery with GLightbox, list of pieces used linking to product pages.
- **Use only real photos of Concorde Events' own events here.** Until they exist, show 2 clearly marked placeholder
  projects in development builds only (`import.meta.env.DEV`).

### `/services` and `/services/[slug]`
- One page per service with a landscape hero, what is included, how it works, related réalisations, CTA.

### `/professionnels`
- For wedding planners, hotels, venues, agencies and companies: benefits, how the partnership works, volume capacity,
  pro quote form (company, role, event type, dates, number of guests, venue, budget range, message).

### `/a-propos`, `/faq`, `/contact`, `/ma-selection`, legal pages
- About: story, values, the team (no faces required), warehouse/workshop.
- FAQ: accordion (delivery zones, lead time, minimum order, damages/breakage, deposit, installation, customisation).
  Write sensible draft answers and mark every one `TODO: confirm with client`.
- Contact: form (nom, téléphone, email, type d'événement, date with a date picker, lieu, nombre d'invités, message,
  selected pieces auto-filled) + WhatsApp button + map link.
- Ma sélection: the quote list (localStorage, wrapped in try/catch), quantities editable, sends the request through the
  form endpoint, and builds the WhatsApp message as a fallback.
- Mentions légales, Politique de confidentialité, cookie banner with "Accepter" / "Refuser" (no tracking before consent).

## Motion and transitions (required, all GSAP unless stated)

- **Page load:** header fades in (0.6s); hero kicker, headline lines and link rise 24px with opacity, stagger 0.08s,
  `power3.out`; hero strip starts its slow auto-scroll after the text has landed.
- **Page transitions:** Astro View Transitions cross-fade (0.35s) + the incoming page's hero headline re-runs its
  entrance.
- **Scroll reveals:** for every section, heading → text → image, each rising 24px with opacity, stagger 0.08s, triggered
  once at `top 80%`. Never leave content hidden if JS fails (start visible, add a `js` class on `<html>` to enable).
- **Image reveal:** large photos reveal with a `clip-path: inset(100% 0 0 0)` → `inset(0)` over 1.1s `expo.out`, with the
  image scaling from 1.08 to 1.
- **Parallax:** hero strip and split-screen photos drift (y ±6%) with `scrub: true`.
- **Collection-highlight hover swap:** exactly the timeline described in the reference analysis.
- **Header:** transparent over the hero, turns `--paper` with `--ink` text after 80px of scroll; hides on scroll down and
  shows on scroll up. Full-screen menu on mobile with links rising in a stagger.
- **Micro-interactions:** link hover opacity 0.8 (0.2s), arrow nudges 4px on hover, image hover scale 1.03 (0.4s),
  accordion 0.35s, buttons have visible focus rings.
- **Lenis** smooth scroll (`lerp: 0.1`), disabled on touch devices and under reduced motion.
- **`prefers-reduced-motion: reduce`:** no auto-scroll, no parallax, no clip reveals; content simply appears.

## Images

- Use the files named in `prompts/02-image-generation.md` from `public/images/` (or `src/assets/images/` if you move
  them for `astro:assets`). Keep the same ratios: hero 3:4, landscapes 3:2 or 16:9, category thumbnails 1:1, category
  big images 3:4, product shots 1:1 on ivory.
- Every image needs French `alt` text describing what is shown.
- Create `src/data/sample-products.ts` with 24 sample products across the 8 categories (e.g. Chaise Napoléon dorée,
  Chaise fantôme, Fauteuil Médaillon, Canapé Chesterfield velours, Table impériale en bois, Table ronde 180 cm,
  Mange-debout, Nappe en lin, Assiette de présentation dorée, Verre à pied cristal, Candélabre laiton, Lustre en
  cristal, Lanterne en laiton, Arche florale, Pouf en cuir, Tapis berbère…). Flag them all `sample: true` so they can
  be replaced by the real catalogue.

## SEO, performance, accessibility

- Per-page `<title>`, meta description, canonical, `hreflang` alternates for fr/en/ar, Open Graph image (`og-default`),
  `LocalBusiness` + `Product` JSON-LD, `sitemap.xml` (@astrojs/sitemap), `robots.txt`.
- Lighthouse ≥ 90 on Performance, Accessibility, Best Practices and SEO (mobile). No layout shift from fonts or images.
- WCAG AA contrast (white on photos always has a scrim), keyboard navigation for menus, carousels, lightbox and
  accordion, `aria-live` update when an item is added to the selection.

## Project structure

```
src/
  components/   Header, Footer, Logo, HeroStrip, SplitScreen, CollectionHighlight, ServiceList,
                ProcessSlider, ProjectCarousel, ProductCard, ProductGallery, SelectionDrawer,
                QuoteForm, Accordion, LanguageSwitcher, StickyBanner
  layouts/      BaseLayout.astro (fonts, tokens, ClientRouter, Lenis/GSAP bootstrap)
  pages/        fr at root, en/ and ar/ mirrors (or dynamic [lang] routing)
  content/      products, categories, styles, services, projects, faq
  i18n/         fr.json, en.json, ar.json + helpers
  scripts/      motion.ts (all GSAP), selection.ts (localStorage), carousels.ts
  styles/       tokens.css, global.css
  config/       site.ts
public/fonts, public/images
```

## How to work

1. Read this whole prompt, then propose the file plan in a few lines and start immediately.
2. Build in this order: tokens + fonts + layout → header/footer → home page section by section → collection + product →
   selection + quote form → réalisations, services, pro, about, FAQ, contact → i18n (en, ar/RTL) → SEO → motion polish.
3. After each major step run `npm run build` and fix every error and warning.
4. Check the pages in a browser at 1440px, 768px and 390px wide, in French and Arabic, and with reduced motion on.
   Compare side by side with elitefurniturehire.com: the typography, spacing, hover swap and carousels must feel the
   same.
5. Commit in small logical commits with clear messages and push to `origin main`
   (`https://github.com/Tropido/Concorde-Pro.git`). Never commit `.env` files or secrets.
6. Finish with a short report: what was built, what is placeholder (contacts, sample products, FAQ answers, fonts if the
   fallback is in use, images), and the exact steps to deploy on Vercel.

## Definition of done

- `npm run build` passes with no errors; the site runs with `npm run preview`.
- Home, collection, product, réalisations, services, professionnels, à propos, FAQ, contact and ma sélection exist in
  FR, EN and AR (RTL correct).
- Fonts, colours, hero strip, collection hover swap, product fade gallery + lightbox, sticky banner and scroll reveals
  match the reference's feel.
- Quote requests work through the form endpoint and WhatsApp fallback, with the selected pieces included.
- Everything is pushed to `main`.
