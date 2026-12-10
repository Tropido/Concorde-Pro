# Prompt 4: Soft-luxury redesign, hero video, generated media, refined footer, fully responsive

Paste everything below the line into Claude Code (or any coding agent) opened at the root of this repository
(`Tropido/Concorde-Pro`), after running `git pull`. It **refines the existing site** (live at
https://concorde-pro.vercel.app/). Don't rebuild from scratch: keep the Astro structure, content collections, EN-first
routing, FR/AR translations, the Tunisia → Qatar story, the selection/quote flow and the redirects.

Before you start:
- Add `GEMINI_API_KEY=...` to `.env.local` (never commit it).
- Make sure `ffmpeg` is installed.

---

## 1. Goal

Move Concorde Events from "dark editorial" to **soft, calm, international luxury**, in the spirit of two reference sites
the client loves:

- **Angelo Cappellini**: https://angelocappellini.com/en/
- **Vesta Home**: https://vestahome.com/

What the client wants, in their words:
- You land on a **full-screen landscape video with an overlay**.
- **Smooth scrolling.**
- A **menu set in a super-luxury font.**
- **Chic, luxurious images.**
- Beautiful writing about **what the company does, its services and where it came from, with its partners.**
- A **furniture rental** area with beautiful images of **their work over the years.**
- A **white / soft palette** that can **move between light and dark** as you scroll.
- Smaller, more refined **footer text**.
- A layout that **doesn't feel boxy**.
- **Excellent on mobile and tablet.**

Take the *style* of the references only. Never copy their text, images, logos or video, and never download their files.

## 2. What the references do (measured in the browser; reproduce the feel)

### Angelo Cappellini
- **Hero:** full-viewport landscape video (`<video autoplay muted loop playsinline>`, WebM, `object-fit: cover`),
  warm sepia grade, darkened so white type reads.
- **Header:** transparent over the video, with a hamburger at the far left, a centred crest/monogram logo, and the
  language switcher (IT · EN) plus an account icon at the right.
- **Typography:**
  - H1 in **EB Garamond** 400 (≈41px on a 1024px viewport, larger on desktop), sentence case, sitting at the
    bottom-left of the hero.
  - Above it, a kicker in **Karla** 12px, uppercase, letter-spacing **0.3em**, in pale gold `#E6D3AE`
    ("CABIATE · BRIANZA · SINCE 1886").
  - Below it, a text button in Karla 12px uppercase, letter-spacing 0.2em, with an arrow.
- **Palette:**
  - ivory `#F6F2EA`
  - sand `#ECE5D8`
  - linen `#E4DCCD`
  - espresso `#1C1A17`
  - umber `#2E2923`
  - bronze `#5C4630`
  - pale gold `#E6D3AE`
- **Page story:**
  1. Product categories as 4 columns: image, serif title, two lines of text and a tracked "DISCOVER →" link.
     No boxes, no borders.
  2. "Same hands, a contemporary language".
  3. Great European styles.
  4. Heritage ("a historic manufacturer").
  5. Contract projects.
  6. Outlet.
  7. Press & exhibitions.
  8. FAQ.
  9. Request information form.
  10. Footer opening with a serif tagline ("Masters of classic furniture since 1886").

### Vesta Home
- **Header:** warm cream bar `#F9F5F1`, small uppercase utility links top-left (Contact · Our work · Developers ·
  Trade · Blog), the wordmark centred in a spaced serif, and the main nav centred below it with dropdowns. The nav is
  Lato 14px uppercase, letter-spacing 0.05em: Staging · Interior Design · Furniture Rental · Shop our homes.
- **Headings:** **Tenor Sans** uppercase (≈29–33px). Body: **Lato** 14.5px.
- **Hero:** a fade slideshow (4s per slide) with a short serif statement over the photo.
- **Page story:**
  1. Intro statement ("A luxury staging, interior design + furniture studio").
  2. A row of key figures.
  3. A full-width "Find your design style" band.
  4. Journal.
  5. FAQ.
  6. Footer in charcoal `#343434` with cream text at 70% opacity.

## 3. Current site: what to fix (measured on https://concorde-pro.vercel.app/)

- **Palette:** too dark overall. Hero `#1A1818`, three `#252318` sections, an 928px-tall dark footer.
- **Hero:** a scrolling image strip, not a video.
- **Fonts:** Cormorant Garamond 300 + Syne. Syne reads quirky rather than luxurious, and the menu has no luxury
  presence.
- **Footer:** too big. At 1024px wide it is **928px tall**, and its 4 columns stack into a long list. The
  "CONCORDE EVENTS" wordmark is set at ~88px and **is cut off** at the bottom edge.
- **Overlaps at the bottom of the screen:** the cookie banner and the sticky "My selection / Enquire now" bar both
  sit at the bottom and cover content and CTAs.
- **Too tall at tablet width:** the collection and styles hover-swap sections are ~1,450px tall at 1024px, the
  services list ~1,400px and the story ~1,450px. Sections stack into long rectangles; this is the "boxy" feeling.
- **Rhythm:** sections are full-width rectangles of alternating flat colour with hard edges, one after another.

## 4. New design system

### Palette (light-first, with deliberate dark moments)
Replace the tokens in `src/styles/tokens.css`. Keep the variable names in use where possible and add these:

```
--ivory:   #F7F3EC   /* main page ground */
--cream:   #FBF8F3   /* header, cards on ivory */
--sand:    #ECE5D8   /* alternate sections */
--linen:   #E2D9C9   /* dividers as tone, hover fills */
--taupe:   #8C8174   /* secondary text (AA on ivory at 16px+) */
--bronze:  #5C4630   /* accent: links, small caps, focus */
--gold:    #CDB68A   /* kicker on dark/video, thin details */
--umber:   #2E2923   /* dark sections */
--espresso:#1C1A17   /* text on light, deepest dark */
```

- **Light → dark → light as you scroll:** the page background colour itself tweens (GSAP ScrollTrigger, `scrub`) from
  ivory → sand → umber → ivory as the matching sections reach the middle of the viewport. Text colour flips with it.
  Use at most two dark moments on the home page (the story and the partners/statement band). The footer is the
  third dark moment and the only permanently dark area.
- No pure black and no pure white anywhere.

### Typography (three faces, all self-hosted with @fontsource and `font-display: swap`)
- **Display:** `Cormorant Garamond` 400 + 400 italic (switch from 300; 300 is too thin at small sizes). Sentence case,
  letter-spacing -0.01em, line-height 1.05. Italic for one phrase per headline at most.
- **Menu, kickers, buttons:** `Tenor Sans` 400, **uppercase**, letter-spacing **0.22em**, 11–13px. This is the "luxury
  menu font".
- **Body:** `Karla` 300/400, 16–17px, line-height 1.65, letter-spacing 0.
- **Arabic:** keep Amiri / IBM Plex Sans Arabic, loaded only on `/ar`.
- Remove Syne completely (package, imports, tokens).
- Type scale, five steps only, via `clamp()`:
  - **small:** 12px
  - **body:** 16–17px
  - **lead:** 20–24px
  - **h2:** 34–56px
  - **display:** 44–88px

### Shape and rhythm (how to stop it feeling boxy)
- **Fewer, softer edges:**
  - Let photographs bleed to one side of the screen while text sits on the other, overlapping the image edge by
    48–96px on desktop.
  - Offset images vertically against their text.
  - Use a few **arched image masks** (`border-radius: 999px 999px 0 0`) for portrait images: arches belong to both
    Tunisian and Qatari architecture, so they become the site's signature shape. Use them sparingly, about one per
    screen at most.
- **Section changes** happen by background tone and generous space (120–200px desktop, 72–120px mobile), never by
  stacked flat colour boxes.
- **Hairline dividers are allowed** in `--linen` (1px), only inside lists (services, FAQ, footer columns).
- **Images:** square corners except arches; subtle `scale(1.04 → 1)` reveal on enter; hover `scale(1.03)` over 0.8s.
- One container width across the site (max 1320px) and one pair of side margins
  (`clamp(20px, 5vw, 72px)`); every section aligns to it.

## 5. Header and menu (the first thing people see after the video)

- **Over the hero (Angelo style):** transparent, white text.
  - **Left:** a two-line hamburger and the word "MENU" (Tenor Sans 11px, 0.22em).
  - **Centre:** the logo. Create a refined monogram + wordmark SVG: "CE" monogram above "CONCORDE EVENTS" in
    Cormorant, letter-spacing 0.3em. Keep it replaceable via `Logo.astro`.
  - **Right:** "EN · FR · ع", then "ENQUIRE".
- **After 80px of scroll (Vesta style):** the header becomes `--cream` with `--espresso` text and shrinks from 96px
  to 68px. It hides on scroll down and shows on scroll up.
- **Desktop ≥1280px** additionally shows a centred nav row under the logo: Furniture Rental · Event Design · Weddings ·
  Corporate & Hospitality · Our Work · About. Use dropdowns for Furniture Rental (categories) and Our Work (by year).
- **Full-screen menu (hamburger, all sizes):**
  - `--umber` background.
  - Left: the main links in Cormorant at 40–64px, rising in a stagger.
  - Right: an arched image that cross-fades to a picture of the link being hovered.
  - Bottom: the two offices (Tunisia · Qatar) with phone and WhatsApp, and the social links.
  - Closes with Esc, traps focus, and locks scroll while it's open.

## 6. Home page, new order

1. **Hero video (Angelo style):**
   - Full viewport (`100svh`), landscape video from section 8, muted, looping, `playsinline`. Serve WebM + MP4 with a
     poster image so the first frame shows instantly, and add a slow 1.1 → 1.0 scale on load.
   - Overlay: a soft dark scrim from the bottom (`linear-gradient(to top, rgba(28,26,23,.65), rgba(28,26,23,.15) 55%)`).
   - Bottom-left, inside the container:
     - Kicker in gold, Tenor Sans: "TUNISIA · QATAR · SINCE [YEAR]".
     - H1 in Cormorant, 2 lines max: "Luxury event furniture & design, *from Tunisia to the world*".
     - Text link: "DISCOVER OUR WORLD →".
   - Bottom-right: a small "SCROLL" cue with a thin animated line.
   - On mobile, use a 9:16 crop or a separate portrait video if generated; otherwise `object-position` centred on
     the subject.
   - Respect reduced motion: show the poster, no autoplay.
2. **Intro statement:** large Cormorant statement (max 3 lines), with a short paragraph and a link to About beside it,
   on ivory. Under it, a key-figures row in the Vesta style (events dressed, pieces in stock, countries, years). **All
   figures are placeholders** (`[NUMBER]`) in `src/content/figures.json`, marked `TODO: confirm with client`, and the
   row is hidden in production while any figure is still a placeholder.
3. **What we do (services):** Angelo-style category row, 3 columns desktop, 2 tablet, 1 mobile (or a horizontal swipe
   row on mobile). Each item has an arched or 4:5 image, a Cormorant title, two lines and a tracked "DISCOVER →" link.
   Services:
   - Furniture Rental
   - Event Design & Scenography
   - Weddings & Private Celebrations
   - Corporate Events & Galas
   - Hospitality & Contract (hotels, venues)
   - Bespoke Pieces

   The copy says what each service really includes; no superlatives we can't prove.
4. **Our story, Tunisia → Qatar** (dark moment 1, umber): keep the existing timeline content from `story.json`, but
   rebuild it as a sticky split. One side holds a pinned video or image that changes per milestone; the other side
   scrolls through the milestones. It must stay compact (one screen per milestone at most) and become a simple
   vertical list on mobile.
5. **Furniture rental collection:** keep the Elite-Hire hover-swap component but redesign it light (ivory) and compact.
   - **Desktop:** big image left, 8 category thumbnails right.
   - **Tablet:** big image on top, then thumbnails as a horizontal snap row, under ~900px total height.
   - **Mobile:** a swipeable card row.
6. **Our work, year by year:**
   - A year switcher ([YEAR] · [YEAR] · [YEAR] … as tracked text tabs, no pills).
   - A masonry/editorial gallery of that year's events (mixed 4:5, 3:2, 1:1) with GLightbox.
   - Each project card: title, city, country, type of event.
   - Data comes from `src/content/projects.json` + images in `src/assets/work/<year>/`.
   - **Only real photos of Concorde Events' own events go here.** Generated images must never be presented as past
     work. If there are no real photos yet, hide the section in production and show it in development with a clear
     "Awaiting client photos" label.
7. **Find your style (Vesta style):** a full-width band with one large image that changes as the visitor picks a style
   (Gilded Royal, Bohemian, Minimal White, Modern Oriental, Mediterranean Garden, Corporate Gala, Henna Night,
   Seaside). It links to the filtered collection. This is the page's interactive moment; make it work by tap on
   mobile.
8. **Partners & clients** (dark moment 2):
   - A slow logo marquee and a one-line statement.
   - **Use only real partner logos** from `src/content/partners.json` + `src/assets/partners/`. Never invent logos or
     client names.
   - Hide the band while the list is empty.
9. **Where we work:** Tunisia and Qatar side by side (keep the existing content), each with an arched image, the
   city, the services available, a WhatsApp link and "Request a quote".
10. **FAQ:** keep the accordion, restyled with hairline dividers, Cormorant questions and Karla answers.
11. **Request information:** an inline form (Angelo style) on sand, with event country, date, guests, venue, message
    and selected pieces. Keep the existing routing and WhatsApp fallback.
12. **Footer** (see section 7).

Remove the old dark statement band, the separate pro band and the newsletter band from the home page. The
professionals message moves into "Hospitality & Contract", and the newsletter moves into a single line in the footer.

## 7. Footer (refined and compact)

- **Background and opening:** `--umber`. Open with one Cormorant tagline at 28–36px, for example "Dressing
  celebrations from Tunisia to the Gulf", plus a tracked "ENQUIRE →" link.
- **Columns:**
  - **Desktop:** 4 columns (Explore · Services · Tunisia · Qatar). Column headings in Tenor Sans 11px, 0.22em, gold;
    links in Karla **14px** at 80% cream opacity, 10px apart.
  - **Tablet:** 2 columns.
  - **Mobile:** collapsible accordions (Explore, Services, Offices) so the footer stays short.
- **Bottom row** (Karla 12px, 60% opacity, hairline above it): newsletter email field (one line), language switcher,
  socials, legal links and ©.
- **Wordmark:** the large "CONCORDE EVENTS" fitted exactly to the container width (use an SVG with `viewBox`, or
  measure and set the font size so it never overflows or gets cut). It sits fully visible above the bottom row at
  about 8–9vw, with a subtle rise-in on scroll.
- **Target height:** ≤ 560px at 1440px wide, ≤ 720px at 768px, and ≤ about 1.3 screens on a 390px phone with
  accordions closed.
- **No overlaps at the bottom of the screen:**
  - The sticky selection bar appears **only after an item has been added**, as a small pill-free bar at the bottom
    right on desktop and a slim full-width bar on mobile. It fades out when the footer enters.
  - The cookie banner is a compact card in the bottom-left (max 360px wide on desktop). It never covers the hero CTA
    or the sticky bar, and is remembered once answered.

## 8. Generated media with the Gemini API (images and the hero video)

Create `scripts/generate-media.mjs` (Node, `@google/genai`, dev-only, never shipped to the browser):

- **Key:** reads `GEMINI_API_KEY` from `.env.local`; fails with a clear message if it's missing. Never print, log or
  commit the key.
- **Manifest:** reads `media/manifest.json`. Each entry has an `id`, `type` (image | video), `prompt`, `aspect`, output
  path and `alt` (EN/FR/AR).
- **Idempotent:** skips files that already exist unless `--force <id>` is passed.
- **Models:** check https://ai.google.dev/gemini-api/docs for the current IDs before running.
  - **Images:** the current Gemini image model (e.g. `gemini-3.1-flash-image`, or `gemini-3-pro-image` for hero-grade
    stills). Don't use Imagen 4 (deprecated).
  - **Video:** Veo 3.1 (8-second clips, 16:9, 1080p) or Gemini Omni Flash if Veo isn't available on the key.
- **Cost check:** before generating, print the list of jobs and an estimated cost and ask for confirmation
  (`--yes` to skip).
- **Post-processing images:** with `sharp`, save 2400px JPEGs (quality 82) in `src/assets/images/`, so `astro:assets`
  makes AVIF/WebP.
- **Post-processing video:** with `ffmpeg`:
  - strip the audio (`-an`);
  - make a seamless loop by cross-fading the last 1s into the first;
  - export `public/video/<id>.webm` (VP9, ~2.5 Mbps) and `<id>.mp4` (H.264, `-preset veryfast -crf 24`,
    `+faststart`);
  - extract `<id>-poster.jpg` from the first frame;
  - aim for under 5 MB per file.
- Record every generated file in `media/credits.json` (model, date, prompt) so the client knows which media are
  AI-generated.

**Shared style line, prepended to every prompt** (lighter than before, to match the new palette):

> Editorial luxury event photography for an international event furniture and design house. Medium-format look, soft
> natural daylight or warm golden-hour light, airy and calm, ivory, sand, linen, warm white and soft gold with touches
> of olive green and bronze; refined Mediterranean and Gulf elegance; perfectly built furniture, crisp linen, real
> textures; styled like Architectural Digest and Vogue Living. No people facing camera, no text, no logos, no
> watermarks.

**Videos** (16:9, 8s, slow, steady camera, no cuts, no people facing camera):

| id | Prompt |
| --- | --- |
| `hero-reception` | Slow cinematic dolly along a long candlelit wedding table under olive trees in the Tunisian countryside at golden hour, ivory linen, gold chargers, crystal glasses, white flowers, festoon lights glowing, warm haze, gentle breeze moving the tablecloth. |
| `hero-doha` | Slow aerial-to-terrace glide towards an elegant rooftop reception in Doha at blue hour, ivory lounge sofas, brass lanterns, the West Bay skyline softly lit in the background, calm water reflections. |
| `story-tunis` | Slow push-in through a white and blue Sidi Bou Said-style courtyard dressed for a reception, bougainvillea, arched doorways, rattan armchairs, soft afternoon sun. |
| `story-desert` | Slow lateral move across a luxury majlis-style lounge set in the desert at sunset, low ivory seating, layered rugs, brass lanterns, dunes glowing behind. |

Use `hero-reception` as the main hero. Keep the others for the story section and the Qatar panel.

**Images** (generate these; reuse existing images where they already fit the lighter look):
- **Services, 6 images** (4:5): furniture rental showroom vignette in ivory; event designer's moodboard table; a
  wedding ceremony aisle with an arch of white roses; a corporate gala ballroom in ivory and gold; a five-star hotel
  terrace furnished for a reception; an upholstery atelier with bronze velvet.
- **Arched portraits, 4 images** (3:4): ivory lounge corner; candlelit tablescape detail; a garden reception chair
  row; a Gulf-style majlis lounge.
- **Find your style, 8 images** (16:9), one per style, in the lighter palette.
- **Menu previews, 6 images** (3:4), one per main menu link.
- **Offices, 2 images** (3:2): Tunis seaside terrace; Doha terrace with skyline.

Never use a generated image in "Our work", and never caption one as a real Concorde event.

## 9. Responsive (mobile and tablet are first-class)

- **Test widths:** 360, 390, 430 (phones); 768 and 820 (tablet portrait); 1024 and 1180 (tablet landscape); 1280,
  1440 and 1920 (desktop).
- **No horizontal overflow** at any width (`document.documentElement.scrollWidth === innerWidth`).
- **Layout:**
  - Every split section stacks image-first on mobile with 24px side margins.
  - Hover-only interactions get a tap or swipe equivalent.
  - Touch targets are ≥ 44px.
- **Typography:** the hero headline is ≤ 3 lines on a 360px phone; body text is never under 16px on mobile.
- **Tablet:** use real 2-column layouts, not stretched phone layouts. No section taller than ~1.6 screens at
  1024×768 except the gallery.
- **Header on mobile:** hamburger left, logo centred, "ENQUIRE" right; the full-screen menu scrolls if needed.
- **Video:** loads on mobile only after the poster is shown, with `preload="metadata"`. On save-data connections,
  show the poster only.

## 10. Motion and smooth scroll

- Keep **Lenis** (lerp 0.08), synced with ScrollTrigger; disable it on touch devices and under reduced motion.
- **Page transitions:** a soft ivory curtain wipe (0.6s) with Astro View Transitions. The next page's hero text
  rises in after.
- **Section entrances:** heading lines rise 24px with opacity (split by line, stagger 0.08s); images unmask with a
  clip-path from the bottom plus the scale settle. Content must be fully visible if JS fails.
- **Background colour tweening** between light and dark sections (section 4), scrubbed, never jumpy.
- **Micro-interactions:** links get an underline that draws from left to right on hover; buttons fill with `--bronze`;
  the custom cursor is optional and off on touch.
- **`prefers-reduced-motion`:** no autoplay video, no parallax, no curtain; content simply appears.

## 11. Other pages

Apply the same system everywhere:
- **Furniture Rental** (collection) and **product pages:** light, airy, square 1:1 product shots on `--cream`; filters
  as tracked text tabs.
- **Services** pages: one Angelo-style page per service.
- **Our Work** (by year): the gallery from section 6.
- **About:** the full story, with partners (real only) and the two offices.
- **Professionals / Hospitality**, **FAQ**, **Contact**, **My Selection**, legal pages.
- Keep FR and AR fully translated and RTL correct. Arabic headings use Amiri, never letter-spaced.

## 12. Quality checks before finishing

1. `npm run build` passes; no console errors and no 404s on any page.
2. Lighthouse mobile ≥ 90 for all four scores on home, collection and a product page. The hero video must not hurt
   LCP: the poster is the LCP element and is preloaded.
3. Screenshots at every width in section 9, for home (every section), collection, a product, Our Work, About and
   Contact, in EN and AR, saved to `docs/qa/round-4/`.
4. Check those screenshots specifically for:
   - footer height and wordmark fully visible;
   - nothing overlapping at the bottom of the screen;
   - no section taller than allowed;
   - margins equal on both sides;
   - no clipped or half-revealed images;
   - fonts loaded (`document.fonts` shows Cormorant, Tenor Sans and Karla as `loaded`).
5. WCAG AA contrast on every text colour pairing (especially taupe on ivory and gold on video).

## 13. Git and report

- Small, clear commits (tokens & fonts → header & menu → hero video → home sections → footer → responsive pass →
  other pages → media script), pushed to `origin main` (`https://github.com/Tropido/Concorde-Pro.git`).
- Never commit `.env*` (except `.env.example` with `GEMINI_API_KEY=` empty), `dist/`, `.astro/` or `node_modules/`.
- Final report:
  - what changed, with before/after screenshots;
  - which media are AI-generated (from `media/credits.json`);
  - what the client must still provide or confirm: real event photos by year, partner logos, figures, founding year,
    office addresses and phones, and the logo if they have one.
