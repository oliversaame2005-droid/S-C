# SAAME PERFORMANCE

Static, bilingual coaching site for Oliver Saame. It presents individual coaching at €45 per 60-minute session, small-group coaching at €25 per athlete per 60-minute session, a four-week individual training program at €79 one-time, and online coaching at €99 per month.

## Run and validate

Node.js 18+ is sufficient. The site has no dependencies or build step.

```sh
npm run check
npm run dev
```

The development server listens on port 3000 unless `PORT` is set. GitHub Pages can serve the static files from the repository root on `main`.

## Site and enquiries

Home, Coaching, About, and Contact use native section links. Each service has a collapsible five-step explanation. Old links to the catalogue, standalone coaching process, shop, and consultation variants resolve to Coaching or Contact as appropriate.

The HTML contains the default Estonian content. `i18n.js` switches the page and metadata to English and stores only the language preference in `localStorage`. Form fields stay in place when the language changes.

When enabled, the enquiry form uses [Web3Forms](https://web3forms.com/) to send enquiries to **saameperformance@gmail.com** without navigating away. Each service link preselects the relevant option. General contact links select General Enquiry. The mailbox owner creates and verifies a Web3Forms form for that address. Put its public access key in the `access_key` field in `index.html`, deploy, and submit a test enquiry from the published site to confirm inbox delivery. Until a key is configured, the site shows the direct email contact option.

## Policy drafts

`privacy.html` and `terms.html` are bilingual drafts for business and legal review. Confirm the registered controller/trader identity and address, enquiry retention and processor terms, payment and renewal arrangements, cancellation rules, and any gym entry fees before finalizing them.

## Assets and previous releases

Fonts and artwork are served locally. The WebP hero features football, volleyball, and basketball athletes. The four service images are illustrative. The Online Coaching image slot uses `assets/online-coaching.webp` (764 × 508). It can be swapped when a licensed training-in-action image with a device showing the program is available. The About section uses Oliver Saame’s supplied portrait.

The latest multi-service catalogue, copy, and layouts are preserved in Git at `a944917`. Use `git show a944917:app.js` to inspect the service data and cards, with the matching translations and styles in `i18n.js` and `style.css` at that revision. The older concept code is retained in `archive/`. The active site loads neither version.
