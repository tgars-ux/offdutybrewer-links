# @offdutybrewer — Link-in-Bio

A clean, minimalist Linktree-style link-in-bio page for **Off-Duty Brewer**, built with pure HTML, CSS, and vanilla JavaScript for **GitHub Pages**.

## Files

- `index.html` — Header (avatar, name, bio), links container, and footer
- `style.css` — Warm dark coffee theme and `440px` mobile-first layout
- `app.js` — Fetches `links.json`, renders numbered link buttons, and handles `avatar.jpg` fallback
- `links.json` — Flat array of numbered links

## How to Swap `avatar.jpg`

1. Prepare a square image (recommended `400×400` px or larger, `.jpg` format).
2. Save it in the root folder as `avatar.jpg` (next to `index.html`).
3. If `avatar.jpg` is not present yet, the page automatically displays a coffee-cup + `OB` monogram fallback.

## How to Edit `links.json`

`links.json` is a flat array of objects. Each item has:

- `number` — Display number (optional; auto-numbers `1, 2, 3, ...` if omitted)
- `title` — Short button label
- `url` — Destination URL (opens in a new tab)

Example:

```json
[
  {
    "number": 1,
    "title": "Instagram",
    "url": "https://www.instagram.com/offdutybrewer/"
  },
  {
    "number": 2,
    "title": "Katalog Alat Kopi",
    "url": "https://shopee.co.id/"
  }
]
```

## Deploying to GitHub Pages

1. Push to the `main` branch of `tgars-ux/offdutybrewer-links`.
2. Go to **Settings → Pages** and select **Deploy from a branch** → **`main`** → **`/ (root)`**.

## Local Preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.
