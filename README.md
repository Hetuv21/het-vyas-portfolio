# Het Vyas · Portfolio

Studio Edition — Version 17. This repository contains the static portfolio, assets, actual standard résumé PDF and separate optional message-delivery backend.

## Open locally

No build, server framework, package install or secret key is required. For a local HTTP preview (recommended), run from this directory:

```sh
python -m http.server 8000 --directory docs
```

Open http://localhost:8000/. The portfolio is one static document using hash navigation, so direct project and chapter links work without any server rewrites.

## Publish with GitHub Pages

1. Create or choose your intended GitHub repository. Upload the contents of this source folder with `docs/`, `support/`, and this README at the repository root.
2. In repository **Settings → Pages**, select **Deploy from a branch**, branch **main**, folder **/docs**, and Save.
3. Use the URL GitHub Pages reports. Verify Home, Projects, Software, Skills, Journey, Contact, both palettes, mobile swipes, résumé and contact wizard.
4. For a custom domain, configure it in GitHub Pages and make the required DNS changes with your DNS provider. The intended domain is `hetvyas.textport.online`; do not replace existing TextPort DNS records. No CNAME or canonical URL is included until the custom domain is properly configured and verified.

GitHub's official guide: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Contact delivery (optional)

The included `docs/contact-config.js` is intentionally unconfigured. The contact form prepares an email draft and does not claim to have sent a message. Actual delivery requires you to deploy and authorize the Google Apps Script Web App, then set its deployed /exec URL in the config. See [the detailed setup guide](support/contact-apps-script/README.md). The backend source is outside the published docs folder; do not expose credentials or private files. No actual delivery has been authorized or tested.

## Contents

- `docs/index.html`: portfolio content and chapters, actual logo SVG, creative résumé, contact form.
- `docs/studio-style.css`: responsive Green and Plum themes, native reveal and layout.
- `docs/studio-app.js`: navigation, project art, contact wizard, creative résumé viewer.
- `docs/studio-data.js`: project facts, links and details.
- `docs/studio-theme.js`: persistent theme control.
- `docs/assets/`: portrait, actual project screenshot, standard PDF, SVG, local fonts and accompanying licenses.
- `support/contact-apps-script/`: optional message backend, manifest, instructions and mock tests.

Green and Plum palettes, native HV reveal on document loads, deterministic cyclic mobile navigation, project details, standard PDF download and creative view-only Fit/Zoom/Read are retained. No external build dependency or embedded video is required. The source archive contains the website files as published in Studio V17; packaging adds the README, GitHub Pages marker and adjusts the optional backend setup paths.

## Backend mock tests

```sh
node support/contact-apps-script/test.cjs
```

Tests exercise validation, fixed recipient, spam/rate controls, duplicate submission and simulated delivery/failure. They do not send email.
