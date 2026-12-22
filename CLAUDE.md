# Gifting Ground: Mockup Designs

Page designs for **Gifting Ground**, a customised gifting business. The goal of this project is to design the website's pages and get the client to approve them. It is a design project: no backend, payments, CMS or production build here.

Gifting Ground has the same business model as https://www.thecustomizers.in/ (the "reference site"). Use that site to understand the business, not as a design to copy.

## Business model

Everyday products are customised with a name, photo or logo and sold to two audiences:

| Audience | Buys | Needs from the site |
|---|---|---|
| Companies (B2B) | Logo-branded gifts and boxed combos, for employees, clients and events | Proof of quality, branding examples, an easy bulk enquiry |
| Individuals (B2C) | Personalised gifts: couple, kids, home, religious | Inspiration, clear personalisation options, a quick way to ask |

**How customers order:** browse photos by category, then contact the business on WhatsApp or by phone to agree the design, quantity and price. It is a catalogue that produces enquiries, not a checkout store.

**Customisation methods:** T-shirt, mug and cap printing, UV DTF printing, laser engraving, wooden cutouts and engraved frames, wooden and LED name plates.

### Categories on the reference site

The grouping is ours, for navigation. The 28 categories are theirs.

- **Corporate and combos:** Corporate Combo, Diary Pen Combo, Pen Keychain, Sleek Combo, Trophy, Badge
- **Office and desk:** Diary/Notebook, Custom Pen, Card Holder, Desk Organizer, Leather Gifts, Gadgets
- **Drinkware:** Custom Bottle, Custom Mugs
- **Clothing and carry:** Clothing (T-shirts, uniforms, caps, aprons), Bags, Keychain, Accessories
- **Home and decor:** House Plate, Wooden Frames, LED Frames, Engraving, Custom Cutout, Cushion, Magnets, Show Piece
- **Other:** Kids Products, Boxes (gift packaging)

## Reference site review (checked 21 Dec 2026)

**Keep:** the wide range, real photos of finished branded work, the always-visible WhatsApp button, Google rating, client logos, and stats.

**Improve on:**
- There is no navigation menu or search. Visitors scroll one long grid of 28 categories.
- Category pages are photo walls with no product names, descriptions, prices, minimum quantities or enquiry buttons.
- There is no enquiry form. WhatsApp, phone and email are the only routes.
- B2B and B2C products are mixed together with no separate path for companies.
- Nothing explains how ordering works, delivery times or returns.
- `/category/all-products` and `/product-page/*` are leftover Wix demo items (eye serum, wooden chair). Ignore their prices and cart.

The site is JavaScript-rendered, so plain fetching returns almost nothing. Use a real browser (e.g. Playwright) to look at it.

## Pages to design

Proposed list, not yet confirmed by the client. Update the status as work moves.
Statuses: Not started → Draft → Sent to client → Changes requested → Approved

| # | Page | Purpose | Status |
|---|---|---|---|
| 1 | Home | Explain the offer, split companies and individuals, show categories and proof | Approved (v1) |
| 2 | Category listing | Browse one category; one template serves all categories. Example: custom bottles | Draft |
| 3 | Product detail | Photos, details, enquire on WhatsApp. Example: name-engraved steel bottle | Draft |
| 4 | Corporate gifting | Landing page for companies: combos, process, bulk enquiry | Draft |
| 5 | Enquiry / get a quote | Product, quantity, logo or photo upload, date needed | Draft |
| 6 | About | Story, workshop, customisation methods | Draft |
| 7 | Contact | WhatsApp, phone, map, hours | Draft |

Pages 2 to 7 are in `designs/v1/{category,product,corporate,quote,about,contact}/`.

Home is approved. Its header, footer, colours, type and components are the standard for every other page.

## Design rules

- **Enquiry first.** Every page has one clear main action: WhatsApp or request a quote. Do not add a cart, checkout or login unless the client asks.
- **Mobile first.** Design at 390px and 1440px, and show the client both.
- **Photos lead.** Show products with visible customisation (a name, photo or logo), not blank stock items.
- **Consistent.** Header, footer, product card, buttons, colours and type are shared across all pages.
- **Accessible.** Readable contrast, tap targets of at least 44px, alt text on images.
- **Local.** Prices in ₹, Indian names and occasions (Diwali, Rakhi, weddings, work anniversaries) in sample content.

## Content rules

