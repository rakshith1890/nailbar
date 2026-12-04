# Bliss Nail Bar — Redesign Research & Direction

_Research date: 2026-12-03. Every page of all five sites reviewed live in the browser, at 1440px
desktop and 375px phone width._

### Pages visited
| Site | Pages |
|---|---|
| blissnailbarkaufman.com | Home, About Us, Services, Book Appointment, Gallery, Contact Us (+ mobile) |
| paintnailbar.com | Home, About, Service Menu, Locations, Passport Program (+ mobile). Primers (product shop) and Franchise skipped as not relevant |
| kaufmannailbartx.com | Home, About Us, Services, Booking Online, Gallery, Contact (+ mobile) |
| paintbarla.com | Home, Our Services, About Us, Contact, Nail Art (design tiers), Our Difference (+ mobile) |
| naillovetx.com | Home, About Us, Services, Gallery, Contact Us (+ mobile) |

### Mobile scorecard (most customers book from a phone)
| Site | Tap-to-call | Book button visible | Problems |
|---|---|---|---|
| Bliss (current) | **none** | faint outline, lost on blue photo | phone buried in footer |
| Paint Nail Bar | none | "Book" in pink top bar | hero headline vanishes on phone |
| Kaufman Nail Bar | 1 (hidden in menu) | floating pill | headline fills whole first screen; page scrolls sideways (403px > 375px) |
| Paint Bar LA | none | **hidden** on phone | white headline on light photo hard to read |
| Nail Love | **3** | in header | best of the five; pale pink title has low contrast |

**Our target:** call button visible in the first screen on every page, sticky "Call · Text · Request"
bar on phones, no sideways scroll, readable contrast everywhere.

---

## 1. The current site — blissnailbarkaufman.com (what we're replacing)

**What it is:** a 2020 WordPress theme. Navy-blue hero photo with "A little bliss in every color",
a generic three-icon "Why we are special" row, a long plain price list, a gallery of 8 thumbnails,
and two testimonials.

**Problems to fix**
- Feels generic/template; dark navy is cold — nothing says "soft, pretty, pampering".
- Text is completely static; no motion, no personality in the copy.
- "Book Appointment" page embeds a third-party widget (GalaxyAccess,
  `booking.galaxyaccess.us/blissnailbar1141`) inside a dark navy box; it loads slowly and looks empty
  until it does. Ask the owner whether they still use it.
- Phone number is buried; **zero** click-to-call links on the home page on mobile.
- Only two reviews, no Google rating shown.
- Services page is ~12,000px of dense text on purple bands; some lines overlap each other; typos
  ("absoard", "Arcoma", "S35/S40").
- About page is one big paragraph block + a contact form on a frosty background.
- Gallery has real photos worth keeping: ~24 nail designs + **salon interior shots (chandeliers,
  pedicure thrones, storefront)**.
- Footer Facebook link points to "OnlyZANails" — probably wrong. Google and Yelp listings exist
  (Yelp: yelp.com/biz/bliss-nail-bar-kaufman).
- Copyright still says 2020.

**What it has that's great (and competitors don't) — must be highlighted**
- **Complimentary drinks: wine, champagne, cocktails, frozen margaritas** (limit 2). → a "Sip & Polish" section.
- **Organic / non-toxic products** and **grade-A sanitation** (single-use items, sterilised tools).
- Rich, named pedicure menu with scent choices (Pomegranate, Lemongrass & Ginger, Chanel No. 5, Gardenia…).
- Kids menu (10 & under), waxing, lashes & brows, SkinSense Medispa.

---

## 2. Reference sites — what we're taking from each

### paintnailbar.com — text style & soft pink
- Signature pink **#F4BDC0**, coral accent **#FF6F61**, black text, lots of white.
- Headlines in a **handwritten script**, all lowercase and playful: _"uptown girl (or guy) mani/pedi"_,
  _"are you ready to fall in love?"_. Nav in a light sans with wide letter-spacing.
- Thin pink outline buttons ("LEARN MORE").
- **About:** big team photo hero; vertical script text running down the margin; "cleaner, lovelier
  practices" section with icon + explanation per hygiene point (autoclave-sterilised tools, LED not UV,
  single-use files); founders' story with names in script ("Mark & Michele").
