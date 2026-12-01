# SAAME PERFORMANCE

Static, bilingual coaching site for Oliver Saame. It presents 1-on-1 coaching at €45 per 60-minute session, small-group coaching at €25 per athlete per session, a one-time individual training program at €49, and online coaching at €99 per month.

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

Each service link preselects the relevant option in the enquiry form. The browser submits the form directly to [FormSubmit](https://formsubmit.co/), which handles verification and forwards enquiries to **saameperformance@gmail.com**. If FormSubmit requests activation, the mailbox owner must use the **Activate Form** link from its email, then send another test enquiry and check the inbox to verify delivery. The website also offers a direct email link.

## Assets and previous releases

Fonts and artwork are served locally. The WebP hero features football, volleyball, and basketball athletes. The four service images are illustrative. The About section uses Oliver Saame’s supplied portrait.

The latest multi-service catalogue, copy, and layouts are preserved in Git at `a944917`. Use `git show a944917:app.js` to inspect the service data and cards, with the matching translations and styles in `i18n.js` and `style.css` at that revision. The older concept code is retained in `archive/`. The active site loads neither version.
