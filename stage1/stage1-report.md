# NTG Fragrance: new store, Stage 1 report

**Discovery, research and audit** · prepared 15 December 2026 · status: **waiting for your approval. Nothing has been built, uploaded, changed or published.**

Companion file: `stage1/ntg-catalogue-audit.csv` lists all 129 NTG products, one per row. It shows the facts found, the problems, and a proposed status for each.

---

## Read this first: the five things that matter most

1. **The Shopify store I'm connected to is not a blank new store.** It is called "CASA  PROFUMO" (casaprofumo.myshopify.com). It already has a **published** theme, 6 live perfumes, 4 published pages, menus and "was/now" sale prices. Before I touch it, I need you to confirm that this is the intended new store, and what should happen to what's already in it.
2. **The NTG skincare category is effectively empty.** 26 of the 27 skincare listings have a **$0 price and are sold out**. Each has 1 image and a one-line description. The only priced item, Particle Face Cream, costs **$0.57**, which looks like an error. As things stand, nothing in skincare can be uploaded.
3. **NTG has no Terms of Service, shipping policy, refund policy or contact policy in Shopify's policy section.** It has a privacy policy, plus "Shipping Information" and "Returns & Refunds" as ordinary pages. The privacy policy refers to a Terms of Service and a contact-information policy that don't exist.
4. **The business details conflict.** NTG gives a Pennsylvania address, a Gmail contact address and 30-day returns. The earlier Casa Profumo drafts in this repository give a Brooklyn address, a casaprofumo.com email address, 15-day returns and different shipping terms. I can't pick between them. You need to.
5. **The designer fragrance prices are far below normal US retail.** For example: three Creed Aventus listings at $54–$58, Chanel at $52–$61, Tom Ford at $54–$69. This isn't a judgment about the stock. But payment providers, Google Merchant Center and brand owners look closely at prices like these, so you should decide how authenticity and sourcing will be documented before launch.

---

## A. What I found: the current NTG store

**Platform:** NTG Fragrance runs on Shopify. Its internal address is `qgkm4c-yb.myshopify.com` and it uses the off-the-shelf **"Tinker"** theme (version 4.5.0, from the Shopify Theme Store). I read only the public storefront. I have no admin access to the NTG store (see section D).

**Structure of the live site (ntgfragrance.com):**

