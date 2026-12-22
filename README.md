# Planzen landing page

React, Tailwind and Framer Motion, built into one self-contained `index.html`.
The app fetches that file and serves it at planzen-app.com, so nothing it needs
can live in a separate file.

- Edit the source in `site/`. Do not edit `index.html`: it is built.
- `npm ci`, then `npm run build` to rebuild `index.html`. Commit both.
- `npm run check` fails if `index.html` is out of date.
- The links behind the buttons are `APP` and `DOWNLOAD` in `site/ui.jsx`.
- The page title, description and questions are in `site/content.js`.
