# Product import — first six perfumes

`products.csv` creates the six products with their notes, tags and two images each. The images are served from this repo's `images/` folder, so the repo must stay **public** until the import has finished (Shopify copies the images; after that the repo can be made private).

## Fill these in before importing

| Column | What to put | Why |
|---|---|---|
| `Variant Price` | Your Christmas sale price, e.g. `49.00` | Left blank on purpose. Blank prices import as $0. |
| `Variant Compare At Price` | Only a price you have **actually charged before**, or leave blank | Google treats invented "was" prices as dishonest pricing |
| `Variant Barcode` | The UPC/EAN printed under each box | Google Shopping needs the real GTIN to approve branded perfume |
| `Variant Grams` | Packed weight in grams | Shipping rates |
| Sauvage Elixir `Size label` | `2 oz / 60 ml` or `3.4 oz / 100 ml` — your stock's size | The photo doesn't show the size. Also fix `[size]` in its description. |

Notes for each perfume were checked against retailer listings (Dior, Sephora, Ulta, Liberty, Harrods and others) and shortened to three lines each.

## Import
1. *Settings › Custom data › Products* — create the six metafield definitions listed in the main README first, so the note columns land in the right fields.
2. *Products › Import* — upload `products.csv`.
3. Set stock quantities per product (*Products › Inventory*).

## Images
- `*-bottle.png` — the bottle cut out on a transparent background, 1200 × 1500. First image: used in the hero, on cards and on the product page.
- `*-box.jpg` — the photo you sent on a white 1500 × 1500 square. Second image.

These came from the photos you sent and are cut out by software, so edges are good but not studio-perfect. The Azzaro source was small (about 100 px wide for the bottle), so it is soft when enlarged. Replace all of them with your own photos of your stock before running Google Shopping ads.

## See it locally
The theme reads products from your Shopify store, so import the products first, then:

```bash
npm install -g @shopify/cli
git clone https://github.com/zaidkhan21x/casaprofumo && cd casaprofumo
shopify theme dev --store jkmiti-1z.myshopify.com
```

Open the `http://127.0.0.1:9292` link it prints. This previews the theme against your real store without publishing anything; customers still see the current theme.
