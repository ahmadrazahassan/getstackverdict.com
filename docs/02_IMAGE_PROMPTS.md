# BRAND IMAGE PROMPT LIBRARY: {{BRAND_NAME}}

> This is the companion to `01_WEBSITE_MASTER_PROMPT.md`. Every photo and illustration on the site comes from this file, so the brand looks like one company, not a collage of stock.
> Image IDs (H-01, S-05, …) are the same ones the master prompt refers to.

---

## 0. How to use this file

1. **Pick the family** for the slot (§3): photo (A), spot or scene illustration (B), or UI-proof composite (C, built in code, never generated).
2. **Assemble the prompt:** `[STYLE BLOCK]` + `scene text` + `[NEGATIVE BLOCK]`. Copy the style and negative blocks **word for word** from §4. Never paraphrase them; consistency depends on it.
3. **Use the aspect ratio and size** from the prompt's header line and §7.
4. **Generate 4 variations.** Pick one using the QA checklist (§11), then post-process (§10).
5. **Name, export and write alt text** using §7.

---

## 1. The look in one paragraph

Calm, credible, North American and real. **Photography** shows actual people doing actual finance, HR and operations work in ordinary US and Canadian workplaces (a construction site trailer in Denver, a payroll office in Mississauga, a nonprofit in Atlanta), lit by daylight, documentary in tone, never staged. **Illustrations** are flat, geometric and literal, using a strict palette of cobalt blue, pale blue, near-black and a tiny touch of fresh green, isolated on transparent backgrounds. No sci-fi, no AI glow, no sparkles, no rockets, no "Corporate Memphis" figures.

---

## 2. Image palette and color ratios

| Color | Hex | Share of an image | Where it shows up |
|---|---|---|---|
| White / Pale blue | `#FFFFFF` / `#F3F7FF` | ~55% | Walls, paper, daylight, negative space |
| Near-black | `#1D1D1F` | ~20% | Clothing, furniture, laptop bodies, illustration details |
| Cobalt blue | `#0A65FC` (+ `#B3CFFF` tint) | ~20% | A shirt, a folder, a chair, a wall panel; the main fill in illustrations |
| Fresh green | `#5DE372` | **≤ 5%** | **One** small accent: a plant, a mug, a sticky note, a hi-vis detail, a binder clip |

**Never:** purple, orange-dominant scenes, neon, heavy teal-and-orange grading, or saturated rainbow palettes.

---

## 3. The three image families

### A. Editorial photography ("people at work")
- **Where:** home hero, Canada section, guide featured images, trust pages, newsletter band, social.
- **Feel:** documentary, mid-task, candid. People are busy, not posing. The software lives on the screens as soft, out-of-focus abstract shapes.
- **Composition:** subject on one third, with **clean negative space** on the other side so code-built UI cards (score bars, price chips) can float over the image without covering faces.

### B. Illustrations (spot and scene)
- **Where:** category header art, "How we test" steps, empty states, 404/500, wizard, newsletter, trust pages, onboarding.
- **Feel:** flat vector, literal objects (ledgers, receipts, hard hats, pay stubs), realistic human proportions, transparent background.
- **Best tool:** a vector-native generator (e.g., Recraft) with a custom palette locked to the brand hex values, exported as **SVG**. Otherwise generate on pure white, then remove the background (§10).

### C. UI-proof composites (built in code, never generated)
- Floating cards over photos (ScoreBar card, price chip, "Top Pick" badge), product screenshots, OG/social images.
- **These are React and HTML, not AI images.** That's what keeps them sharp, accurate and on-brand.

---

## 4. Master style blocks (copy word for word)

### 4.1 `[PHOTO_STYLE]`
```
Editorial documentary photograph of a real North American workplace, full-frame camera, 35mm lens at f/2.8, natural window daylight with soft directional light, neutral-cool white balance around 5200K, true-to-life skin texture, light matte color grade with gently lifted blacks, clean and uncluttered modern interior, color palette dominated by white, pale blue (#F3F7FF) and near-black (#1D1D1F), cobalt blue (#0A65FC) accents in clothing or decor, exactly one small fresh green (#5DE372) accent object, candid moment mid-task, subjects not looking at the camera, every computer, tablet and phone screen shows soft out-of-focus abstract interface blocks with no readable text, realistic hands, US Letter paper on desks, North American power outlets and fixtures, professional and approachable mood, photorealistic.
```

### 4.2 `[PHOTO_NEGATIVE]`
```
readable text, letters, numbers, words, captions, watermark, signature, logos, brand names, trademarks, readable screens, holograms, floating icons, glowing neon, futuristic HUD, robots, sparkles, stars, lightning, rockets, lens flare, light leaks, bokeh balls, purple tones, orange cast, teal-and-orange grade, heavy vignette, oversaturated colors, plastic or airbrushed skin, uncanny faces, extra or fused fingers, distorted hands, warped keyboards, duplicated people, stock-photo handshake, thumbs up, pointing at screen, high-five, exaggerated grins, looking into camera, cluttered desk, tangled cables, A4 paper, European plugs, UK or EU street signs, suits and ties in casual offices.
```

