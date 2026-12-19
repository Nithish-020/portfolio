# portfolio

Personal portfolio: a static site with an interactive three.js scene. No build step, no dependencies to install.

## Edit the content

Everything on the page (name, hero copy, about, strengths, experience, projects, contact) lives in **`js/content.js`**. Anything in `[square brackets]` is a placeholder.

- Profile photo: drop the image in `assets/` and set `about.photo` (e.g. `'assets/profile.jpg'`).
- Social links: fill in the `url`; empty ones are hidden.

## Run locally

The site uses ES modules, so it needs a web server (opening `index.html` from disk will not work):

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Structure

| Path | What |
| --- | --- |
| `index.html` | Page skeleton |
| `css/style.css` | All styling |
| `js/content.js` | All copy and data |
| `js/main.js` | Renders content, card tilt, reveal, contact, pop-game HUD |
| `js/scene.js` | three.js scene: shapes, pointer physics, gravity mode |
| `vendor/` | three.js r170 (MIT), vendored so the site has no CDN dependency |

## Deploy

Any static host works (GitHub Pages, Cloudflare Pages, Netlify): publish the repository root.

## Notes

- The contact form opens a pre-filled email in the visitor's mail app; nothing is sent from the page.
- With `prefers-reduced-motion`, the scene renders static and the pop game is hidden.