| Part | What is there |
|---|---|
| Announcement bar | "Limited-time sale \| Free shipping on orders over $40" |
| Main menu | Home · Fragrance · Bags · Skincare · Shop all · Contact |
| Homepage, in order | Slideshow (Chanel Coco Mademoiselle / Coach Teri bag / "Fragrance sale – Save 27%") → Shop by category (3 tiles) → Fragrance sale products (8 Parfums de Marly) → "Handbags and wallets" banner → bag products (8) → "Skincare essentials" banner → brand name strip (Coach, Giorgio Armani, Parfums de Marly, Burberry, Clinique, Kiehl's, La Mer) → newsletter sign-up → footer |
| Footer | Shop / Help (FAQ, Shipping information, Returns & refunds, Contact us) / About. Address: **NTG FRAGRANCE, 721 Meetinghouse Rd, Elkins Park, PA 19027, United States**. Also a line reading **"Before Driving, Take Some Steps With Us"**, which looks like leftover text that has nothing to do with the store. |
| Collections | Designer Perfumes (75) · Bags & Handbags (11) · Skincare Essentials (27) · Home (all 129) |
| Blog | "News", with no posts |
| Homepage description for Google ("meta description") | None set |

**Strengths of the current site**

- The three categories are already clear in the menu and on the homepage.
- Most fragrance titles include the brand, concentration and size, for example "… Eau de Parfum 100 ml / 3.4 oz".
- The shipping and returns pages are written plainly and are careful not to over-promise.
- The FAQ is honest. It avoids claims and tells customers to ask when a detail is missing.
- Most bag listings have 3–7 photos.

**Weaknesses**

- It's a lightly customised standard theme. Nothing about it is distinctive.
- The brand strip on the homepage promotes Clinique, Kiehl's and La Mer, but all three are $0 and sold out.
- The homepage advertises skincare that can't be bought.
- 13 wallets, the Coach ID case and 3 unrelated items (a Stanley tumbler, a Starbucks cup, a phone ring holder) aren't in any category collection. Customers can only find them through "Shop all" or search.
- 72 of the 75 fragrances have only **one** photo.
- The brand ("vendor") field says **"Luxelle"** on 77 products instead of the real brand. That breaks brand filters, and Google Shopping needs the real brand.
- No product has a SKU (your internal stock code), with 2 exceptions. Barcodes (UPC/EAN, which Google calls "GTIN") aren't visible publicly, so I can't confirm whether any exist.
- There are no product variants: every size is a separate product. For example, the three Creed Aventus listings are separate products.
- There are typos in titles: "Mangolia", "Eau de Parfume", "3.0o.z", "e 90 ml", "4.2.OZ".
- The "free shipping over $40" in the announcement bar isn't mentioned on the Shipping Information page.

---

## B. Product catalogue audit

**129 products in total** (I checked every one through NTG's public product feed).

| Category | Products | Ready, pending the store-wide decisions in H | Need your clarification | Proposed HOLD |
|---|---|---|---|---|
| Fragrance | 75 | 63 | 11 | 1 |
| Bags & wallets | 24 | 24 (all lack verified dimensions) | – | – |
| Skincare | 27 | 0 | 1 | 26 |
| Other (not in the 3 categories) | 3 | – | – | 3 |

"Ready" only means the listing has a price, a title, an image and a usable description. Every product still depends on the store-wide decisions in section H: brand field, pricing and sourcing, images, barcodes.

### Fragrance (75)

- **Brands:** Chanel (16), Creed (8), Parfums de Marly (8), Gucci (10), Jean Paul Gaultier (5), Versace (5), Dior (4), Armani / Emporio Armani (7), Valentino (3), Tom Ford (2), Azzaro (2), Burberry (2), Viktor & Rolf (2), Mugler (1).
- **Prices:** $52 to $70. **11** have a "was" (compare-at) price: the 8 Parfums de Marly, Dior Dune, Dior J'adore and Tom Ford Ombré Leather. Whether those "was" prices were really charged before is **Not verified — approval required**.
- **Sold out:** 3 (Dior Dune EDT, Gucci Flora Gorgeous Gardenia EDT, Gucci Guilty Absolute Pour Femme).
- **Fragrance notes:** only about **25 of 75** descriptions mention notes or scent character at all, and usually loosely ("warm, woody, spicy notes"). I'll show what's provided and won't add notes from elsewhere.
- **Concentration and size:** stated for 74 of 75. The exception is the Chanel N°1 L'Eau Rouge **"Revitalizing Fragrance Mist"**, which is a mist, not a perfume concentration.
- **Gender:** mostly in the title ("for Men", "for Women"). It isn't stored as data, so filtering by gender would need a tag added. **Approval required.**

**Fragrances needing your decision**

| Product | Issue |
|---|---|
| Creed Aventus EDP 100 ml **Tester** "100% Authentic" ($54) | Sold as a tester. **Proposed HOLD.** Testers often break brand-reseller rules and Google Shopping rules. |
| Creed Aventus 100 ml "Millesime" ($57) and Creed Aventus 120 ml "Brand New" ($58) | Three Aventus listings in total. Confirm they're genuinely different items. |
| BLEU DE CHANEL EDT 100 ml ($61) and CHANEL BLEU DE CHANEL EDT 100 ml ($60) | Look like **duplicates**: same product and size, $1 apart. |
| Jean Paul Gaultier Le Male Le Parfum 125 ml ($54) and ($55) | Look like **duplicates**. |
| 2011 Vintage Acqua di Giò EDT 100 ml ($65) | "Vintage" 2011 edition. Condition and age need confirming. |
| Chanel N°1 L'Eau Rouge Fragrance Mist | It's a body mist. Should it sit under Fragrance? |
| 3 sold-out items | Upload as sold out, or leave out? |

### Bags & wallets (24)

- Coach makes 20 of them: Teri shoulder bags, long zip wallets, Coach x Peanuts, ID case. Prices run $55.99–$300.
- 4 are labelled "Luxelle", and their real brand is unclear: "Brown Embossed Zip-Around Wallet", "NWT Pink Leather Shoulder Bag with Gold Chain Strap", "Soho Signature Jacquard… CJ814", and "Coach Teri Shoulder Bag with Cherry Print, Christmas Gift for Her, Daughter…". The last one has a keyword-stuffed title.
- **Dimensions:** none of the 24 listings show dimensions in a form I could confirm. **Materials:** 11 don't state a material.
- **Colour:** in the title only. There are no colour variants.
- Many titles include style codes (CAL51, CBJ76, CW778…) and "NWT" (new with tags). That's useful information, but it reads like a marketplace listing.

### Skincare (27): not launch-ready

- **26 listings** for CeraVe, Cetaphil, La Mer, Clinique, Drunk Elephant, Estée Lauder, Kiehl's and others: **$0.00, sold out, 1 image, a one-line description, no size, no ingredients, no directions.** These look like placeholders. **Proposed HOLD.**
- **Particle 6-in-1 Face Cream for Men:** priced **$0.57**, which is almost certainly an error. It also makes claims ("fights eye bags, dark spots & wrinkles") that I haven't verified.
- There is no verified ingredient list, size or warning text for any skincare product.

### Outside the three categories (3): proposed HOLD

The Stanley Halloween 40 oz tumbler ($58), the Starbucks Singapore x Mofusand glass cup ($44) and a phone ring holder / car mount ($25).

### Problems that apply to the whole catalogue

| What I found | What it means | Why it matters |
|---|---|---|
| The brand field says "Luxelle" on 77 products | The real brand is only in the title | Brand filters, search and Google Shopping all depend on this field |
| 127 of 129 have no SKU | Nothing identifies the stock internally | Inventory tracking and order fulfilment get harder |
| Barcodes can't be checked | I can't see NTG's admin | Google Shopping normally requires the real barcode for branded goods |
| 104 of 129 have only 1 photo | Product pages will look thin | Customers buying $50–$300 items expect several angles |
| Photos vary in style (backgrounds, crops, sizes) | The store will look inconsistent | It limits how "art-directed" the design can be. See risks in section I. |
| No variants (sizes are separate products) | Simple, but repetitive | We could group sizes later, but **only with your approval** |

---

## C. Existing policies and pages

| Item on NTG | Exists? | Where | Key content (verbatim facts) | Can it be transferred? |
|---|---|---|---|---|
| Privacy Policy | Yes | Shopify policy (last updated 13 Dec 2026) | Standard Shopify template. Contact: **workeleven395@gmail.com**. Refers to "our Terms of Service" and "our contact information policy". | Yes, word for word, but it points to two documents that don't exist |
| Terms of Service | **No** (page not found) | – | – | **Nothing to transfer. Your decision needed.** |
| Shopify refund policy | **No** | – | – | – |
| Shopify shipping policy | **No** | – | – | – |
| Shopify contact-information policy | **No** | – | – | – |
| Returns & Refunds | Yes, as a page | /pages/returns-refunds | **30 days from delivery**; fragrances unopened, unused, original packaging; customer pays change-of-mind return shipping; no restocking fee; refunds within **10 business days** after receipt and inspection, to the original payment method; return address supplied on request | Yes, word for word |
| Shipping Information | Yes, as a page | /pages/shipping-information | Delivery **3 to 5 days after dispatch** (estimate, not guaranteed); carriers **USPS, FedEx or UPS**. **No rates, no free-shipping threshold, no processing time, no list of destinations.** | Yes, word for word, but it's incomplete |
| FAQ | Yes | /pages/faq | Email workeleven395@gmail.com. Tells customers to email "with your destination country", which suggests international orders, while your brief says US customers. | Yes, word for word |
| About Us | Yes | /pages/about-us | Short: "online boutique for designer perfumes, handbags and wallets, and skincare…" | Yes |
| Contact | Yes | /pages/contact | Contact form only (name, email, phone, comment). No email, phone or address shown on the page. | Yes |
| Your Privacy Choices | Yes | /pages/data-sharing-opt-out | Standard Shopify opt-out page | Shopify creates this automatically |
| Business address | Yes | Footer | 721 Meetinghouse Rd, Elkins Park, PA 19027, United States | **Verify:** is this a real business address you want public? |
| Phone number | **None found** | – | – | – |

**Conflicts I need you to resolve (I haven't chosen anything)**

| Topic | NTG Fragrance (source) | Earlier Casa Profumo drafts in this repo, and the connected store |
|---|---|---|
| Business address | Elkins Park, PA 19027 | 1120 Bedford Avenue, Brooklyn, NY 11210 (drafts); "based in Brooklyn, New York" (About page, **published** on the connected store) |
| Contact email | workeleven395@gmail.com | contact@casaprofumo.com (drafts); executive.office0077@gmail.com (connected store's privacy policy) |
| Return window | 30 days | 15 days |
| Shipping cost | "Free shipping on orders over $40" (announcement bar only) | $4.99 standard, free over $50 (drafts) |
| Destinations | Not stated; FAQ hints at international | Contiguous US only (drafts) |
| Delivery time | 3–5 days after dispatch | Ships in 1–3 business days, then 2–5 business days |

Your brief says not to write new policies. The Casa Profumo drafts in `docs/` are **new writing from earlier work**, not NTG source material. I recommend not using them unless you say otherwise.

---

## D. Shopify access

| Question | Answer |
|---|---|
| Which store am I connected to? | **"CASA  PROFUMO"** (with a double space in the name). Internal address `jkmiti-1z.myshopify.com`, public address `casaprofumo.myshopify.com`. Plan: Basic. Currency: USD. |
| Is it the NTG source store? | **No.** NTG is a different Shopify store (`qgkm4c-yb.myshopify.com`). I have **no admin access** to NTG, only its public website. |
| Is it the "new store" from your brief? | **Not verified — approval required.** It's clearly not empty. See below. |
| What's already in it? | Published (live) theme: "Casa Profumo Nocturne v1". 6 active perfumes, all with **0 stock** and "was/now" prices (for example Acqua di Giò Absolu $67.20, "was" $84.00). Collections: Men, Unisex, Home page. Published pages: About Casa Profumo (says Brooklyn), Authenticity, Contact, Your Privacy Choices. Menus. A privacy policy only. |
| Store settings that look wrong for a US store | Country: **Pakistan**. Time zone: **Asia/Karachi**. Contact email: a personal Gmail address. These affect taxes, payments and order timestamps. Don't change them without your approval. |
| What can I do through the connection? | Read and write products, collections, pages, menus, files, themes, discounts, shipping, markets and translations. Read orders, customers and analytics. Read the legal policies, but not edit them (policies have to be pasted in Shopify admin). |
| Can I work on a theme without publishing? | Yes. Theme edits through this connection only go to **unpublished** themes, and I can take screenshots of a preview. Publishing needs a separate step that I won't take without your approval. |
| What else is in this repository? | A full custom theme ("Nocturne": dark purple, smoke effect, perfume-only), a product import file for the same 6 perfumes, and draft policies. Built on 6–10 December 2026. It's perfume-only and branded Casa Profumo, so it doesn't match a three-category NTG store. |

**About my own access:** my workspace couldn't reach ntgfragrance.com or Pinterest at first. With your approval on the card shown, I created a personal workspace setting called **"casaprofumo"** that allows only ntgfragrance.com, www.ntgfragrance.com, www.pinterest.com and i.pinimg.com. Nothing else changed.

---

## E. Design research

**What I could and couldn't verify:**

- The four Pinterest links in your written instructions don't lead to the designs described:
  - `pin/1055599907925834` is a bathroom faucet pin.
  - The other three (`1135891245521484`, `1472583690124567`, `1597534862013579`) returned empty pages that I couldn't read.
- The three links at the top of your message do work. They are Agrumea "3D Product Design with Cursor Interaction" (from details.so), a "Storeco"-style ecommerce layout, and a "Responsive ecommerce product listing" pin.
- **I based this section on your 8 screenshots**, which I studied directly: Nestora, Agrumea (2 frames), Storeco, the Auranest furniture store (3 long frames) and Halvard. I haven't seen the live websites behind them.

| Reference | What makes it work | What to take | What not to take |
|---|---|---|---|
| **Agrumea Farm** | **One idea, done fully.** Jars float on a single curved arc, with huge type wrapping behind them. The centre jar is in focus and carries a small "Discover the product" label. There's one colour field (deep maroon on cream) and everything else is quiet. | A **single featured showcase** where several real fragrance bottles sit on an arc, one in focus, with its name, size, price and a direct link. Used once, on the homepage or a campaign. | It's not needed across the whole site, and it needs clean cut-out bottle photos, which NTG doesn't have (see risks). |
| **Nestora / Storeco** | Confident condensed headline, one warm accent colour, real product photography, trust facts set into the hero. Categories appear as visual objects (lamp, pillow, vase) rather than text. | Categories shown as **product objects**. A short, plain trust line close to the first buying decision. | The rounded-card-everything look, avatar stacks ("10K+ happy customers"), floating glass info cards, and generic slogans. |
| **Auranest** | Shopping structure: category blocks with item counts and sub-links, tabbed product rows, clear prices with was/now prices, a shipping/payment/support strip. | Collection pages with **real filters** (brand, gender, size, price, availability). Category entry points with sub-links (Wallets · Shoulder bags · Card holders). | **Countdown timers, "Flash Sale", "Deals of the day", lorem-ipsum testimonials, a fake Instagram wall.** These are all artificial urgency or invented social proof, which your brief prohibits. |
| **Halvard** | A product page that answers the buying questions in order: gallery → name → price (and saving) → options shown as cards with size and price → one dark full-width Add to cart → small delivery and returns facts → a short "why" section. | That order, and **size or option cards showing the price of each**. A full-width Add to cart. Delivery and returns facts next to the button, drawn from the verified policies. | Star ratings and "1,600+ reviews". NTG has no reviews, so we can't show any. |

---

## F. Design slop prevention

**Your list (received 15 Dec: "17 Design Polish Tips"). These are mandatory:**

1. Fewer alignment lines: line things up on a few shared edges, not many slightly different ones.
2. Meta tags and a preview image: every page has a proper title, description and share image.
3. Animation at 24 frames per second or more: nothing choppy.
4. All shades the same hue: tints of a colour keep the same hue rather than drifting.
5. Buttons on one line: button labels never wrap onto two lines.
6. Eased gradients: any gradient fades smoothly, with no visible band.
7. Slashed zeros in code: in any code or monospace text, zero is told apart from the letter O.
8. Fade overlaps as a group: overlapping layers fade together, not one by one.
9. Highlights stick out: the one thing meant to stand out clearly does.
10. Use my design system: one set of colours, type and spacing, used everywhere.
11. Keep the focus ring: keyboard users always see where they are.
12. Nothing scrolls sideways: no horizontal scrolling on any screen size.
13. No thin small text: small text is never in a light weight.
14. Urgency in words: if something is time-limited, say so in words, not with fake timers or flashing.
15. Full screens in svh: full-height sections fit the visible phone screen (the browser bar doesn't cut them off).
16. Tint shadows on colour: shadows on coloured backgrounds take a hint of that colour, not plain grey.
17. Hang the quote marks: quotation marks sit just outside the text edge so the words stay aligned.

**My checklist (patterns I commonly produce, and others to avoid):**

Layout and structure
1. The default homepage formula: hero → logo strip → product grid → collection tiles → text band → newsletter.
2. Split hero with text on the left, image on the right, and two pill buttons.
3. Every section boxed in its own rounded card on a beige background.
4. Three or four identical "feature" columns with icons ("Free shipping / Secure payment / 24/7 support").
5. The same product-card design repeated in every section, with no hierarchy.
6. Symmetric, centred-everything layouts with no editorial rhythm.
7. Empty "mood" sections: a big image plus one sentence, with no shopping purpose.
8. Stats and avatar stacks ("10K+ happy customers") with no real source.

Visual
9. Beige/cream plus terracotta as an automatic "premium" palette.
10. Purple or blue gradients, glassmorphism, frosted floating cards.
11. Pill buttons with arrow icons on every button.
12. Decorative blobs, leaves, sparkles, confetti, squiggles, custom cursors.
13. Icons on every line of text.
14. Mismatched product photos (different backgrounds, crops, shadows) placed side by side.
15. AI-generated lifestyle photos that don't show the actual products.

Type and copy
16. Playfair Display + DM Sans, or Inter everywhere, as the default font pairing.
17. Small uppercase "eyebrow" labels above every heading.
18. Italic flourishes used as decoration.
19. Generic copy: "Elevate your everyday", "Curated for you", "Discover timeless luxury", "Indulge".
20. Three-word staccato headlines ("Design. Warmth. Better.").

Commerce honesty
21. Countdown timers, "only 3 left", "X people viewing", flash-sale banners without a real offer.
22. Invented reviews, ratings, testimonials, press logos, "as seen in".
23. Unverified badges: "100% authentic guaranteed", "clean", "dermatologist tested", "free returns".
24. "Was" prices that were never charged.

Motion
25. Fade-up animation on every section as it scrolls into view.
26. Parallax backgrounds, auto-playing carousels, marquee strips.
27. Hover zooms on every image, and animation on keyboard actions.
28. Slow transitions (over 300 ms) on everyday controls. *(From the design skill: everyday UI motion under 300 ms with a strong ease-out; never animate frequent actions; respect "reduce motion" settings.)*

The test for each element: *"Would a strong retail design team deliberately choose this, or would an AI site generator produce it automatically?"* Anything that fails is removed.

---

## G. Proposed direction (recommendation only, nothing decided)

**Recommended concept: "The Counter".** The store feels like a well-run department-store counter. The product is lit and central, the labels are precise, prices are plain, and there's nothing decorative to see past. This suits a multi-brand reseller: the brands (Chanel, Creed, Coach) carry the glamour, and NTG's job is **clarity and confidence**.

- **Colour logic:** one dark ink, one paper-white surface and **one** sharp accent used only for actions and genuine sale prices. That's deliberately not beige plus terracotta. I'll show 2–3 alternatives in Stage 2.
- **Type:** one characterful display face for headings and brand names, and one plain, very readable text face. Specific fonts will be shown in Stage 2.
- **Product presentation:** every product shown on the same neutral ground at the same scale, so a $55 wallet and a $300 bag look like part of one shop. This depends on the photo decision (section H).

**Homepage outline, for discussion**

1. Header with the three categories always visible, plus prominent search.
2. **One featured showcase**, the Agrumea lesson: a single curved composition of real fragrance bottles with one in focus, showing its brand, size, price and Add. Only if clean bottle images are available; otherwise a simpler version.
3. Three category entrances, each a different composition rather than three matching tiles. Fragrance by brand, bags by style, skincare *only once real products exist*.
4. **Shop fragrance by brand.** A brand index, because people buying designer fragrance shop by house.
5. Bags: a tighter photo-led grid of the Coach Teri family and wallets.
6. Real offers, only where a verified "was" price exists.
7. Short verified service facts (delivery and returns, quoted from the approved policy) and the footer.

**Collection pages:** filters for brand, gender, concentration, size, price and in-stock. Several need small data additions, for example a gender tag. **Approval required.**

**Product pages (three layouts):**

- **Fragrance:** brand and name → concentration and size as text, not hidden → price → Add to cart → the description NTG provides (notes only where NTG gives them) → delivery and returns facts.
- **Bags:** large multi-photo gallery first → brand, style code, colour → price → Add to cart → specifications (dimensions and material shown only when verified; otherwise the row is hidden, never guessed).
- **Skincare:** size → price → Add to cart, then separate panels for ingredients, directions and warnings, each shown only if verified.

---

## Decisions received (15 Dec 2026)

- Remove the earlier Casa Profumo files and start from scratch. **Done in the repository** (they remain in git history). Logo and images will be uploaded later by you.
- Use **10 skincare products** at the start; add more later.
- Terms of Service and policies: copy from **popshoptrends.com**. Shipping and related policies: from **NTG**.
- Address: **Brooklyn**.
- Prices will be changed after the products are in Shopify.
- Remove duplicates.
- The four Pinterest links in the message all work: Agrumea, Storeco, product listing, Halvard.

## H. Decisions I need from you

**Group 1: the store itself (needed before anything else)**

1. Is the connected store "CASA PROFUMO" (casaprofumo.myshopify.com) the intended new store for NTG?
2. What should the store be called for customers: NTG Fragrance, Casa Profumo, or something else?
3. What should happen to what's already there? That's the 6 Casa Profumo perfumes, their sale prices, 4 published pages, the published theme and the drafts in this repository. Options: keep, hide, or replace. I'd hide them, not delete them.

**Group 2: business facts (one source of truth)**

4. Which address, contact email and phone (if any) should the store show?
5. Should you send the missing Terms of Service, or should the store launch without one? I recommend having one checked by a US lawyer. I won't write it.
6. Shipping: confirm rates, the free-shipping threshold ($40?), processing time and destinations (US only?). None of these is stated in NTG's shipping policy.
7. Returns: confirm 30 days (NTG) as the version to use.

**Group 3: catalogue**

8. Skincare: send real product data, or launch with Fragrance and Bags only and add skincare later?
9. Should the 3 unrelated items (tumbler, cup, phone holder) be left out?
10. Should the tester, the vintage 2011 Acqua di Giò and the body mist be held back?
11. Duplicates: keep one Bleu de Chanel and one Le Male Le Parfum? Are the three Creed Aventus listings genuinely different?
12. May I set the brand field from the brand in each title, replacing "Luxelle"?
13. "Was" prices: may the 11 compare-at prices be kept? Only if you confirm they were really charged.
14. Pricing and authenticity: how will sourcing be documented? This affects any wording such as "authentic" or "sealed".
15. Photos: use NTG's current images as they are, or plan a consistent photo set (for example cut-out bottles)?
16. Barcodes (GTIN): can you export them from NTG's Shopify admin, or give me read access to the NTG store?

**Group 4: design inputs**

17. Please send the design-slop list.
18. Please confirm the 8 screenshots are the correct references, given that the instruction links point elsewhere.

---

## I. Missing information and risks

| Risk | Why it matters | Suggested handling |
|---|---|---|
| Uploading into a store that already has a live theme and products | Customers could see a mix of old and new | Work only on an unpublished copy; decide Group 1 first |
| Prices far below US retail for luxury brands | Payment-provider reviews, Google Merchant Center suspensions, brand complaints | Your decision on sourcing documentation and wording before launch |
| Missing Terms of Service, an incomplete shipping policy and conflicting facts | Legal exposure, and checkout and Google listings need clear policies | You supply or approve the source; have a lawyer review |
| Skincare category empty | A category in the menu with nothing to buy damages trust | Hide it until real products exist |
| Store country set to Pakistan, time zone Karachi | Taxes, payment setup and US-facing details | Review in Shopify admin (I won't change it) |
| Personal Gmail addresses as public contacts | Looks less professional; spam | Your choice |
| Most products have one inconsistent photo | Limits how premium the store can look | Photo decision (item 15) |
| No barcodes, SKUs or stock counts available to me | Google Shopping and inventory | Export from NTG or grant access |
| Unverified product claims (skincare benefits, bag details) | Accuracy | Shown only when verified |
| Odd footer line on NTG ("Before Driving…") | Probably leftover text; possible confusion | Not transferred unless you want it |

**What I could not verify:** NTG's admin data (barcodes, stock, internal notes, Shopify settings), whether the connected store has a storefront password, the live sites behind the Pinterest pins, and whether any NTG "was" price was ever charged.

---

*Nothing in either store was changed. I've written no products, pages, policies, settings or theme files. This report and the CSV are saved in `stage1/` in this repository's working folder and are **not committed**. Waiting for your approval before Stage 2.*