### 4.3 `[ILLUSTRATION_STYLE]`
```
Flat vector spot illustration, clean geometric shapes with subtly rounded corners, flat color fills only, no gradients, no textures, no noise, no 3D, no drop shadows except one flat soft ground shadow shape in #E3E8F2, strict limited palette: cobalt blue #0A65FC, light blue #B3CFFF, pale blue #F3F7FF, near-black #1D1D1F for small details and hair, white, and fresh green #5DE372 used only as one or two tiny accents, thin 1.5px #1D1D1F line work only for fine details, realistic human proportions (not Corporate Memphis, no oversized limbs, no tiny heads), simplified faces with minimal calm features, diverse natural skin tones, objects drawn literally and recognizably, centered composition with generous empty space around the subject, isolated on a transparent background.
```

### 4.4 `[ILLUSTRATION_NEGATIVE]`
```
text, letters, numbers, words, logos, watermark, gradients, glow, neon, sparkles, stars, confetti, lightning bolts, rockets, robots, brains, magic wands, crowns, diamonds, light bulbs, 3D render, isometric, clay style, photorealism, textures, grain, purple, orange, pink, rainbow colors, background scenery, frames, borders, Corporate Memphis, exaggerated limbs, emoji style, cartoon mascots.
```

### 4.5 `[SCENE_ILLUSTRATION_STYLE]` (wider scenes for guide headers, when a photo isn't right)
```
Same as [ILLUSTRATION_STYLE] but as a wide editorial scene: a simple interior or worksite drawn in flat geometric shapes, background wall in #F3F7FF, floor in white, two to three people engaged in a specific work task, furniture and equipment drawn literally, plenty of breathing room, background filled flat #F3F7FF (not transparent).
```

---

## 5. Casting and realism rules (photos and illustrations)

- **Represent the US and Canada as they really look:** Black, white, Hispanic/Latino, East Asian, South Asian, Middle Eastern, Indigenous and mixed-heritage people. Ages 24–65, women and men. Occasionally include visible disability as ordinary, not as a theme (a wheelchair user at a standing-height desk, a hearing aid, a cane).
- **Roles we show** (our readers): controller, CFO, staff accountant, AP specialist, bookkeeper, payroll manager, HR generalist, operations director, warehouse lead, construction project accountant, site superintendent, small business owner, nonprofit finance director, clinic administrator, restaurant manager, IT admin, CPA-firm partner.
- **Wardrobe:** business casual for offices (knitwear, button-downs, blazers without ties). Hi-vis vests and hard hats on construction and warehouse sites (fluorescent yellow-green hi-vis fits the green accent). Practical uniforms for field service.
- **Body language:** focused, collaborative, mid-task: reviewing a printed report, typing, discussing at a whiteboard (blank or abstract), checking a tablet on a site, scanning a box.
- **Truthfulness:** AI-generated people are **decorative only**. Never present them as real customers, reviewers, authors, team members or "advisors", and never caption them with names, quotes or stats.

---

## 6. Settings library (mix these for variety; avoid readable signage)

**United States**
- Austin, TX: open-plan software company finance corner, warm wood and white walls
- Columbus, OH: mezzanine office overlooking a manufacturing floor
- Chicago, IL: distribution center office with glass wall to racking aisles; also a downtown glass meeting room
- Atlanta, GA: nonprofit office with binders, donated furniture, big windows
- Denver, CO: construction site trailer with blueprints, mountains faint in the distance
- Phoenix, AZ: HVAC contractor yard with service vans, bright desert light (no logos on vans)
- Seattle, WA: SaaS startup with a rainy window and plants
- New York, NY: small CPA firm with stacked client folders in a brick-wall office
- Nashville, TN: healthcare clinic back office

**Canada**
- Toronto, ON: accounting firm high floor, generic skyline with a distant tower silhouette, winter light
- Mississauga, ON: payroll office in a manufacturing plant
- Vancouver, BC: startup office with mountains and water through the window, overcast
- Calgary, AB: construction company office, snow on the ground, low prairie sun
- Edmonton, AB: field service owner in a pickup truck cab
- Montréal, QC: back office of a neighborhood bakery or café, brick walls, snowy street outside
- Québec City, QC: bilingual small team in a historic stone building office
- Halifax, NS: seafood distributor's office near the harbor
- Winnipeg, MB: family-run trucking company dispatch office
- Ottawa, ON: nonprofit or association office

---

## 7. Technical specs, naming, alt text

