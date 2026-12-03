# Aaditya Vicram Saraf — personal website

A static HTML/CSS/JS recreation of
<https://sites.google.com/view/aadityavicramsaraf>, ready to host on
GitHub Pages.

## Pages

| File | Page |
| --- | --- |
| `index.html` | About |
| `curriculum-vitae.html` | Curriculum Vitae |
| `gallery.html` | Gallery |
| `research-and-projects.html` | Research and projects |
| `useful-links.html` | Useful links |

All pages share `styles.css`, `script.js` and the images in `assets/`.
No build step, framework, or server-side code is required.

## Preview locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```

## Deploy to GitHub Pages

1. Create a new repository on GitHub (or use an existing one).
2. From this folder, initialise and push:

   ```bash
   git init
   git add .
   git commit -m "Static recreation of personal website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

3. On GitHub, open **Settings → Pages**, set **Source** to
   **Deploy from a branch**, choose the `main` branch and the `/ (root)`
   folder, then save.
4. Your site will be published at
   `https://<your-username>.github.io/<your-repo>/`.

The `.nojekyll` file is included so GitHub Pages serves the files exactly
as they are (no Jekyll processing).

## Notes

- Fonts (**Merriweather** and **Spectral**) are loaded from Google Fonts,
  with serif fallbacks for offline use.
- The CV page embeds `assets/CV_Aaditya.pdf` directly, so the PDF is
  hosted with the site.
- The `links-panda.png` image links to the About page, matching the
  original site.
- The "(click for surprise)" block on the Useful links page is an
  accessible collapsible panel (`aria-expanded` + `hidden`).

## Editing

- Text and links live in each HTML file.
- Colours, typography and spacing are defined once as CSS custom
  properties at the top of `styles.css`.
- Navigation is duplicated in the desktop nav and the mobile drawer; keep
  both lists in sync when adding a page.
