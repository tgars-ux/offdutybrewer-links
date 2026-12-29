# @offdutybrewer — Link-in-Bio

A clean, dark minimal Linktree-style page for **@offdutybrewer**, built with pure HTML, CSS, and vanilla JavaScript for **GitHub Pages**.

## Files

- `index.html` — Header (avatar, `@offdutybrewer`, bio, social icon row), links container, and footer
- `style.css` — Warm dark espresso theme (`#161412`, `#231f1c`, `#f4efe6`, `#c88a55`)
- `app.js` — Fetches `links.json` (`?v=4`) and renders the profile, social icon row, and link buttons
- `links.json` — Simple config for `profile`, `socials`, and `links`

## How to Swap `avatar.jpg`

1. Prepare a square image (recommended `400×400` px or larger, `.jpg` format).
2. Save it in the root folder as `avatar.jpg` (next to `index.html`).
3. If `avatar.jpg` is missing, the page displays a clean `OB` monogram fallback.

## How to Edit `links.json`

- **`profile`**: `{ "name", "bio", "avatar" }`
- **`socials`**: Array of `{ "platform", "url" }` (`tiktok`, `instagram`, `youtube`, `threads`)
- **`links`**: Flat array of `{ "title", "url", "thumbnail" }`. Leave `"thumbnail": ""` for centered text-only buttons, or provide a relative/image URL for a small square thumbnail on the left.

## Deploying to GitHub Pages

1. Push to the `main` branch of `tgars-ux/offdutybrewer-links`.
2. Go to **Settings → Pages** and select **Deploy from a branch** → **`main`** → **`/ (root)`**.

## Local Preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.