| Placement | Family | Ratio | Master export | Delivered formats | Max weight |
|---|---|---|---|---|---|
| Home hero (H-01/H-02) | A | 4:5 | 2400×3000 | AVIF + WebP via `next/image` | 280 KB (AVIF) |
| Home Canada band (H-03) | A | 3:2 | 2400×1600 | AVIF + WebP | 220 KB |
| Guide featured (G-xx) | A or B-scene | 16:9 | 2400×1350 | AVIF + WebP | 220 KB |
| Canada guides (CA-xx) | A | 16:9 | 2400×1350 | AVIF + WebP | 220 KB |
| Trust pages (T-xx) | A | 3:2 | 2400×1600 | AVIF + WebP | 220 KB |
| Category header art (C-xx) | B | 1:1, transparent | 1024×1024 | **SVG preferred**, else PNG → WebP with alpha | 40 KB SVG |
| Spot illustrations (S-xx) | B | 1:1 or 4:3, transparent | 1024×1024 / 1200×900 | SVG preferred | 40 KB SVG |
| Social/OG | C (code) | 1.91:1 | 1200×630 | `next/og` | — |

- **File names:** `{id}_{short-slug}_{w}x{h}.{ext}`, all lowercase. Example: `h-01_controller-month-end_2400x3000.avif`.
- **Storage:** Supabase Storage bucket `editorial-images/{family}/` (or `/public/images/` for static assets used everywhere).
- **Alt text:** ≤ 125 characters. Describe what's happening and why it matters. Don't start with "Image of". Decorative spot illustrations next to a heading get `alt=""`.
- **Strip EXIF.** Keep a private log for each image: model, version, seed and full prompt, in `/docs/image-log.csv`.

---

## 8. The prompts

> Format: **ID · placement · ratio**, then the scene text (wrap it with the style and negative blocks), then suggested alt text.

### 8.1 Home (H)

**H-01 · Home hero (right column) · 4:5**
```
[PHOTO_STYLE] A controller in her late 40s, Black woman with short natural hair, navy knit sweater, stands at a height-adjustable desk reviewing month-end close numbers on a large monitor with abstract out-of-focus blocks; a colleague, South Asian man in his early 30s in a light blue button-down, holds a printed report beside her and they discuss it calmly. Mid-size US city office in the morning, white walls, a cobalt blue accent wall far behind, one small green succulent on the desk. Subjects occupy the left two-thirds; the upper-right third is clean pale wall for overlay cards. [PHOTO_NEGATIVE]
```
Alt: "Controller and a colleague reviewing month-end close numbers at a standing desk"

**H-02 · Home hero (alternate, A/B test) · 4:5**
```
[PHOTO_STYLE] Owner of a mid-sized construction company, Latino man in his 50s, grey work jacket, sits in a tidy site-office trailer reviewing job costs on a tablet; a white hard hat and rolled blueprints rest on the desk, a fluorescent yellow-green hi-vis vest hangs on the chair, Colorado foothills soft through the window. Subject on the left, calm negative space on the right. [PHOTO_NEGATIVE]
```
Alt: "Construction company owner reviewing job costs on a tablet in a site office"

**H-03 · Home "Running a business in Canada?" band · 3:2**
```
[PHOTO_STYLE] Owner of a neighborhood bakery in Montréal, East Asian woman in her mid 30s with a flour-dusted cobalt apron, works on a laptop in the small back office running payroll, brick wall, a mug of coffee with a green sleeve, a snowy street visible through a frosted window, early morning winter light. Subject on the right third, open space on the left. [PHOTO_NEGATIVE]
```
Alt: "Montréal bakery owner running payroll on a laptop in her back office on a winter morning"

**H-04 · Home newsletter band · 3:2**
```
[PHOTO_STYLE] A finance manager in his early 40s, white man with a short beard, reads on a tablet with a coffee at a quiet window seat in an office lounge, late afternoon, relaxed but focused, cobalt blue chair, a small green plant on the ledge. Subject on the left, soft empty wall on the right. [PHOTO_NEGATIVE]
```
Alt: "Finance manager reading industry news on a tablet in an office lounge"

### 8.2 Category header art (C), spot illustrations, 1:1, transparent

All C-prompts: `[ILLUSTRATION_STYLE] + scene + [ILLUSTRATION_NEGATIVE]`.

