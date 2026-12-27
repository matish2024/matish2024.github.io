# Matish Shrestha: personal website

Source for https://matish2024.github.io, a one-page site in plain HTML, CSS and JavaScript. There is nothing to install or build.

| File | What it does |
|---|---|
| `index.html` | All the text and links |
| `style.css` | Colours, layout, dark mode, animations and print styles |
| `script.js` | The light/dark mode button, scroll animations and menu highlight |
| `assets/` | Favicon, social preview image and the public CV (PDF) |

## Preview

Open `index.html` in a browser.

## Update

Edit `index.html`, then commit to `main`. GitHub Pages republishes the site automatically, usually within a few minutes.

If you change `style.css` or `script.js`, also raise the number after `?v=` in `index.html` (for example `style.css?v=7`). Otherwise returning visitors may see the new page with the old styles.

`.gitignore` keeps PDF and Word files out of Git, so private documents aren't committed by accident. The only exception is `assets/Matish-Shrestha-CV.pdf`, the public CV behind the download button.
