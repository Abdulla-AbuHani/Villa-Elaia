# Villa Elaia: interactive walkthrough

An ABH Group development · Digital experience by Deviro.

Static site: no build step. Upload these files as-is to the root of the repository:

```
index.html
.nojekyll
README.md
og-image.jpg
js/app.js
js/tw-config.js
img/01-arrival-1344.webp   img/01-arrival-2688.webp   img/01-arrival.jpg
img/02-living-1344.webp    img/02-living-2688.webp    img/02-living.jpg
img/03-pool-1344.webp      img/03-pool-2688.webp      img/03-pool.jpg
img/04-suite-1344.webp     img/04-suite-2688.webp     img/04-suite.jpg
img/05-roof-1344.webp      img/05-roof-2688.webp      img/05-roof.jpg
```

All paths are relative, so the site works at `https://USERNAME.github.io/REPO/` and on a custom domain.

## Before publishing

1. **Inquiry form**: in `js/app.js`, find `FORM_SERVICE` and replace `YOUR_WEB3FORMS_ACCESS_KEY` with your key from https://web3forms.com (registered to info.deviro@gmail.com).
2. **Link previews**: in `index.html`, change `og:image` to the full URL, e.g. `https://USERNAME.github.io/REPO/og-image.jpg`.

## GitHub Pages

Settings → Pages → Build and deployment → Source: **Deploy from a branch** → Branch: **main**, folder **/ (root)** → Save.
The site appears at `https://USERNAME.github.io/REPO/` after the "pages build and deployment" action finishes (Actions tab).
Tick **Enforce HTTPS** (Settings → Pages) once it is available.

Deep links to zones: `#living`, `#pool`, `#suite`, `#roof`, `#inquire`.

## Troubleshooting (browser DevTools)

- **Console**: a line starting `Refused to load` / `violates the following Content Security Policy` names the blocked URL. Only the four pinned CDN files, `js/*.js`, `img/*`, Google Fonts and `api.web3forms.com` are allowed; edit the CSP `<meta>` in `index.html` if you add anything.
- `Villa Elaia: libraries failed to load`: a CDN script was blocked (ad blocker, company network) or failed. Check Network for red `react`, `react-dom`, `htm`, `tailwindcss` rows.
- **Network**, filter `img`: a 404 means a file is missing or misnamed. GitHub Pages is case-sensitive (`img/01-arrival.jpg` ≠ `IMG/01-Arrival.jpg`).
- Old version still showing: hard refresh (Ctrl/Cmd+Shift+R). GitHub Pages caches for about 10 minutes.
- `cdn.tailwindcss.com should not be used in production` is an expected notice, not an error.
- Phones: on iPhone, enable Safari → Settings → Advanced → Web Inspector, then connect to a Mac and use Safari → Develop. On Android, use `chrome://inspect` from desktop Chrome over USB.