| ID | Category | Scene text |
|---|---|---|
| C-01 | Accounting | An open ledger book with blank ruled lines, a desk calculator, a small stack of receipts held by a green binder clip, a pen resting diagonally. |
| C-02 | ERP / Financial management | Three connected building shapes (an office tower, a warehouse, a small factory) linked by thin dashed lines to a central blue card with abstract bar shapes. |
| C-03 | AP automation | A neat stack of blank invoices sliding into an inbox tray, one invoice marked with a green check, a small calendar card beside it. |
| C-04 | Expense management | A smartphone photographing a paper receipt, a corporate card leaning on the phone, two more receipts nearby. |
| C-05 | Payroll (US) | A pay stub envelope with a window, a wall calendar card with one date circled in green, a short stack of coins. |
| C-06 | Payroll (Canada) | Same composition as C-05 plus a small simple maple leaf shape printed on the envelope in blue (no text). |
| C-07 | HR / HRIS | Three simplified employee profile cards arranged as a small org chart connected by lines, one card highlighted in blue. |
| C-08 | Recruiting / ATS | A résumé page with abstract lines, a clipped ID badge on a lanyard, a small magnifying glass over the résumé. |
| C-09 | Time & scheduling | A round wall clock and a timesheet card with abstract filled blocks for shifts, one shift block in green. |
| C-10 | PEO / EOR | A simple outline map of North America in pale blue with two desk icons placed in the US and Canada connected by a dashed arc. |
| C-11 | Inventory | A metal shelving unit with labeled-looking (blank) cardboard boxes and a handheld barcode scanner in front. |
| C-12 | Manufacturing | A clipboard with a blank checklist, a machined metal part, and a gear shape in blue. |
| C-13 | Construction | A white hard hat, a rolled blueprint tied with a band, and a spirit level with a green bubble. |
| C-14 | Field service | A service van side view (no text), an open toolbox, and a phone showing an abstract map pin. |
| C-15 | Project management | A board with three columns of blank cards, one card mid-move between columns. |
| C-16 | Procurement | A purchase order sheet, a round approval stamp in blue, and a small shopping cart. |
| C-17 | CRM | A small stack of contact cards, a pipeline of three stepped bars getting narrower, and a desk phone. |
| C-18 | POS | A countertop card terminal with a receipt curling out, and a small storefront awning in blue and white stripes. |
| C-19 | Help desk | A headset resting on a laptop showing two abstract chat bubbles. |
| C-20 | Email marketing | An envelope with a card sliding out showing a simple bar chart, and a small calendar card. |
| C-21 | Sales tax / tax | A balance scale in near-black, a blank tax form card, and a calculator. |
| C-22 | Billing & subscriptions | A blank invoice card, a credit card, and a circular arrow loop shape behind them in light blue. |
| C-23 | FP&A / budgeting | Two overlapping report cards, one with ascending bars and one with a line chart, plus a pencil. |
| C-24 | Nonprofit accounting | A donation box with a slot, a ledger, and a grant folder held by a green clip. |
| C-25 | Real estate / property | A simple house outline, a key on a ring, and a ledger card. |
| C-26 | Accounting firms | A leather briefcase, a stack of client folders with colored tabs (blue, near-black, one green), a calculator. |
| C-27 | Mid-market accounting (Sage Intacct-type pages) | Three small entity cards stacked and merging into one consolidated report card with abstract bars. |

### 8.3 "How we test" and trust-flow spots (S-05 to S-07 are used on the home page)

| ID | Placement | Ratio | Scene text (with `[ILLUSTRATION_STYLE]` / `[ILLUSTRATION_NEGATIVE]`) |
|---|---|---|---|
| S-05 | Step 1: Hands-on testing | 1:1 | A reviewer's desk seen at a slight angle: open laptop with abstract interface blocks, a stopwatch, and a notebook with checkbox lines; a hand holding a pen over the notebook. |
| S-06 | Step 2: Price verification | 1:1 | A price tag hanging from a string, a calendar card with a green check on a date, and a magnifying glass over the tag. |
| S-07 | Step 3: Expert fact-check | 1:1 | A clipboard with a checklist of blank lines, reading glasses resting on it, and a shield shape with a check mark in blue. |

### 8.4 Empty states, system and UI spots (S)

| ID | Placement | Ratio | Scene text |
|---|---|---|---|
| S-01 | Search: no results yet | 4:3 | A magnifying glass hovering over a row of three blank software cards. |
| S-02 | Shortlist wizard intro | 1:1 | A clipboard holding three cards, each with a small check mark, the top one highlighted in blue. |
| S-03 | Compare (empty tray / intro) | 4:3 | Two empty dashed-outline cards side by side with a small balance scale between them. |
| S-04 | Saved products (empty) | 4:3 | An open folder with a small heart shape on the tab, empty inside. |
| S-08 | Newsletter signup | 1:1 | An envelope with a report card sliding out showing ascending bars, one bar in green. |
| S-09 | No user reviews yet | 4:3 | A blank feedback card with a pencil resting on it and a small empty speech bubble. |
| S-10 | Filter returned nothing | 4:3 | A magnifying glass over an empty open folder, with a small funnel shape beside it. |
| S-11 | Review submitted | 1:1 | A card dropping into an inbox tray with a green check mark on the tray. |
| S-12 | Review pending moderation | 1:1 | An hourglass beside a card under a small magnifying glass. |
| S-13 | Price calculator intro | 1:1 | A calculator next to a horizontal slider control and a small stack of coins. |
| S-14 | Error 500 | 4:3 | A desk lamp with its plug pulled out of the wall socket, the cord lying loosely on the floor. |
| S-15 | Canada callout | 1:1 | A simple outline map of North America in pale blue with Canada filled in cobalt blue and a small map pin in green. |
| S-16 | US callout | 1:1 | The same map with the United States filled in cobalt blue and a small map pin in green. |
| S-17 | Security & compliance section | 1:1 | A closed padlock resting on a document folder with a shield shape behind it. |
| S-18 | Integrations section | 1:1 | Two cards connected by a plug and socket in the middle, cables neat. |
| S-19 | Implementation & migration | 4:3 | Boxes moving along a short conveyor from a small old building outline to a modern building outline. |
| S-20 | 404 page | 4:3 | A person in business casual holding an unfolded paper map, standing beside a signpost with blank arrow boards, calm and slightly amused. |
| S-21 | Write a review | 1:1 | A hand writing on a feedback card with a pen, a coffee mug with a green sleeve nearby. |
| S-22 | For vendors | 1:1 | A small storefront building outline next to a document with a blue seal. |
| S-23 | Sign in / account | 1:1 | A key resting on an ID card. |
| S-24 | Cookie preferences | 1:1 | A settings card with three toggle switches, two on in blue and one off. |
| S-25 | How we make money | 4:3 | A simple diagram-like scene: a reader at a laptop, an arrow to a vendor storefront outline, and a small coin returning on a dashed path to a newsroom desk. |

