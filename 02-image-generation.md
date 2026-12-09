# Prompt 2: Professional images for the Concorde Events website

Use these prompts in any image generator (Midjourney v7, Higgsfield, Flux, Imagen, GPT Image, Firefly). Each image has
a **file name**, a **ratio** and a **use**. Save the results in `public/images/` with these exact file names
(`.jpg`, at least 2400px on the long side) so the website prompt (`01-build-website-claude-code.md`) finds them.

**Important:** generated images are for atmosphere: hero, landscapes, categories, styles and services. The
**Réalisations** (portfolio) section and the real product pages must use **real photos of Concorde Events' own
furniture and events**. Never present a generated image as a real event the company did.

---

## 1. Shared style block (paste at the start of every prompt)

> Editorial luxury interior and event photography for a high-end furniture rental house. Shot on a medium-format camera
> (Hasselblad X2D, 45mm, f/4), natural soft light or warm candlelight, deep rich shadows, warm ivory highlights, true
> colours, subtle film grain, calm and expensive, styled like Architectural Digest and Kinfolk. Palette: deep
> olive-black (#252318), warm ivory (#F3F0EA), champagne brass, aged gold, terracotta and olive velvet, sage greenery,
> white linen. Mediterranean and Tunisian setting where relevant. Perfectly built furniture with correct proportions and
> legs, realistic fabrics, crisp tableware. No people facing the camera, no text, no logos, no watermarks.

**Negative prompt** (for tools that accept one):

> text, letters, logo, watermark, signature, people looking at camera, distorted faces, extra chair legs, warped tables,
> melted glassware, plastic look, CGI render, 3D render, oversaturated, HDR, neon, fisheye, cluttered, cheap banquet
> hall, fluorescent light, blurry, low resolution

**Midjourney settings:** add `--style raw --v 7 --q 2` and the `--ar` given for each image.
**Other tools:** set the ratio in the tool, keep "photorealistic" on, and disable any "creative" or "artistic" boost.

---

## 2. Hero strip: tall portraits (ratio 3:4, 6 images)

These scroll side by side behind the homepage headline, so keep the centre of each image calm and mid-to-dark in tone.

| File | Prompt (after the style block) |
| --- | --- |
| `hero-01.jpg` | Close corner of a candlelit lounge at night: an olive velvet armchair, a pleated ivory lampshade glowing on a brass side table, a crystal coupe of champagne, trailing greenery, dark moody background. `--ar 3:4` |
| `hero-02.jpg` | Tabletop detail from above at an angle: aged-gold charger plates, white linen napkins tied with olive branches, hand-made ceramic plates, crystal stemware, tall ivory taper candles, warm low light. `--ar 3:4` |
| `hero-03.jpg` | A rattan peacock chair with terracotta velvet cushions in a Mediterranean garden at dusk, olive trees, string lights softly out of focus. `--ar 3:4` |
| `hero-04.jpg` | A row of transparent ghost chairs along a long wooden imperial table dressed with white linen and white flowers inside an elegant white tent, soft daylight. `--ar 3:4` |
| `hero-05.jpg` | Henna-night lounge detail: low seating with embroidered red and gold cushions, a brass tray with mint tea glasses, pierced brass lanterns casting patterned light, deep warm shadows. `--ar 3:4` |
| `hero-06.jpg` | A curved plum velvet sofa beside a marble side table with a sculptural bouquet, a crystal chandelier glowing above, editorial evening light. `--ar 3:4` |

---

## 3. Landscapes: wide establishing shots (16:9 or 3:2)

These sell the experience and are used in split screens, service pages and section backgrounds.

| File | Ratio | Prompt (after the style block) |
| --- | --- | --- |
| `land-01.jpg` | 3:2 | Wide view of an outdoor wedding dinner in a Tunisian olive grove at golden hour: three long wooden imperial tables with white linen, gold-rimmed tableware, Napoleon chairs, festoon lights strung between the trees, rolling hills behind. |
| `land-02.jpg` | 16:9 | A seaside reception on a white terrace above the Mediterranean at blue hour (Gammarth coast style): ivory lounge sofas, low brass tables, lanterns, the sea and a soft pink-blue sky beyond. |
| `land-03.jpg` | 3:2 | A white and blue courtyard inspired by Sidi Bou Said: arched doorways, bougainvillea, a lounge set of ivory sofas and rattan armchairs, brass lanterns, late afternoon sun. |
| `land-04.jpg` | 16:9 | A corporate gala in a grand ballroom, wide shot: round tables with floor-length ivory linen, olive velvet chairs, tall gold candelabras, crystal chandeliers, a stage softly lit at the back, no people. |
| `land-05.jpg` | 3:2 | A garden cocktail party set-up before guests arrive: high cocktail tables with fitted ivory covers, a long bar in dark wood and brass, rattan stools, floral arrangements, warm evening light. |
| `land-06.jpg` | 16:9 | A traditional Tunisian henna night (outia) set-up in a riad: low banquette seating with embroidered cushions, Berber rugs, a gilded throne chair for the bride, brass lanterns, rose petals, rich red, gold and ivory. |
| `land-07.jpg` | 16:9 | A luxury dinner in the Sahara dunes near Tozeur at sunset: one long low table on layered Berber rugs, floor cushions, brass lanterns and candles, the dunes glowing orange to the horizon. |
| `land-08.jpg` | 3:2 | Behind the scenes in a clean, well-organised event furniture warehouse: rows of gold and transparent chairs, wrapped sofas, stacked tables on racks, soft industrial daylight, professional and orderly, no faces. |
| `land-09.jpg` | 16:9 | A long imperial table for 60 guests in a stone-walled venue, wide symmetrical view: alternating olive and ivory velvet chairs, low lush centrepieces, hundreds of candles, cinematic depth. |
| `land-10.jpg` | 3:2 | Macro detail: hand-stitched olive velvet upholstery meeting a polished brass chair leg, shallow depth of field, rich texture. |

---

## 4. Collection categories (8 categories × 2 images)

For each category make one **big image** (`cat-<key>-big.jpg`, 3:4, styled scene for the left half of the split screen)
and one **thumbnail** (`cat-<key>-thumb.jpg`, 1:1, the hero piece of that category, simple and readable at 200px).

| Key | Category | Big image (3:4) | Thumbnail (1:1) |
| --- | --- | --- | --- |
| `seating` | Assises | A row of gold Napoleon chairs with ivory cushions along a candlelit table, close perspective. | One olive velvet Médaillon armchair, three-quarter view, on a warm ivory backdrop. |
| `sofas` | Canapés & salons | A lounge area of a curved terracotta velvet sofa, two armchairs and a round brass coffee table at an evening reception. | One Chesterfield sofa in deep olive velvet on an ivory backdrop. |
| `tables` | Tables | A long reclaimed-wood imperial table set for a dinner, shot from the end of the table. | One round table with floor-length ivory linen, top three-quarter view. |
| `linen` | Linge de table | Close-up of layered linen: ivory tablecloth, sage runner, olive napkins with brass rings. | Folded stack of ivory and sage linen napkins, top view. |
| `tableware` | Art de la table | A full place setting: gold charger, two plates, crystal glasses, gold cutlery, menu card blank. | One aged-gold charger plate with a white plate on top, top view. |
| `lighting` | Luminaires | A crystal chandelier and tall brass candelabras glowing over a dinner table at night. | One pierced brass lantern with a lit candle inside. |
| `decor` | Décor & accessoires | A floral arch of white roses and olive branches at the end of an aisle, outdoors. | One sculptural ceramic vase with dried pampas and olive branches. |
| `poufs` | Poufs & tapis | A relaxed lounge corner with leather poufs and layered Berber rugs on a terrace. | One round cognac leather pouf on an ivory backdrop. |

---

## 5. Styles & inspiration (ratio 3:4, 8 images)

| File | Prompt (after the style block) |
| --- | --- |
| `style-royal.jpg` | "Royal doré" style: gold Napoleon chairs, gold chargers, crystal chandelier, white roses, deep ivory and gold ballroom. `--ar 3:4` |
| `style-boheme.jpg` | "Bohème chic": rattan peacock chairs, pampas grass, macramé, terracotta and sand tones, outdoor at sunset. `--ar 3:4` |
| `style-minimal.jpg` | "Blanc minimal": all-white set-up, ghost chairs, white linen, white flowers, clean architecture, soft daylight. `--ar 3:4` |
| `style-oriental.jpg` | "Oriental moderne": low velvet banquettes in emerald and gold, brass lanterns, geometric tiles, modern lines. `--ar 3:4` |
| `style-jardin.jpg` | "Jardin méditerranéen": olive trees, wooden tables, sage linen, lemons and herbs on the table, dappled light. `--ar 3:4` |
| `style-gala.jpg` | "Gala d'entreprise": black and gold, velvet chairs, round tables, tall centrepieces, stage lighting in the background. `--ar 3:4` |
| `style-henne.jpg` | "Nuit de henné": red, gold and ivory, embroidered cushions, brass, candles, traditional Tunisian textiles. `--ar 3:4` |
| `style-plage.jpg` | "Bord de mer": white lounge furniture on a beach deck, linen drapes moving in the wind, turquoise sea. `--ar 3:4` |

---

## 6. Services (ratio 3:2, 5 images)

| File | Prompt (after the style block) |
| --- | --- |
| `service-location.jpg` | A curated selection of furniture pieces arranged like a showroom vignette: armchairs, side tables, lamps, on an ivory floor. |
| `service-scenographie.jpg` | An event designer's table: mood board with fabric swatches, colour chips, sketches of a table plan, a brass candlestick, natural light. No readable text. |
| `service-livraison.jpg` | Two professionals in dark uniforms carrying a velvet sofa into an elegant venue, seen from behind, motion slightly blurred, professional feel. |
| `service-sur-mesure.jpg` | An upholstery workshop: a chair frame being covered in olive velvet, tools and fabric rolls on a wooden bench, warm light, hands only. |
| `service-pro.jpg` | A wedding planner and a hotel manager walking a large empty ballroom being set up with tables and chairs, seen from behind, wide view. |

---

## 7. Product packshots (ratio 1:1, one per product)

Template for real catalogue items, until real studio photos exist. Replace `{product}` and `{finish}`:

> Studio product photograph of a single {product} in {finish}, three-quarter view, centred, on a seamless warm ivory
> backdrop (#F3F0EA), soft diffused studio light from the left, gentle contact shadow on the floor, true-to-life
> materials, catalogue quality, nothing else in frame. `--ar 1:1 --style raw`

Examples: "Napoleon chair" / "brushed gold with ivory seat cushion"; "Louis ghost chair" / "clear polycarbonate";
"Chesterfield three-seat sofa" / "deep olive velvet"; "round high cocktail table" / "fitted ivory stretch cover";
"five-arm candelabra" / "aged brass". Name files `product-<slug>.jpg` (e.g. `product-chaise-napoleon-doree.jpg`).

Product packshots must match the real pieces Concorde Events rents; replace them with real photos as soon as possible.

---

## 8. Social sharing image

| File | Ratio | Prompt |
| --- | --- | --- |
| `og-default.jpg` | 1200×630 (≈1.91:1) | Use `land-01` or `land-09` cropped to 1.91:1, keep the left third calm for the logo and title the site adds. |

---

## 9. After generating

1. Pick the best result for each file and upscale to at least 2400px on the long side.
2. Check every chair, table and glass for AI errors (extra legs, melted shapes, odd hands) and regenerate any that fail.
3. Lightly grade the set so it feels like one shoot: same warmth, same contrast, a touch of grain.
4. Save into `public/images/` with the exact file names above, then run Prompt 1.
