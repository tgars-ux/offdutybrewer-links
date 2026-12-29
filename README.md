# @offdutybrewer — Link-in-Bio

A fast, zero-build single-page link-in-bio web app for **Egar | Off-Duty Brewer**, built with pure HTML, CSS, and vanilla JavaScript for **GitHub Pages**.

## Files

- `index.html` — Page shell and Google Fonts (`Inter`)
- `style.css` — Warm dark coffee theme and mobile-first (`440px`) layout
- `app.js` — Loads `links.json`, renders sections, and handles `avatar.jpg` fallback
- `links.json` — All profile details, social links, tools, and gear affiliate items

## How to Swap `avatar.jpg`

1. Prepare a square image (recommended `400×400` px or larger, `.jpg` format).
2. Save it in the root folder as `avatar.jpg` (next to `index.html`).
3. If `avatar.jpg` is not present yet, the page automatically displays a coffee-cup + `OB` monogram fallback.

## How to Edit `links.json`

Open `links.json` and update any field without touching HTML or CSS:

- **`profile`**: Update `name`, `bio`, `initials`, or `avatar` filename.
- **`featured`**: Update the top highlighted Shopee CTA `title`, `subtitle`, and `url`.
- **`socials`**: Add, edit, or reorder social links (`instagram`, `tiktok`, `youtube`, `threads`).
- **`tools`**: Update the `url` to point to your live Espresso Dial-In Log GitHub Pages site.
- **`gear`**: Replace `"url": "#"` with your Shopee affiliate links, or add/remove gear items. Items with `"url": "#"` stay non-navigating until you add an `https://...` URL.

## Deploying to GitHub Pages

1. Push these files to the `main` branch of a GitHub repository.
2. In your repository on GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, then save.

## Local Preview

Because browsers block `fetch('links.json')` over `file://`, preview locally with a simple HTTP server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.