### 8.5 Guide featured images (G), 16:9, `[PHOTO_STYLE]` unless noted

**G-01 · "Outgrowing QuickBooks: Signs and a Migration Guide"**
```
[PHOTO_STYLE] A staff accountant in his early 30s, Middle Eastern man in a grey quarter-zip, at a desk with two monitors of abstract blurred spreadsheets and a thick stack of printed US Letter reports with colored tabs, rubbing his temple thoughtfully, late afternoon light, Austin, Texas office. [PHOTO_NEGATIVE]
```
Alt: "Accountant working through stacks of spreadsheets at the end of the day"

**G-02 · "Best Multi-Entity Accounting Software"**
```
[PHOTO_STYLE] Three finance team members (white woman 50s, Black man 40s, Hispanic woman 30s) in a glass-walled meeting room in Chicago comparing three printed financial statements laid side by side on the table, laptop open with abstract charts, overcast city light. [PHOTO_NEGATIVE]
```
Alt: "Finance team comparing financial statements for three business entities"

**G-03 · "Best Nonprofit Fund Accounting Software"**
```
[PHOTO_STYLE] A nonprofit finance director, Indigenous woman in her 40s, and a program manager, East Asian man in his 30s, at a shared desk in an Atlanta nonprofit office reviewing a grant budget in a binder, donated mismatched chairs, bright windows, one green binder. [PHOTO_NEGATIVE]
```
Alt: "Nonprofit finance director reviewing a grant budget with a program manager"

**G-04 · "Best Construction Accounting Software"**
```
[PHOTO_STYLE] A project accountant, white woman in her 30s with a fluorescent yellow-green hi-vis vest over a navy fleece, at a laptop inside a Denver site trailer, blueprints pinned on the wall, a hard hat on the shelf, cranes soft through the window. [PHOTO_NEGATIVE]
```
Alt: "Project accountant tracking job costs inside a construction site trailer"

**G-05 · "Best Accounting Software for SaaS Companies (ASC 606)"**
```
[PHOTO_STYLE] A startup finance lead, South Asian woman in her early 30s, standing at a whiteboard with an abstract timeline of colored blocks (no writing), a laptop open on a high table, rainy Seattle window, plants. [PHOTO_NEGATIVE]
```
Alt: "SaaS finance lead mapping revenue schedules on a whiteboard"

**G-06 · "Best Payroll Software"**
```
[PHOTO_STYLE] A payroll manager, Black man in his 50s with reading glasses, at a desk on a mezzanine office in a Columbus, Ohio manufacturing plant, factory floor visible through the window behind him, checking a pay run on a laptop with abstract blocks. [PHOTO_NEGATIVE]
```
Alt: "Payroll manager checking a pay run in a manufacturing plant office"

**G-07 · "Best AP Automation Software"**
```
[PHOTO_STYLE] An accounts payable specialist, white woman in her 40s, feeding a stack of paper invoices into a desktop document scanner, a sorted tray of envelopes beside her, a green sticky note on the monitor edge. [PHOTO_NEGATIVE]
```
Alt: "Accounts payable specialist scanning a stack of paper invoices"

**G-08 · "Best Expense Management Software"**
```
[PHOTO_STYLE] A regional sales manager, Hispanic man in his 30s, seated in an airport gate area photographing a paper receipt with his phone, roller bag beside him, large windows with an airplane soft in the background, no airline branding. [PHOTO_NEGATIVE]
```
Alt: "Sales manager photographing a receipt with his phone at an airport gate"

**G-09 · "Best ERP Software"**
```
[PHOTO_STYLE] An operations director, East Asian woman in her 40s in a cobalt blazer, walking down a Chicago distribution-center aisle with a tablet, tall racking with plain brown boxes, warehouse daylight from skylights. [PHOTO_NEGATIVE]
```
Alt: "Operations director checking inventory levels on a tablet in a warehouse aisle"