- **Service menu:** numbered cards "No. 1 … No. 5" with fun names (Uptown Girl (or Guy), Lickety-Split,
  Talk of the Town, Mini-Paint for kids); add-ons called "Accoutrements (a.k.a. add-ons)";
  cancellation policy; **"Love Notes"** review strip with 5-star average and review count.
- **Passport Program:** loyalty tiers with passport-stamp graphics ("passport pedi", "passport gel-ly").
- They also push "complimentary mimosas" — drinks are a real selling point.
- **Take:** the pink, the playful lowercase voice, script for _small_ accents, numbered service cards,
  fun add-on naming, "Love Notes" for reviews, icon-per-hygiene-promise. **Skip:** script for whole
  headings (hard to read on mobile), the empty white gaps.

### kaufmannailbartx.com — layout & effects (direct competitor, same ZIP 75142)
- Champagne gold **#9E7435** on cream **#FFF4E5**, sparkle/bokeh background, gold line-art flowers.
- **Arch, oval and pill-shaped image frames**; services shown as capsule photos with a label pill.
- Script sub-lines ("Let us take care of you!", "Welcome").
- Entrance animations on scroll: slideInLeft / slideInRight / slideInUp / fadeIn.
- "Call to Booking" button in header + a **floating "Book Now" pill** bottom-right on every screen.
- Testimonials carousel next to tall arch photos; footer = map + business hours + logo.
- **About:** arch photo + bullet list of services; "Discover the Kaufman Difference" grid of 6 pill
  frames whose images never load (shows empty).
- **Services:** gold-edged menu; each item shows **two prices ("$55 / GEL $75")** and its steps as a
  list with times; sections incl. Kids, Waxing, Eyelashes, **Drinks** (beer, wine, mimosa, margarita,
  piña colada…) and an **FAQ accordion** (tipping, appointment length, "what is a full set?").
- **Booking Online:** embedded RICH POS iframe — long loading spinner.
- **Gallery:** only ~6 pill photos + lightbox. **Contact:** 3 icon cards (address / hours / phone) +
  full-width map, no form.
- **Footer:** frosted-glass card over a spa photo — nice glossy effect.
- Their address: 101 Kings Fort Pkwy, Kaufman; (972) 932-2277; open 9:30–7 weekdays.
- **Take:** arch/pill masks, floating book pill, slide-in reveals, call button in header, reviews carousel,
  map footer, frosted-glass footer, FAQ, regular/gel price pairs. **Skip:** heavy gold everywhere
  (feels dated), typos ("Galleryy"), slow booking embed. Our site must clearly look more modern —
  and be much better on phones.

### paintbarla.com — the "unique" editorial feel
- Display serif (Kepler) with **one italic word**: "_Timeless_ beauty and elegance", "Shop our _products_".
- Deep ink-navy text **#37384E** instead of black; blush **#EBC1B8**; lilac panel **#C9C9DB**.
- Tiny uppercase eyebrow labels with wide tracking + "→" text links.
- 3-column "What to book?" strip with thin vertical dividers.
- **Alternating 50/50 split panels** (full-bleed photo ↔ big serif statement).
- Dark band of Instagram-style video tiles above the footer.
- **Our Services:** "Hands · Toes · Eyes" jump tabs; each category opens with an editorial split
  (photo + "Waterless pedicure – _why is it better?_"), then a **clean 2-column price grid**:
  name + price on one line, short description, "Service time 1–1.5 hours". Best menu layout of all five.
- **Nail Art (design tiers):** the gallery _is_ the price list — each tier (Simple +$25,
  French/Ombre/Chrome, Advanced +$50, Custom +$75) has its own row of example photos.
- **About:** owner's story with her photo ("One woman's quest to find a _Perfect Salon._");
  "We believe in" — six big underlined serif words on lilac; candid photos incl. the salon pug.
- **Contact:** 50/50 photo + form ("Have _Questions_"); each location as its own photo panel; FAQ link.
- **Take:** italic-accent serif headlines, ink colour instead of black, lilac as second soft colour,
  split panels, "What to book" strip, Instagram strip, jump tabs + 2-column price grid with service time,
  gallery grouped by style with prices, "We believe in" word list, warm candid photos.

