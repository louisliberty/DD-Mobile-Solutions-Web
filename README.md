# D&D Mobile Solutions website

The website for D&D Mobile Solutions, a mobile mechanic in Berlin, NJ. It's a static site: plain HTML, CSS and a small JavaScript file. It has no build step and no framework, so any static host can serve it.

## What's here

| Page | URL | Targets searches like |
| --- | --- | --- |
| Home | `/` | mobile mechanic Berlin NJ |
| Services | `/services/` | mobile auto repair South Jersey (the hub that links to each service page) |
| Brake repair | `/services/brake-repair/` | mobile brake repair, brake pads and rotors near me |
| Diagnostics | `/services/diagnostics/` | check engine light diagnostic, mobile car diagnostics |
| Battery replacement | `/services/battery-replacement/` | mobile car battery replacement, dead battery |
| Alternator & starter | `/services/alternator-starter-replacement/` | alternator / starter replacement near me, car won't start |
| Oil change | `/services/oil-change/` | mobile oil change |
| Pre-purchase inspection | `/services/pre-purchase-inspection/` | mobile mechanic pre-purchase inspection, used car inspection |
| Service area | `/service-area/` | mobile mechanic Voorhees / Cherry Hill / Marlton … |
| About | `/about/` | Dan Soboloski, ASE-certified mechanic |
| Contact | `/contact/` | booking form, phone, service area |

The old site's `/home` and `/special-offers` addresses redirect to the homepage and the pricing section, so old links and bookmarks still work. (The old `/services`, `/about` and `/contact` addresses are reused as-is.)

Other files:

| Path | What it is |
| --- | --- |
| `404.html` | "Page not found" page |
| `css/styles.css` | All styles. Brand colors and fonts are at the top in `:root` |
| `js/main.js` | Mobile menu, footer year, booking form |
| `assets/logo/` | Logo files (SVG for print and signs, PNG icons) |
| `assets/img/` | Site photos (JPG + WebP) and the social share image |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `site.webmanifest` | Browser and phone icons |
| `robots.txt`, `sitemap.xml` | For Google |

Every page includes structured data: business details, services with starting prices, breadcrumbs and FAQs. It helps Google and AI search tools understand the business.

The header, footer and mobile Call / Text / Book bar are repeated in every page. If you change one, such as adding hours or a new nav link, make the same change in every `index.html`.

## Before launch: fill these in

Search `TODO` across the HTML files to find each one.

1. **Booking form.** Create a free form at [formspree.io](https://formspree.io), using Dan's email. Replace `YOUR_FORM_ID` with the form's ID in both `index.html` and `contact/index.html`. Until then, the form opens a pre-filled text message to 856-889-7342. It works on phones, but not on most desktops.
2. **Dan's photo.** Add `assets/img/dan.jpg` (portrait, about 900×1125). In the `about__photo` block on the homepage and the About page, replace the logo `<img>` with:
   `<img class="photo" src="assets/img/dan.jpg" alt="Dan Soboloski with his work vehicle" width="900" height="1125" loading="lazy">` (on the About page, start the path with `../`).
3. **Google reviews.** Paste real reviews into the reviews section. Then remove its `hidden` attribute to show it.
4. **Warranty and payment methods.** Fill in the commented-out FAQ, then uncomment it.
5. **Hours.** Add them to the footer and the Contact page.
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
- **Prices:** search for `$95`, `$89` and `$329` across all pages, and for `minPrice` in the structured data.
- **Phone number:** search `8568897342` and `856-889-7342`. Also update `PHONE` in `js/main.js`.
- **Towns:** edit the `towns` list and `areaServed` in the structured data.