**G-10 · "Best HR Software"**
```
[PHOTO_STYLE] An HR generalist, white man in his late 20s, welcoming a new hire, Black woman in her 20s, at a desk with a laptop showing an abstract onboarding checklist, a welcome folder and a coffee mug, bright open office. [PHOTO_NEGATIVE]
```
Alt: "HR generalist onboarding a new employee at her first-day desk"

**G-11 · "Best Inventory Management Software"**
```
[PHOTO_STYLE] A warehouse lead, Middle Eastern woman in her 30s wearing a fluorescent yellow-green vest, scanning a box on a shelf with a handheld scanner, plain boxes, no readable labels, cool daylight. [PHOTO_NEGATIVE]
```
Alt: "Warehouse lead scanning a box to update inventory"

**G-12 · "Best Field Service Software"**
```
[PHOTO_STYLE] An HVAC technician, Black man in his 30s in a navy work uniform, checking his next job on a phone beside an open white service van in Phoenix, tools neatly stored, bright desert morning. [PHOTO_NEGATIVE]
```
Alt: "HVAC technician checking his next service call beside his van"

**G-13 · "Software Implementation & Migration Checklist"**
```
[PHOTO_STYLE] Two people, a controller (white woman 50s) and an implementation consultant (South Asian man 40s), at a long table with two laptops and a printed project timeline of abstract bars, sticky notes in blue and one green, focused planning session. [PHOTO_NEGATIVE]
```
Alt: "Controller and implementation consultant planning a software rollout timeline"

**G-14 · "Security & Compliance: SOC 1 vs SOC 2 for Finance Software"**
```
[PHOTO_STYLE] A CFO, Black woman in her 50s in a charcoal blazer, signing a printed audit document in a quiet glass office, laptop closed, a cobalt folder on the desk, calm overcast light. [PHOTO_NEGATIVE]
```
Alt: "CFO signing an audit document in her office"

**G-15 · "How to Negotiate Software Pricing"**
```
[PHOTO_STYLE] A finance director, white man in his 40s, on a video call at his desk with a notebook of handwritten (illegible) notes and a calculator, laptop shows blurred video tiles, home-office bookshelf behind. [PHOTO_NEGATIVE]
```
Alt: "Finance director negotiating a software contract on a video call"

**G-16 · "Best Accounting Software for Professional Services"**
```
[PHOTO_STYLE] A principal at a small architecture firm, Hispanic woman in her 40s, reviewing a project budget on a laptop next to a physical building model on the table, studio with large windows. [PHOTO_NEGATIVE]
```
Alt: "Architecture firm principal reviewing a project budget beside a building model"

**G-17 · "Best Accounting Software for Healthcare Practices"**
```
[PHOTO_STYLE] A clinic administrator, East Asian man in his 40s in a light blue shirt, working in a small back office of a Nashville healthcare clinic, filing cabinets, laptop with abstract blocks, scrubs hanging on a hook. [PHOTO_NEGATIVE]
```
Alt: "Clinic administrator managing practice finances in a back office"

**G-18 · "Best POS Systems for Retail"**
```
[PHOTO_STYLE] A boutique owner, white woman in her 30s, at a clean checkout counter with an unbranded card terminal and folded clothes, warm natural light, cobalt shopping bags, one green plant. [PHOTO_NEGATIVE]
```
Alt: "Boutique owner at her checkout counter with a card terminal"

**G-19 · "Best Restaurant Management & Scheduling Software"**
```
[PHOTO_STYLE] A restaurant manager, Black woman in her 30s in an apron, building next week's staff schedule on a tablet in a stainless-steel back-of-house corner before service. [PHOTO_NEGATIVE]
```
Alt: "Restaurant manager building the staff schedule on a tablet before service"

**G-20 · "EOR vs PEO for Hiring Across the US and Canada"**
```
[SCENE_ILLUSTRATION_STYLE] Split scene: on the left an employee working from a home office with a mountain view (Canada), on the right a manager at an office desk (US); a dashed line connects their laptops across the middle. [ILLUSTRATION_NEGATIVE]
```
Alt: "Illustration of a remote employee in Canada connected to a manager in the US"

### 8.6 Canada-specific images (CA), 16:9 unless noted, `[PHOTO_STYLE]`

**CA-01 · "Best Accounting Software in Canada"**
```
[PHOTO_STYLE] A CPA at a Toronto accounting firm, South Asian man in his 40s, reviewing a client file at a high-floor window desk, generic downtown skyline with a distant tower silhouette in winter haze, cobalt chair, green plant. [PHOTO_NEGATIVE]
```
Alt: "Toronto accountant reviewing a client file in a high-rise office"

