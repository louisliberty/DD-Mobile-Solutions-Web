# D&D Mobile Solutions website

The website for D&D Mobile Solutions, a mobile mechanic in Berlin, NJ. It's a static site: plain HTML, CSS and a small JavaScript file. It has no build step and no framework, so any static host can serve it.

## What's here

| Path | What it is |
| --- | --- |
| `index.html` | The homepage: services, pricing, how it works, about Dan, service area, FAQ, booking form |
| `404.html` | "Page not found" page |
| `css/styles.css` | All styles. Brand colors and fonts are at the top in `:root` |
| `js/main.js` | Mobile menu, footer year, booking form |
| `assets/logo/` | Logo files (SVG for print and signs, PNG icons) |
| `assets/img/` | Site photos (JPG + WebP) and the social share image |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `site.webmanifest` | Browser and phone icons |
| `robots.txt`, `sitemap.xml` | For Google |

The page also includes structured data (`AutoRepair` and `FAQPage`). It helps Google and AI search tools understand the business, prices, service area and FAQs.

## Before launch: fill these in

Search `TODO` in `index.html` to find each one.

1. **Booking form.** Create a free form at [formspree.io](https://formspree.io), using Dan's email. Replace `YOUR_FORM_ID` in `index.html` with the form's ID. Until then, the form opens a pre-filled text message to 856-889-7342. It works on phones, but not on most desktops.
2. **Dan's photo.** Add `assets/img/dan.jpg` (portrait, about 900×1125). In the `about__photo` block, replace the logo `<img>` with:
   `<img class="photo" src="assets/img/dan.jpg" alt="Dan Soboloski with his work vehicle" width="900" height="1125" loading="lazy">`
3. **Google reviews.** Paste real reviews into the reviews section. Then remove its `hidden` attribute to show it.
4. **Warranty and payment methods.** Fill in the commented-out FAQ, then uncomment it.
5. **Hours.** Add them to the footer.
6. **Facebook.** Replace the placeholder link with Dan's page.

## Publishing

### Option A: GitHub Pages (free)
1. In the repo, go to **Settings → Pages** and set **Source** to "Deploy from a branch". Choose `main`, folder `/ (root)`.
2. Under **Custom domain**, enter `www.danddmobilesolutions.com` and save. GitHub adds a `CNAME` file.
3. At the domain registrar, add these DNS records:
   - `CNAME` record: `www` → `louisliberty.github.io`
   - `A` records for the bare domain (`@`): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
4. Once DNS is working, turn on **Enforce HTTPS**.

### Option B: Netlify or Cloudflare Pages (free)
Connect the GitHub repo. The build command is empty and the publish directory is the repo root. Then add the custom domain in their dashboard.

## After launch
- Add the site to [Google Search Console](https://search.google.com/search-console) and submit `sitemap.xml`.
- Put `https://www.danddmobilesolutions.com` on Dan's Google Business Profile. Keep the name, phone and service area exactly the same as on the site.
- Update `<lastmod>` in `sitemap.xml` whenever the content changes.

## Editing
- **Prices:** update them in three places in `index.html`: the pricing cards, the FAQ answer, and the `makesOffer` structured data in the `<head>`.
- **Phone number:** search `8568897342` and `856-889-7342`. Also update `PHONE` in `js/main.js`.
- **Towns:** edit the `towns` list and `areaServed` in the structured data.
