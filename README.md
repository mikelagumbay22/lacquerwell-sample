# Lacquerwell — draft home page (sample)

A made-up business, built by Northpage as a design sample. Not a real company.

- Vite + React, multi-page (Home is the draft; inner pages are stubs until approved).
- Scroll-scrub hero: 96 webp frames per aspect, from an 8s one-take video (`public/hero/d` desktop 16:9, `public/hero/m` phone 9:16).
- `noindex, nofollow` on every page and `robots.txt` disallows everything.

```
npm install
npm run dev        # local
npm run build      # outputs dist/ with relative paths, works under any sub-path
```

Content, colours and fonts live in `src/site.json`. Run `python3 build-site.py` after adding or renaming pages.

Live preview (noindex, hidden from Google): https://mikelagumbay22.github.io/lacquerwell-sample/

To rebuild for GitHub Pages:

```
BASE=/lacquerwell-sample/ npm run build
```

The published site is the `gh-pages` branch (the built `dist/`). The repo stays private.