**CA-02 · "Managing USD and CAD in One Accounting System"**
```
[PHOTO_STYLE] A finance lead at a Vancouver startup, white woman in her 30s, at a laptop by a window with mountains and water under overcast skies, a second monitor with two abstract columns of figures, a reusable water bottle in cobalt. [PHOTO_NEGATIVE]
```
Alt: "Vancouver finance lead reconciling US and Canadian dollar accounts"

**CA-03 · "Construction Accounting in Alberta"**
```
[PHOTO_STYLE] Owner of a Calgary construction company, Indigenous man in his 40s in a canvas work jacket, in a site office trailer with snow outside, low prairie sun, reviewing job costs on a laptop, hard hat on the desk. [PHOTO_NEGATIVE]
```
Alt: "Calgary construction owner reviewing job costs in a site office in winter"

**CA-04 · "GST/HST/QST: Choosing Software That Gets Sales Tax Right"**
```
[PHOTO_STYLE] A café owner in Montréal, Black woman in her 40s, at a small desk in the back office with receipts sorted into piles, laptop with abstract blocks, brick wall, snowy street through the window. [PHOTO_NEGATIVE]
```
Alt: "Montréal café owner sorting receipts for sales tax filing"

**CA-05 · "Best Payroll Software in Canada"**
```
[PHOTO_STYLE] A payroll administrator, Filipino woman in her 30s, in a Mississauga manufacturing plant office, plant floor visible through interior glass, checking a pay run on a laptop, a wall calendar with one green-marked day (no text). [PHOTO_NEGATIVE]
```
Alt: "Payroll administrator processing a pay run in an Ontario plant office"

**CA-06 · "Best Accounting Software for Québec Businesses"**
```
[PHOTO_STYLE] A small bilingual team of three (white man 50s, North African woman 30s, East Asian man 20s) meeting around a table in a historic stone-walled office in Québec City, laptops open, warm winter daylight. [PHOTO_NEGATIVE]
```
Alt: "Small team meeting in a historic stone office in Québec City"

**CA-07 · "Bookkeeping for Trucking Companies"**
```
[PHOTO_STYLE] A dispatcher-bookkeeper at a family-run trucking company in Winnipeg, white woman in her 50s, at a desk with a laptop and a radio handset, unbranded trucks parked outside a frosted window. [PHOTO_NEGATIVE]
```
Alt: "Trucking company bookkeeper managing dispatch and accounts in Winnipeg"

**CA-08 · "Field Service Software for Canadian Trades"**
```
[PHOTO_STYLE] A plumbing business owner in Edmonton, Middle Eastern man in his 30s, sitting in the cab of his pickup truck in winter checking the day's jobs on a phone, toolbox on the passenger seat, breath slightly visible in the cold. [PHOTO_NEGATIVE]
```
Alt: "Edmonton plumber checking the day's jobs on his phone from his truck"

**CA-09 · "Nonprofit Accounting in Canada" · 3:2**
```
[PHOTO_STYLE] A finance coordinator at an Ottawa nonprofit, Black man in his 30s, reviewing donation records with a volunteer, older white woman, at a shared table with binders and a laptop, bright office. [PHOTO_NEGATIVE]
```
Alt: "Ottawa nonprofit finance coordinator reviewing donation records with a volunteer"

**CA-10 · "Inventory and Accounting for Food Distributors" · 3:2**
```
[PHOTO_STYLE] An office manager at a Halifax seafood distributor, white woman in her 40s in a fleece, at a desk overlooking a cold-storage loading area, harbor faintly visible, laptop and clipboard. [PHOTO_NEGATIVE]
```
Alt: "Halifax distributor office manager tracking orders beside the loading area"

### 8.7 Trust pages (T), 3:2, `[PHOTO_STYLE]`

> Replace these with **real photos of your team** as soon as you have them. AI images here are placeholders only and must never be captioned as your team.

**T-01 · About page (placeholder mood image)**
```
[PHOTO_STYLE] An editorial workroom: a long white table with laptops showing abstract interfaces, printed test checklists with checkboxes, a stopwatch, and coffee mugs; three people focused on testing software, seen from a medium-wide angle, daylight. [PHOTO_NEGATIVE]
```
Alt: "Editorial workroom set up for hands-on software testing"

**T-02 · Methodology page**
```
[PHOTO_STYLE] Close-up over the shoulder of a reviewer timing a benchmark task: one hand on a laptop trackpad, the other starting a physical stopwatch, a notebook with checkbox lines beside the laptop. [PHOTO_NEGATIVE]
```
Alt: "Reviewer timing a benchmark task while testing accounting software"

**T-03 · For vendors page**
```
[PHOTO_STYLE] A product marketing manager at a software company, Hispanic woman in her 30s, preparing product documentation at a laptop in a bright modern office with a cobalt sofa in the background. [PHOTO_NEGATIVE]
```
Alt: "Software company marketer preparing product information for review"

