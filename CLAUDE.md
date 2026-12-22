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

## Client details (the client's answers, 22 Dec 2026)

From `temp/gifting-ground-client-details.xlsx` (58 questions; the Status column tracks what has arrived). Every page uses these.

| | |
|---|---|
| Name | The Gifting Ground |
| Based in | Noida. No street address and no visits: show "Noida" only |
| WhatsApp and phone | +91 93409 32713, one number. Links: `https://wa.me/919340932713?text=…` and `tel:+919340932713` |
| Email | info@giftingground.com |
| Hours | 24 hours, every day, including Sundays and festivals |
| Reply time | Within 1 to 2 days |
| Started | 2026. 1,000+ orders delivered, 40 cities |
| Audience | Companies and individuals equally (50/50) |
| Minimum order | None, for companies or individuals |
| Prices | None shown: enquiry only. Larger orders get a better price (no quantity given) |
| Delivery | All over India |
| Returns | "No returns unless the item is damaged or we made a mistake. Tell us within 48 hours." |
| GST invoice / design preview / a different name on each piece | Yes / Yes / Yes |
| Samples | For 100 or more pieces. The sample is charged and adjusted in the order |
| Categories and products | All 28 categories. Products as on the reference site; the client will rebrand the same photos later |
| Platform | WordPress, for the final site |