### naillovetx.com — home, services, gallery, contact
- **Home:** full-screen crossfading photo slideshow; salon **video** with play button; big numbers
  ("85 pedicure chairs · 30 manicure stations · 100+ technicians"); numbered "Why Choose Us" 1–10;
  menu preview; gallery; "Book your session now" band. Opens with a **gift-card pop-up**
  (15% off $250+) that blocks the page.
- **Services / Gallery / Contact heroes:** pink glow gradient with **two polaroid-style photos tilted
  ±5°** either side of the title.
- **Price cards:** glossy pink gradient cards (texture image, 25px radius) with **dotted leader lines**
  ("Classic Manicure ······ $20") — the "glossy" look the owner wants.
- **Gallery:** ~160 photos, square grid, small logo watermark on each.
- **Contact form:** only Name, Cell Phone, Purpose, Note + SMS consent checkbox + simple anti-spam
  question — right model for our request form.

### naillovetx.com/about-us — About page
- Soft pink-to-rose **glowing gradient hero** (blurred colour blobs) with a big title.
- Story told in 3 zig-zag blocks, each with a framed photo: _Nail Perfection, Every Single Time_ →
  _A Cozy, Elegant Atmosphere_ → _Join the Nail Love Family Today_ (CTA on a gold shimmer band).
- **Glossy pink gradient "Book Now" pill**.
- **Take:** gradient-glow hero, zig-zag storytelling, glossy pill, ending on an emotional CTA.
  **Improve on it:** add numbers (years, services, clients), our 4 promises (Pretty Nails, Healthy
  Products, Tasty Drinks, Sanitary Space), a salon photo strip, and reviews.

---

## 3. Design direction — "Soft Gloss"

### Palette (proposed)
| Token | Hex | Use |
|---|---|---|
| porcelain | `#FFF8F6` | page background |
| blush | `#F8DCDC` | section backgrounds, cards |
| ballet | `#F4BDC0` | primary soft pink |
| rose-glaze | `#E58FA0` | buttons, accents, links |
| lilac-mist | `#E2DAF0` | secondary panels |
| champagne | `#E9D5B4` | tiny details, sparkles, dividers |
| ink | `#3B2F3F` | text (plum-ink, never pure black) |

Gloss = gradient "jelly" buttons (ballet → rose-glaze) with a white top highlight and pink shadow,
frosted glass cards, slow blurred gradient blobs behind heroes, sheen sweep on hover.

### Type (proposed)
- Display: elegant serif with italic accents (e.g. Fraunces / Cormorant Garamond).
- Script accent: one small handwritten line per section (e.g. "Parisienne"/"Allura").
- Body: clean sans (Jost / Inter); eyebrows in tiny wide-tracked uppercase.

### Motion
- Hero: words rise in one by one; accent word rotates — "A little bliss in every _color_ / _shade_ / _sparkle_ / _sip_".
- Infinite marquee: "gel ✦ dip ✦ acrylic ✦ organic pedi ✦ lashes ✦ margaritas ✦ …".
- Reveal-on-scroll for text; clip-path wipe for images; light parallax on decor; scroll-progress bar.
- Image hover: lift + gloss sheen; gentle tilt on desktop.
- Custom soft cursor dot on desktop (optional). All motion off with `prefers-reduced-motion`.

### Home page outline
1. Glossy gradient hero + animated headline + "Call (972) 962-1141" + "Request a time", with
   tilted polaroid photos either side (photo slideshow once real photos arrive).
