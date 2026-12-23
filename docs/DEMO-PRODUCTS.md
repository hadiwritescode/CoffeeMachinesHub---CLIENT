# Demo products

The shop has photographed commercial machines in `src/data/commercialMachines.js`
(76 models with real photos, Price on Request and WhatsApp buttons), photographed
barista tools and accessories in `src/data/baristaTools.js`, photographed
Pre-Owned machines in `src/data/productData.js` and `src/data/preOwnedCatalog.js`,
and photographed commercial grinders in `src/data/commercialGrinders.js`. Remaining
**demo** listings (Blenders, leftover Grinders / Pre-Owned / Machines
models that do not yet have a catalog photo) live in `src/data/demoProducts.js`
with a neutral "Photo coming soon" picture.

## How Google treats them

| | Demo product | Real product |
| --- | --- | --- |
| `<meta name="robots">` | `noindex, follow` | `index, follow, max-image-preview:large` |
| In `sitemap.xml` | no | yes |
| Product, ItemPage or FAQ JSON-LD | no | yes |
| Breadcrumb JSON-LD | yes | yes |

A product is a demo while it has `isDemo: true` **and** its main image is still a
`/images/placeholders/*.svg` file (see `isDemoProduct` in `src/data/productContent.js`).
Either of these makes it a normal, indexable product:

1. Remove `isDemo: true` from its entry in the code, or
2. Save it in Admin with a real photo (below).

The browser applies this immediately (the page switches to `index, follow` and gets the
Product schema). The static HTML that crawlers fetch first is generated at build time,
so after photos are added in Admin the **next deploy** (any push, or a Vercel redeploy)
regenerates the page as indexable and adds it to the sitemap. On Vercel the build reads
the saved products from Supabase through `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`;
without those variables the build uses the built-in data and still succeeds.

## Replacing a picture from /admin

1. Open https://www.coffeemachineshub.com/admin/login and sign in.
2. Go to **Products**, search for the product (or filter by category) and press
   **Edit / add photo**. Built-in listings show a "Built-in" badge.
3. Press **Replace Main Image**, choose the photo and wait for the preview to change.
   Use **Add Photos** for extra gallery pictures.
4. Press **Update Product**. The saved version replaces the built-in one (matched by id),
   keeping its brand, specs and description unless you edit them.
5. The product page and category page show the new photo straight away, and the product
   stops being a demo. Ask for a redeploy so the crawler-facing HTML and sitemap catch up.

Deleting the saved row in Admin brings back the built-in demo listing.

## Database layouts

`database.sql` describes a `products` table with `title`, `image`, `tags` and `"soldOut"`
columns. The live table uses an older layout (`name` plus an `images` array, no `title`,
`image`, `tags` or `soldOut`). `src/data/productDb.ts` reads and writes both layouts, so
Admin saves work with either one, and no schema change is needed.