**Do not show** (the client's answers): the founder's name, a story, making or delivery times, urgent orders, delivery charges, delivery to many addresses, payment terms, prices or budget ranges, gift packing per piece, ordering steps, a section on customisation methods or finishes, named ready-made sets, company occasions, social media links, reviews, a Google rating, client logos. A product's own description may still say how it is finished (for example "Laser engraved").

**No photos from the client** of the workshop, shop, team or gifts being handed out. Stock photos stay where a page needs one.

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

The client approved all six v1 pages on 22 Dec 2026. Update the status as work moves.
Statuses: Not started → Draft → Sent to client → Changes requested → Approved

| # | Page | Purpose | Status |
|---|---|---|---|
| 1 | Home | Explain the offer, split companies and individuals, show categories and proof | Approved (v1) |
| 2 | Category listing | Browse one category; one template serves all categories. Example: custom bottles | Approved (v1) |
| 3 | Product detail | Photos, details, enquire on WhatsApp. Example: name-engraved steel bottle | Approved (v1) |
| 4 | Corporate gifting | Landing page for companies: combos, build your own, bulk enquiry | Approved (v1) |
| 5 | Enquiry / get a quote | Retired on 22 Dec 2026: the quote popup on every page replaces it | Retired |
| 6 | About | What we do, what to expect, numbers | Approved (v1) |
| 7 | Contact | WhatsApp, phone, map, hours | Approved (v1) |

Pages 2, 3, 4, 6 and 7 are in `designs/v1/{category,product,corporate,about,contact}/`. The Quote page (5) is still in git at commit `8389c78`.

**Quote popup.** Every "Get a quote" button on every page opens one popup: a split panel on screens 900px and wider (a petrol side with the product's photo, three promises and WhatsApp; the form on the right), and a bottom sheet below that (a petrol strip with a grab handle, dragged down to close). The whole form fits without scrolling at 390×664, 390×844, 1366×768 and 1440×900. Fields: product (filled in from the button), how many, needed by, name, phone, company, email, notes with an optional logo or photo. After sending it shows a thank-you with "Send on WhatsApp too", a real `wa.me` link carrying the details. WhatsApp buttons stay WhatsApp links.

All v1 pages are approved. Home's header, footer, colours, type and components are the standard for every page.

## Design rules

- **Enquiry first.** Every page has one clear main action: WhatsApp or request a quote. Every product card offers both, "Get a quote" and WhatsApp. Do not add a cart, checkout or login unless the client asks.
- **Mobile first.** Design at 390px and 1440px, and show the client both.
- **Photos lead.** Show products with visible customisation (a name, photo or logo), not blank stock items.
- **Consistent.** Header, footer, product card, buttons, colours and type are shared across all pages.
- **Accessible.** Readable contrast, tap targets of at least 44px, alt text on images.
- **Local.** Indian names and occasions (Diwali, Rakhi, weddings, work anniversaries) in sample content. No prices: the client shows none.

## Content rules

- Never use The Customizers' name, logo, text, contact details, client logos or statistics in Gifting Ground designs.
- **Exception for product photos (the user's decision, 22 Dec 2026):** product photos on the v1 pages come from the reference site as temporary placeholders. Each page's `credits.txt` lists their source. The user will remove brand and customer names from them; otherwise they must be replaced before anything is published. Leave out photos with copyrighted characters. Design notes on the pages say "temporary placeholders" and never name the reference site.
- Photos that are not of products use free stock photos (Unsplash), credited in `credits.txt`.
- Do not invent facts about Gifting Ground. Use the client details above; mark anything still unknown clearly, e.g. `[To confirm]`.
- Sample product names are fine only when labelled as samples. No prices or reviews, sample or real.
- Avoid copyrighted characters and brands in sample products. The reference site uses some.

## Working method

Default until the user says otherwise: static HTML and CSS with no build step, so the client can open designs in a browser.

- Folder structure: `designs/<version>/<page>/index.html`, with that page's own `assets/` folder beside it

  ```
  designs/v1/home/index.html
  designs/v1/home/assets/{css,js,images,fonts}/
  ```
- Every page folder is self-contained: relative paths, fonts stored locally, nothing loaded from other folders or websites. Copy shared parts (header, footer, tokens) into each new page of the same version.
  - **Exception:** the Contact page embeds a live Google map of Noida, at the client's request (22 Dec 2026). It needs an internet connection.
- WhatsApp, Call and Email are real links (`wa.me` with a ready-written message, `tel:`, `mailto:`). The forms still send nothing.
- Pages must work when `index.html` is opened by double-click, so no external SVG `<use>` files and no JavaScript modules
- Record the source and licence of every photo in `assets/images/credits.txt`
- Check each page in a browser at both widths before calling it ready
- Shared parts (tokens, header, footer, buttons, form fields, product card, page head band) are copied into every page's CSS and JS. A change to one belongs in every page of the version.
- `temp/build/` (git-ignored, on this machine only) holds the sources the v1 inner pages were assembled from (`python temp/build/build.py`, then `python temp/build/credits.py`). `build.py` holds the client's number and email once, and fills `@@WAHREF(message)@@`, `@@PHONE@@`, `@@PHONE_HREF@@` and `@@EMAIL@@`. `@@QUOTE(product|company|image)@@` makes a button open the quote popup: an empty product is a general quote, `company` makes it a bulk quote that needs the company name, and an image replaces the card's own photo. `footer()` adds the popup to every page; its styles and script are the "Quote popup" blocks at the end of `shared.css` and `shared.js`. A link ending in `#quote` opens the popup on arrival. The retired Quote page's sources are in `temp/build/retired/`. The files in `designs/` are what counts; if you edit them directly, the sources in `temp/build/` go out of date. Home is not built: edit it directly. Its copy of the popup's styles and script must match the shared blocks.
- Do not change an approved page without the user's agreement
- Record client feedback and decisions in the log below

## Approved design (v1)

The client approved v1. Use it for every page.

| | |
|---|---|
| Leads with | Companies and individuals equally (the client's answer, 22 Dec 2026). The client approved v1 when it led with corporate gifting |
| Feel | Premium, calm |
| Colours | White, petrol `#0e3f45` / `#092b30`, copper `#94492a` / `#e6ab86`, ivory `#f1e6d4` (main button on petrol) |
| Fonts | Marcellus, Hanken Grotesk |
| Key idea | One logo across a boxed set |
| Main action | Quote popup (every "Get a quote" opens it) |

- All photos are AI-generated. They set the mood only and should be replaced with the client's own.
- Logo: a four-petal flower inside a G, with "The" set small above "Gifting Ground". Use `logo.svg` on white and `logo-on-petrol.svg` on petrol, both in `designs/v1/home/assets/images/`. We made it, and the client approved it with the colours on 22 Dec 2026.

## Open questions for the client

The client answered the first list on 22 Dec 2026 (see Client details). Still open, all "later" in the client's words:

1. Domain name.
2. Where quote and contact form enquiries go: email, WhatsApp, or both.
3. Who adds products and photos once the site is live.
4. Real product photos, after the WordPress build.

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
| 22 Dec 2026 | All | The client's answers (`temp/gifting-ground-client-details.xlsx`) applied to every page: real WhatsApp, phone, email, Noida, 24-hour availability, reply time, returns, GST invoice, samples and no minimum order. All contact placeholders are gone. Logo and colours approved by the client. |
| 22 Dec 2026 | All | Sections the client does not want shown were removed, by the user's choice: Home's gift sets, "One logo, four finishes" and "From enquiry to delivery"; Corporate's occasions and "From brief to delivery"; About's workshop and "How we customise"; Quote's "What happens next". The "How it works" menu item is now "About us". The footer's Ordering links are Get a quote, About us and Contact; the social media slot is gone. |
| 22 Dec 2026 | Home v1 | After approval, with the user's agreement: the hero speaks to companies and individuals equally ("Gifts worth keeping at work and home"), since the client says both matter 50/50. Layout, photo and buttons unchanged. Together with the removed sections above and the contact details, show the client this update. |
| 22 Dec 2026 | All | WhatsApp, Call and Email open for real (`wa.me` with a ready-written message, `tel:`, `mailto:`), at the user's choice. The "Design preview" pop-up for them is gone. Forms still send nothing. |
| 22 Dec 2026 | All | Every product card (Category, Product, Corporate combos and "More for companies") has a WhatsApp link beside "Get a quote", with a message naming the product, at the user's request. On phones the link shrinks to the WhatsApp icon. Combo cards now say "Get a quote" instead of "Ask about this combo". |
| 22 Dec 2026 | Contact | No visits, so the Visit card and shop photo are gone. A live Google map of Noida is embedded, at the client's request: the one exception to "nothing loaded from other websites". |
| 22 Dec 2026 | Corporate | "Ready-made sets" renamed "Corporate combos" (Combo 01 to 38); "Build your own combo". The bulk form loses Occasion and Budget, and quantities start at "Under 25". |
| 22 Dec 2026 | Quote, About, Product, Category | No budget field. About's "Our story" becomes "What we do", written from the client's answers (no founder, no story), and its numbers are since 2026, 1,000+ orders and 40 cities, with no Google rating. Invented product details (sizes, hot and cold hours, "packed in its own box") removed. |
| 22 Dec 2026 | All | A quote popup replaces every "Get a quote" link, at the user's request: a split panel on desktop, a bottom sheet on phones and tablets, with the whole form visible without scrolling. Every product card, combo, closing panel, the header, the phone menu and the footer open it, with the product filled in. WhatsApp buttons are unchanged. |
| 22 Dec 2026 | Quote | The Quote page is retired, by the user's choice ("popup only"). The popup is the only quote form. |
| 22 Dec 2026 | Corporate | The bulk quote form section is removed, by the user's choice. Combos, "More for companies" and "Build your own combo" open the popup as a bulk quote that needs the company name. The page now ends with the shared closing panel ("Ready to brief us?"). This replaces the earlier choice that the Corporate page keeps links to its own bulk form. |
| 22 Dec 2026 | Home v1 | After approval, at the user's request: the "Get a quote" section is removed and the shared closing panel ("Have something in mind?") takes its place. Every quote button, including "In this set" and the photo hotspots, opens the popup. The hero looks and behaves as before. Show the client this update. |
| 22 Dec 2026 | All | **Client approved all v1 pages** as they stand today: Home, Category, Product, Corporate, About and Contact. |