2. Google rating badge + marquee strip.
3. "What to book?" 3-column strip (Nails · Toes · Lashes & Brows).
4. Signature services — alternating split panels with arch photos.
5. **Sip & Polish** — complimentary drinks menu as a cocktail card (beats Kaufman's plain list).
6. Our promises — organic, sanitation, artistry, value — one icon + short explanation each.
7. Gallery preview — grid + lightbox, hover sheen, tagged by style.
8. **Love Notes** — Google reviews carousel with star average.
9. Instagram strip.
10. Visit us — map, hours, address, big call button, on a frosted-glass card.
Floating "Call to book" pill on desktop; sticky "Call · Text · Request" bar on phones.
Gift-card / promo as a small dismissible banner, never a blocking pop-up.

### Other pages
- **Services:** jump tabs (Pedicure · Spa Pedi · Manicure · Enhancements · Dip · Waxing · Lashes ·
  Kids · Medispa · Drinks); each opens with a split photo + story, then glossy cards with dotted
  leaders and service time; scent choices shown as little chips; FAQ accordion at the end.
- **About:** glow hero → story → "Our 4 promises" (Pretty Nails, Healthy Products, Tasty Drinks,
  Sanitary Space) with icons → "We believe in" word list → real numbers (owner to supply) →
  salon photo strip → Love Notes → emotional CTA band.
- **Gallery:** filter chips by style (Chrome, Ombre, Marble, French, Acrylic, Dip, Pedicure, Salon)
  with the matching menu price shown on each; lightbox; logo watermark optional.
- **Contact:** 50/50 photo + short form; 3 info cards (address / hours / phone); full map.

### Booking
Phone-first: `tel:` everywhere, SMS link on mobile. Secondary "request a time" form (Name, Cell,
Service, Preferred day/time, Note, SMS consent, simple anti-spam) → saved to the admin dashboard
as a pending request, staff call back to confirm. If the owner still uses GalaxyAccess online booking,
link to it as a third option instead of embedding the slow iframe.

### Admin dashboard
Login → overview cards (today's requests, this week, new customers), appointment requests table
(status: pending / confirmed / completed / cancelled), customers list with visit history & notes,
search/filter, CSV export, site settings (hours, phone, photos).
**Note:** today the data is saved in the visitor's own browser (localStorage), so staff cannot see
real customers' requests. A small backend (e.g. Supabase or Firebase) is needed for a working dashboard.

---

## 4. Real business facts (source: current site — do not change without the owner)

- **Name:** Bliss Nail Bar — "For Your Blissful Experience!"
- **Address:** 380 E US-175 Suite 100, Kaufman, TX 75142
- **Phone:** (972) 962-1141
- **Email:** blissnailbarkaufman@gmail.com
- **Hours:** Mon–Fri 10AM–7PM · Sat 9AM–6PM · Sun 11AM–5PM
- **Promises (About page):** Pretty Nails (experienced, constantly learning techs) · Healthy Products
  (organic, no harsh chemicals) · Tasty Drinks (cocktails, beer, wine) · A Sanitary Environment
  (daily-disinfected space, sterilised equipment, single-use items).
- **Reviews on current site:**
  - "Great new nail salon! Staff was very friendly and professional. My nails look great!" — Meredith Woosley
  - "Absolutely loved it! Had dip nails, and cucumber organic pedicure, and omg! amazing. they took their
    time, and made sure I was satisfied with the work they did. found my new place!" — Elizabeth Santillana

## 5. Full service menu (from current site, typos fixed)

### Pedicure
- **Signature Aroma Pedicure** (40 min) — $47. Everything in the Bliss Pedicure + special-scent exfoliating scrub, mask wrapped in hot towel, paraffin, hot stone massage, hot towel clean, regular polish. Scents: Pomegranate, Lemongrass & Ginger, Chanel No. 5, Gardenia.
- **Bliss Pedicure** (30 min) — $42. Basic pedicure + signature callus treatment, spearmint mask with hot towel wrap, hot stone massage, regular polish. Add paraffin $5; collagen socks or jelly $10 each.
- **Basic Pedicure** (20 min) — $35. Salt-bath soak, pumice scrub, cuticles, trim & shape, lotion foot & calf massage, hot towel, regular polish. No callus removal. Add stone or paraffin $5 each; collagen socks or jelly $10 each; callus removal $5.

### Spa Pedicure
- **Serum Spa Pedicure** (80 min) — $85. Mineral foot bath, refining skin polish, clarifying earth mask, paraffin, soothing cream with hot rock massage, skin serum, perfecting cream, collagen socks. Serums: Moisture (hydrating), Detox (deep pore cleanse), Slim (firming).
- **Jelly Spa Pedicure** (70 min) — $75. Salt soak, sugar scrub, mud mask, callus gel, paraffin, massage cream, lotion, collagen socks. Scents: Aloe Vera, Lavender, Cherry Blossom, Jasmine.
- **Cosmo Spa Pedicure** (60 min) — $65. 6-step: sea-salt soak, hydrating cleanser, sugar scrub, nourishing mask, massage cream, lotion; crystal-to-jelly bath. Scents: Pearl Powder, Green Tea, Chamomile, Onsen.
- **Organic Pedicure** (50 min) — $57. Signature Aroma with all-organic, non-toxic fresh products (olive oil, cucumber, fresh-ground coffee). Sets: Olive Sensation, Chocolate, Lemon Quench, Cucumber Fresh, Coco Colada. Add collagen socks or jelly $10.
- **Detox Pedicure** (45 min) — $52. Activated-charcoal soak, scrub and mask wrapped in warm towel, callus reduction, hydrating leg & foot massage, regular polish.

### Manicure
- **Organic Manicure** — $45. Deluxe manicure with organic, non-toxic scrub, mask and paraffin. Scents: Olive Sensation, Chocolate, Cucumber Fresh, Lemon Quench, Coco Colada. Add collagen gloves $5.
- **Signature Aroma Manicure** — $35. Basic + scent mask, paraffin, hand/arm/shoulder massage, hot towel, regular polish. Add collagen gloves $5.
- **Gel Manicure** — Color $35 / French $40.
- **Basic Manicure** — $20 ($22 men).

### Gel Manicure (menu block)
- Gel polish with cuticle grooming & massage — $40
- French gel polish with cuticle grooming & massage — $45
- Gel polish only — $24

### Nail Enhancements
- Acrylic — Full set $40 / Full set gel $60 / Fill $30
- Solar pink & white — Full set $55 / Fill $50 / Fill pink $40
- Solar color — Full set $50 / Fill $40
- Solar color tip — Full set $50 / Fill $45
- Acrylic with gel — Full set $55 / Fill $45
- Full set white tips — $42

### Dipping Powder
- Dip on natural nails / acrylics — $40 · Dip French — $50 · Add tips — $5 · Ombre — $55+ · Marble — $55+

### Additional Services
Polish change nails/toes $8/$10 · American or French change $10/$12 · Chrome $15 · Gel color change natural nails or toes $24 · Gel color change on full set $27 · Gel American/French on full set $32 · Add gel polish to full set or pedicure +$20 · Nail cut down $3 · Nail repair $4+ · Nail removal (dip & solar) $10 · Length, shape, design $5+ · Paraffin / hot stone $5 each · Collagen gloves or socks $10/set · Gel polish remover $5 · Callus remover $5

### Waxing
Eyebrows $10 · Upper lip $7 · Chin $7 · Forehead $14 · Sideburns $12 · Full face $35 · Ears $22 · Nose $17 · Half arms $25+ · Full arms $35+ · Underarm $20+ · Half legs $35+ · Full legs $50+ · Tummy $20+ · Back $50 · Chest $35+ · Bikini $25+ · Brazilian $60+

### Eyelashes & Eyebrows
Eyelash full set $140 · Refill $50+ · Removal $25 · Eyelash tint $30 · Eyebrow tint $20 · Customized lashes (no refill) $45

### Kids Menu (10 & under)
Deluxe manicure $23 · Deluxe pedicure $38 · Gel manicure $30 · Gel pedicure $38 · Classic manicure $14 · Classic pedicure $20 · Gel color change $18 · Color change nails/toes $6/$6

### SkinSense Medispa
Botox $11.50/unit · Juvéderm Ultra Plus XC $677/syringe · B12 injection $25 (add-on, first-time clients) · B12 with Lipo $8
_(Confirm with owner whether this stays on the new site.)_

### Complimentary Drinks (limit 2 per customer)
Soft drinks (Coke, Diet Coke, Dr Pepper, Diet Dr Pepper, Sprite) · Juice (orange, cranberry, pineapple) · Red wine (Merlot, Sangria) · White wine (Chardonnay, Moscato) · Champagne · Water · Cocktails: Cosmopolitan, Sex on the Beach, Mai Tai, Blue Hawaiian, Mojito, Tequila Sunrise, Mimosa, Frozen Margaritas (lime, strawberry), Long Island
