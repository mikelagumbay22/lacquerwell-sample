#!/usr/bin/env python3
"""Generate index.html + one html per page (and per listing) from src/site.json."""
import json, os, html as H
site = json.load(open('src/site.json'))
fonts = site['fonts']['href']
def page(slug, title, desc):
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex, nofollow" />
<meta name="description" content="{H.escape(desc)}" />
<link rel="icon" href="data:," />
<meta name="theme-color" content="{site['colors']['bg']}" />
<title>{H.escape(title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="{fonts}" />
</head>
<body>
<div id="root" data-page="{slug}"></div>
<script type="module" src="/src/main.jsx"></script>
</body>
</html>
"""
def write(path, slug, title, desc):
    os.makedirs(path, exist_ok=True)
    open(os.path.join(path, 'index.html'), 'w').write(page(slug, title, desc))
write('.', '', f"{site['name']} · {site['tagline']}", site['description'])
for p in site['pages']:
    if p['slug']:
        write(p['slug'], p['slug'], f"{p['label']} · {site['name']}", p.get('blurb') or site['description'])
for l in site.get('listings', []):
    write(f"residences/{l['slug']}", 'listing:' + l['slug'], f"{l['title']} · {site['name']}", l['headline'])
os.makedirs('public', exist_ok=True)
open('public/robots.txt', 'w').write("User-agent: *\nDisallow: /\n")
open('public/.nojekyll', 'w').write('')
print('pages ok', len(site['pages']), 'pages', len(site.get('listings', [])), 'listings')
