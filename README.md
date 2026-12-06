# Casa Profumo — Shopify theme "Nocturne"

Custom Online Store 2.0 theme for Casa Profumo, a US-based independent retailer of genuine, factory-sealed designer perfume.

- **Three colours only:** Nocturne `#1A1220` (primary), Pearl `#EEE8F0` (secondary), Ambra `#F0A23B` (buttons). Change them in *Theme settings › Colors*.
- **Type:** Bodoni Moda (display) and Hanken Grotesk (text), loaded from Google Fonts.
- **No apps or libraries.** Plain Liquid, CSS and about 20 KB of JavaScript.

## What's in the hero

| Piece | What it does |
|---|---|
| Moving smoke background | WebGL shader (`assets/hero.js`). Smoke drifts all the time, swirls round the cursor, and a soft spotlight falls on the bottle. It pauses off screen and in background tabs. Without WebGL, or with reduced motion, `assets/hero-poster.jpg` (a still rendered from the same shader) shows instead. |
| Hold to spray | Press and hold (mouse, touch, or Space/Enter). Mist bursts from the nozzle, the smoke thickens round the bottle, and the top, heart and base notes drift out one after another. |
| Bottle | Tilts toward the cursor, floats slowly, and fades in sharp when a new perfume comes up. |
| Outline name | The current perfume's name in huge outlined Bodoni behind the bottle. |
| Rail | Up to 8 featured perfumes. Advances by itself every 7 s with a progress line; pauses on hover, focus and while spraying. |

## Setup in Shopify (Phase 3, after you approve this repo)

### 1. Upload the theme
*Online Store › Themes › Add theme › Connect from GitHub*, pick this repo and the `main` branch. It arrives **unpublished**. Preview it, then publish when ready. (Or zip the repo and use *Upload zip file*.)

### 2. Product metafields
*Settings › Custom data › Products › Add definition* (namespace `custom`, all **Single line text**):

| Key | Example | Used in |
|---|---|---|
| `custom.top_notes` | Bergamot, lemon | Hero spray notes, product page |
| `custom.heart_notes` | Sea notes, jasmine | Hero spray notes, product page |
| `custom.base_notes` | Cedar, white musk | Hero spray notes, product page |
| `custom.concentration` | Eau de Toilette | Product page |
| `custom.size_label` | 100 ml / 3.4 oz | Cards, hero, product page |
| `custom.scent_family` | Fresh aquatic | Cards |

### 3. Tags for the scent finder
Add tags to each product: one or more `family:fresh`, `family:woody`, `family:sweet`, `family:floral`, and one or more `when:day`, `when:night`, `when:any`. The words in the sentence are edited in the *Scent finder* section.

### 4. Products (Google Shopping needs these)
- **Title:** `Brand Product Concentration Size`, e.g. `Giorgio Armani Acqua di Giò Eau de Toilette 100 ml`.
- **Vendor:** the real brand (Giorgio Armani, Dior…). Never Casa Profumo.
- **Barcode:** the UPC/EAN printed on the box (one per size).
- **Photos:** your own photos only (see below). Don't copy brand or retailer images.
- **Description:** your own words. No "dupe", "inspired by", "replica", "tester".

### 5. Pages and policies
Drafts are in `docs/`. Replace every `[bracket]` first.
- *Settings › Policies*: paste `docs/policies/terms-of-service.html`, `refund-policy.html`, `shipping-policy.html`, `contact-information.html`. See `privacy-policy-notes.md`.
- *Online Store › Pages*: create **About** (`about`), **How we source our perfume** (`authenticity`), **Contact** (`contact`, template `page.contact`), **Questions** (`faq`, template `page.faq`).
- *Theme settings › Business details*: legal name, address, email, phone. These show in the footer and contact page and must match Merchant Center.

### 6. Menus
- `main-menu` (keep it to four links; the header has no dropdowns): **Find your scent** (`/#finder`), **Shop all** (`/collections/all`), **Men** (collection), **Unisex** (collection).
  Add **Women** back only when you stock enough women's fragrances to fill a collection, and **Brands** once you carry more than four or five houses.
- Collections to create (Products › Collections, type *Automated*): **Men** = tag is equal to `men`; **Unisex** = tag is equal to `unisex`. Shop all exists already.
- `footer`: Shipping, Returns and refunds, Terms, Privacy, Contact, Questions, How we source.

### 7. Shipping settings
Ship to the contiguous US only (perfume is ground-only). Exclude AK, HI, PR, territories, APO/FPO. Mirror the same rates in Merchant Center.

### 8. Seasonal layer
*Theme settings › Seasonal layer › Show holiday decorations*. Untick after the holidays. Files: `assets/seasonal.css`, `snippets/seasonal-lights.liquid`, `snippets/seasonal-hat.liquid`.

## Photography brief (what to shoot)
| Shot | Spec | Where it goes |
|---|---|---|
| Bottle, front, **transparent background** | PNG, 1200 × 1500, bottle filling ~85% of the height | Hero and product page (first image) |
| Bottle + box, plain white background | JPG, 1500 × 1500 | Google Shopping main image (second image) |
| Sealed box, cellophane catching light | JPG, 1500 × 1500 | Product page, authenticity section |
| Batch code on box and bottle | JPG, 1500 × 1500 | Authenticity section |
| Packed parcel | JPG | Authenticity section |

Until a product has a photo, the theme draws a neutral bottle outline so nothing looks broken.

## Files
```
layout/      theme.liquid, password.liquid
sections/    hero-atomizer, scent-finder, authenticity, info-columns, faq, rich-text,
             main-product, product-recommendations, main-collection, main-cart, main-search,
             main-contact, main-page, main-blog, main-article, main-404, main-password,
             header, footer, announcement-bar, cart-drawer-contents (+ header/footer groups)
snippets/    product-card, cap-button, price, icon, bottle-placeholder, cart-drawer, cart-contents,
             meta-tags, seasonal-lights, seasonal-hat
assets/      base.css, theme.js, hero.js, seasonal.css, hero-poster.jpg, og-image.jpg, logos
docs/        policy and page drafts
tools/       render-poster.py (regenerates the hero poster from the shader)
```

*Not legal advice:* have a US attorney review the terms and the independent-retailer wording before ads go live.
