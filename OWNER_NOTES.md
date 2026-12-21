# VANAM — owner notes (final catalogue baseline)

All catalogue data (names, categories, packs, prices, descriptions, images) is configured in one
file: **`src/lib/products.ts`**. Nothing else in the storefront hard-codes product data.

## 1. Current catalogue — PRICES ARE PROVISIONAL
Prices are the agreed provisional figures. They are **not** labelled "provisional" on the website, so
confirm them before launch. To change a price or pack, edit that product's `variants`; to hide a
product or pack, set `available: false`. `src/test/catalogue.test.ts` locks in these values, so a
price change also means updating that test (deliberate, to prevent accidental edits).

| Category | Product | Packs and provisional prices |
|---|---|---|
| Coffee | Araku Coffee Beans | 250g ₹279 · 500g ₹499 · 1kg ₹949 |
| Coffee | Araku Ground Coffee | 250g ₹249 · 500g ₹469 · 1kg ₹899 |
| Coffee | South Indian Filter Coffee | 250g ₹199 · 500g ₹379 |
| Honey | Forest Honey | 250g ₹199 · 500g ₹369 · 1kg ₹699 |
| Spices | Turmeric Powder | 100g ₹59 · 200g ₹109 · 500g ₹249 |
| Spices | Black Pepper | 100g ₹129 · 200g ₹239 · 500g ₹549 |
| Millets | Foxtail Millet | 500g ₹99 · 1kg ₹179 · 2kg ₹339 |

Not part of the catalogue (do not reinstate without a decision): Cashew Nuts and a "Nuts" category.

These are balanced provisional prices. Supplier costs have not been confirmed, so treat them as
placeholders: no margin or profitability conclusion should be drawn from them.

## 2. Product imagery (illustrative images in place; real photos still recommended)
The four products that had no photo now use the five images you supplied (uploads 92188-92192),
cropped to the 5:6 card frame and optimised (about 100-145 KB each) in `public/images/products/`:
Forest Honey, Turmeric Powder, Black Pepper, Foxtail Millet, plus an extra gallery image for Araku
Coffee Beans (the existing coffee photo stays the main image).

These images look generated/stylised, not photographed, and are not photos of the actual products, so
every one carries an **"Illustrative image"** tag on the cards and product pages, and the site note
reads "Images are illustrative and may not show the final product or packaging." (the tag is set per
image with `illustrative: true` in `src/lib/products.ts`). **Please confirm where these images came
from and that you have the right to use them commercially**; the source is recorded as "to be
confirmed" in `public/images/ATTRIBUTIONS.md`.

Check each image against the real product before launch:
- **Black Pepper** shows whole peppercorns; the page does not say whole or ground. If you sell ground
  pepper, this image is wrong.
- **Forest Honey** shows honeycomb beside the jar; confirm you are not implying comb honey.
- **Foxtail Millet**: the yellow grains are plausible, but the plant at the left of the image does
  not clearly look like a foxtail millet ear; confirm or crop it out.
- Images contain no packaging, labels or claims.
Best practice for launch: replace them with real photos of your own products (light, plain backdrop,
no packaging) and remove the `illustrative` flag from each image you replace.

Optional: category photos for the Honey, Spices and Millets home cards (set `image` in
`categoryConfig`; cards are text-only today). `scripts/add-product-photos.mjs` (Pexels download
helper) is no longer needed unless you want stock photos instead.

## 3. Contact email (old brand address)
The contact page and mailto form still use **`hello@araku.coffee`**, the old brand's address. Set
`VITE_CONTACT_EMAIL` to the real VANAM inbox before launch. `VITE_WHATSAPP_NUMBER` is optional.

## 4. Pending policies
- **Shipping** and **Returns & refunds**: placeholders ("being finalised"). Real delivery areas,
  timelines, charges, and return/refund rules are required.
- **Terms & conditions**: placeholder; full terms required before ordering opens.
- **Privacy**: describes only current behaviour (browser-stored bag, email-app contact form, email +
  password sign-in); needs owner/legal review.

## 5. Product facts and the "Good to know" notes (needs compliance review)
Origin, ingredients, processing, shelf life and certifications are still **not** claimed anywhere.
Each product page has a "Good to know" box (edit `goodToKnow` per product in `src/lib/products.ts`).
It contains only general ingredient facts, culinary uses and safety notes, for example:
caffeine moderation advice for coffee; "honey is mostly sugars" and "not for infants under 12 months";
curcumin gives turmeric its colour; piperine gives pepper its heat; foxtail millet is a whole grain
(korralu in Telugu, kangni in Hindi). It deliberately has **no** disease, cure, immunity, detox or
weight-loss claims.

Why: the FSSAI Advertising and Claims Regulations, 2018 require health/nutrition claims to be
scientifically substantiated, prohibit claims about preventing, treating or curing disease, and treat
words such as "natural", "pure", "fresh", "traditional" and "original" as conditional claims. FSSAI is
actively issuing notices (deceptive claims are an offence under Section 53 of the FSS Act, 2006).
- Have a food-regulatory adviser review every "Good to know" line before launch.
- `src/test/catalogue.test.ts` has a tripwire that fails if words like cure, prevent, immunity,
  diabetes or antioxidant are added; do not bypass it without compliance sign-off.
- Stronger benefit claims (e.g. "source of fibre", "gluten free") need product-specific lab data and
  the conditions in the regulations. Supply the data first.
- Also ask the adviser about the existing brand wording "Naturals" / "Naturally" and "traditional
  South Indian filter coffee" on product copy.
Honey, turmeric, pepper and millet pages still say sourcing/specification details will follow.

## 5b. UX improvements (Tulasi Foods reference pass) and what you need to do
- **WhatsApp support is built but hidden until you set a number.** Set `VITE_WHATSAPP_NUMBER` (a
  10-digit Indian mobile or a full international number; 91 is added automatically) and rebuild. It
  then appears in the footer, product pages (with the product name pre-filled), contact, FAQ and the
  checkout notice. With no number set, no WhatsApp link is shown anywhere.
- **Sourcing / brand-story content (not invented, needs you).** To strengthen the Story page and
  product pages we need confirmed facts per product: producer or cooperative, region and altitude,
  harvest season, processing method, roast date (coffee), packing location, shelf life and
  ingredients. Add them via `origin` / `details` in `src/lib/products.ts`; they render on the product
  page automatically. Photos of the actual place and people (with permission) would also help.
- **Shipping, Returns, Privacy, Terms and the FAQ delivery/returns/payment answers** are honest
  "being finalised" text. Replace them with the real policy when confirmed (FAQ copy is in
  `src/lib/faq.ts`).
- Deliberately NOT copied from the reference site: countdown timers, struck-through "sale" prices,
  "100% healthy" labels, "thousands tasted" style social proof, "Best Sellers" (no sales data) and
  customer reviews.

## 6. Checkout
Checkout is intentionally disabled ("online ordering opens soon"). No orders, payments or backend
exist yet.

## 7. Other launch dependencies
- Image licences: `origin/araku-cherries.webp` is CC BY-SA 3.0 (credited on the homepage); the French
  press image on the Coffee Guide is an AI illustration, labelled "Illustrative image".
- Not done: `og:image`, sitemap, structured data, responsive `srcset`, and a visual check on a real
  phone with the production fonts.
