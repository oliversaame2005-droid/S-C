# SAAME PERFORMANCE

Static, bilingual coaching site for Oliver Saame. It presents 1-on-1 coaching at €45 per 60-minute session, small-group coaching at €25 per athlete per session, a one-time individual training program at €49, and online coaching with pricing available by enquiry.

## Run and validate

Node.js 18+ is sufficient. The site has no dependencies or build step.

```sh
npm run check
npm run dev
```

The development server listens on port 3000 unless `PORT` is set. GitHub Pages can serve the static files from the repository root on `main`.

## Site and enquiries

Home, Coaching, About, and Contact use native section links. The homepage includes the four-stage in-person coaching process and a collapsible five-step online coaching explanation. Old links to the catalogue, shop, and consultation variants resolve to Coaching, the coaching process, or Contact as appropriate.

The HTML contains the default Estonian content. `i18n.js` switches the page and metadata to English and stores only the language preference in `localStorage`. Form fields stay in place when the language changes.

Each service link preselects the relevant option in the enquiry form. The form creates an on-page preview, and visitors can send an enquiry directly via **saameperformance@gmail.com**. The form itself sends no requests, saves no submissions, and makes no bookings. For direct form delivery, a configured endpoint and reliable delivery confirmation would be required.

## Assets and previous releases

Fonts and artwork are served locally. The WebP hero features football, volleyball, and basketball athletes. The four service images are illustrative. The About section uses Oliver Saame’s supplied portrait.

The latest multi-service catalogue, copy, and layouts are preserved in Git at `a944917`. Use `git show a944917:app.js` to inspect the service data and cards, with the matching translations and styles in `i18n.js` and `style.css` at that revision. The older concept code is retained in `archive/`. The active site loads neither version.
