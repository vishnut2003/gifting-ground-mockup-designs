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
| 1 | Home | Explain the offer, split companies and individuals, show categories and proof | Not started |
| 2 | Category listing | Browse one category; one template serves all categories | Not started |
| 3 | Product detail | Photos, customisation options, enquire on WhatsApp | Not started |
| 4 | Corporate gifting | Landing page for companies: combos, process, bulk enquiry | Not started |
| 5 | Enquiry / get a quote | Product, quantity, logo or photo upload, date needed | Not started |
| 6 | About | Story, workshop, customisation methods | Not started |
| 7 | Contact | WhatsApp, phone, map, hours | Not started |

Start with Home. It sets the header, footer, colours and type for the rest, so get it approved before designing the other pages.

## Design rules

- **Enquiry first.** Every page has one clear main action: WhatsApp or request a quote. Do not add a cart, checkout or login unless the client asks.
- **Mobile first.** Design at 390px and 1440px, and show the client both.
- **Photos lead.** Show products with visible customisation (a name, photo or logo), not blank stock items.
- **Consistent.** Header, footer, product card, buttons, colours and type are shared across all pages.
- **Accessible.** Readable contrast, tap targets of at least 44px, alt text on images.
- **Local.** Prices in ₹, Indian names and occasions (Diwali, Rakhi, weddings, work anniversaries) in sample content.

## Content rules

- Never use The Customizers' name, logo, photos, text, contact details, client logos or statistics in Gifting Ground designs.
- Do not invent facts about Gifting Ground. Mark unknown content clearly, e.g. `[Phone number]`, `[Client logo]`, `[Google rating]`.
- Sample prices, reviews and product names are fine only when labelled as samples.
- Avoid copyrighted characters and brands in sample products. The reference site uses some.

## Working method

Default until the user says otherwise: static HTML and CSS with no build step, so the client can open designs in a browser.

- One file per page, named after it: `home.html`, `category.html`, `product.html`
- Shared styles in `assets/css/`, images in `assets/images/`
- `index.html` lists every design with its status, as the client's starting point
- Check each page in a browser at both widths before calling it ready
- Do not change an approved page without the user's agreement
- Record client feedback and decisions in the log below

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