- Never use The Customizers' name, logo, text, contact details, client logos or statistics in Gifting Ground designs.
- **Exception for product photos (the user's decision, 22 Dec 2026):** product photos on the v1 pages come from the reference site as temporary placeholders. Each page's `credits.txt` lists their source. The user will remove brand and customer names from them; otherwise they must be replaced before anything is published. Leave out photos with copyrighted characters. Design notes on the pages say "temporary placeholders" and never name the reference site.
- Photos that are not of products use free stock photos (Unsplash), credited in `credits.txt`.
- Do not invent facts about Gifting Ground. Mark unknown content clearly, e.g. `[Phone number]`, `[Client logo]`, `[Google rating]`.
- Sample prices, reviews and product names are fine only when labelled as samples.
- Avoid copyrighted characters and brands in sample products. The reference site uses some.

## Working method

Default until the user says otherwise: static HTML and CSS with no build step, so the client can open designs in a browser.

- Folder structure: `designs/<version>/<page>/index.html`, with that page's own `assets/` folder beside it

  ```
  designs/v1/home/index.html
  designs/v1/home/assets/{css,js,images,fonts}/
  ```
- Every page folder is self-contained: relative paths, fonts stored locally, nothing loaded from other folders or websites. Copy shared parts (header, footer, tokens) into each new page of the same version.
- Pages must work when `index.html` is opened by double-click, so no external SVG `<use>` files and no JavaScript modules
- Record the source and licence of every photo in `assets/images/credits.txt`
- Check each page in a browser at both widths before calling it ready
- Shared parts (tokens, header, footer, buttons, form fields, product card, page head band) are copied into every page's CSS and JS. A change to one belongs in every page of the version.
- `temp/build/` (git-ignored, on this machine only) holds the sources the v1 inner pages were assembled from (`python temp/build/build.py`). The files in `designs/` are what counts; if you edit them directly, the sources in `temp/build/` go out of date.
- Do not change an approved page without the user's agreement
- Record client feedback and decisions in the log below

## Approved design (v1)

The client approved v1. Use it for every page.

| | |
|---|---|
| Leads with | Corporate gifting |
| Feel | Premium, calm |
| Colours | White, petrol `#0e3f45` / `#092b30`, copper `#94492a` / `#e6ab86`, ivory `#f1e6d4` (main button on petrol) |
| Fonts | Marcellus, Hanken Grotesk |
| Key idea | One logo across a boxed set and four finishes |
| Main action | Quote form |

- All photos are AI-generated. They set the mood only and should be replaced with the client's own.
- Logo: a four-petal flower inside a G, with "The" set small above "Gifting Ground". Use `logo.svg` on white and `logo-on-petrol.svg` on petrol, both in `designs/v1/home/assets/images/`. We made it and the client has not approved it yet.

## Open questions for the client

1. Logo, brand colours and fonts: do they exist, or are they part of this work?
2. Which categories will Gifting Ground sell at launch? Same as the list above?
3. Show prices, "starting from" prices, or enquiry only?
4. Is there a minimum order quantity, for companies or individuals?
5. Which matters more, corporate or individual customers?
6. WhatsApp number, phone, address, hours and delivery area?
7. Delivery times, and the policy on returns of customised items?
8. Real product photos, client logos and reviews we can use?
9. What platform will the final site be built on?

## Decision log

| Date | Page | Decision or feedback |
|---|---|---|
| 21 Dec 2026 | All | Business model follows thecustomizers.in. This project covers page designs and client approval only. |
| 21 Dec 2026 | Home | Two versions: v1 company-led and premium, v2 personal-led and playful. The client's choice also tells us which customer matters more. |
| 21 Dec 2026 | Home | No prices shown. Free stock photos plus drawn products. No existing logo, so each version proposes its own palette. |
| 21 Dec 2026 | All | Work continues on v1 only. v2 is kept as it is. This is our choice for now, not yet the client's. |
| 21 Dec 2026 | Home v1 | The hero fills the first screen, on desktop and phone, with nothing cut off. |
| 21 Dec 2026 | Home v1 | Hero is text only. The gift box drawing in the right column was removed. |
| 21 Dec 2026 | Home v1 | Header is transparent over the hero. It turns white once content scrolls under it, or when the phone menu is open. |
| 21 Dec 2026 | Home v1 | Hero now has an AI-generated gift box photo as its background: box on the right on desktop, below the text on phones. Mockup only, to be replaced with a real product photo. |
| 21 Dec 2026 | Home v1 | Hero made richer: copper foil heading, spotlight and gift-wrap pattern behind the box, and an "In this set" list that lights up each item and starts a quote for it. |
| 21 Dec 2026 | Home v1 | Main hero button changed from copper to ivory, taken from the box lining. |
| 21 Dec 2026 | Home v1 | "Who is the gift for?" section rebuilt as two panels. AI-generated photos show a branded office gift box and a plaque with sample names. Four gift ideas in each panel as plain text: no icons, switches or animation in this section. |
| 21 Dec 2026 | Home v1 | "Who is the gift for?" fits about one screen on desktop and tablet, and may run slightly past it. Generous spacing matters more than an exact fit. On phones, each panel fits about one screen. |
| 21 Dec 2026 | Home v1 | Gift sets now use AI-generated photos in white cards instead of drawings. |
| 21 Dec 2026 | Home v1 | Product list replaced by six photo cards, one per product group. All product drawings removed from v1. |
| 21 Dec 2026 | Home v1 | "One logo, four finishes" now uses four AI-generated close-ups in one joined strip. No drawn artwork is left in v1. |
| 21 Dec 2026 | Home v1 | "From enquiry to delivery" is now one ivory panel with an AI-generated packing photo. The four steps are a suggestion for the client to confirm. |
| 21 Dec 2026 | Home v1 | "Companies we have made gifts for" removed. It can come back once the client sends real logos and a Google rating. |
| 21 Dec 2026 | Home v1 | "Get a quote" is now one panel: contact details over an AI-generated photo of a notebook and material samples on the left, the form on the right. Same form fields as before. |
| 21 Dec 2026 | Home v1 | Footer redesigned: tagline, WhatsApp button and grouped links over the petal pattern. A very large brand name was tried and removed. |
| 21 Dec 2026 | Home | **Client approved v1.** v2 deleted; it is still in git at commit `4d2f6fd`. The choice suggests corporate customers come first. |
| 21 Dec 2026 | Home v1 | Mobile header and menu redesigned after approval, at our request: menu icon instead of two boxed buttons, and a full-screen petrol menu. Desktop is unchanged. Show the client this update. |
| 21 Dec 2026 | All | The full business name is **The Gifting Ground**. In the logo, "The" is set small above the name. The copyright line and browser tab title use the full name too. |
| 21 Dec 2026 | Home v1 | Logo added to the header, phone menu, footer and browser tab after approval, at our request. Header spacing is slightly tighter on small laptops to make room. Show the client this update. |
| 21 Dec 2026 | Home v1 | "Get a quote" button removed from the phone header, at our request. Phones show the logo and menu icon only; the button stays in the phone menu, and in the header on tablet and desktop. |
| 22 Dec 2026 | All | Pages 2 to 7 designed as v1 drafts. Category and product are templates, shown with custom bottles and a name-engraved steel bottle. |
| 22 Dec 2026 | All | Product photos on the new pages come from the reference site, at the user's request, as temporary placeholders. The user will remove brand and customer names later. Photos with copyrighted characters were left out. Other photos are free Unsplash stock. |
| 22 Dec 2026 | All | Inner pages open with a petrol band (breadcrumb, heading, intro), with the header transparent over it as on Home. The product page starts with a white header instead, so the photos come first. |
| 22 Dec 2026 | Product | Main action is "Enquire on WhatsApp", which builds the message from the chosen options; "Get a quote" carries them into the quote form. On phones both stay in a bar at the bottom once the page's own buttons scroll away. No prices. |
| 22 Dec 2026 | Corporate | Occasion links, set links and "Build your own set" fill in the bulk quote form on the same page. No client logos or rating, following the 21 Dec decision. |
| 22 Dec 2026 | Product | The customisation options (what to engrave, colour, quantity, date) are removed at the user's request: no complex options, just a WhatsApp enquiry button. "Get a quote" stays as the second button, and the phone bar is unchanged. This replaces the options in the Product row above. |
| 22 Dec 2026 | Home v1 | After approval, with the user's agreement: links now open the new pages (Corporate gifting, Contact, "See corporate sets", Bottles), and the footer gains "About us". Nothing else changed. Show the client this update. |
| 22 Dec 2026 | All | Links open pages, not sections, at the user's request. Personal gifts opens the Category page with Individuals selected. Categories and every category name open the Category page. How it works and Finishes open About. Every "Get a quote" opens the Quote page. Home's set and "In this set" links open the Quote page with the product filled in. The "Drinkware" breadcrumb is plain text, since groups have no page. The Corporate page keeps its links to its own bulk form, by the user's choice. |
| 22 Dec 2026 | Home v1 | Following the relink, one line changed: the categories intro now reads "Choose a category to see what we can make." (it said products went into the quote request). Show the client this update. |