### 8.8 Recurring illustrated cast (optional, for illustration consistency only)
Use these fixed descriptions whenever a person appears in illustrations, so the same "characters" recur across the site. They're illustrated characters, never presented as real people.
- **Maya:** controller, Black woman, 40s, short natural hair, navy sweater, round glasses.
- **Andre:** construction business owner, Latino man, 50s, grey work jacket, salt-and-pepper beard.
- **Priya:** HR lead, South Asian woman, 30s, long dark braid, cobalt blazer.
- **Luc:** Montréal shop owner, white man, 30s, rolled sleeves, green apron (the green accent).
- **Grace:** payroll manager, East Asian woman, 50s, bob haircut, light blue cardigan.

---

## 9. Never generate these with AI

| Item | Why | Do this instead |
|---|---|---|
| Product screenshots / software UI of real products | Misleading; breaks trust and possibly vendor terms | Capture real screenshots during testing |
| Vendor logos or "badges" of real brands | Trademark issues, inaccuracy | Official press-kit logos, used nominatively |
| Author headshots, team photos, "advisor" portraits | Deceptive personas (FTC / Competition Act) | Real photos of real people with consent |
| Customer or reviewer photos tied to quotes | Fake testimonials | Real reviewers only, opt-in |
| Award seals that imitate other publishers | Misleading | Our own code-drawn `{{AWARD_NAME}}` shield SVG |
| Images with text baked in | Unreadable, not translatable, bad for accessibility | Put text in HTML over the image |
| Charts or data visualizations | Fake numbers | Recharts from real data |
| Recognizable real people, celebrities, or real company premises | Rights issues | Fictional, generic settings |

---

## 10. Model-specific settings (use the latest version of each tool)

| Tool | Best for | Settings |
|---|---|---|
| **Midjourney** (latest version) | Photography (A) | `--ar 4:5` (or 16:9, 3:2) `--style raw --stylize 50`; put the negatives in `--no`. Upload your best approved photo as a **style reference** (`--sref`) and reuse it on every prompt for a consistent grade. |
| **OpenAI GPT Image** (latest) | Photos and illustrations with good prompt adherence | For illustrations, request a **transparent background** and PNG output. Use the highest quality setting. |
| **Google Imagen / Gemini image** (latest) | Photography, consistent people across a series | Attach an approved image as the style reference. Ask for "same lighting and color grade as the reference". |
| **FLUX** (latest Pro / Kontext) | Photoreal scenes, edits | Lock the **seed** per series. Use Kontext to edit an approved image (change the person or setting) while keeping the grade. |
| **Recraft** (latest) | **Vector spot illustrations (B), recommended** | Create a custom palette with exactly `#0A65FC #B3CFFF #F3F7FF #1D1D1F #FFFFFF #5DE372`, choose a flat vector style, export **SVG**, and save the style so every C/S image reuses it. |
| **Ideogram** (latest) | Alternative for illustrations | Use "Design" style with the palette; turn off magic prompt so it doesn't rewrite your prompt. |

**Consistency techniques**
- One approved "anchor" image per family. Always pass it as the style reference.
- Fixed seeds per series (e.g., all G-images share a seed family).
- Batch-generate a series in one session.
- Lock the palette (vector tools).

---

## 11. QA checklist (an image ships only if all of these are true)

- [ ] No readable text, logos, signage or brand marks anywhere (zoom to 200%).
- [ ] Hands, fingers, keyboards and faces look natural. No duplicates or warping.
- [ ] Palette: white/pale blue dominant, cobalt present, **only one small green accent**, no purple or orange casts.
- [ ] The setting reads as **North American** (US Letter paper, NA outlets, plausible US or Canadian interiors, winter realism for Canadian scenes).
- [ ] People are mid-task, not posing, not looking at the camera (photos).
- [ ] No sparkles, rockets, lightning, robots, holograms or glowing UI.
- [ ] Negative space where the layout needs it (hero: room for the code-built cards).
- [ ] Illustration background is transparent (spots) or flat `#F3F7FF` (scenes); no stray artifacts in the alpha channel.
- [ ] Export: correct ratio, AVIF/WebP (photos) or SVG (illustrations), under the weight budget, EXIF stripped.
- [ ] Alt text written, file named per §7, entry added to `/docs/image-log.csv`.

---

## 12. Post-processing (fast, consistent)

1. **Photos:** crop to the exact ratio. Do a light global grade only if needed (match the anchor image: lifted blacks around +3%, a slight cool shift). Remove any stray text or logos with generative fill. Export a 2400px master, then let `next/image` produce the sizes.
2. **Illustrations:** if not generated as vector, trace to SVG (Recraft vectorize or Illustrator Image Trace with 6 colors). Snap the colors to the exact palette hex values. Simplify paths. Run SVGO. Make sure `viewBox` is set and there's no embedded raster.
3. **Accessibility:** decorative illustrations get `alt=""`. Meaningful photos get alt text from this file.
4. **Store and log:** upload to Supabase Storage `editorial-images/…` and record the model, seed and prompt in the image log.
